'use client';

import { useState, useEffect } from 'react';
import { useSound } from '@/hooks/useSound';
import ArcadeCabinet from './ArcadeCabinet';
import { 
  differenceInHours, 
  isSameDay,
  isSameWeek,
  isSameMonth
} from 'date-fns';
import { Check, Pause, X, Trash2, Plus, Trophy } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  deadline: string;
  status: 'pending' | 'completed' | 'paused' | 'cancelled';
  archived?: boolean;
}

export default function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [view, setView] = useState<'day' | 'week' | 'month'>('week');
  const [showAdd, setShowAdd] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', deadline: '' });
  const { playSound } = useSound();

  useEffect(() => {
    const saved = localStorage.getItem('loreforge_tasks');
    if (saved) {
      setTasks(JSON.parse(saved));
    }
  }, []);

  const saveTasks = (updatedTasks: Task[]) => {
    setTasks(updatedTasks);
    localStorage.setItem('loreforge_tasks', JSON.stringify(updatedTasks));
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title || !newTask.deadline) return;

    playSound('success');
    const task: Task = {
      id: Math.random().toString(36).substr(2, 9),
      title: newTask.title,
      deadline: newTask.deadline,
      status: 'pending',
    };

    saveTasks([...tasks, task]);
    setNewTask({ title: '', deadline: '' });
    setShowAdd(false);
  };

  const updateStatus = (id: string, status: Task['status']) => {
    playSound('click');
    if (status === 'completed') {
      const completedCount = tasks.filter(t => t.status === 'completed').length + 1;
      const isSecret = completedCount % 5 === 0;
      
      window.dispatchEvent(new CustomEvent('ARCADE_VICTORY', { 
        detail: { forceFullscreen: isSecret } 
      }));
    }
    const updated = tasks.map(t => t.id === id ? { ...t, status } : t);
    saveTasks(updated);
  };

  const archiveTasks = () => {
    playSound('coin');
    const toArchive = tasks.filter(t => t.status === 'completed' || t.status === 'cancelled');
    const currentArchive = JSON.parse(localStorage.getItem('loreforge_archive') || '[]');
    localStorage.setItem('loreforge_archive', JSON.stringify([...currentArchive, ...toArchive]));
    
    const remaining = tasks.filter(t => t.status === 'pending' || t.status === 'paused');
    saveTasks(remaining);
    alert('MISSION DATA ARCHIVED. HIGH SCORE UPDATED.');
  };

  const filteredTasks = tasks.filter(t => {
    const date = new Date(t.deadline);
    const now = new Date();
    if (view === 'day') return isSameDay(date, now);
    if (view === 'week') return isSameWeek(date, now, { weekStartsOn: 1 });
    if (view === 'month') return isSameMonth(date, now);
    return true;
  });

  const completedCount = tasks.filter(t => t.status === 'completed').length;

  return (
    <ArcadeCabinet title="QUEST LOG · SELECT LEVEL" color="pink">
      <div className="flex flex-col gap-4">
        {/* Score & View Selection */}
        <div className="flex items-center justify-between border-b border-neon-pink pb-4">
          <div className="flex flex-col">
            <span className="font-arcade text-[8px] text-neon-pink">CURRENT SCORE</span>
            <span className="font-arcade text-xl text-white">{completedCount * 100}</span>
          </div>
          <div className="flex gap-2">
            {(['day', 'week', 'month'] as const).map(v => (
              <button 
                key={v}
                onClick={() => { playSound('click'); setView(v); }}
                className={`text-[8px] font-arcade px-3 py-1 border border-neon-pink ${view === v ? 'bg-neon-pink text-black' : 'text-neon-pink'}`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center bg-black/40 p-2">
          <button onClick={() => setShowAdd(!showAdd)} className="btn-arcade text-[10px] py-2">
            + NEW QUEST
          </button>
          <button onClick={archiveTasks} className="btn-arcade btn-green text-[10px] py-2">
            SAVE ARCHIVE
          </button>
        </div>

        {showAdd && (
          <form onSubmit={addTask} className="bg-black border-2 border-neon-pink p-4 flex flex-col gap-4 animate-in">
            <input 
              type="text" 
              placeholder="QUEST NAME..." 
              className="bg-black border border-neon-cyan px-4 py-2 text-white font-mono text-xl focus:outline-none shadow-cyan"
              value={newTask.title}
              onChange={e => setNewTask({ ...newTask, title: e.target.value })}
            />
            <input 
              type="datetime-local" 
              className="bg-black border border-neon-cyan px-4 py-2 text-white font-mono text-xl focus:outline-none"
              value={newTask.deadline}
              onChange={e => setNewTask({ ...newTask, deadline: e.target.value })}
            />
            <button type="submit" className="btn-arcade btn-green">DEPLOY</button>
          </form>
        )}

        <div className="space-y-4">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-12 font-arcade text-[10px] text-neon-pink animate-pulse">
              NO QUESTS IN THIS STAGE
            </div>
          ) : (
            filteredTasks.map(task => {
              const hoursLeft = differenceInHours(new Date(task.deadline), new Date());
              let statusColor = 'var(--neon-cyan)';
              if (hoursLeft < 24) statusColor = 'var(--neon-pink)';
              else if (hoursLeft < 48) statusColor = 'var(--neon-yellow)';

              return (
                <div key={task.id} className="bg-black/80 border-2 border-white/10 p-4 relative overflow-hidden group">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className={`font-arcade text-[10px] ${task.status === 'completed' ? 'text-neon-green line-through' : 'text-white'}`}>
                      {task.title}
                    </h3>
                    <div className="flex gap-2">
                      <button onClick={() => updateStatus(task.id, 'completed')} className="text-neon-green hover:scale-125 transition-transform">
                        <Check size={18} />
                      </button>
                      <button onClick={() => updateStatus(task.id, 'paused')} className="text-neon-yellow hover:scale-125 transition-transform">
                        <Pause size={18} />
                      </button>
                      <button onClick={() => updateStatus(task.id, 'cancelled')} className="text-neon-pink hover:scale-125 transition-transform">
                        <X size={18} />
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-between items-end">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: statusColor, boxShadow: `0 0 10px ${statusColor}` }}></div>
                      <span className="font-mono text-xs" style={{ color: statusColor }}>
                        {hoursLeft < 0 ? 'TIME OVER' : `${hoursLeft}H REMAINING`}
                      </span>
                    </div>
                    <span className="font-arcade text-[6px] text-white/50">{task.id.toUpperCase()}</span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </ArcadeCabinet>
  );
}
