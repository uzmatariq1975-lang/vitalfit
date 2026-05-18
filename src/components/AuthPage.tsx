import React, { useState } from "react";
import { LogIn, Mail, Lock, Shield, Loader2, RefreshCw } from "lucide-react";
import { useAuth } from "../lib/AuthContext";
import { motion } from "motion/react";

export default function AuthPage() {
  const { signInWithGoogle } = useAuth();
  const [isSyncing, setIsSyncing] = useState(false);

  const handleLogin = async () => {
    setIsSyncing(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-teal-50 rounded-full blur-[120px] opacity-60" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-indigo-50 rounded-full blur-[120px] opacity-60" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white border border-gray-100 rounded-[48px] p-12 shadow-2xl shadow-indigo-900/5 relative z-10 text-center"
      >
        <div className="w-20 h-20 bg-gradient-to-br from-teal-400 to-teal-600 rounded-[28px] flex items-center justify-center mx-auto mb-8 shadow-xl shadow-teal-500/20">
          <LogIn className="w-10 h-10 text-white" />
        </div>

        <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-2 uppercase italic">Access Portal</h1>
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-12">Vital FitEdu Authentication Protocol</p>

        <div className="space-y-6 mb-10">
          <div className="relative group">
            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-teal-500 transition-colors">
              <Mail className="w-5 h-5" />
            </div>
            <input 
              type="text" 
              placeholder="Email Address" 
              disabled
              className="w-full h-16 bg-gray-50 border border-gray-100 rounded-3xl pl-16 pr-12 text-sm font-bold text-gray-400 placeholder:text-gray-300 cursor-not-allowed" 
            />
            <div className="absolute right-6 top-1/2 -translate-y-1/2">
              <Loader2 className="w-4 h-4 text-gray-200 animate-spin" />
            </div>
          </div>

          <div className="relative group">
            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-teal-500 transition-colors">
              <Lock className="w-5 h-5" />
            </div>
            <input 
              type="password" 
              placeholder="System Password" 
              disabled
              className="w-full h-16 bg-gray-50 border border-gray-100 rounded-3xl pl-16 pr-12 text-sm font-bold text-gray-400 placeholder:text-gray-300 cursor-not-allowed" 
            />
            <div className="absolute right-6 top-1/2 -translate-y-1/2">
              <Loader2 className="w-4 h-4 text-gray-200 animate-spin" />
            </div>
          </div>
        </div>

        <button 
          onClick={handleLogin}
          disabled={isSyncing}
          className="w-full h-18 bg-teal-500 text-white rounded-[28px] font-black text-sm uppercase tracking-widest shadow-xl shadow-teal-500/20 hover:bg-teal-600 active:scale-95 transition-all flex items-center justify-center gap-4 mb-6"
        >
          {isSyncing ? (
            <>
              <RefreshCw className="w-5 h-5 animate-spin" />
              Synchronizing...
            </>
          ) : (
            <>
              <RefreshCw className="w-5 h-5" />
              Initialize Portal Login
            </>
          )}
        </button>

        <button className="text-[10px] font-black text-gray-300 uppercase tracking-widest hover:text-teal-500 transition-colors mb-12">
          Forgot Password?
        </button>

        <div className="flex items-center gap-4 mb-8">
          <div className="h-px flex-1 bg-gray-50" />
          <span className="text-[10px] font-black text-gray-200 uppercase tracking-widest italic">Secure Social Auth</span>
          <div className="h-px flex-1 bg-gray-50" />
        </div>

        <div className="flex justify-center gap-6 opacity-30 grayscale pointer-events-none">
          <div className="w-12 h-12 bg-white border border-gray-100 rounded-2xl flex items-center justify-center">
            <span className="text-xl font-black text-gray-900">G</span>
          </div>
          <div className="w-12 h-12 bg-white border border-gray-100 rounded-2xl flex items-center justify-center">
            <span className="text-xl font-black text-gray-900">FB</span>
          </div>
        </div>
      </motion.div>

      <footer className="mt-12 text-[10px] font-black text-gray-300 uppercase tracking-widest flex items-center gap-2 relative z-10">
        <Shield className="w-3 h-3" /> Encrypted System Access Only
      </footer>
    </div>
  );
}
