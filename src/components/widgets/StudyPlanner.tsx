import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Plus, Trash2, CheckCircle2, Circle, CalendarDays, Clock } from 'lucide-react';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const colors = ['bg-indigo-500', 'bg-blue-500', 'bg-emerald-500', 'bg-orange-500', 'bg-pink-500'];

const initTasks = [
  { id: 1, title: 'Read Functional English Materials', day: 'MON', duration: 60, completed: true, color: 'bg-gray-100' },
  { id: 2, title: 'Islamic Studies Quiz Prep', day: 'TUE', duration: 30, completed: true, color: 'bg-gray-100' },
  { id: 3, title: 'Anatomy Lab Preparation', day: 'WED', duration: 90, completed: false, color: 'bg-indigo-500' },
];

export default function StudyPlanner() {
  const [tasks, setTasks] = useState(initTasks);
  const [form, setForm] = useState({ title: '', day: 'MON', duration: '' });
  const [showForm, setShowForm] = useState(false);

  const add = () => {
    if (!form.title) return;
    setTasks(prev => [...prev, { id: Date.now(), ...form, duration: Number(form.duration), completed: false, color: 'bg-indigo-500' }]);
    setForm({ title: '', day: 'MON', duration: '' });
    setShowForm(false);
  };

  const toggle = (id: number) => setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  const remove = (id: number) => setTasks(prev => prev.filter(t => t.id !== id));

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b border-gray-50 pb-6">
        <h4 className="text-2xl font-black text-green-600 tracking-tight italic">Study <span className="text-gray-900 not-italic">Schedule</span></h4>
        <Button size="sm" onClick={() => setShowForm(!showForm)} className="bg-teal-500 hover:bg-teal-600 rounded-2xl font-black text-[10px] uppercase tracking-widest px-6 h-12 shadow-lg shadow-teal-500/20">
          <Plus className="w-4 h-4 mr-2" /> Add Task
        </Button>
      </div>

      {showForm && (
        <Card className="p-8 bg-gray-50 border-2 border-gray-100 rounded-[32px] animate-in slide-in-from-top-4">
          <div className="space-y-4">
            <Input placeholder="Input Study Layer Details..." value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="h-14 rounded-2xl border-gray-200 bg-white font-bold" />
            <div className="flex gap-4">
              <select value={form.day} onChange={e => setForm({...form, day: e.target.value})} className="flex-1 h-14 rounded-2xl border-2 border-gray-100 bg-white px-6 text-xs font-black uppercase tracking-widest focus:outline-none focus:ring-4 focus:ring-indigo-100">
                {days.map(d => <option key={d} value={d.toUpperCase()}>{d.toUpperCase()}</option>)}
              </select>
              <Input type="number" placeholder="MIN" value={form.duration} onChange={e => setForm({...form, duration: e.target.value})} className="w-32 h-14 rounded-2xl border-2 border-gray-100 bg-white font-black text-center" />
            </div>
            <Button className="w-full h-14 rounded-2xl bg-indigo-600 font-black uppercase tracking-widest" onClick={add}>Confirm Task Sequence</Button>
          </div>
        </Card>
      )}

      <div className="space-y-4">
        {tasks.map(t => (
          <div key={t.id} className={`flex items-center gap-6 p-8 rounded-[40px] border-2 transition-all ${t.completed ? 'bg-gray-50/50 border-gray-50' : 'bg-white border-gray-50 shadow-sm hover:shadow-xl hover:border-indigo-100'}`}>
            <button onClick={() => toggle(t.id)} className="flex-shrink-0">
              {t.completed ? (
                <div className="w-8 h-8 rounded-xl border-2 border-gray-200 flex items-center justify-center bg-gray-100">
                   <CheckCircle2 className="w-5 h-5 text-gray-300" />
                </div>
              ) : (
                <div className="w-8 h-8 rounded-xl border-2 border-gray-200 flex items-center justify-center hover:border-indigo-400 transition-colors bg-white">
                   <Circle className="w-5 h-5 text-gray-100" />
                </div>
              )}
            </button>
            <div className="flex-1">
              <p className={`font-black text-lg tracking-tight ${t.completed ? 'line-through text-gray-300 italic' : 'text-gray-900 italic'}`}>
                {t.title}
              </p>
              <div className="flex gap-6 mt-2">
                <span className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">{t.day}</span>
                <span className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">{t.duration}M</span>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="h-12 w-12 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-2xl" onClick={() => remove(t.id)}>
              <Trash2 className="w-5 h-5" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
