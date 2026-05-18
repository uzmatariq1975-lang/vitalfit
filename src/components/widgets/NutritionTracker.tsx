import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Apple, Plus, Trash2, Droplets, Utensils } from 'lucide-react';

const PRESETS = [
  { name: 'Oatmeal', calories: 150 },
  { name: 'Grilled Chicken', calories: 220 },
  { name: 'Brown Rice', calories: 215 },
  { name: 'Banana', calories: 105 },
  { name: 'Greek Yogurt', calories: 130 },
  { name: 'Eggs (2)', calories: 140 },
];

export default function NutritionTracker() {
  const [meals, setMeals] = useState<any[]>([]);
  const [water, setWater] = useState(0);
  const [customName, setCustomName] = useState('');
  const [customCal, setCustomCal] = useState('');
  const [showAdd, setShowAdd] = useState(false);

  const addMeal = (m: any) => {
    setMeals(prev => [...prev, { ...m, id: Date.now() }]);
    setShowAdd(false);
  };

  const removeMeal = (id: number) => setMeals(prev => prev.filter(m => m.id !== id));

  const totalCal = meals.reduce((acc, m) => acc + (m.calories || 0), 0);
  const goalCal = 2200;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-8 border-gray-100 rounded-[40px] shadow-sm bg-white md:col-span-2">
           <div className="flex items-center justify-between mb-8">
              <h4 className="text-xl font-black text-gray-900 flex items-center gap-3">
                <Utensils className="w-6 h-6 text-green-600" />
                Consumption Log
              </h4>
              <Button onClick={() => setShowAdd(!showAdd)} className="bg-indigo-600 hover:bg-indigo-700 rounded-2xl font-bold h-12 px-6">
                <Plus className="w-5 h-5 mr-1" /> Add Entry
              </Button>
           </div>

           {showAdd && (
             <Card className="p-6 bg-gray-50 border-gray-200 rounded-3xl mb-8 animate-in slide-in-from-top-4">
                <div className="space-y-4">
                   <div className="grid grid-cols-2 gap-4">
                      <Input placeholder="Food name" value={customName} onChange={e => setCustomName(e.target.value)} className="rounded-2xl border-gray-300" />
                      <Input type="number" placeholder="Calories" value={customCal} onChange={e => setCustomCal(e.target.value)} className="rounded-2xl border-gray-300" />
                   </div>
                   <div className="flex gap-2 flex-wrap">
                      {PRESETS.map(p => (
                        <button key={p.name} onClick={() => addMeal(p)} className="text-[10px] font-black uppercase tracking-widest px-4 py-2 bg-white border border-gray-200 rounded-xl hover:bg-indigo-50 hover:border-indigo-200 transition-all">
                          {p.name}
                        </button>
                      ))}
                   </div>
                   <Button onClick={() => addMeal({ name: customName, calories: Number(customCal) })} className="w-full bg-gray-900 rounded-2xl font-bold h-12">Confirm Entry</Button>
                </div>
             </Card>
           )}

           <div className="space-y-3">
             {meals.length === 0 ? (
               <div className="text-center py-20 border-2 border-dashed border-gray-100 rounded-[30px]">
                  <p className="text-gray-400 font-bold italic">No meals logged for today...</p>
               </div>
             ) : (
               meals.map(m => (
                 <div key={m.id} className="flex items-center justify-between p-5 bg-gray-50 rounded-3xl group hover:bg-white hover:shadow-md border border-transparent hover:border-gray-100 transition-all">
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center shadow-sm">
                          <Utensils className="w-5 h-5 text-indigo-600" />
                       </div>
                       <div>
                          <p className="font-bold text-gray-900 leading-none mb-1">{m.name}</p>
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{m.calories} Kcal</p>
                       </div>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => removeMeal(m.id)} className="text-pink-500 hover:bg-pink-50 rounded-xl">
                       <Trash2 className="w-4 h-4" />
                    </Button>
                 </div>
               ))
             )}
           </div>
        </Card>

        <div className="space-y-6">
           <Card className="p-8 border-gray-100 rounded-[40px] shadow-sm bg-white">
              <h4 className="text-lg font-black text-gray-900 mb-6 flex items-center gap-2">
                <Apple className="w-5 h-5 text-orange-500" /> Energy Goal
              </h4>
              <div className="space-y-4">
                 <div className="flex items-end justify-between">
                    <span className="text-4xl font-black text-indigo-600">{totalCal}</span>
                    <span className="text-sm font-bold text-gray-400 mb-1">/ {goalCal} Kcal</span>
                 </div>
                 <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-600 transition-all" style={{ width: `${Math.min(100, (totalCal / goalCal) * 100)}%` }}></div>
                 </div>
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{goalCal - totalCal} Kcal remaining for today</p>
              </div>
           </Card>

           <Card className="p-8 border-gray-100 rounded-[40px] shadow-sm bg-white">
              <h4 className="text-lg font-black text-gray-900 mb-6 flex items-center gap-2">
                <Droplets className="w-5 h-5 text-blue-500" /> Hydration
              </h4>
              <div className="grid grid-cols-4 gap-3 mb-6">
                 {[1,2,3,4,5,6,7,8].map(i => (
                    <button 
                      key={i} 
                      onClick={() => setWater(i)}
                      className={`h-12 rounded-2xl border-2 transition-all flex items-center justify-center ${i <= water ? 'bg-blue-600 border-blue-600 shadow-lg shadow-blue-900/20' : 'bg-white border-gray-100'}`}
                    >
                      <Droplets className={`w-5 h-5 ${i <= water ? 'text-white' : 'text-gray-100'}`} />
                    </button>
                 ))}
              </div>
              <p className="text-sm font-black text-gray-900">{water * 250}ml <span className="text-gray-400">/ 2000ml Today</span></p>
           </Card>
        </div>
      </div>
    </div>
  );
}
