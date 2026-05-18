import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Trophy, Users, Zap, Star } from 'lucide-react';

const challenges = [
  { id: 1, title: '30-Day Step Streak', desc: 'Maintain a 10k daily step count for an entire month.', current: 14, total: 30, reward: 'Elite Walker Badge', participants: 1243 },
  { id: 2, title: 'Calorie Crusher', desc: 'Burn 3,000 calories through verified workouts this week.', current: 1200, total: 3000, reward: '500 XP Boost', participants: 876 },
  { id: 3, title: 'Study Marathon', desc: 'Clock 20 hours of focused study time with the AI assistant.', current: 8, total: 20, reward: 'Dean\'s List Badge', participants: 432 },
];

export default function ChallengesPanel() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-black text-gray-900">Challenges</h3>
          <p className="text-sm text-gray-500 font-medium">Push your limits and earn rewards.</p>
        </div>
        <div className="bg-indigo-50 text-indigo-600 px-4 py-2 rounded-2xl font-black text-xs uppercase tracking-widest border border-indigo-100">
           Seasonal Events
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {challenges.map(c => {
          const pct = Math.round((c.current / c.total) * 100);
          return (
            <Card key={c.id} className="p-8 border-gray-100 rounded-[40px] hover:shadow-2xl transition-all group border shadow-sm flex flex-col relative overflow-hidden">
               <div className="relative z-10">
                  <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110">
                     <Trophy className="w-7 h-7 text-indigo-600" />
                  </div>
                  <h4 className="text-xl font-black text-gray-900 mb-2 leading-tight">{c.title}</h4>
                  <p className="text-xs text-gray-500 font-medium mb-8 leading-relaxed">{c.desc}</p>
                  
                  <div className="space-y-3 mb-8">
                     <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-gray-400">
                        <span>Milestone</span>
                        <span className="text-indigo-600">{pct}% Complete</span>
                     </div>
                     <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-600 transition-all duration-1000" style={{ width: `${pct}%` }}></div>
                     </div>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                     <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-gray-400" />
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{c.participants} joined</span>
                     </div>
                     <Badge className="bg-yellow-100 text-yellow-700 border-none font-bold text-[10px]">{c.reward}</Badge>
                  </div>
               </div>
               
               <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-indigo-50 rounded-full blur-3xl opacity-30 group-hover:opacity-60 transition-opacity"></div>
            </Card>
          );
        })}
      </div>

      <Card className="p-10 border-gray-100 rounded-[40px] bg-[#1E1B4B] text-white overflow-hidden relative">
         <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-10">
            <div className="space-y-4">
               <div className="flex items-center gap-3">
                  <div className="p-3 bg-indigo-500/20 rounded-2xl">
                     <Zap className="w-6 h-6 text-yellow-400" />
                  </div>
                  <h4 className="text-3xl font-black tracking-tight">Global Leaderboard</h4>
               </div>
               <p className="text-indigo-200 max-w-md font-medium">Ranked among the top 15% of users this month. High activity levels detected!</p>
            </div>
            <div className="flex gap-4">
               {[1, 2, 3, 4].map(i => (
                 <div key={i} className="flex flex-col items-center gap-3">
                    <div className="w-16 h-16 rounded-[24px] bg-white/10 flex items-center justify-center font-black text-xl border border-white/10">
                       {i === 1 ? "🥇" : i === 2 ? "🥈" : i === 3 ? "🥉" : "4"}
                    </div>
                    <div className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest">Player {i}</div>
                 </div>
               ))}
            </div>
         </div>
      </Card>
    </div>
  );
}
