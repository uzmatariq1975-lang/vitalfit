import { useState, useEffect, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Play, Pause, RotateCcw, Timer, Flame, CheckCircle2 } from 'lucide-react';
import { Workout } from '../../types';

export default function WorkoutTracker({ workout, onComplete }: { workout: Workout, onComplete: (elapsed: number, cals: number) => void }) {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [exerciseIdx, setExerciseIdx] = useState(0);
  const [completedExercises, setCompletedExercises] = useState<number[]>([]);
  const intervalRef = useRef<any>(null);

  const targetSeconds = (workout?.duration_minutes || 30) * 60;
  const exercises = workout?.exercises || [];

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => setElapsed(e => e + 1), 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const format = (s: number) => {
    const m = Math.floor(s / 60).toString().padStart(2, '0');
    const sec = (s % 60).toString().padStart(2, '0');
    return `${m}:${sec}`;
  };

  const reset = () => { 
    setRunning(false); 
    setElapsed(0); 
    setExerciseIdx(0); 
    setCompletedExercises([]); 
  };

  const completeExercise = (id: number) => {
    setCompletedExercises(prev => [...prev, id]);
    if (exerciseIdx < exercises.length - 1) setExerciseIdx(i => i + 1);
  };

  const caloriesBurned = Math.round(((workout?.calories_burned || 300) / targetSeconds) * elapsed);
  const progress = Math.min(100, (elapsed / targetSeconds) * 100);

  return (
    <Card className="p-8 border-2 border-indigo-100 bg-white rounded-[40px] shadow-xl shadow-indigo-900/5">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-2xl font-black text-gray-900 leading-tight">{workout?.title || 'Active Workout'}</h3>
          <Badge className="mt-2 bg-indigo-50 text-indigo-600 border-none font-black uppercase tracking-widest">{workout?.type}</Badge>
        </div>
        <div className="flex gap-3">
          <Button 
            size="icon" 
            variant={running ? 'outline' : 'default'} 
            className="h-14 w-14 rounded-2xl shadow-lg border-gray-100" 
            onClick={() => setRunning(!running)}
          >
            {running ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 fill-current" />}
          </Button>
          <Button 
            size="icon" 
            variant="outline" 
            className="h-14 w-14 rounded-2xl border-gray-100" 
            onClick={reset}
          >
            <RotateCcw className="w-6 h-6 text-gray-400" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-gray-50 rounded-[30px] p-5 text-center transition-all hover:bg-indigo-50 group">
          <Timer className="w-5 h-5 text-indigo-600 mx-auto mb-2 transition-transform group-hover:scale-110" />
          <p className="text-2xl font-black text-gray-900 font-mono tracking-tighter">{format(elapsed)}</p>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Elapsed</p>
        </div>
        <div className="bg-gray-50 rounded-[30px] p-5 text-center transition-all hover:bg-orange-50 group">
          <Timer className="w-5 h-5 text-orange-500 mx-auto mb-2 transition-transform group-hover:scale-110" />
          <p className="text-2xl font-black text-gray-900 font-mono tracking-tighter">{format(Math.max(0, targetSeconds - elapsed))}</p>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Remaining</p>
        </div>
        <div className="bg-gray-50 rounded-[30px] p-5 text-center transition-all hover:bg-pink-50 group">
          <Flame className="w-5 h-5 text-pink-600 mx-auto mb-2 transition-transform group-hover:scale-110" />
          <p className="text-2xl font-black text-gray-900 tracking-tighter">{caloriesBurned}</p>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Kcal</p>
        </div>
      </div>

      <div className="mb-10">
        <div className="flex justify-between text-[11px] font-black uppercase tracking-widest text-gray-400 mb-3">
          <span>Overall Progress</span><span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 transition-all duration-300" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      {exercises.length > 0 && (
        <div className="space-y-4">
          <h4 className="text-sm font-black text-gray-900 uppercase tracking-widest border-b border-gray-50 pb-2">Exercise Path</h4>
          <div className="space-y-3 max-h-72 overflow-y-auto pr-2 custom-scrollbar">
            {exercises.map((ex, i) => {
              const done = completedExercises.includes(i);
              const active = exerciseIdx === i && !done;
              return (
                <div key={i} className={`flex items-center justify-between p-5 rounded-3xl transition-all border ${active ? 'bg-indigo-600 border-indigo-600 text-white shadow-xl shadow-indigo-900/10' : done ? 'bg-green-50 border-green-100 opacity-60' : 'bg-gray-50 border-transparent hover:bg-white hover:border-gray-200'}`}>
                  <div className="flex items-center gap-4">
                    <div className={cn("w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 font-bold", active ? "bg-white/20" : done ? "bg-green-100 text-green-600" : "bg-white text-gray-400 shadow-sm")}>
                      {done ? <CheckCircle2 className="w-5 h-5" /> : i + 1}
                    </div>
                    <div>
                      <p className={cn("font-bold text-sm", done ? "line-through" : "")}>{ex.name}</p>
                      <p className={cn("text-[10px] font-bold uppercase tracking-widest", active ? "text-indigo-100" : "text-gray-400")}>
                        {ex.sets && `${ex.sets} sets`} {ex.reps && `× ${ex.reps} reps`} {ex.duration_seconds && `· ${ex.duration_seconds}s`}
                      </p>
                    </div>
                  </div>
                  {active && !done && (
                    <Button 
                      size="sm" 
                      className="bg-white text-indigo-600 hover:bg-indigo-50 font-black rounded-xl px-4" 
                      onClick={() => completeExercise(i)}
                    >
                      Done
                    </Button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {(progress >= 100 || (exercises.length > 0 && completedExercises.length === exercises.length)) && (
        <Button 
          className="w-full mt-10 h-16 bg-green-500 hover:bg-green-600 text-white font-black rounded-3xl shadow-xl shadow-green-900/10 active:scale-95 transition-all text-lg" 
          onClick={() => { onComplete && onComplete(elapsed, caloriesBurned); reset(); }}
        >
          <CheckCircle2 className="w-6 h-6 mr-3" /> Finish Workout session
        </Button>
      )}
    </Card>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
