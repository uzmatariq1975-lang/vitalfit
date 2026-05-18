import { Search, Bell, Menu, LogOut, User, Loader2, ArrowRight } from "lucide-react";
import { useAuth } from "../lib/AuthContext";
import { useState, useEffect, useRef } from "react";
import { cn } from "../lib/utils";
import NotificationOverlay from "./NotificationOverlay";
import { Link } from "react-router-dom";

interface SearchResult {
  title: string;
  description: string;
  type: string;
  url: string;
  relevance_score: number;
}

export default function Header() {
  const { user, logout } = useAuth();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  
  const firstName = (user?.full_name || "User").split(" ")[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchResults(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (searchQuery.length > 2) {
        setIsSearching(true);
        setShowSearchResults(true);
        try {
          const response = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`);
          const data = await response.json();
          setSearchResults(data.results || []);
        } catch (error) {
          console.error("Search failed:", error);
        } finally {
          setIsSearching(false);
        }
      } else {
        setSearchResults([]);
        setShowSearchResults(false);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-24 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-12 sticky top-0 z-40 transition-all">
      <div className="flex items-center gap-6">
        <button className="md:hidden p-3 hover:bg-gray-100 rounded-2xl transition-all">
          <Menu className="w-6 h-6 text-gray-400" />
        </button>
        <div className="hidden sm:block">
          <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.3em] mb-1">{currentTime}</p>
          <h2 className="text-xl font-black text-gray-900 tracking-tight">Active Neural Session: {firstName}</h2>
        </div>
      </div>

      <div className="flex items-center gap-10">
        <div ref={searchRef} className="relative hidden lg:block group">
          <div className="relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300 group-focus-within:text-indigo-500 transition-colors" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => searchQuery.length > 2 && setShowSearchResults(true)}
              placeholder="Search Intelligence Layers..." 
              className="pl-16 pr-8 py-4 bg-gray-50/50 border border-transparent rounded-[24px] text-xs font-bold focus:outline-none focus:ring-4 focus:ring-indigo-100/50 focus:bg-white focus:border-gray-100 transition-all w-80 placeholder:text-gray-300"
            />
            {isSearching && (
              <Loader2 className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-500 animate-spin" />
            )}
          </div>

          {showSearchResults && (
            <div className="absolute top-full left-0 right-0 mt-4 bg-white border-2 border-gray-50 rounded-[32px] shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2">
              <div className="p-4 border-b border-gray-50 bg-gray-50/50 flex items-center justify-between">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Search Analytics</span>
                <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">{searchResults.length} Layers Found</span>
              </div>
              <div className="max-h-[400px] overflow-y-auto">
                {searchResults.length > 0 ? (
                  searchResults.map((result, idx) => (
                    <Link 
                      key={idx} 
                      to={result.url}
                      onClick={() => setShowSearchResults(false)}
                      className="flex items-center gap-4 p-6 hover:bg-indigo-50/50 transition-all group border-b border-gray-50 last:border-0"
                    >
                      <div className="w-10 h-10 bg-white border border-gray-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                        <ArrowRight className="w-4 h-4 text-indigo-400" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-0.5">
                          <p className="text-[11px] font-black text-gray-900 tracking-tight">{result.title}</p>
                          <span className="text-[8px] font-black text-indigo-400 uppercase tracking-widest bg-white border border-gray-100 px-2 py-0.5 rounded-full">{result.type}</span>
                        </div>
                        <p className="text-[9px] text-gray-400 font-medium leading-tight line-clamp-1 italic">{result.description}</p>
                      </div>
                    </Link>
                  ))
                ) : !isSearching ? (
                  <div className="p-12 text-center">
                    <p className="text-xs font-bold text-gray-400 italic">No Intelligence Layers matching "{searchQuery}"</p>
                  </div>
                ) : null}
              </div>
            </div>
          )}
        </div>
        
        <div className="flex items-center gap-6">
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-4 hover:bg-teal-50 rounded-[24px] relative group transition-all"
            >
              <Bell className="w-6 h-6 text-teal-500 group-hover:scale-110 transition-transform" />
              <span className="absolute top-4 right-4 w-5 h-5 bg-red-500 rounded-full border-4 border-white flex items-center justify-center text-[8px] font-black text-white shadow-lg shadow-red-500/20 animate-pulse">3</span>
            </button>
            {showNotifications && <NotificationOverlay onClose={() => setShowNotifications(false)} />}
          </div>
          
          <div className="relative">
            <button 
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-4 p-2 pr-6 hover:bg-gray-50 rounded-[30px] border-2 border-transparent hover:border-gray-50 transition-all group"
            >
              <div className="relative">
                 <img 
                    src={user?.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.full_name || 'User')}&background=6366f1&color=fff`} 
                    alt="User" 
                    className="w-12 h-12 rounded-[20px] border-2 border-white shadow-lg group-hover:scale-105 transition-transform object-cover"
                 />
                 <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-4 border-white rounded-full"></div>
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-black text-gray-900 uppercase tracking-tighter leading-none mb-1">{firstName}</p>
                <p className="text-[9px] text-teal-500 font-black uppercase tracking-widest italic">Lvl 15 Practitioner</p>
              </div>
            </button>

            {showProfileMenu && (
              <div className="absolute top-full right-0 mt-4 w-72 bg-white border border-gray-100 rounded-[40px] shadow-2xl p-4 animate-in fade-in slide-in-from-top-4 z-50">
                <div className="p-6 border-b border-gray-50 mb-4 bg-indigo-50/30 rounded-[32px]">
                   <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Authenticated Account</p>
                   <p className="text-sm font-black text-gray-900 leading-tight mb-1">{user?.full_name}</p>
                   <p className="text-[10px] text-gray-400 font-medium truncate italic">{user?.email}</p>
                </div>
                <div className="space-y-1">
                   <HeaderMenuItem 
                     icon={User} 
                     label="View Identity" 
                     onClick={() => (window.location.href = "/profile")} 
                   />
                   <HeaderMenuItem 
                     icon={LogOut} 
                     label="Disconnect" 
                     onClick={() => logout()} 
                     color="text-red-500"
                     hoverBg="hover:bg-red-50"
                   />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

function HeaderMenuItem({ icon: Icon, label, onClick, color = "text-gray-500", hoverBg = "hover:bg-indigo-50" }: { icon: any, label: string, onClick: () => void, color?: string, hoverBg?: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn("w-full flex items-center gap-4 px-6 py-4 text-[10px] font-black uppercase tracking-widest rounded-[24px] transition-all", color, hoverBg, hoverBg.includes('red') ? '' : 'hover:text-indigo-600')}
    >
      <Icon className="w-4 h-4" /> {label}
    </button>
  );
}

