import { Search, BookOpen, GraduationCap, Laptop, Brain } from "lucide-react";
import FitnessFeatureGrid from "./widgets/FitnessFeatureGrid";
import EducationFeatureGrid from "./widgets/EducationFeatureGrid";
import StudyPlanner from "./widgets/StudyPlanner";
import { COURSES } from "../data/courses";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="bg-[#F3F4F6] min-h-screen">
      <div className="max-w-7xl mx-auto p-12 space-y-24">
        {/* Main Header */}
        <header className="text-center">
          <h1 className="text-6xl font-black tracking-tighter">
            <span className="text-green-600">Your </span>
            <span className="text-green-700 italic">Fitness App</span>
          </h1>
        </header>

        {/* Fitness Section */}
        <section className="space-y-12">
          <div className="flex items-center gap-4">
             <div className="h-10 w-3 bg-purple-500 rounded-full" />
             <h2 className="text-4xl font-black text-gray-900 tracking-tight italic uppercase">Fitness <span className="text-purple-500">App</span></h2>
          </div>
          <FitnessFeatureGrid />
        </section>

        {/* Education Section */}
        <section className="space-y-12">
          <div className="flex flex-col gap-2">
             <h2 className="text-4xl font-black tracking-tight uppercase">
                <span className="text-green-600">EDUCATION </span>
                <span className="text-green-700 italic">ECOSYSTEM</span>
             </h2>
             <h3 className="text-2xl font-black text-purple-600 italic tracking-wide">Smart Educational Features</h3>
          </div>
          <EducationFeatureGrid />
        </section>

        {/* Active Courses Section */}
        <section className="space-y-12">
           <div className="flex items-center gap-4">
              <div className="h-10 w-3 bg-purple-500 rounded-full" />
              <h2 className="text-4xl font-black text-purple-600 tracking-tight italic uppercase">Active <span className="text-gray-900 not-italic">Courses</span></h2>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {COURSES.map((course) => (
                <Link to={`/education`} key={course.id}>
                  <motion.div 
                    whileHover={{ y: -8, scale: 1.01 }}
                    className="bg-white border-2 border-gray-50 rounded-[60px] overflow-hidden shadow-sm hover:shadow-2xl transition-all group"
                  >
                    <div className="p-12 space-y-8">
                       <div className="flex items-center justify-between">
                          <h4 className="text-3xl font-black text-gray-900 tracking-tight leading-tight max-w-[70%] italic">{course.title}</h4>
                          <span className="px-6 py-2 bg-purple-50 text-purple-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-purple-100 italic">
                             {course.title.toUpperCase() === 'AICT COURSE' ? 'AICT COURSE' : course.category.toUpperCase()}
                          </span>
                       </div>
                       
                       <div className="aspect-[16/9] w-full bg-gray-50 rounded-[40px] overflow-hidden relative border-2 border-gray-50">
                          <img 
                            src={course.image_url} 
                            alt={course.title} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                          />
                          <div className="absolute inset-x-8 bottom-8 flex items-center justify-between bg-white/90 backdrop-blur px-8 py-6 rounded-3xl border border-white/50 shadow-xl">
                             <div className="flex-1 space-y-2">
                                <div className="flex justify-between text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                   <span>Optimization Level</span>
                                   <span>0%</span>
                                </div>
                                <div className="h-1.5 w-full bg-gray-100 rounded-full">
                                   <div className="h-full bg-green-500 w-0 rounded-full" />
                                </div>
                             </div>
                             <div className="ml-8 w-12 h-12 bg-purple-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/20">
                                <BookOpen className="w-6 h-6" />
                             </div>
                          </div>
                       </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
           </div>
        </section>

        {/* Study Schedule Section */}
        <section className="bg-white border-2 border-gray-50 rounded-[80px] p-20 shadow-2xl shadow-gray-200/50">
           <StudyPlanner />
        </section>

        {/* Motivation and Insights Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="bg-indigo-600 rounded-[60px] p-16 text-white relative overflow-hidden group shadow-2xl shadow-indigo-900/20"
           >
              <div className="relative z-10 flex flex-col h-full justify-between">
                 <div>
                    <div className="flex items-center gap-3 mb-8">
                       <Brain className="w-8 h-8 text-teal-300" />
                       <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-200">Neural Motivation Deck</h4>
                    </div>
                    <blockquote className="text-3xl font-black italic tracking-tight leading-tight mb-8">
                       "Take care of your body. It's the only place you have to live."
                    </blockquote>
                 </div>
                 <div className="flex items-center gap-4">
                    <div className="h-0.5 w-12 bg-teal-400" />
                    <p className="text-xs font-black uppercase tracking-widest text-indigo-100 italic">— Jim Rohn</p>
                 </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-indigo-500 rounded-full blur-[80px] opacity-40 group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute bottom-[-10%] left-[-10%] w-48 h-48 bg-teal-50 rounded-full blur-[80px] opacity-20" />
           </motion.div>

           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="bg-white border-2 border-gray-50 rounded-[60px] p-16 relative overflow-hidden group shadow-sm hover:shadow-2xl transition-all"
           >
              <div className="relative z-10">
                 <div className="flex items-center gap-3 mb-8">
                    <Laptop className="w-8 h-8 text-purple-600" />
                    <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">Insights & Learning Tips</h4>
                 </div>
                 <div className="space-y-6">
                    <div className="flex gap-6 items-start">
                       <div className="w-2 h-2 bg-purple-500 rounded-full mt-2" />
                       <p className="text-sm font-bold text-gray-700 leading-relaxed italic">Optimize your study blocks with 50-minute neural syncs followed by 10-minute kinetic recovery.</p>
                    </div>
                    <div className="flex gap-6 items-start">
                       <div className="w-2 h-2 bg-teal-500 rounded-full mt-2" />
                       <p className="text-sm font-bold text-gray-700 leading-relaxed italic">Stay hydrated! A 2% drop in hydration levels can lead to a significant decline in cognitive performance.</p>
                    </div>
                 </div>
              </div>
              <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-purple-50 rounded-full blur-[80px] opacity-100 group-hover:scale-110 transition-transform duration-700" />
           </motion.div>
        </section>

        <footer className="text-center pt-20 border-t border-gray-200">
           <p className="text-[10px] font-black text-gray-300 uppercase tracking-[1em] mb-1">VITAL FITEDU</p>
           <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest italic">Personal Intelligence & Optimization Ecosystem</p>
        </footer>
      </div>
    </div>
  );
}
