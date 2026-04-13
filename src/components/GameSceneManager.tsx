'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSound } from '@/hooks/useSound';
import { RETRO_GAMES, RetroGame } from '@/utils/games';
import { X } from 'lucide-react';

interface GameSceneManagerProps {
  mode?: 'monitor' | 'fullscreen';
}

export default function GameSceneManager({ mode = 'monitor' }: GameSceneManagerProps) {
  const [activeGame, setActiveGame] = useState<RetroGame | null>(null);
  const [isFullscreenTriggered, setIsFullscreenTriggered] = useState(false);
  const { playSound } = useSound();

  const handleVictory = useCallback((event: any) => {
    const forceFullscreen = event.detail?.forceFullscreen || false;
    
    // If we are in monitor mode, we only show if NOT forced to fullscreen
    // If we are in fullscreen mode (the one in layout), we only show IF forced to fullscreen
    if (mode === 'monitor' && forceFullscreen) return;
    if (mode === 'fullscreen' && !forceFullscreen) return;

    const randomGame = RETRO_GAMES[Math.floor(Math.random() * RETRO_GAMES.length)];
    setActiveGame(randomGame);
    setIsFullscreenTriggered(forceFullscreen);
    
    // Only play sound once (let the monitor instance handle it or similar)
    if (mode === 'monitor' || forceFullscreen) {
      playSound('victory');
    }

    // Update Achievement Log
    const unlocked = JSON.parse(localStorage.getItem('loreforge_unlocked') || '[]');
    if (!unlocked.includes(randomGame.name)) {
      localStorage.setItem('loreforge_unlocked', JSON.stringify([...unlocked, randomGame.name]));
      window.dispatchEvent(new Event('achievement_unlocked'));
    }
    
    // Auto-dismiss after 4 seconds
    setTimeout(() => {
      setActiveGame(null);
      setIsFullscreenTriggered(false);
    }, 4000);
  }, [mode, playSound]);

  useEffect(() => {
    window.addEventListener('ARCADE_VICTORY' as any, handleVictory);
    return () => window.removeEventListener('ARCADE_VICTORY' as any, handleVictory);
  }, [handleVictory]);

  if (!activeGame) return null;

  const isActuallyFullscreen = mode === 'fullscreen' && isFullscreenTriggered;

  const content = (
    <div className={`relative flex flex-col items-center justify-center h-full w-full ${isActuallyFullscreen ? 'p-10' : 'p-2'}`}>
      {/* Animation Template: Sprite Chase */}
      {activeGame.template === 'sprite-chase' && (
        <div className={`flex gap-4 mb-4 animate-[bounce_0.5s_infinite] ${isActuallyFullscreen ? 'scale-150' : 'scale-75'}`}>
          <div className="w-8 h-8 rounded-full" style={{ backgroundColor: activeGame.color }}></div>
          <div className="w-4 h-4 rounded bg-white/20"></div>
          <div className="w-4 h-4 rounded bg-white/40"></div>
        </div>
      )}

      {/* Animation Template: Explosion */}
      {activeGame.template === 'explosion' && (
        <div className={`relative mb-4 ${isActuallyFullscreen ? 'w-24 h-24' : 'w-10 h-10'}`}>
           <div className="absolute inset-0 bg-white animate-ping rounded-full opacity-50"></div>
           <div className="absolute inset-1 animate-pulse rounded-full" style={{ backgroundColor: activeGame.color }}></div>
        </div>
      )}

      <div className={`border-2 border-white bg-black p-4 text-center ${isActuallyFullscreen ? 'scale-125 shadow-[0_0_50px_rgba(255,255,255,0.3)]' : 'scale-90'}`}>
        <h2 className="font-arcade text-xs mb-1" style={{ color: activeGame.color }}>
          {activeGame.name}
        </h2>
        <p className="font-arcade text-[10px] text-white">MISSION WIN!</p>
        {isActuallyFullscreen && (
          <p className="mt-2 font-arcade text-[8px] text-neon-cyan animate-pulse">SECRET STAGE UNLOCKED</p>
        )}
      </div>

      {isActuallyFullscreen && (
        <button 
          onClick={() => setActiveGame(null)}
          className="absolute top-4 right-4 bg-neon-pink p-2 text-black hover:bg-white transition-colors pointer-events-auto"
        >
          <X size={24} />
        </button>
      )}
    </div>
  );

  if (isActuallyFullscreen) {
    return (
      <div className="fixed inset-0 z-[300] bg-black/95 flex items-center justify-center animate-in zoom-in duration-300 pointer-events-none">
        {content}
      </div>
    );
  }

  return content;
}
