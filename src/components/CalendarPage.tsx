import React from "react";
import { Plus, ChevronLeft, ChevronRight, BookOpen, Brain, Activity, Clock } from "lucide-react";
import { motion } from "motion/react";
import { Card } from "@/components/ui/card";

export default function CalendarPage() {
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const metrics = [
    { label: "Total Modules", value: "24", icon: BookOpen, color: "text-blue-500", bg: "bg-blue-50" },
    { label: "Synced", value: "18", icon: Brain, color: "text-teal-500", bg: "bg-teal-50" },
    { label: "Neural Link Time", value: "4h 45m", icon: Clock, color: "text-orange-500", bg: "bg-orange-50" }
  ];

  return (
    <div className="p-8 pb-32 max-w-7xl mx-auto space-y-12">
      <header>
        <h2 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.4em] mb-4">Your Schedule</h2>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-gray-100 pb-8">
           <div className="flex items-start gap-4">
              <div className="w-2 h-16 bg-orange-500 rounded-full" />
              <div>
                 <h3 className="text-4xl font-black text-gray-900 tracking-tight leading-none mb-2">Strategic Scheduler</h3>
                 <p className="text-sm font-bold text-gray-400 uppercase tracking-widest italic">Educational Timeline</p>
              </div>
           </div>
           <div className="flex gap-4">
              <button className="flex items-center gap-2 px-8 py-4 bg-teal-500 text-white rounded-[24px] font-black text-sm hover:bg-teal-600 shadow-xl shadow-teal-500/10 transition-all active:scale-95">
                 <Plus className="w-4 h-4" /> ADD LESSON
              </button>
           </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
         {/* Calendar Grid */}
         <div className="lg:col-span-2 space-y-10">
            <Card className="bg-white rounded-[50px] p-10 border-gray-100 border-2 overflow-hidden shadow-sm">
               <div className="flex items-center justify-between mb-12">
                  <h4 className="text-2xl font-black text-gray-900">October 2024</h4>
                  <div className="flex gap-3">
                     <button className="p-3 hover:bg-gray-50 rounded-2xl text-gray-400"><ChevronLeft className="w-5 h-5" /></button>
                     <button className="p-3 hover:bg-gray-50 rounded-2xl text-gray-400"><ChevronRight className="w-5 h-5" /></button>
                  </div>
               </div>

               <div className="grid grid-cols-7 gap-2 mb-4">
                  {weekDays.map(d => (
                    <div key={d} className="text-center text-[10px] font-black text-gray-300 uppercase tracking-widest py-4">{d}</div>
                  ))}
               </div>

               <div className="grid grid-cols-7 gap-2">
                  {/* Empty cells for padding if month starts mid-week */}
                  <div className="h-28 bg-gray-50/50 rounded-3xl" />
                  <div className="h-28 bg-gray-50/50 rounded-3xl" />
                  <div className="h-28 bg-gray-50/50 rounded-3xl" />
                  
                  {days.map(d => {
                    const isToday = d === 10 || d === 18;
                    return (
                      <div key={d} className={`h-28 border-2 ${isToday ? 'border-teal-100 bg-teal-50/20' : 'border-gray-50/50'} rounded-3xl p-4 transition-all hover:border-indigo-100 relative group overflow-hidden`}>
                         <span className="text-xs font-black text-gray-400 group-hover:text-indigo-600">{d}</span>
                         
                         {d === 10 && (
                           <div className="absolute inset-x-2 bottom-2 bg-teal-500 text-white p-2 rounded-xl text-[8px] font-black uppercase tracking-tighter text-center leading-none">
                              Neural Sync 1/4
                              <div className="w-1 h-1 bg-white rounded-full mx-auto mt-1" />
                           </div>
                         )}

                         {d === 18 && (
                           <div className="absolute inset-x-2 bottom-2 bg-orange-100 text-orange-600 p-2 rounded-xl text-[8px] font-black uppercase tracking-tighter text-center leading-none">
                              Study Session 3:00 PM
                              <div className="w-1 h-1 bg-orange-500 rounded-full mx-auto mt-1" />
                           </div>
                         )}
                      </div>
                    );
                  })}
               </div>
            </Card>
         </div>

         {/* Metric Summaries Sidebar */}
         <div className="space-y-8">
            <h4 className="text-xl font-black text-gray-900 border-b border-gray-50 pb-4 mb-8">Performance Snapshot</h4>
            <div className="space-y-6">
               {metrics.map(m => (
                 <motion.div 
                   key={m.label}
                   initial={{ opacity: 0, x: 20 }}
                   animate={{ opacity: 1, x: 0 }}
                   className="bg-white border-2 border-gray-50 rounded-[40px] p-8 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all group flex items-center gap-6"
                 >
                    <div className={`w-16 h-16 rounded-[24px] ${m.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                       <m.icon className={`w-8 h-8 ${m.color}`} />
                    </div>
                    <div>
                       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{m.label}</p>
                       <p className="text-2xl font-black text-gray-900">{m.value}</p>
                    </div>
                 </motion.div>
               ))}
            </div>

            <div className="mt-12 bg-indigo-900 rounded-[50px] p-10 text-white relative overflow-hidden group">
               <div className="relative z-10">
                  <h5 className="text-lg font-black italic tracking-tight mb-4 leading-tight">Current Focus: Functional English Optimization</h5>
                  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                     <div className="h-full bg-teal-400 w-3/4 rounded-full" />
                  </div>
                  <p className="text-[10px] font-black text-indigo-300 uppercase tracking-widest mt-4">75% Neural Completion</p>
               </div>
               <div className="absolute top-[-20%] right-[-10%] w-32 h-32 bg-indigo-500 rounded-full blur-[60px] opacity-20 group-hover:opacity-40 transition-opacity" />
            </div>
         </div>
      </div>
    </div>
  );
}
