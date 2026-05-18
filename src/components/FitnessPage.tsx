import React, { useState } from "react";
import { Plus, Wand2, Loader2, X, Sparkles, CheckCircle2 } from "lucide-react";
import { generateAIContent } from "../services/aiService";
import { Workout } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";
import { toast } from "sonner";
import WorkoutTracker from "./widgets/WorkoutTracker";
import RecommendationsPanel from "./widgets/RecommendationsPanel";
import ChallengesPanel from "./widgets/ChallengesPanel";
import NutritionTracker from "./widgets/NutritionTracker";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const INITIAL_WORKOUTS: Workout[] = [
  {
    title: "Morning HIIT Blast",
    description: "High intensity interval training to jumpstart your day and maximize metabolic output.",
    type: "hiit",
    duration_minutes: 20,
    calories_burned: 250,
    exercises: [
      { name: "Jumping Jacks", sets: 3, reps: 20, duration_seconds: 30 },
      { name: "Burpees", sets: 3, reps: 10, duration_seconds: 45 },
      { name: "Mountain Climbers", sets: 3, reps: 0, duration_seconds: 60 },
    ],
    completed: false
  },
  {
    title: "Upper Body Strength",
    description: "Focus on chest, shoulders, and triceps with focused resistance movements.",
    type: "strength",
    duration_minutes: 45,
    calories_burned: 350,
    exercises: [],
    completed: true
  }
];

export default function FitnessPage() {
  const [workouts, setWorkouts] = useState<Workout[]>(INITIAL_WORKOUTS);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showGenerator, setShowGenerator] = useState(false);
  const [activeWorkout, setActiveWorkout] = useState<Workout | null>(null);
  const [prompt, setPrompt] = useState("");

  const handleGenerateWorkout = async () => {
    if (!prompt || isGenerating) return;
    setIsGenerating(true);
    try {
      const generated = await generateAIContent(`Create a workout plan for: ${prompt}`, "Workout");
      setWorkouts(prev => [generated, ...prev]);
      setShowGenerator(false);
      setPrompt("");
      toast.success("AI generated a personalized workout for you!");
    } catch (error) {
      console.error(error);
      toast.error("AI couldn't generate workout right now.");
    } finally {
      setIsGenerating(false);
    }
  };

  const startWorkout = (w: Workout) => {
    setActiveWorkout(w);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    toast.info(`Session started: ${w.title}`);
  };

  if (activeWorkout) {
    return (
      <div className="p-8 pb-32 max-w-4xl mx-auto space-y-10">
         <header className="flex items-center justify-between">
            <button 
              onClick={() => setActiveWorkout(null)}
              className="text-sm font-bold text-gray-400 hover:text-indigo-600 transition-colors uppercase tracking-widest flex items-center gap-2"
            >
               <X className="w-4 h-4" /> Cancel Session
            </button>
            <div className="flex items-center gap-2">
               <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
               <span className="text-[10px] font-black text-gray-900 uppercase tracking-widest">Live Session Active</span>
            </div>
         </header>
         <WorkoutTracker 
           workout={activeWorkout} 
           onComplete={(elapsed, cals) => {
              toast.success(`Workout complete! You burned ${cals} kcal in ${Math.floor(elapsed/60)} minutes.`);
              setWorkouts(prev => prev.map(w => w.title === activeWorkout.title ? { ...w, completed: true } : w));
              setActiveWorkout(null);
           }} 
         />
      </div>
    );
  }

  return (
    <div className="p-8 pb-32 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
        <div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight mb-2">Fitness Core</h2>
          <p className="text-gray-500 font-medium">Track your physical transformation with AI insights.</p>
        </div>
        <div className="flex gap-4">
           <button 
             onClick={() => setShowGenerator(true)}
             className="flex items-center gap-2 px-8 py-4 bg-indigo-600 text-white rounded-[24px] font-black text-sm hover:bg-indigo-700 shadow-xl shadow-indigo-900/10 transition-all active:scale-95"
           >
             <Wand2 className="w-4 h-4" /> AI Personalized Generator
           </button>
        </div>
      </header>

      <Tabs defaultValue="training" className="space-y-12">
         <TabsList className="bg-white border border-gray-100 p-1 rounded-3xl h-auto flex flex-wrap sm:flex-nowrap gap-1">
            <TabsTrigger value="training" className="flex-1 rounded-[20px] py-4 data-[state=active]:bg-indigo-600 data-[state=active]:text-white font-black text-xs uppercase tracking-widest">
               Training Path
            </TabsTrigger>
            <TabsTrigger value="nutrition" className="flex-1 rounded-[20px] py-4 data-[state=active]:bg-indigo-600 data-[state=active]:text-white font-black text-xs uppercase tracking-widest">
               Nutrition & Fuel
            </TabsTrigger>
            <TabsTrigger value="challenges" className="flex-1 rounded-[20px] py-4 data-[state=active]:bg-indigo-600 data-[state=active]:text-white font-black text-xs uppercase tracking-widest">
               Community Challenges
            </TabsTrigger>
         </TabsList>

         <TabsContent value="training" className="animate-in fade-in transition-all duration-300">
            <div className="space-y-8">
               <h3 className="text-xl font-black text-gray-900 uppercase tracking-widest border-b border-gray-50 pb-4">Personal Plans</h3>
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {workouts.map((workout, idx) => (
                    <WorkoutCard key={idx} workout={workout} onStart={() => startWorkout(workout)} />
                  ))}
               </div>
            </div>
         </TabsContent>

         <TabsContent value="nutrition" className="animate-in fade-in transition-all duration-300">
            <NutritionTracker />
         </TabsContent>

         <TabsContent value="challenges" className="animate-in fade-in transition-all duration-300">
            <ChallengesPanel />
         </TabsContent>
      </Tabs>

      <section className="mt-16 pt-16 border-t border-gray-100">
         <h3 className="text-2xl font-black text-gray-900 uppercase tracking-widest mb-10 text-center text-[min(2vw,text-2xl)]">AI Strategic Recommendations</h3>
         <RecommendationsPanel onStartWorkout={startWorkout} />
      </section>

      <AnimatePresence>
        {showGenerator && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowGenerator(false)}
              className="absolute inset-0 bg-white/80 backdrop-blur-xl"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white border border-gray-100 rounded-[50px] p-12 overflow-hidden shadow-2xl"
            >
              <button 
                onClick={() => setShowGenerator(false)}
                className="absolute top-8 right-8 p-3 text-gray-400 hover:text-indigo-600 rounded-full hover:bg-indigo-50 transition-all"
              >
                <X className="w-8 h-8" />
              </button>
              
              <div className="flex flex-col items-center text-center gap-10">
                <div className="w-24 h-24 bg-indigo-50 text-indigo-600 rounded-[35px] flex items-center justify-center shadow-lg shadow-indigo-900/5">
                  <Sparkles className="w-12 h-12" />
                </div>
                <div>
                  <h3 className="text-4xl font-black text-gray-900 tracking-tight mb-4">AI Workout Architect</h3>
                  <p className="text-gray-500 font-medium max-w-md">Describe your fitness profile and goals. I'll design a scientifically backed routine for you.</p>
                </div>
                
                <div className="w-full relative">
                  <textarea 
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder='e.g., "Beginner HIIT workout for 20 minutes focusing on heart health and fat loss."'
                    rows={4}
                    className="w-full bg-gray-50 border border-gray-100 rounded-[32px] p-8 text-base font-bold text-gray-900 focus:outline-none focus:ring-4 focus:ring-indigo-100 transition-all resize-none shadow-inner"
                  />
                </div>
                
                <button 
                  onClick={handleGenerateWorkout}
                  disabled={!prompt || isGenerating}
                  className="w-full h-20 bg-indigo-600 text-white rounded-[32px] font-black text-lg shadow-2xl shadow-indigo-900/20 hover:bg-indigo-700 disabled:opacity-50 flex items-center justify-center gap-4 transition-all active:scale-95"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-6 h-6 animate-spin" />
                      Architecting your session...
                    </>
                  ) : (
                      <>
                        <Plus className="w-6 h-6" />
                        Generate Custom Plan
                      </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function WorkoutCard({ workout, onStart }: { workout: Workout, onStart: () => void }) {
  const colors = {
    hiit: "bg-orange-50 text-orange-600 border-orange-100",
    strength: "bg-blue-50 text-blue-600 border-blue-100",
    cardio: "bg-pink-50 text-pink-600 border-pink-100",
    yoga: "bg-emerald-50 text-emerald-600 border-emerald-100",
    flexibility: "bg-purple-50 text-purple-600 border-purple-100",
    custom: "bg-gray-50 text-gray-600 border-gray-100"
  };

  const type = (workout.type || 'custom') as keyof typeof colors;

  return (
    <div className="bg-white border-2 border-gray-50 rounded-[40px] p-10 hover:shadow-2xl hover:border-indigo-100 transition-all group flex flex-col h-full shadow-sm relative overflow-hidden">
      <div className="flex items-start justify-between mb-8">
        <div className={cn("px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest border", colors[type])}>
          {workout.type}
        </div>
        {workout.completed && (
          <div className="bg-green-500 text-white p-2 rounded-2xl shadow-lg animate-in zoom-in-50 duration-500">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        )}
      </div>
      
      <div className="flex-1">
        <h4 className="text-2xl font-black text-gray-900 mb-4 leading-tight">{workout.title}</h4>
        <p className="text-xs text-gray-400 font-medium leading-relaxed italic mb-8">{workout.description}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 pt-10 border-t border-gray-50 mb-10">
         <div className="p-4 bg-gray-50 rounded-2xl">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Time</p>
            <p className="text-lg font-black text-gray-900">{workout.duration_minutes}m</p>
         </div>
         <div className="p-4 bg-gray-50 rounded-2xl">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Cals</p>
            <p className="text-lg font-black text-gray-900">{workout.calories_burned}</p>
         </div>
      </div>

      <button 
        onClick={onStart}
        className="w-full h-16 bg-gray-900 text-white rounded-3xl font-black text-sm hover:bg-gray-800 transition-all flex items-center justify-center gap-3 active:scale-95 shadow-xl shadow-gray-900/10"
      >
        <Plus className="w-6 h-6" /> Start Implementation
      </button>

      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full blur-[100px] opacity-0 group-hover:opacity-40 transition-opacity"></div>
    </div>
  );
}
