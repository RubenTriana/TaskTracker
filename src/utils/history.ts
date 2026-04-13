import { differenceInMilliseconds, isSameDay, isSameWeek, isSameMonth } from 'date-fns';

export interface WorkSession {
  id: string;
  startTime: number;
  endTime: number;
  totalMs: number;
  contractMs: number; // Max 8 hours (28800000 ms)
  extraMs: number;
}

const CONTRACT_LIMIT_MS = 8 * 60 * 60 * 1000;

export const saveSession = (startTime: number, endTime: number) => {
  const totalMs = endTime - startTime;
  const contractMs = Math.min(totalMs, CONTRACT_LIMIT_MS);
  const extraMs = Math.max(0, totalMs - CONTRACT_LIMIT_MS);

  const session: WorkSession = {
    id: Math.random().toString(36).substr(2, 9),
    startTime,
    endTime,
    totalMs,
    contractMs,
    extraMs
  };

  const current = localStorage.getItem('loreforge_history');
  const history = current ? JSON.parse(current) : [];
  localStorage.setItem('loreforge_history', JSON.stringify([...history, session]));
  return session;
};

export const getHistory = (): WorkSession[] => {
  const current = localStorage.getItem('loreforge_history');
  return current ? JSON.parse(current) : [];
};

export const getAggregatedHours = (sessions: WorkSession[]) => {
  return sessions.reduce((acc, s) => ({
    contract: acc.contract + (s.contractMs / 3600000),
    extra: acc.extra + (s.extraMs / 3600000),
    total: acc.total + (s.totalMs / 3600000)
  }), { contract: 0, extra: 0, total: 0 });
};

export const filterByRange = (sessions: WorkSession[], range: 'day' | 'week' | 'month') => {
  const now = new Date();
  return sessions.filter(s => {
    const date = new Date(s.startTime);
    if (range === 'day') return isSameDay(date, now);
    if (range === 'week') return isSameWeek(date, now, { weekStartsOn: 1 });
    if (range === 'month') return isSameMonth(date, now);
    return true;
  });
};
