import { Footprints, Flame, BookOpen } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { UserProfile } from '../../types';

function CircularProgress({ value, size = 48, color = 'text-indigo-600' }: { value: number, size?: number, color?: string }) {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size/2} cy={size/2} r={radius} stroke="#F1F5F9" strokeWidth="4" fill="none" />
        <circle cx={size/2} cy={size/2} r={radius} stroke="currentColor" strokeWidth="4" fill="none"
          strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
          className={color} />
      </svg>
      <span className={`absolute inset-0 flex items-center justify-center text-[10px] font-black ${color}`}>{value}%</span>
    </div>
  );
}

export default function TodaysOverview({ profile }: { profile?: UserProfile }) {
  const stepsPercent = Math.min(100, Math.round(((profile?.steps_today || 7245) / (profile?.steps_goal || 10000)) * 100));
  const calPercent = Math.min(100, Math.round(((profile?.calories_today || 512) / (profile?.calories_goal || 800)) * 100));
  const studyMinutes = profile?.study_minutes_today || 155;
  const studyGoal = profile?.study_minutes_goal || 240;
  const studyPercent = Math.min(100, Math.round((studyMinutes / studyGoal) * 100));

  const formatTime = (mins: number) => {
    const h = Math.floor(mins/60);
    const m = mins%60;
    return `${h}h ${m}m`;
  };

  return (
    <Card className="p-6 space-y-6 border-gray-100 rounded-3xl shadow-sm bg-white">
      <h3 className="font-bold text-gray-900">Today's Overview</h3>

      <div className="flex items-center justify-between group">
        <div>
          <div className="flex items-center gap-2 text-gray-400 text-[10px] font-bold uppercase tracking-wider mb-1">
            <Footprints className="w-3.5 h-3.5" /> Steps
          </div>
          <p className="text-2xl font-black text-gray-900">{(profile?.steps_today || 7245).toLocaleString()}</p>
          <p className="text-[10px] text-gray-400 font-bold">/ {(profile?.steps_goal || 10000).toLocaleString()} steps</p>
        </div>
        <CircularProgress value={stepsPercent} color="text-green-500" />
      </div>

      <div className="flex items-center justify-between group">
        <div>
          <div className="flex items-center gap-2 text-gray-400 text-[10px] font-bold uppercase tracking-wider mb-1">
            <Flame className="w-3.5 h-3.5" /> Calories
          </div>
          <p className="text-2xl font-black text-gray-900">{profile?.calories_today || 512}</p>
          <p className="text-[10px] text-gray-400 font-bold">/ {profile?.calories_goal || 800} kcal</p>
        </div>
        <CircularProgress value={calPercent} color="text-pink-500" />
      </div>

      <div className="flex items-center justify-between group">
        <div>
          <div className="flex items-center gap-2 text-gray-400 text-[10px] font-bold uppercase tracking-wider mb-1">
            <BookOpen className="w-3.5 h-3.5" /> Study Time
          </div>
          <p className="text-2xl font-black text-gray-900">{formatTime(studyMinutes)}</p>
          <p className="text-[10px] text-gray-400 font-bold">/ {formatTime(studyGoal)}</p>
        </div>
        <CircularProgress value={studyPercent} color="text-indigo-600" />
      </div>
    </Card>
  );
}
