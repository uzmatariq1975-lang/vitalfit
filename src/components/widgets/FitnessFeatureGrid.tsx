import { UserPlus, Activity, Users, Flame, PieChart, Award, Apple, Trophy, Bell, WifiOff, CreditCard, PlayCircle } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";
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

const fitnessFeatures = [
  { icon: UserPlus, title: "User Registration", color: "bg-purple-100 text-purple-600", path: "/profile" },
  { icon: Activity, title: "Activity Tracking", color: "bg-purple-100 text-purple-600", path: "/activity" },
  { icon: Flame, title: "Workout Plans", color: "bg-amber-100 text-amber-600", path: "/fitness" },
  { icon: PieChart, title: "Progress Tracking", color: "bg-emerald-100 text-emerald-600", path: "/activity" },
  { icon: Award, title: "Custom Recommendations", color: "bg-purple-100 text-purple-600", path: "/fitness" },
];

export default function FitnessFeatureGrid() {
  return (
    <section>
      <motion.div 
        variants={CONTAINER_VARIANTS}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6"
      >
        {fitnessFeatures.map((f, i) => (
          <Link key={i} to={f.path}>
            <motion.div 
              variants={ITEM_VARIANTS}
              whileHover={{ y: -4, scale: 1.02 }}
              className="bg-white border-2 border-gray-50 rounded-[40px] p-8 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all group flex flex-col items-center text-center gap-4 h-full"
            >
              <div className={cn("w-20 h-20 rounded-[28px] flex items-center justify-center transition-transform group-hover:scale-110 shadow-lg shadow-gray-200", f.color)}>
                <f.icon className="w-8 h-8" />
              </div>
              <h4 className="font-black text-gray-900 text-[10px] uppercase tracking-widest leading-tight">{f.title}</h4>
            </motion.div>
          </Link>
        ))}
      </motion.div>
    </section>
  );
}
