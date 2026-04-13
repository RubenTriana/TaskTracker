'use client';

import { useState, useEffect } from 'react';
import { useSound } from '@/hooks/useSound';
import ArcadeCabinet from './ArcadeCabinet';
import { addHours, isAfter } from 'date-fns';
import { saveSession } from '@/utils/history';

export default function WorkTimer() {
  const [startTime, setStartTime] = useState<number | null>(null);
  const [now, setNow] = useState<number>(Date.now());
  const [isMilestoneReached, setIsMilestoneReached] = useState(false);
  const { playSound } = useSound();

  useEffect(() => {
    const saved = localStorage.getItem('loreforge_start_time');
    if (saved) {
      setStartTime(parseInt(saved));
    }
    
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  const startJornada = () => {
    playSound('coin');
    const time = Date.now();
    setStartTime(time);
    localStorage.setItem('loreforge_start_time', time.toString());
    setIsMilestoneReached(false);
  };

  const stopJornada = () => {
    playSound('stop');
    if (confirm('INSERT COIN TO CONTINUE? (GAME OVER)')) {
      if (startTime) {
        saveSession(startTime, Date.now());
      }
      setStartTime(null);
      localStorage.removeItem('loreforge_start_time');
      setIsMilestoneReached(false);
      window.location.reload(); // Refresh to update score/reports
    }
  };

  const getElapsedTime = () => {
    if (!startTime) return '00:00:00';
    const diff = now - startTime;
    const hours = Math.floor(diff / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const milestoneTime = startTime ? addHours(new Date(startTime), 8) : null;
  const isOvertime = milestoneTime ? isAfter(new Date(now), milestoneTime) : false;

  useEffect(() => {
    if (isOvertime && !isMilestoneReached) {
      setIsMilestoneReached(true);
      playSound('alert');
    }
  }, [isOvertime, isMilestoneReached, playSound]);

  return (
    <ArcadeCabinet title="MISSION CONTROL" color="green">
      <div className="flex flex-col items-center justify-between gap-6 py-2">
        <div className="w-full bg-black/50 p-4 border border-neon-green">
          <div className={`text-7xl font-mono pixel-font text-center ${isOvertime ? 'text-neon-pink' : 'text-neon-green'}`}>
            {getElapsedTime()}
          </div>
          <div className="flex justify-between mt-2 px-2">
            <span className="font-arcade text-[10px] text-neon-green">HEALTH: 100%</span>
            <span className="font-arcade text-[10px] text-neon-pink">{isOvertime ? 'LEVEL: EXTRA' : 'LEVEL: 1'}</span>
          </div>
        </div>

        <div className="flex w-full gap-4">
          {!startTime ? (
            <button onClick={startJornada} className="btn-arcade btn-green flex-1">
              PRESS START
            </button>
          ) : (
            <button onClick={stopJornada} className="btn-arcade flex-1">
              QUIT GAME
            </button>
          )}
        </div>
      </div>
    </ArcadeCabinet>
  );
}
