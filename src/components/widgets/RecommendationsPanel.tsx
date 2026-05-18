import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Clock, Flame, Play, RefreshCw, Star } from 'lucide-react';
import { Workout } from '../../types';

const allRecs = [
  { title: 'Morning HIIT Blast', description: 'A high-energy interval training session to maximize calorie burn and metabolic rate.', type: 'hiit', duration_minutes: 20, calories_burned: 280, exercises: [] },
  { title: 'Power Strength Circuit', description: 'Focus on full body resistance training to build lean muscle mass.', type: 'strength', duration_minutes: 40, calories_burned: 320, exercises: [] },
  { title: 'Zen Yoga Flow', description: 'Improve flexibility and mental clarity with this calming stretching routine.', type: 'yoga', duration_minutes: 30, calories_burned: 120, exercises: [] },
  { title: 'Sunrise Cardio', description: 'Steady-state cardio to improve cardiovascular endurance and heart health.', type: 'cardio', duration_minutes: 45, calories_burned: 350, exercises: [] },
  { title: 'Core Crusher', description: 'Intense session dedicated to strengthening abdominal and lower back muscles.', type: 'strength', duration_minutes: 15, calories_burned: 120, exercises: [] },
  { title: 'Flexibility Recovery', description: 'Gentle mobility work to help muscles recover after intense training sessions.', type: 'flexibility', duration_minutes: 25, calories_burned: 80, exercises: [] },
];

export default function RecommendationsPanel({ onStartWorkout }: { onStartWorkout: (w: Workout) => void }) {
  const [recs, setRecs] = useState(allRecs.slice(0, 3));

  const refresh = () => {
    const shuffled = [...allRecs].sort(() => Math.random() - 0.5);
    setRecs(shuffled.slice(0, 3));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-xl font-black text-gray-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-600" /> 
            AI Recommendations
          </h4>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Personalized path for you</p>
        </div>
        <Button variant="ghost" size="sm" onClick={refresh} className="text-indigo-600 font-bold rounded-xl hover:bg-indigo-50">
          <RefreshCw className="w-4 h-4 mr-2" /> Refresh
        </Button>
      </div>

      <div className="grid gap-6">
        {recs.map((r, i) => (
          <Card key={i} className="p-6 bg-white border-gray-100 rounded-[32px] hover:shadow-xl hover:border-indigo-100 transition-all group border shadow-sm">
            <div className="flex items-start gap-5">
               <div className="w-16 h-16 rounded-3xl bg-indigo-50 flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110">
                  <Star className="w-8 h-8 text-indigo-600 fill-indigo-600/10" />
               </div>
               <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <h5 className="font-black text-gray-900 text-lg leading-tight truncate">{r.title}</h5>
                    <Badge className="bg-green-50 text-green-600 border-none font-bold text-[10px] uppercase tracking-tighter">Recommended</Badge>
                  </div>
                  <p className="text-xs text-gray-500 font-medium line-clamp-2 leading-relaxed mb-4">{r.description}</p>
                  
                  <div className="flex gap-6 mb-6">
                    <div className="flex items-center gap-1.5 text-[11px] font-black text-gray-400 uppercase tracking-widest">
                       <Clock className="w-3.5 h-3.5 text-indigo-400" /> {r.duration_minutes}m
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] font-black text-gray-400 uppercase tracking-widest">
                       <Flame className="w-3.5 h-3.5 text-pink-400" /> {r.calories_burned}kcal
                    </div>
                  </div>

                  <Button 
                    className="w-full h-12 bg-gray-900 hover:bg-gray-800 text-white font-black rounded-2xl active:scale-95 transition-all text-xs gap-2"
                    onClick={() => onStartWorkout(r as any)}
                  >
                    <Play className="w-4 h-4 fill-current" /> Start Training Session
                  </Button>
               </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
