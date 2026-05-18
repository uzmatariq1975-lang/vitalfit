import { Home, Dumbbell, GraduationCap, BarChart2, Users, Calendar, MessageSquare, User, Settings, LogOut } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "../lib/utils";
import { useAuth } from "../lib/AuthContext";

export default function Sidebar() {
  const location = useLocation();
  const { user, logout } = useAuth();

  const profile = user?.profile || {
    display_name: user?.full_name || "User",
    level: 1,
    xp: 0,
    xp_max: 1000
  };

  const navItems = [
    { name: "Home", icon: Home, path: "/" },
    { name: "Fitness", icon: Dumbbell, path: "/fitness" },
    { name: "Education", icon: GraduationCap, path: "/education" },
    { name: "Activity", icon: BarChart2, path: "/activity" },
    { name: "Calendar", icon: Calendar, path: "/calendar" },
    { name: "Profile", icon: User, path: "/profile" },
    { name: "Settings", icon: Settings, path: "/settings" },
  ];

  return (
    <div className="w-64 h-screen bg-[#1E1B4B] text-white flex flex-col fixed left-0 top-0 overflow-y-auto hidden md:flex">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center">
            <Dumbbell className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight">Vital FitEdu</h1>
          <p className="text-[10px] text-indigo-300 uppercase tracking-widest font-semibold">Fitness & Education</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/20" 
                  : "text-indigo-200 hover:bg-white/10 hover:text-white"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-indigo-400 group-hover:text-white")} />
              <span className="font-medium text-sm">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-6 bg-white/5 mx-4 mb-6 rounded-3xl">
        <div className="flex items-center gap-3 mb-3">
          <img 
            src={user?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.full_name || 'User')}&background=6366f1&color=fff`} 
            alt="User" 
            className="w-10 h-10 rounded-xl border-2 border-indigo-500 object-cover"
          />
          <div className="overflow-hidden">
            <h3 className="font-bold text-xs truncate">{profile.display_name}</h3>
            <p className="text-[10px] text-indigo-300 uppercase tracking-widest font-black">Lvl {profile.level}</p>
          </div>
        </div>
        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden mb-1">
          <div 
            className="h-full bg-indigo-500 rounded-full transition-all duration-1000" 
            style={{ width: `${(profile.xp / profile.xp_max) * 100}%` }}
          ></div>
        </div>
        <p className="text-[9px] text-indigo-300 text-right opacity-60">{profile.xp} / {profile.xp_max} XP</p>
      </div>

      <button 
        onClick={() => logout()}
        className="flex items-center gap-3 px-8 py-6 text-indigo-400 hover:text-white transition-colors border-t border-white/5 group"
      >
        <LogOut className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        <span className="font-bold text-sm">Sign Out</span>
      </button>
    </div>
  );
}
