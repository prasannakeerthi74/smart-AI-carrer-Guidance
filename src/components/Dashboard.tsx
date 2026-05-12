import { useState } from "react";
import { 
  LayoutDashboard, 
  GraduationCap, 
  Target, 
  Heart, 
  LogOut, 
  Menu, 
  X,
  Bell,
  Search,
  User as UserIcon,
  Users
} from "lucide-react";
import { useAuth } from "@/src/lib/AuthContext";
import { Button } from "./ui";
import { JobGuidance } from "./JobGuidance";
import { ExamPrep } from "./ExamPrep";
import { PassionSupport } from "./PassionSupport";
import { Overview } from "./Overview";
import { Profile } from "./Profile";
import { motion, AnimatePresence } from "motion/react";
import { NexorLogo } from "./NexorLogo";

export const Dashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "jobs", label: "Job Guidance", icon: GraduationCap },
    { id: "exams", label: "Exam Prep", icon: Target },
    { id: "passion", label: "Passion Support", icon: Heart },
    { id: "profile", label: "My Profile", icon: UserIcon },
  ];

  const renderContent = () => {
    const handleBack = () => setActiveTab('overview');
    
    switch (activeTab) {
      case "overview": return <Overview onNavigate={setActiveTab} />;
      case "jobs": 
      case "resume": return <JobGuidance onBack={handleBack} />;
      case "exams": return <ExamPrep onBack={handleBack} />;
      case "passion": return <PassionSupport onBack={handleBack} />;
      case "profile": return <Profile onBack={handleBack} />;
      default: return <Overview onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="flex h-screen bg-[#020617] text-slate-100 font-sans relative overflow-hidden">
      {/* Mesh Gradient Backgrounds */}
      <div className="mesh-gradient-1"></div>
      <div className="mesh-gradient-2"></div>
      <div className="mesh-gradient-3"></div>

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[100]"
          />
        )}
      </AnimatePresence>

      {/* Sidebar Drawer */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.aside
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 left-0 bottom-0 w-80 bg-[#020617]/95 backdrop-blur-xl border-r border-white/5 flex flex-col gap-4 p-8 z-[110] shadow-2xl"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center">
                  <NexorLogo variant="icon" className="w-full h-full" />
                </div>
                <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">NEXOR AI</span>
              </div>
              <button 
                onClick={() => setIsSidebarOpen(false)}
                className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl text-slate-500 hover:text-white transition-all active:scale-95 shadow-lg shadow-black/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-10 flex-1 overflow-y-auto pr-2 scrollbar-hide py-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-slate-600 mb-6 font-black pl-2">Neural Modules</p>
                <nav className="space-y-3">
                  {navItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setIsSidebarOpen(false);
                      }}
                      className={`
                        w-full flex items-center gap-4 px-5 py-4 rounded-[1.5rem] transition-all duration-300 text-sm group relative overflow-hidden
                        ${activeTab === item.id 
                          ? "bg-indigo-600 text-white shadow-[0_0_20px_rgba(79,70,229,0.3)]" 
                          : "text-slate-500 hover:text-slate-200 hover:bg-white/5"}
                      `}
                    >
                      <item.icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${activeTab === item.id ? "text-white" : ""}`} />
                      <span className="font-bold tracking-wide">{item.label}</span>
                      {activeTab === item.id && (
                        <motion.div 
                          layoutId="sidebar-active-indicator"
                          className="absolute left-0 w-1.5 h-6 bg-white rounded-r-full"
                        />
                      )}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="border-t border-white/5 pt-10">
                <p className="text-[10px] uppercase tracking-[0.3em] text-slate-600 mb-6 font-black pl-2">Sync Status</p>
                <div className="space-y-8">
                  <div className="relative pt-1">
                    <div className="flex mb-3 items-center justify-between px-2">
                      <span className="text-[9px] font-black inline-block py-1 px-3 uppercase rounded-lg text-emerald-400 bg-emerald-400/5 border border-emerald-400/10 tracking-widest">Neural Sync</span>
                      <span className="text-xs font-black text-emerald-400 tracking-tighter">88.4%</span>
                    </div>
                    <div className="overflow-hidden h-2 flex rounded-full bg-slate-900 mx-1">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "88.4%" }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.4)]"
                      />
                    </div>
                  </div>
                  <div className="p-5 rounded-[2rem] bg-white/2 border border-white/5 mx-1">
                    <p className="text-[9px] text-slate-600 mb-3 font-black uppercase tracking-[0.2em]">Market Intelligence</p>
                    <p className="text-base font-black text-white tracking-tight leading-tight">Hyper-Alignment <span className="text-emerald-500">Detected</span></p>
                    <p className="text-[10px] text-indigo-400/80 font-bold mt-2 leading-relaxed">System ready for 2026 Architect performance protocols.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-auto border-t border-white/5 pt-8">
              <button 
                onClick={logout}
                className="w-full flex items-center gap-4 px-6 py-4 text-slate-600 hover:text-red-400 hover:bg-red-500/5 rounded-[1.5rem] transition-all text-[11px] font-black uppercase tracking-[0.2em]"
              >
                <LogOut className="w-5 h-5" />
                <span>Terminate Link</span>
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden z-10 relative">
        {/* Top Header */}
        <header className="h-20 bg-slate-950/20 backdrop-blur-md border-b border-white/5 px-6 sm:px-10 flex items-center justify-between z-40">
          <div className="flex items-center gap-8">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-3.5 bg-white/5 border border-white/10 rounded-2xl transition-all text-slate-400 hover:text-white hover:scale-105 active:scale-95 shadow-xl shadow-black/20"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden md:flex items-center gap-3 bg-white/2 border border-white/5 px-6 py-3 rounded-2xl w-80 focus-within:w-[450px] focus-within:border-indigo-500/40 focus-within:bg-white/5 transition-all outline-none group">
              <Search className="w-4 h-4 text-slate-700 group-focus-within:text-indigo-400 transition-colors" />
              <input type="text" placeholder="Neural Search..." className="bg-transparent border-none text-[11px] font-bold w-full focus:outline-none text-slate-400 placeholder:text-slate-800" />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-xs font-black text-white tracking-tight">{user?.name}</span>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-[9px] text-emerald-400/80 font-black uppercase tracking-widest leading-none">Link Active</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-600 hover:text-indigo-400 hover:border-indigo-500/30 transition-all shadow-lg active:scale-95">
                <Bell className="w-5 h-5" />
                <span className="absolute top-3.5 right-3.5 w-2 h-2 bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(79,70,229,0.8)] border border-slate-900"></span>
              </button>
              <div 
                onClick={() => setActiveTab('profile')}
                className="w-12 h-12 rounded-2xl border border-white/10 p-0.5 bg-gradient-to-br from-indigo-500/40 to-purple-500/40 shadow-xl group cursor-pointer hover:scale-105 transition-transform active:scale-95"
              >
                <div className="w-full h-full rounded-[0.85rem] bg-[#020617] flex items-center justify-center text-slate-500 group-hover:text-white transition-colors">
                  <UserIcon className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 sm:p-10 scroll-smooth hide-scrollbar bg-slate-950/10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Status Bar */}
        <footer className="h-12 bg-slate-950/60 backdrop-blur-md border-t border-white/5 flex items-center justify-between px-10 text-[9px] text-slate-700 font-extrabold uppercase tracking-[0.3em]">
          <div className="flex gap-10">
            <span className="text-slate-600">NEXOR CORE <span className="text-indigo-500/40 italic ml-2">ARCH_4.2.0</span></span>
            <span className="flex items-center gap-3"><div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div> NEURAL STREAM: OPTIMIZED</span>
          </div>
          <div className="flex gap-8">
            <span>© 2026 ARCHITECTS</span>
            <span className="text-indigo-400/30">AES-256 ENCRYPTED</span>
          </div>
        </footer>
      </main>
    </div>
  );
};
