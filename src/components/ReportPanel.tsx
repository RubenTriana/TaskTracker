'use client';

import { useState, useEffect } from 'react';
import ArcadeCabinet from './ArcadeCabinet';
import { getHistory, getAggregatedHours, filterByRange, WorkSession } from '@/utils/history';
import { useSound } from '@/hooks/useSound';

export default function ReportPanel() {
  const [history, setHistory] = useState<WorkSession[]>([]);
  const [range, setRange] = useState<'day' | 'week' | 'month'>('week');
  const { playSound } = useSound();

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const filtered = filterByRange(history, range);
  const stats = getAggregatedHours(filtered);

  return (
    <ArcadeCabinet title="MISSION REPORT · STATS" color="yellow">
      <div className="flex flex-col gap-6">
        <div className="flex justify-around border-b border-neon-yellow pb-4">
          {(['day', 'week', 'month'] as const).map(r => (
            <button 
              key={r}
              onClick={() => { playSound('click'); setRange(r); }}
              className={`font-arcade text-[10px] px-4 py-1 border border-neon-yellow ${range === r ? 'bg-neon-yellow text-black' : 'text-neon-yellow'}`}
            >
              {r.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-black border-2 border-neon-green p-4 flex flex-col items-center">
            <span className="font-arcade text-[8px] text-neon-green mb-2">CONTRACT TIME</span>
            <span className="text-4xl font-mono text-white">{stats.contract.toFixed(1)}H</span>
          </div>
          <div className="bg-black border-2 border-neon-pink p-4 flex flex-col items-center">
            <span className="font-arcade text-[8px] text-neon-pink mb-2">BONUS EXTRA</span>
            <span className="text-4xl font-mono text-white text-neon-pink">{stats.extra.toFixed(1)}H</span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <p className="font-arcade text-[10px] text-neon-yellow uppercase">Recent Activity Log:</p>
          <div className="h-48 overflow-y-auto custom-scrollbar border border-white/10 p-2 text-[12px] font-mono text-white/70">
            {filtered.length === 0 ? (
              <p className="text-center italic opacity-50 py-8">NO LOG DATA FOUND</p>
            ) : (
              filtered.sort((a,b) => b.startTime - a.startTime).map(s => (
                <div key={s.id} className="border-b border-white/5 py-1 flex justify-between">
                   <span>{new Date(s.startTime).toLocaleDateString([], {day:'2-digit', month:'2-digit'})}</span>
                   <span className="text-neon-cyan">{s.totalMs / 3600000 < 8 ? 'NORMAL' : 'OVERLOAD'}</span>
                   <span className="text-neon-green">{s.contractMs / 3600000}H</span>
                   <span className="text-neon-pink">+{s.extraMs / 3600000}H</span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-neon-yellow/10 p-3 border border-neon-yellow">
           <div className="flex justify-between items-center">
              <span className="font-arcade text-[10px] text-neon-yellow">TOTAL MISSION TIME</span>
              <span className="font-arcade text-lg text-white">{stats.total.toFixed(1)}H</span>
           </div>
        </div>
      </div>
    </ArcadeCabinet>
  );
}
