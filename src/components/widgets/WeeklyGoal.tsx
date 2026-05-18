import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Circle, RotateCcw } from 'lucide-react';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function getTodayIndex() {
  const d = new Date().getDay();
  return d === 0 ? 6 : d - 1;
}

function getWeekKey() {
  const now = new Date();
  const todayIdx = getTodayIndex();
  const start = new Date(now);
  start.setDate(now.getDate() - todayIdx);
  return `weeklyGoal_${start.toISOString().split('T')[0]}`;
}

function loadState() {
  try {
    const key = getWeekKey();
    const saved = localStorage.getItem(key);
    if (saved) return JSON.parse(saved);
  } catch {}
  return Array(7).fill(false);
}

function saveState(state: boolean[]) {
  try {
    const key = getWeekKey();
    localStorage.setItem(key, JSON.stringify(state));
    // Clean up old weeks
    Object.keys(localStorage)
      .filter(k => k.startsWith('weeklyGoal_') && k !== key)
      .forEach(k => localStorage.removeItem(k));
  } catch {}
}

export default function WeeklyGoal() {
  const todayIdx = getTodayIndex();

  const [dayStatus, setDayStatus] = useState<boolean[]>(() => {
    const state = loadState();
    // Auto-check today if not already checked
    if (!state[todayIdx]) {
      state[todayIdx] = true;
      saveState(state);
    }
    return state;
  });

  // Re-check at midnight if the component stays mounted
  useEffect(() => {
    const now = new Date();
    const msUntilMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime() - now.getTime();
    const timer = setTimeout(() => {
      const fresh = loadState();
      const idx = getTodayIndex();
      if (!fresh[idx]) {
        fresh[idx] = true;
        saveState(fresh);
        setDayStatus([...fresh]);
      }
    }, msUntilMidnight);
    return () => clearTimeout(timer);
  }, [todayIdx]);

  const toggle = (i: number) => {
    if (i > todayIdx) return;
    const updated = dayStatus.map((v, idx) => idx === i ? !v : v);
    setDayStatus(updated);
    saveState(updated);
  };

  const reset = () => {
    // Reset but keep today auto-checked
    const cleared = Array(7).fill(false);
    cleared[todayIdx] = true;
    setDayStatus(cleared);
    saveState(cleared);
  };

  const completedCount = dayStatus.filter(Boolean).length;

  return (
    <Card className="p-5 border-gray-100 rounded-3xl shadow-sm bg-white">
      <div className="flex items-center justify-between mb-1">
        <h3 className="font-bold text-base text-gray-900">Weekly Goal</h3>
        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={reset} title="Reset week">
          <RotateCcw className="w-3.5 h-3.5 text-gray-400" />
        </Button>
      </div>
      <p className="text-sm text-gray-500 mb-3">{completedCount} / 7 Days Active</p>
      <div className="flex justify-between items-center gap-1">
        {days.map((day, i) => {
          const isToday = i === todayIdx;
          const isFuture = i > todayIdx;
          return (
            <div key={day} className="flex flex-col items-center gap-2">
              <button
                onClick={() => toggle(i)}
                disabled={isFuture}
                className={`transition-transform duration-200 ${!isFuture ? 'hover:scale-110 cursor-pointer' : 'cursor-default opacity-30'}`}
              >
                {dayStatus[i] ? (
                  <CheckCircle2 className="w-8 h-8 text-green-500 fill-green-50" />
                ) : (
                  <Circle className={`w-8 h-8 ${isToday ? 'text-indigo-600' : 'text-gray-200'}`} />
                )}
              </button>
              <span className={`text-[10px] font-bold ${isToday ? 'text-indigo-600' : 'text-gray-400'}`}>{day}</span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
