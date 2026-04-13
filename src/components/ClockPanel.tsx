'use client';

import { useEffect, useState } from 'react';
import ArcadeCabinet from './ArcadeCabinet';

export default function ClockPanel() {
  const [times, setTimes] = useState({
    colombia: '',
    spain: '',
  });

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      
      const colombia = new Intl.DateTimeFormat('es-CO', {
        timeZone: 'America/Bogota',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(now);

      const spain = new Intl.DateTimeFormat('es-ES', {
        timeZone: 'Europe/Madrid',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(now);

      setTimes({ colombia, spain });
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <ArcadeCabinet title="WORLD TIME · SELECT STAGE" color="cyan">
      <div className="flex flex-col gap-6 items-center py-4">
        <div className="w-full">
          <p className="font-arcade text-[10px] text-neon-cyan mb-2">P1 · BOGOTÁ</p>
          <div className="bg-black border border-neon-cyan p-4 shadow-cyan">
            <p className="text-6xl font-mono text-white pixel-font tracking-widest text-center">
              {times.colombia || '00:00:00'}
            </p>
          </div>
        </div>
        
        <div className="w-full">
          <p className="font-arcade text-[10px] text-neon-pink mb-2">P2 · MADRID</p>
          <div className="bg-black border border-neon-pink p-4 shadow-pink">
            <p className="text-6xl font-mono text-white pixel-font tracking-widest text-center">
              {times.spain || '00:00:00'}
            </p>
          </div>
        </div>
      </div>
    </ArcadeCabinet>
  );
}
