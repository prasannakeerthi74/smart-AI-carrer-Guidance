import React from "react";
import { useAuth } from "@/src/lib/AuthContext";
import { 
  User, 
  Mail, 
  MapPin, 
  Briefcase, 
  Shield, 
  Zap, 
  Settings, 
  Edit3,
  Award,
  Clock,
  ChevronRight,
  ArrowLeft
} from "lucide-react";
import { Button } from "./ui";
import { motion } from "motion/react";

export const Profile = ({ onBack }: { onBack?: () => void }) => {
  const { user } = useAuth();

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-20">
      {onBack && (
        <button 
          onClick={onBack}
          className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-slate-600 hover:text-white transition-all group mb-8"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back Propagation
        </button>
      )}
      <header className="flex flex-col md:flex-row items-center gap-8 md:gap-12 p-10 glass-panel-heavy rounded-[3rem] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        
        <div className="relative group">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-[2.5rem] border-2 border-indigo-500/30 p-1 bg-gradient-to-br from-indigo-500 to-purple-500 shadow-2xl relative z-10">
            <div className="w-full h-full rounded-[2rem] bg-slate-950 flex items-center justify-center overflow-hidden">
              <User className="w-16 h-16 text-slate-700" />
            </div>
          </div>
          <button className="absolute -bottom-2 -right-2 p-3 bg-indigo-600 rounded-2xl border border-white/20 text-white shadow-xl group-hover:scale-110 transition-transform z-20">
            <Edit3 className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 text-center md:text-left space-y-4 relative z-10">
          <div>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-2">{user?.name}</h1>
            <p className="text-indigo-400 font-bold uppercase tracking-[0.2em] text-[10px]">Neural Architect • Class of 2026</p>
          </div>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/5 text-slate-400 text-xs font-medium">
              <Mail className="w-4 h-4 text-indigo-400" /> {user?.email}
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/5 text-slate-400 text-xs font-medium">
              <MapPin className="w-4 h-4 text-emerald-400" /> Global Node
            </div>
          </div>
        </div>

        <div className="flex md:flex-col gap-3 relative z-10 w-full md:w-auto">
          <Button className="flex-1 md:w-48 h-12 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold font-black tracking-widest uppercase flex items-center justify-center gap-2">
            <Settings className="w-4 h-4" /> Config
          </Button>
          <Button className="flex-1 md:w-48 h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-xs font-bold font-black tracking-widest uppercase flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20">
             Sync Profile
          </Button>
        </div>
      </header>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Bio Section */}
          <section className="glass-panel p-8 rounded-[2.5rem] border-white/5">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-600 mb-6 flex items-center gap-3">
              <Shield className="w-4 h-4 text-indigo-400" /> Professional Vector
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed font-bold">
              Driven by the intersection of AI, automation, and interface architecture. Currently optimizing for the 2026 job market through precision learning and strategic project deployment. Focused on building high-speed neural solutions that bridge the gap between human intent and machine execution.
            </p>
          </section>

          {/* Stats Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="p-8 glass-panel rounded-[2.5rem] border-emerald-500/10 bg-emerald-500/2 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-emerald-400 mb-1">Neural Rank</p>
                <p className="text-3xl font-black text-white">Elite</p>
              </div>
              <Award className="w-10 h-10 text-emerald-500/40" />
            </div>
            <div className="p-8 glass-panel rounded-[2.5rem] border-indigo-500/10 bg-indigo-500/2 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-1">Sync Time</p>
                <p className="text-3xl font-black text-white">124h</p>
              </div>
              <Clock className="w-10 h-10 text-indigo-500/40" />
            </div>
          </div>

          {/* Achievement List */}
          <section className="glass-panel p-8 rounded-[2.5rem] border-white/5 space-y-8">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-600 flex items-center gap-3">
              <Zap className="w-4 h-4 text-amber-400" /> Milestone Archive
            </h3>
            <div className="space-y-4">
              {[
                { title: "GATE 2026 Roadmap Strategy Complete", date: "Oct 12, 2025", status: "Verified" },
                { title: "Profile Optimization Matrix V2.1", date: "Sep 28, 2025", status: "Synced" },
                { title: "Smart Mock Assessment Mastery", date: "Sep 15, 2025", status: "Elite" }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-5 bg-white/2 border border-white/5 rounded-2xl group hover:bg-white/5 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(79,70,229,0.5)]" />
                    <div>
                      <p className="text-sm font-bold text-white mb-1 group-hover:text-indigo-400 transition-colors">{item.title}</p>
                      <p className="text-[9px] font-black uppercase tracking-widest text-slate-600">{item.date}</p>
                    </div>
                  </div>
                  <span className="text-[9px] font-black uppercase tracking-widest text-slate-500 px-3 py-1 bg-white/5 rounded-lg border border-white/5">{item.status}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <section className="glass-panel p-8 rounded-[2.5rem] border-white/5">
             <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-600 mb-6">Neural Skill Set</h3>
             <div className="flex flex-wrap gap-2">
               {["React 19", "Generative AI", "TypeScript", "Node.js", "Python", "Data Structures", "System Design", "UI/UX"].map(skill => (
                 <span key={skill} className="px-3 py-1.5 bg-white/5 border border-white/5 rounded-xl text-[10px] font-bold text-slate-400 hover:text-white hover:border-indigo-500/30 transition-all cursor-default">
                   {skill}
                 </span>
               ))}
             </div>
          </section>

          <section className="glass-panel p-8 rounded-[2.5rem] border-white/5 overflow-hidden relative">
            <div className="relative z-10">
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-600 mb-6">Linked Accounts</h3>
              <div className="space-y-3">
                 {[
                   { name: "GitHub", handle: "@nexor_dev", color: "bg-slate-900" },
                   { name: "LinkedIn", handle: "Nexor Arch", color: "bg-blue-600/10" },
                   { name: "Portfolio", handle: "arch.nexor.ai", color: "bg-indigo-600/10" }
                 ].map(acc => (
                   <div key={acc.name} className="flex items-center justify-between p-4 rounded-xl bg-white/2 border border-white/5 group hover:bg-white/5 cursor-pointer transition-all">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg ${acc.color} border border-white/5 flex items-center justify-center text-[10px] font-black uppercase tracking-tighter text-white`}>
                           {acc.name[0]}
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-white">{acc.name}</p>
                          <p className="text-[9px] font-bold text-slate-500">{acc.handle}</p>
                        </div>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-700 group-hover:text-white transition-all group-hover:translate-x-1" />
                   </div>
                 ))}
              </div>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl -z-10" />
          </section>
        </div>
      </div>
    </div>
  );
};
