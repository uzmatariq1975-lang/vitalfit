import { Card } from '@/components/ui/card';
import { Footprints, Flame, BookOpen, Trophy } from 'lucide-react';
import { useAuth } from "../../lib/AuthContext";

export default function QuickStats() {
  const { user } = useAuth();
  
  const profile = user?.profile || {
    steps_today: 7245,
    steps_goal: 10000,
    calories_today: 512,
    calories_goal: 800,
    study_minutes_today: 155,
    study_minutes_goal: 240
  };

  const stepsPct = Math.round((profile.steps_today / profile.steps_goal) * 100);
  const calsPct = Math.round((profile.calories_today / profile.calories_goal) * 100);
  const studyPct = Math.round((profile.study_minutes_today / profile.study_minutes_goal) * 100);

  const formatTime = (mins: number) => {
    const h = Math.floor(mins/60);
    const m = mins%60;
    return h > 0 ? `${h}h ${m}m` : `${m}m`;
  };

  const stats = [
    { icon: Footprints, label: 'Steps Today', value: profile.steps_today.toLocaleString(), pct: stepsPct, color: 'text-green-600', bg: 'bg-green-50' },
    { icon: Flame, label: 'Kcal Burned', value: profile.calories_today.toLocaleString(), pct: calsPct, color: 'text-pink-600', bg: 'bg-pink-50' },
    { icon: BookOpen, label: 'Study Time', value: formatTime(profile.study_minutes_today), pct: studyPct, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { icon: Trophy, label: 'Weekly Goals', value: '4/7', pct: 57, color: 'text-orange-500', bg: 'bg-orange-50' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
      {stats.map(s => (
        <Card key={s.label} className="p-6 border-gray-100 rounded-[30px] shadow-sm hover:shadow-md transition-all group border bg-white">
          <div className="flex items-center justify-between mb-4">
             <div className={`w-12 h-12 rounded-2xl ${s.bg} flex items-center justify-center transition-transform group-hover:scale-110`}>
                <s.icon className={`w-6 h-6 ${s.color}`} />
              </div>
             <div className={`text-[10px] font-black ${s.color} uppercase tracking-tighter`}>{s.pct}% OF GOAL</div>
          </div>
          <p className="text-2xl font-black text-gray-900 tracking-tight">{s.value}</p>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">{s.label}</p>
          <div className="h-1.5 w-full bg-gray-50 rounded-full mt-4 overflow-hidden">
             <div className={`h-full ${s.color.replace('text-', 'bg-')} transition-all duration-1000`} style={{ width: `${Math.min(100, s.pct)}%` }}></div>
          </div>
        </Card>
      ))}
    </div>
  );
}
