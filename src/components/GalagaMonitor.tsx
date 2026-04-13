'use client';

import { useEffect, useRef, useState } from 'react';

interface GalagaMonitorProps {
  status: 'playing' | 'stopped' | 'reset';
  score?: number;
}

export default function GalagaMonitor({ status, score = 0 }: GalagaMonitorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<number>(0);
  const [localScore, setLocalScore] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let shipX = canvas.width / 2;
    let bullets: {x: number, y: number}[] = [];
    let enemies: {x: number, y: number, color: string}[] = [];
    let stars: {x: number, y: number, speed: number}[] = [];
    
    // Init stars
    for(let i=0; i<30; i++) {
      stars.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, speed: Math.random() * 2 + 1 });
    }

    // Init enemies
    const spawnEnemies = () => {
      enemies = [];
      for(let r=0; r<3; r++) {
        for(let c=0; c<6; c++) {
          enemies.push({ x: 40 + c * 40, y: 30 + r * 30, color: r === 0 ? '#ff0000' : '#00ffff' });
        }
      }
    };
    spawnEnemies();

    const draw = () => {
      if (status === 'stopped') {
        frameRef.current = requestAnimationFrame(draw);
        return;
      }

      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Stars
      ctx.fillStyle = '#fff';
      stars.forEach(s => {
        ctx.fillRect(s.x, s.y, 1, 1);
        s.y += s.speed;
        if (s.y > canvas.height) s.y = 0;
      });

      // Ship
      ctx.fillStyle = '#00f6ff';
      ctx.beginPath();
      ctx.moveTo(shipX, canvas.height - 20);
      ctx.lineTo(shipX - 10, canvas.height - 5);
      ctx.lineTo(shipX + 10, canvas.height - 5);
      ctx.fill();

      // Bullets
      ctx.fillStyle = '#fff';
      bullets.forEach((b, i) => {
        ctx.fillRect(b.x - 1, b.y, 2, 5);
        b.y -= 5;
        if (b.y < 0) bullets.splice(i, 1);
      });

      // Enemies
      enemies.forEach((e, ei) => {
        ctx.fillStyle = e.color;
        ctx.fillRect(e.x - 8, e.y - 8, 16, 12);
        
        // Simple AI: movement
        e.x += Math.sin(Date.now() / 1000) * 2;

        // Collision check
        bullets.forEach((b, bi) => {
           if (Math.abs(b.x - e.x) < 10 && Math.abs(b.y - e.y) < 10) {
             enemies.splice(ei, 1);
             bullets.splice(bi, 1);
             setLocalScore(prev => prev + 100);
           }
        });
      });

      // Simple AI: shooting/movement for "simulated" play
      if (status === 'playing') {
        shipX = (canvas.width / 2) + Math.sin(Date.now() / 500) * (canvas.width / 3);
        if (Math.random() > 0.95) bullets.push({ x: shipX, y: canvas.height - 25 });
        if (enemies.length === 0) spawnEnemies();
      }

      frameRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(frameRef.current);
  }, [status]);

  return (
    <div className="relative w-full h-full bg-black">
      <canvas 
        ref={canvasRef} 
        width={300} 
        height={200} 
        className="w-full h-full object-contain image-pixelated"
      />
      <div className="absolute top-2 left-2 flex flex-col gap-0.5 pointer-events-none">
        <span className="font-arcade text-[6px] text-white opacity-50">SCORE</span>
        <span className="font-arcade text-[10px] text-neon-yellow">{(score * 100) + localScore}</span>
      </div>
      <div className="absolute top-2 right-2 font-arcade text-[6px] text-neon-cyan animate-pulse">
        {status === 'playing' ? 'ACTIVE' : 'READY'}
      </div>
    </div>
  );
}
