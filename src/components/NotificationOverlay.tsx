import React from "react";
import { Check, X } from "lucide-react";
import { motion } from "motion/react";

interface Notification {
  id: string;
  message: string;
  date: string;
  read: boolean;
  type: 'completion' | 'challenge' | 'reminder' | 'milestone';
}

const NOTIFICATIONS: Notification[] = [
  { id: '1', message: "You completed a workout today! 💪", date: "2m ago", read: false, type: 'completion' },
  { id: '2', message: "New challenge available: 30-Day Step", date: "1h ago", read: false, type: 'challenge' },
  { id: '3', message: "Reminder: Study session at 3:00 PM", date: "3h ago", read: true, type: 'reminder' },
  { id: '4', message: "Weekly goal progress: 4/7 done!", date: "5h ago", read: false, type: 'milestone' }
];

export default function NotificationOverlay({ onClose }: { onClose: () => void }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      className="absolute top-full right-0 mt-4 w-[400px] bg-white border border-gray-100 rounded-[40px] shadow-2xl p-8 z-50 overflow-hidden"
    >
      <div className="flex items-center justify-between mb-8">
        <h4 className="text-xl font-black text-gray-900 tracking-tight">Notifications</h4>
        <button className="text-[10px] font-black text-teal-500 uppercase tracking-widest hover:text-teal-600 transition-colors">
          MARK ALL READ
        </button>
      </div>

      <div className="space-y-4 mb-8">
        {NOTIFICATIONS.map((n) => (
          <div key={n.id} className="flex items-start gap-4 p-4 hover:bg-gray-50 rounded-3xl transition-colors group">
            <div className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${n.read ? 'bg-gray-200' : 'bg-blue-500 shadow-lg shadow-blue-500/20 animate-pulse'}`} />
            <div className="flex-1">
              <p className={`text-sm font-bold ${n.read ? 'text-gray-400' : 'text-gray-900'} leading-tight mb-1`}>
                {n.message}
              </p>
              <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest">{n.date}</p>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full py-5 bg-gray-50 text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] rounded-3xl hover:bg-indigo-50 hover:text-indigo-500 transition-all">
        VIEW ALL NOTIFICATIONS
      </button>

      <div className="absolute top-1 right-2 p-1">
         <button onClick={onClose} className="p-2 text-gray-300 hover:text-gray-900 transition-colors">
            <X className="w-4 h-4" />
         </button>
      </div>
    </motion.div>
  );
}
