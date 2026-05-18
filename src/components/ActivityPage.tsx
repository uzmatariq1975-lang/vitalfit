import React, { useState } from "react";
import { BarChart2, TrendingUp, Calendar, Zap, Activity, Flame, Footprints, Clock, BookOpen } from "lucide-react";
import ProgressCharts from "./widgets/ProgressCharts";
import QuickStats from "./widgets/QuickStats";
import { Card } from "@/components/ui/card";

export default function ActivityPage() {
  return (
    <div className="p-8 pb-32 max-w-7xl mx-auto">
      <header className="mb-12">
        <h2 className="text-3xl font-black text-gray-900 tracking-tight mb-2">Performance Analytics</h2>
        <p className="text-gray-500 font-medium">Deep dive into your fitness and cognitive data.</p>
      </header>

      <QuickStats />

      <div className="flex flex-col gap-12">
         <section>
            <div className="flex items-center justify-between mb-8">
               <h3 className="text-xl font-black text-gray-900 uppercase tracking-widest flex items-center gap-3">
                  <TrendingUp className="w-6 h-6 text-indigo-600" />
                  Growth Trajectory
               </h3>
               <div className="flex gap-2">
                  {['7D', '30D', '1Y'].map(t => (
                    <button key={t} className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${t === '7D' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/10' : 'bg-white border border-gray-100 text-gray-400 hover:bg-gray-50'}`}>
                      {t}
                    </button>
                  ))}
               </div>
            </div>
            <ProgressCharts />
         </section>

         <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <section className="lg:col-span-2">
               <h3 className="text-xl font-black text-gray-900 uppercase tracking-widest border-b border-gray-50 pb-4 mb-8">Historical Data Log</h3>
               <div className="space-y-4">
                  {[
                    { type: 'workout', label: 'Morning HIIT Blast', value: '450 Kcal', date: 'Today, 08:30 AM', color: 'text-orange-600', icon: Flame },
                    { type: 'study', label: 'Anatomy Course - Ch 4', value: '75 min', date: 'Yesterday, 04:15 PM', color: 'text-indigo-600', icon: BookOpen },
                    { type: 'steps', label: 'Walk to Park', value: '5,230 Steps', date: 'Yesterday, 10:00 AM', color: 'text-green-600', icon: Footprints },
                  ].map((log, i) => (
                    <div key={i} className="bg-white border border-gray-100 rounded-[30px] p-6 flex items-center justify-between hover:shadow-lg transition-all group">
                       <div className="flex items-center gap-6">
                          <div className={cn("w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center transition-transform group-hover:scale-110", log.color.replace('text-', 'bg-').replace('600', '100'))}>
                             <log.icon className={cn("w-7 h-7", log.color)} />
                          </div>
                          <div>
                             <p className="font-black text-gray-900 text-lg leading-none mb-1">{log.label}</p>
                             <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{log.date}</p>
                          </div>
                       </div>
                       <div className="text-right">
                          <p className={cn("text-xl font-black", log.color)}>{log.value}</p>
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Calculated output</p>
                       </div>
                    </div>
                  ))}
               </div>
            </section>
            
            <aside className="space-y-8">
               <Card className="p-10 bg-[#1E1B4B] rounded-[40px] text-white shadow-xl shadow-indigo-900/10 overflow-hidden relative">
                  <div className="relative z-10">
                     <h4 className="text-xl font-black mb-6 flex items-center gap-3">
                        <Zap className="w-6 h-6 text-yellow-500" />
                        AI Focus Insight
                     </h4>
                     <p className="text-indigo-100 text-sm leading-relaxed font-medium mb-8">"Your cognitive alertness peaks between 09:00 AM and 11:30 AM based on your quiz performance. Schedule complex study tasks during this window for maximum retention."</p>
                     <div className="flex items-center gap-2">
                        <div className="h-1.5 w-12 bg-indigo-500 rounded-full"></div>
                        <div className="h-1.5 w-1.5 bg-indigo-500/30 rounded-full"></div>
                        <div className="h-1.5 w-1.5 bg-indigo-500/30 rounded-full"></div>
                     </div>
                  </div>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
               </Card>

               <Card className="p-10 border-gray-100 rounded-[40px] shadow-sm bg-white border">
                  <h4 className="text-lg font-black text-gray-900 mb-6 uppercase tracking-widest">Projected Milestones</h4>
                  <div className="space-y-6">
                     {[
                       { label: 'Weight Goal', pct: 85, color: 'bg-indigo-600' },
                       { label: 'Course Completion', pct: 40, color: 'bg-green-500' },
                       { label: 'Muscle Mass Index', pct: 60, color: 'bg-pink-500' },
                     ].map(m => (
                       <div key={m.label} className="space-y-2">
                          <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-gray-400">
                             <span>{m.label}</span>
                             <span>{m.pct}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-gray-50 rounded-full overflow-hidden">
                             <div className={cn("h-full transition-all duration-1000", m.color)} style={{ width: `${m.pct}%` }}></div>
                          </div>
                       </div>
                     ))}
                  </div>
               </Card>
            </aside>
         </div>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
