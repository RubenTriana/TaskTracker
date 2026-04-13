'use client';

import { useState, useEffect } from 'react';
import { useSound } from '@/hooks/useSound';
import GalagaMonitor from './GalagaMonitor';
import { Trophy, Play, Square, RefreshCcw } from 'lucide-react';

export default function ArcadeMachineSidebar() {
  const { playSound } = useSound();
  const [unlockedCount, setUnlockedCount] = useState(0);
  const [gameState, setGameState] = useState<'playing' | 'stopped' | 'reset'>('playing');
  const [totalScore, setTotalScore] = useState(0);

  useEffect(() => {
    const updateCount = () => {
      const unlocked = JSON.parse(localStorage.getItem('loreforge_unlocked') || '[]');
      setUnlockedCount(unlocked.length);
      
      const tasks = JSON.parse(localStorage.getItem('loreforge_tasks') || '[]');
      setTotalScore(tasks.filter((t: any) => t.status === 'completed').length);
    };
    updateCount();
    window.addEventListener('achievement_unlocked', updateCount);
    // Poll for score updates from TaskBoard
    const interval = setInterval(updateCount, 2000);
    return () => {
      window.removeEventListener('achievement_unlocked', updateCount);
      clearInterval(interval);
    };
  }, []);

  const handleControl = (state: typeof gameState) => {
    playSound('click');
    setGameState(state);
    if (state === 'reset') {
       setTimeout(() => setGameState('playing'), 100);
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#0a0a0a] relative overflow-hidden">
      {/* Glossy Overlay for monitor bezel */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/5 to-transparent pointer-events-none"></div>

      <div className="flex-1 p-8 flex flex-col gap-10 relative z-10">
        <div className="text-center pt-4">
          <h2 className="font-arcade text-2xl text-white mb-2 shadow-shadow-pink italic">GALAXIAN PRO</h2>
          <div className="h-1.5 bg-gradient-to-r from-transparent via-neon-cyan to-transparent"></div>
        </div>

        {/* INTEGRATED GALAGA MONITOR */}
        <div className="relative w-full aspect-[4/3] bg-[#050505] border-8 border-[#1a1a1a] rounded-sm overflow-hidden shadow-[0_0_40px_rgba(0,0,0,1),inset_0_0_30px_#000]">
           <div className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(circle,rgba(255,255,255,0.05)_0%,transparent_100%)]"></div>
           <GalagaMonitor status={gameState} score={totalScore} />
           {/* Scanline Effect */}
           <div className="absolute inset-0 z-20 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.15)_50%)] bg-[length:100%_3px]"></div>
           {/* Inner Bezel shadow */}
           <div className="absolute inset-0 z-21 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] pointer-events-none"></div>
        </div>

        {/* MONITOR CONTROLS */}
        <div className="grid grid-cols-3 gap-4">
           <button 
             onClick={() => handleControl('playing')}
             className={`flex flex-col items-center gap-2 p-3 border-2 ${gameState === 'playing' ? 'border-neon-green bg-neon-green/10' : 'border-white/10'} transition-all`}
           >
             <Play size={20} className={gameState === 'playing' ? 'text-neon-green' : 'text-white/40'} />
             <span className="font-arcade text-[6px]">START</span>
           </button>
           <button 
             onClick={() => handleControl('stopped')}
             className={`flex flex-col items-center gap-2 p-3 border-2 ${gameState === 'stopped' ? 'border-neon-pink bg-neon-pink/10' : 'border-white/10'} transition-all`}
           >
             <Square size={20} className={gameState === 'stopped' ? 'text-neon-pink' : 'text-white/40'} />
             <span className="font-arcade text-[6px]">STOP</span>
           </button>
           <button 
             onClick={() => handleControl('reset')}
             className="flex flex-col items-center gap-2 p-3 border-2 border-white/10 hover:border-neon-cyan transition-all"
           >
             <RefreshCcw size={20} className="text-white/40 hover:text-neon-cyan" />
             <span className="font-arcade text-[6px]">RESET</span>
           </button>
        </div>

        {/* ACHIEVEMENT LOG */}
        <div className="bg-[#111] border-2 border-white/5 p-6 shadow-inner">
           <div className="flex items-center gap-4 mb-3">
              <Trophy size={20} className="text-neon-yellow" />
              <span className="font-arcade text-xs text-neon-yellow tracking-widest">ARCADE LOG</span>
           </div>
           <div className="flex justify-between items-baseline mb-3">
              <span className="font-arcade text-3xl text-white">{unlockedCount}</span>
              <span className="font-arcade text-[10px] text-white/50 tracking-tighter">/ 100 UNLOCKED</span>
           </div>
           <div className="w-full h-2 bg-black rounded-full overflow-hidden border border-white/5">
              <div className="h-full bg-neon-green shadow-green transition-all duration-1000" style={{ width: `${(unlockedCount/100)*100}%` }}></div>
           </div>
        </div>

        {/* PHYSICAL PANEL DECORATION */}
        <div className="mt-auto flex flex-col items-center gap-8 pb-6 translate-y-4">
            <div className="flex gap-12">
               <div className="w-20 h-20 bg-[#151515] rounded-full border-4 border-[#222] flex items-center justify-center p-2">
                  <div className="w-full h-full bg-red-700 rounded-full shadow-[0_4px_10px_rgba(0,0,0,0.5),inset_0_4px_4px_rgba(255,255,255,0.3)]"></div>
               </div>
               <div className="flex gap-4 items-center">
                  <div className="w-10 h-10 bg-white/5 rounded-full border-2 border-white/10"></div>
                  <div className="w-10 h-10 bg-white/5 rounded-full border-2 border-white/10"></div>
               </div>
            </div>
            <div className="font-arcade text-[8px] text-white/20 tracking-[10px] uppercase">LOREFORGE SYSTEM 1982</div>
        </div>
      </div>

      {/* Side Profile Stripe */}
      <div className="absolute right-0 top-0 w-3 h-full bg-gradient-to-b from-neon-pink via-neon-cyan to-neon-green opacity-40"></div>
      <div className="absolute left-0 top-0 w-1 h-full bg-white/5"></div>
    </div>
  );
}
