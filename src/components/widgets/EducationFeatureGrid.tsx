import { BookOpen, Layout, Sparkles, Calendar, Award, Activity, Users, Cloud } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

const CONTAINER_VARIANTS = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};

const ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 }
};

const educationFeatures = [
  { icon: BookOpen, title: "Course Management", path: "/education" },
  { icon: Layout, title: "Quiz & Assessments", path: "/education" },
  { icon: Sparkles, title: "AI Study Assistant", path: "/education" },
  { icon: Calendar, title: "Study Planner", path: "/calendar" },
  { icon: Activity, title: "Performance Analytics", path: "/activity" },
  { icon: Users, title: "Student Support", path: "/education" },
];

export default function EducationFeatureGrid() {
  return (
    <section>
      <motion.div 
        variants={CONTAINER_VARIANTS}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {educationFeatures.map((f, i) => (
          <Link key={i} to={f.path}>
            <motion.div 
              variants={ITEM_VARIANTS}
              whileHover={{ y: -4, scale: 1.02 }}
              className="bg-white border-2 border-gray-50 rounded-[40px] p-8 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all flex items-center gap-6 h-full group"
            >
              <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-[24px] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-md shadow-indigo-100/50">
                <f.icon className="w-7 h-7" />
              </div>
              <div>
                <h4 className="font-black text-gray-900 text-xs uppercase tracking-widest leading-tight">{f.title}</h4>
              </div>
            </motion.div>
          </Link>
        ))}
      </motion.div>
    </section>
  );
}
