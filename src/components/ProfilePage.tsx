import React from "react";
import { useAuth } from "../lib/AuthContext";
import { Shield, Flame, Target, Calendar, User, Mail, Award, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export default function ProfilePage() {
  const { user } = useAuth();
  const profile = user?.profile || {
    display_name: user?.full_name || "Guest User",
    email: user?.email || "user@vitalfitedu.com",
    level: 15,
    xp: 650,
    xp_max: 1000,
    member_since: "Jan 15, 2024",
    streak: 12
  };

  return (
    <div className="p-8 pb-32 max-w-5xl mx-auto space-y-12">
      <header>
        <h2 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.4em] mb-4">Your Coursework</h2>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
           <div className="flex items-center gap-8">
              <div className="w-32 h-32 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-[40px] flex items-center justify-center shadow-2xl shadow-indigo-500/30 ring-8 ring-indigo-50">
                <User className="w-16 h-16 text-white" />
              </div>
              <div>
                <h3 className="text-4xl font-black text-gray-900 tracking-tight leading-none mb-2">{profile.display_name}</h3>
                <p className="text-sm font-medium text-gray-400 mb-6">{profile.email}</p>
                <div className="flex flex-wrap gap-3">
                   <div className="px-5 py-2 bg-indigo-50 text-indigo-600 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-indigo-100 italic">
                      Level 15 Practitioner
                   </div>
                   <div className="px-5 py-2 bg-teal-50 text-teal-600 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-teal-100 italic">
                      Active Streak: {profile.streak}
                   </div>
                </div>
              </div>
           </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
         <motion.div 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="bg-white border-2 border-indigo-50 rounded-[50px] p-12 shadow-xl shadow-indigo-900/5"
         >
            <div className="flex items-center justify-between mb-10">
               <div>
                  <h4 className="text-xl font-black text-gray-900 leading-none mb-1">Synchronization Progress</h4>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Global Status Index</p>
               </div>
               <Award className="w-8 h-8 text-indigo-500" />
            </div>

            <div className="space-y-8">
               <div className="flex items-end justify-between">
                  <span className="text-4xl font-black text-indigo-600">{profile.xp} <span className="text-sm text-gray-300">/ {profile.xp_max} XP</span></span>
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">65% Optimized</span>
               </div>
               <div className="h-6 w-full bg-gray-50 rounded-full border border-gray-100 p-1">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "65%" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-teal-400 to-indigo-500 rounded-full"
                  />
               </div>
               <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest text-center mt-4 italic">Next Level: Master Practitioner</p>
            </div>
         </motion.div>

         <motion.div 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.1 }}
           className="bg-white border-2 border-gray-50 rounded-[50px] p-12 shadow-sm"
         >
            <h4 className="text-xl font-black text-gray-900 mb-10">User Artifacts</h4>
            <div className="space-y-6">
               <ArtifactItem icon={Calendar} label="Member Since" value={profile.member_since} />
               <ArtifactItem icon={Target} label="Primary Focus" value="Vital Fitedu" />
               <ArtifactItem icon={Flame} label="Caloric Burn Rate" value="Elite Optimization" />
               <ArtifactItem icon={CheckCircle2} label="Authentication Status" value="Secure Sync Active" color="text-teal-500" />
            </div>
         </motion.div>
      </div>
    </div>
  );
}

function ArtifactItem({ icon: Icon, label, value, color = "text-indigo-500" }: { icon: any, label: string, value: string, color?: string }) {
  return (
    <div className="flex items-center gap-6 p-4 hover:bg-gray-50 rounded-3xl transition-colors group">
       <div className={`w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform`}>
          <Icon className={`w-6 h-6 ${color}`} />
       </div>
       <div>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">{label}</p>
          <p className="text-sm font-black text-gray-900 italic tracking-tight">{value}</p>
       </div>
    </div>
  );
}
