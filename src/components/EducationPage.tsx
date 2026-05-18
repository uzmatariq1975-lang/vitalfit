import { BookOpen, GraduationCap, Calendar, BrainCircuit, ArrowLeft, CheckCircle2, Play, Sparkles, Loader2 } from "lucide-react";
import AIAssistant from "./AIAssistant";
import { motion, AnimatePresence } from "motion/react";
import SubjectQuiz from "./widgets/SubjectQuiz";
import StudyPlanner from "./widgets/StudyPlanner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { COURSES as STATIC_COURSES } from "../data/courses";
import { useState } from "react";
import { cn } from "../lib/utils";
import { Course, Lesson } from "../types";
import { fetchCourseContent } from "../services/educationService";
import { toast } from "sonner";

export default function EducationPage() {
  const [courses, setCourses] = useState<Course[]>(STATIC_COURSES);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateAI = async (title: string) => {
    setIsGenerating(true);
    try {
      const generated = await fetchCourseContent(title);
      setCourses(prev => prev.map(c => c.title === title ? { ...c, ...generated } : c));
      setSelectedCourse(prev => prev && prev.title === title ? { ...prev, ...generated } : prev);
      toast.success("AI significantly enhanced your curriculum!");
    } catch (error) {
      console.error(error);
      toast.error("AI was unable to generate content right now.");
    } finally {
      setIsGenerating(false);
    }
  };

  if (selectedLesson && selectedCourse) {
    return (
      <div className="p-8 pb-32 max-w-4xl mx-auto space-y-8">
        <button 
          onClick={() => setSelectedLesson(null)}
          className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-indigo-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Course
        </button>
        <div className="bg-white border border-gray-100 rounded-[40px] p-10 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
             <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center font-black">
                {selectedCourse.lessons.indexOf(selectedLesson) + 1}
             </div>
             <div>
                <h2 className="text-2xl font-black text-gray-900">{selectedLesson.title}</h2>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{selectedCourse.title}</p>
             </div>
          </div>
          <div className="prose prose-indigo max-w-none">
            <p className="text-gray-600 leading-relaxed text-lg">
              {selectedLesson.content}
            </p>
          </div>
          <div className="mt-12 flex justify-between items-center pt-8 border-t border-gray-50">
             <button 
               onClick={() => setSelectedLesson(null)}
               className="px-8 py-4 bg-gray-100 text-gray-600 rounded-2xl font-bold hover:bg-gray-200 transition-all"
             >
               Return to List
             </button>
             <button 
               className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 shadow-xl shadow-indigo-900/10 transition-all active:scale-95"
               onClick={() => {
                 // In a real app, we'd mark it completed in the DB
                 setSelectedLesson(null);
               }}
             >
               Mark as Completed
             </button>
          </div>
        </div>
      </div>
    );
  }

  if (selectedCourse) {
    return (
      <div className="p-8 pb-32 max-w-5xl mx-auto space-y-10">
        <button 
          onClick={() => setSelectedCourse(null)}
          className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-indigo-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Curriculum
        </button>
        
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-indigo-100 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest">{selectedCourse.category}</span>
              <button 
                onClick={() => handleGenerateAI(selectedCourse.title)}
                disabled={isGenerating}
                className="flex items-center gap-1.5 text-[10px] font-bold text-indigo-600 hover:text-indigo-700 disabled:opacity-50 transition-colors uppercase tracking-widest"
              >
                {isGenerating ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                Enrich with AI
              </button>
            </div>
            <h2 className="text-4xl font-black text-gray-900 tracking-tight">{selectedCourse.title}</h2>
            <p className="text-gray-500 max-w-xl">{selectedCourse.description}</p>
          </div>
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm min-w-[200px]">
             <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Overall Progress</p>
             <p className="text-2xl font-black text-indigo-600 mb-2">{selectedCourse.progress}%</p>
             <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-600 transition-all duration-1000" style={{ width: `${selectedCourse.progress}%` }}></div>
             </div>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-4">
          <h3 className="text-xl font-bold text-gray-900 mb-2">Lesson Path</h3>
          {selectedCourse.lessons.map((lesson, idx) => (
            <div 
              key={idx}
              onClick={() => setSelectedLesson(lesson)}
              className="bg-white border border-gray-100 rounded-3xl p-6 flex items-center gap-6 hover:shadow-md hover:border-indigo-100 transition-all cursor-pointer group"
            >
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center font-black transition-all group-hover:scale-110",
                lesson.completed ? "bg-green-100 text-green-600" : "bg-gray-50 text-gray-400"
              )}>
                {lesson.completed ? <CheckCircle2 className="w-6 h-6" /> : idx + 1}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-900">{lesson.title}</h4>
                <p className="text-xs text-gray-400 font-medium italic">Click to start reading...</p>
              </div>
              <button className="p-3 bg-gray-50 text-gray-400 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <Play className="w-4 h-4 fill-current" />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 pb-32 max-w-7xl mx-auto">
      <header className="mb-10">
        <h2 className="text-3xl font-black text-gray-900 tracking-tight mb-2">Education Core</h2>
        <p className="text-gray-500">Master your mind and body with AI-powered learning.</p>
      </header>

      <div className="flex flex-col lg:flex-row gap-10">
        
        <div className="flex-1">
          <Tabs defaultValue="courses" className="space-y-8">
            <TabsList className="bg-white border border-gray-100 p-1 rounded-2xl h-auto flex flex-wrap sm:flex-nowrap gap-1">
              <TabsTrigger value="courses" className="flex-1 rounded-xl py-3 data-[state=active]:bg-indigo-600 data-[state=active]:text-white font-bold text-xs gap-2">
                <BookOpen className="w-4 h-4" /> Courses
              </TabsTrigger>
              <TabsTrigger value="planner" className="flex-1 rounded-xl py-3 data-[state=active]:bg-indigo-600 data-[state=active]:text-white font-bold text-xs gap-2">
                <Calendar className="w-4 h-4" /> Study Planner
              </TabsTrigger>
              <TabsTrigger value="quiz" className="flex-1 rounded-xl py-3 data-[state=active]:bg-indigo-600 data-[state=active]:text-white font-bold text-xs gap-2">
                <BrainCircuit className="w-4 h-4" /> Knowledge Quiz
              </TabsTrigger>
            </TabsList>

            <TabsContent value="courses">
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                 {courses.map((course) => (
                   <CourseCard key={course.id} course={course} onClick={() => setSelectedCourse(course)} />
                 ))}
               </div>
            </TabsContent>

            <TabsContent value="planner">
              <StudyPlanner />
            </TabsContent>

            <TabsContent value="quiz">
              <SubjectQuiz />
            </TabsContent>
          </Tabs>
        </div>

        <aside className="w-full lg:w-96 space-y-8">
          <AIAssistant />
          
          <div className="bg-indigo-600 rounded-[40px] p-8 text-white relative overflow-hidden group shadow-xl shadow-indigo-900/10">
            <div className="relative z-10">
              <div className="w-12 h-12 bg-white/20 rounded-2xl backdrop-blur-md flex items-center justify-center mb-6">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">Learning Streak</h3>
              <p className="text-indigo-100 text-sm mb-6">You've been active for 14 days straight. Great job!</p>
              <div className="flex items-center gap-2">
                 {[1,2,3,4,5,6,7].map(i => (
                    <div key={i} className={`w-2 h-2 rounded-full ${i <= 5 ? 'bg-white' : 'bg-white/20'}`}></div>
                 ))}
              </div>
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
}

function CourseCard({ course, onClick }: { course: Course, onClick: () => void }) {
  return (
    <div 
      onClick={onClick}
      className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all group cursor-pointer"
    >
      <div className="relative h-40">
        <img src={course.image_url || "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=300&h=200"} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-bold text-gray-900 uppercase tracking-wider">{course.category}</span>
        </div>
      </div>
      <div className="p-6">
        <h4 className="font-bold text-gray-900 mb-2 truncate text-lg">{course.title}</h4>
        <p className="text-xs text-gray-500 line-clamp-2 mb-4 h-8">{course.description}</p>
        <div className="space-y-2 mb-6">
          <div className="flex items-center justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest">
            <span>Progress</span>
            <span className="text-indigo-600">{course.progress}%</span>
          </div>
          <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-indigo-500 transition-all duration-1000" 
              style={{ width: `${course.progress}%` }}
            ></div>
          </div>
        </div>
        <button className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold text-xs hover:bg-gray-800 transition-all active:scale-95 flex items-center justify-center gap-2">
          {course.progress === 100 ? "Review Course" : "Continue Learning"} <Play className="w-3 h-3 fill-current" />
        </button>
      </div>
    </div>
  );
}

