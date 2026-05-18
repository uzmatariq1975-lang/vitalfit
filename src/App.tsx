import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import FitnessPage from "./components/FitnessPage";
import EducationPage from "./components/EducationPage";
import ActivityPage from "./components/ActivityPage";
import ProfilePage from "./components/ProfilePage";
import CalendarPage from "./components/CalendarPage";
import SettingsPage from "./components/SettingsPage";
import AuthPage from "./components/AuthPage";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider, useAuth } from "./lib/AuthContext";
import { Loader2 } from "lucide-react";

function AppContent() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <div className="flex flex-col items-center gap-6">
           <div className="w-20 h-20 bg-indigo-50 rounded-[30px] flex items-center justify-center">
              <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />
           </div>
           <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.5em] animate-pulse">Initializing Neural Link...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthPage />;
  }

  return (
    <Router>
      <div className="min-h-screen bg-[#F8FAFC] flex">
        <Sidebar />
        <div className="flex-1 md:ml-64 flex flex-col">
          <Header />
          <main className="flex-1 overflow-x-hidden">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/fitness" element={<FitnessPage />} />
              <Route path="/education" element={<EducationPage />} />
              <Route path="/activity" element={<ActivityPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/calendar" element={<CalendarPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/community" element={<Navigate to="/" />} />
              <Route path="/messages" element={<Navigate to="/" />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
        </div>
      </div>
      <Toaster />
    </Router>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

