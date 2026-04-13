import ClockPanel from '@/components/ClockPanel';
import WorkTimer from '@/components/WorkTimer';
import TaskBoard from '@/components/TaskBoard';
import ReportPanel from '@/components/ReportPanel';
import ArcadeMachineSidebar from '@/components/ArcadeMachineSidebar';
import GameSceneManager from '@/components/GameSceneManager';

export default function Home() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', overflow: 'hidden', backgroundColor: 'black', fontFamily: 'monospace' }}>
      {/* Victory Overlay Manager */}
      <GameSceneManager mode="fullscreen" />

      {/* Top Menu Bar Glow */}
      <div className="glow-bar-top shrink-0" style={{ height: '4px', backgroundColor: '#ff00de', boxShadow: '0 0 10px #ff00de' }}></div>
      
      {/* Top Menu Bar */}
      <header className="flex items-center justify-between px-6 py-2 bg-black border-b-2 border-neon-cyan z-50 shrink-0">
        <div className="flex items-center gap-10">
          <span className="font-arcade text-lg text-white"> LOREFORGE</span>
          <nav className="flex gap-8 text-xs font-arcade text-neon-cyan">
            <span>COMMAND</span>
            <span>SYSTEM</span>
            <span>DATABASE</span>
            <span>COIN</span>
          </nav>
        </div>
        <div className="text-sm font-arcade text-neon-green">
          LEVEL 01 · PLAYER 1
        </div>
      </header>

      {/* FIXED SIDE-BY-SIDE LAYOUT */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 450px', flex: 1, overflow: 'hidden' }}>
        
        {/* Main Workspace (Left) */}
        <main className="overflow-y-auto custom-scrollbar p-10 bg-black relative" style={{ minWidth: 0 }}>
          <div className="max-w-[1200px] mx-auto grid grid-cols-12 gap-10">
            {/* Clocks, Timer, and Stats */}
            <div className="col-span-12 lg:col-span-5 flex flex-col gap-10">
              <ClockPanel />
              <WorkTimer />
              <ReportPanel />
            </div>

            {/* Quests Interface */}
            <div className="col-span-12 lg:col-span-7">
              <TaskBoard />
            </div>
          </div>
        </main>

        {/* Arcade Physical Cabinet (Right Sidebar) */}
        <aside style={{ width: '450px', height: '100%', borderLeft: '8px solid #222', backgroundColor: '#050505', zIndex: 40 }}>
          <ArcadeMachineSidebar />
        </aside>
      </div>

      {/* HUD Decoration */}
      <div className="fixed bottom-6 left-6 flex gap-4 opacity-20 pointer-events-none">
        <div className="w-10 h-10 border-2 border-neon-pink rounded-sm flex items-center justify-center font-arcade text-[10px]">X</div>
        <div className="w-10 h-10 border-2 border-neon-cyan rounded-full flex items-center justify-center font-arcade text-[10px]">O</div>
      </div>
    </div>
  );
}
