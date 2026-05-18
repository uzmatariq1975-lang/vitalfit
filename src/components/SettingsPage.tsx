import React, { useState } from "react";
import { Shield, Bell, Zap, Monitor, Lock, Globe, Power, ChevronRight, UserMinus } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { motion } from "motion/react";

export default function SettingsPage() {
  const [alerts, setAlerts] = useState(true);
  const [reports, setReports] = useState(true);
  const [contrast, setContrast] = useState(false);
  const [motionSmoothing, setMotionSmoothing] = useState(true);

  return (
    <div className="p-8 pb-32 max-w-5xl mx-auto space-y-12">
      <header>
        <h2 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.4em] mb-4">System Settings</h2>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-gray-100 pb-8">
           <div className="flex items-start gap-4">
              <div className="px-3 py-1 bg-cyan-50 text-cyan-500 rounded-lg text-[9px] font-black uppercase tracking-widest border border-cyan-100 mt-1">SYSTEM CONTROL</div>
              <div>
                 <h3 className="text-4xl font-black text-gray-900 tracking-tight leading-none mb-2">System Settings</h3>
                 <p className="text-sm font-bold text-gray-400 uppercase tracking-widest italic">Personal Environment Config</p>
              </div>
           </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
         <SettingsCard title="Neural Alerts" icon={Bell}>
            <div className="space-y-8">
               <ToggleItem 
                 label="Synchronous Alerts" 
                 description="Real-time performance notifications" 
                 value={alerts} 
                 onChange={setAlerts} 
               />
               <ToggleItem 
                 label="Weekly Reports" 
                 description="Aggregated progression logs" 
                 value={reports} 
                 onChange={setReports} 
               />
            </div>
         </SettingsCard>

         <SettingsCard title="Interface Config" icon={Monitor}>
            <div className="space-y-8">
               <ToggleItem 
                 label="High Contrast Mode" 
                 description="Enhanced visual distinction" 
                 value={contrast} 
                 onChange={setContrast} 
               />
               <ToggleItem 
                 label="Motion Smoothing" 
                 description="Fluid interface transitions" 
                 value={motionSmoothing} 
                 onChange={setMotionSmoothing} 
               />
            </div>
         </SettingsCard>

         <SettingsCard title="Security Protocols" icon={Shield} className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
               <div className="space-y-6">
                  <ActionItem icon={Lock} label="System Password" value="Change Password" />
                  <ActionItem 
                    icon={Globe} 
                    label="Social Auth" 
                    value="Link/Unlink Accounts" 
                    disabled 
                    badge="DISABLED" 
                  />
               </div>
               <div className="space-y-6">
                  <ActionItem icon={Zap} label="Session Persistence" value="Strict Encryption" />
                  <ActionItem 
                    icon={UserMinus} 
                    label="Account Deletion" 
                    value="Initiate Wipe Sequence" 
                    color="text-red-500" 
                    hoverBg="hover:bg-red-50"
                  />
               </div>
            </div>
         </SettingsCard>
      </div>

      <div className="flex justify-center pt-8">
         <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest flex items-center gap-2">
            <Power className="w-3 h-3" /> Core System Version 2.8.4.1 Active
         </p>
      </div>
    </div>
  );
}

function SettingsCard({ title, icon: Icon, children, className = "" }: { title: string, icon: any, children: React.ReactNode, className?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white border-2 border-gray-50 rounded-[50px] p-10 shadow-sm ${className}`}
    >
       <div className="flex items-center gap-4 mb-10 pb-4 border-b border-gray-50">
          <Icon className="w-5 h-5 text-indigo-500" />
          <h4 className="text-lg font-black text-gray-900 tracking-tight uppercase italic">{title}</h4>
       </div>
       {children}
    </motion.div>
  );
}

function ToggleItem({ label, description, value, onChange }: { label: string, description: string, value: boolean, onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-6">
       <div>
          <p className="text-sm font-black text-gray-900 mb-0.5">{label}</p>
          <p className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">{description}</p>
       </div>
       <Switch checked={value} onCheckedChange={onChange} className="data-[state=checked]:bg-teal-500" />
    </div>
  );
}

function ActionItem({ icon: Icon, label, value, disabled = false, badge = "", color = "text-indigo-500", hoverBg = "hover:bg-indigo-50" }: { icon: any, label: string, value: string, disabled?: boolean, badge?: string, color?: string, hoverBg?: string }) {
  return (
    <div className={`flex items-center justify-between p-5 rounded-[24px] ${disabled ? 'opacity-40 grayscale cursor-not-allowed' : `${hoverBg} cursor-pointer`} transition-all group`}>
       <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center border border-gray-100 group-hover:scale-110 transition-transform">
             <Icon className={`w-5 h-5 ${color}`} />
          </div>
          <div>
             <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5">{label}</p>
             <p className={`text-xs font-black ${color} flex items-center gap-2`}>
                {value}
                {badge && <span className="text-[8px] px-1.5 py-0.5 bg-gray-100 text-gray-500 rounded uppercase tracking-tighter">{badge}</span>}
             </p>
          </div>
       </div>
       <ChevronRight className={`w-4 h-4 ${disabled ? 'text-gray-200' : 'text-gray-300'} group-hover:translate-x-1 transition-transform`} />
    </div>
  );
}
