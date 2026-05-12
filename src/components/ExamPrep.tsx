import React, { useState } from "react";
import { Button, Card, Input } from "./ui";
import { 
  Target, 
  Loader2, 
  Calendar, 
  Map, 
  CheckCircle2, 
  Lightbulb, 
  BookOpen, 
  Video, 
  FileCheck, 
  Search, 
  X, 
  Clock, 
  Activity, 
  Bookmark, 
  Notebook,
  Play,
  ClipboardList,
  ArrowRight,
  ArrowLeft,
  AlertCircle
} from "lucide-react";
import { generateExamRoadmap } from "@/src/lib/gemini";
import { motion, AnimatePresence } from "motion/react";

import { AIChatbot } from "./AIChatbot";
import { NexorLogo } from "./NexorLogo";

export const ExamPrep = ({ onBack }: { onBack?: () => void }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const [examName, setExamName] = useState("");
  const [duration, setDuration] = useState("3 Months");
  const [customDuration, setCustomDuration] = useState("");
  const [selectedModule, setSelectedModule] = useState<any>(null);
  const [showMockTest, setShowMockTest] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const [testResultScore, setTestResultScore] = useState<number | null>(null);
  const [videoProgress, setVideoProgress] = useState(0);

  const startMockTest = () => {
    setShowMockTest(true);
    setCurrentQuestion(0);
    setUserAnswers([]);
    setTestResultScore(null);
    setSelectedModule(null);
  };

  const handleAnswer = (answer: string) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestion] = answer;
    setUserAnswers(newAnswers);
  };

  const submitTest = () => {
    let score = 0;
    result.simulatedMockTest.questions.forEach((q: any, i: number) => {
      if (userAnswers[i] === q.correct) score++;
    });
    setTestResultScore((score / result.simulatedMockTest.questions.length) * 100);
  };

  const popularExams = ["UPSC", "NEET", "JEE Mains", "GATE", "CAT", "GMAT"];
  const durations = ["1 Month", "2 Months", "3 Months", "6 Months", "Custom"];

  const handleSubmit = async (e?: React.FormEvent, customExam?: string) => {
    if (e) e.preventDefault();
    const query = customExam || examName;
    if (!query) return;

    setLoading(true);
    setResult(null);
    setError(null);
    setSelectedModule(null);
    setShowMockTest(false);
    try {
      const finalDuration = duration === "Custom" ? (customDuration ? `${customDuration} Months` : "3 Months") : duration;
      const roadmap = await generateExamRoadmap(query, finalDuration);
      setResult(roadmap);
    } catch (err: any) {
      console.error(err);
      setError("Failed to generate neural roadmap. The exam target or duration may be out of bounds.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-32">
      {onBack && (
        <button 
          onClick={onBack}
          className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-slate-600 hover:text-white transition-all group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back Propagation
        </button>
      )}
      <AIChatbot context={`Exam Preparation for ${examName || 'Competitive Exams'} with duration ${duration}`} />
      <header className="text-center">
        <div className="w-16 h-16 mx-auto mb-6">
          <NexorLogo variant="icon" className="w-full h-full" />
        </div>
        <h1 className="text-4xl font-bold mb-3 tracking-tight">Exam Mastery & Roadmaps</h1>
        <p className="text-slate-400 font-medium">Strategic STUDY pilots designed for peak efficiency in competitive environments.</p>
      </header>

      {/* Selector */}
      <div className="flex flex-col items-center gap-8">
        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-2xl p-6 bg-rose-500/10 border border-rose-500/20 rounded-[2rem] flex items-start gap-4"
          >
            <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-1" />
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-rose-500 mb-1">Neural Fault</p>
              <p className="text-sm font-bold text-slate-400 leading-relaxed">{error}</p>
            </div>
          </motion.div>
        )}
        <div className="w-full max-w-2xl glass-panel-heavy p-6 rounded-[2.5rem] shadow-2xl space-y-6">
          <form onSubmit={handleSubmit} className="flex gap-4 p-2 bg-white/2 border border-white/5 rounded-2xl">
            <Input 
              placeholder="Search any exam (UPSC, GATE, GRE...)" 
              className="h-12 border-0 bg-transparent focus:ring-0 text-sm font-bold"
              value={examName}
              onChange={(e: any) => setExamName(e.target.value)}
            />
            <Button type="submit" className="shrink-0 rounded-xl px-8 h-12 bg-indigo-600 hover:bg-indigo-700" disabled={loading}>
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Generate Roadmap"}
            </Button>
          </form>

          <div className="flex flex-col gap-4">
             <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-600 text-center">Preparation Window</p>
             <div className="flex flex-wrap justify-center gap-3">
              {durations.map(d => (
                <button
                  key={d}
                  onClick={() => setDuration(d)}
                  className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all border ${
                    duration === d ? "bg-indigo-600 border-indigo-500 text-white shadow-lg" : "bg-white/5 border-white/5 text-slate-500 hover:text-slate-300"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
            
            {duration === "Custom" && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="flex justify-center pt-2"
              >
                <div className="flex items-center gap-3 bg-white/2 border border-white/5 px-4 py-2 rounded-xl group focus-within:border-indigo-500/30 transition-all">
                  <Clock className="w-3 h-3 text-indigo-400 group-hover:animate-pulse" />
                  <input 
                    type="number" 
                    placeholder="Enter months..." 
                    className="bg-transparent border-0 text-[10px] font-bold w-24 focus:ring-0 text-white placeholder:text-slate-700 p-0"
                    value={customDuration}
                    onChange={(e) => setCustomDuration(e.target.value)}
                    min="1"
                    max="60"
                  />
                  <span className="text-[9px] font-black uppercase text-slate-600">Months</span>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {popularExams.map(exam => (
            <button
              key={exam}
              onClick={() => { setExamName(exam); handleSubmit(undefined, exam); }}
              className="px-6 py-2.5 bg-white/5 border border-white/10 rounded-xl text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-white hover:border-white/20 transition-all"
            >
              {exam}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        {loading ? (
          <div className="lg:col-span-3 h-80 flex flex-col items-center justify-center text-slate-500 glass-panel-heavy rounded-[3rem]">
            <Loader2 className="w-16 h-16 animate-spin mb-6 text-indigo-500/50" />
            <p className="animate-pulse text-xs font-black uppercase tracking-[0.3em] text-indigo-400">Architecting Neural Roadmap...</p>
          </div>
        ) : result ? (
          <>
            {/* Left Col - Stats & Modules */}
            <div className="lg:col-span-1 space-y-8">
              {/* Daily Schedule Card */}
              <div className="glass-panel-heavy p-8 rounded-[2.5rem] border-white/5 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] text-emerald-400 flex items-center gap-2">
                    <Activity className="w-4 h-4" /> Routine Sync
                  </h3>
                  <span className="text-[9px] font-bold text-slate-600 italic">24h Optimization</span>
                </div>
                <div className="space-y-4">
                  {[
                    { label: "Morning", val: result.dailySchedule.morning },
                    { label: "Afternoon", val: result.dailySchedule.afternoon },
                    { label: "Evening", val: result.dailySchedule.evening },
                    { label: "CORE FOCUS", val: result.dailySchedule.focus, highlight: true }
                  ].map((item, i) => (
                    <div key={i} className={`p-4 rounded-2xl border ${item.highlight ? 'bg-indigo-600/10 border-indigo-500/20' : 'bg-white/2 border-white/5'}`}>
                      <p className={`text-[9px] font-black uppercase tracking-widest mb-1 ${item.highlight ? 'text-indigo-400' : 'text-slate-600'}`}>{item.label}</p>
                      <p className="text-xs font-bold text-slate-300 leading-relaxed">{item.val}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Weekly Targets */}
              <div className="glass-panel-heavy p-8 rounded-[2.5rem] border-white/5 space-y-6">
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-indigo-400 flex items-center gap-2">
                  <ClipboardList className="w-4 h-4" /> Weekly Targets
                </h3>
                <div className="space-y-3">
                  {result.weeklyTargets.map((target: string, i: number) => (
                    <div key={i} className="flex gap-3 items-start group">
                      <div className="w-5 h-5 rounded-lg border border-white/10 flex items-center justify-center shrink-0 mt-0.5 group-hover:border-indigo-500 transition-colors">
                        <CheckCircle2 className="w-3 h-3 text-slate-700 group-hover:text-emerald-500" />
                      </div>
                      <p className="text-xs font-bold text-slate-400 group-hover:text-slate-200 transition-colors">{target}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="p-8 bg-gradient-to-br from-slate-900 to-indigo-900 rounded-[2.5rem] border border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-widest text-indigo-400 mb-1">Complexity Rating</p>
                  <p className="text-xl font-black text-white">{result.difficultyLevel}</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <Target className="w-6 h-6 text-indigo-400" />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 px-2">Neural Modules</h3>
                <div className="space-y-2">
                   {result.modules.map((mod: any, i: number) => (
                     <button 
                      key={i} 
                      onClick={() => setSelectedModule(mod)}
                      className={`w-full text-left p-5 rounded-[1.5rem] border transition-all text-xs font-bold leading-relaxed
                        ${selectedModule?.name === mod.name ? "bg-indigo-600 text-white border-indigo-500 shadow-xl" : "bg-white/2 border-white/5 text-slate-500 hover:border-white/10 hover:text-slate-300"}
                      `}
                     >
                       {mod.name}
                     </button>
                   ))}
                </div>
              </div>
            </div>

            {/* Right Col - Content View */}
            <div className="lg:col-span-2 space-y-10">
              <AnimatePresence mode="wait">
                {selectedModule ? (
                  <motion.div 
                    key={selectedModule.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="p-10 glass-panel-heavy rounded-[3rem] border-white/5 min-h-[500px] flex flex-col"
                  >
                    <div className="flex items-center justify-between mb-10 pb-6 border-b border-white/5">
                      <div className="flex items-center gap-4">
                        <button onClick={() => setSelectedModule(null)} className="p-2.5 bg-white/5 rounded-xl text-slate-500 hover:text-white transition-all">
                          <X className="w-5 h-5" />
                        </button>
                        <h2 className="text-2xl font-black text-white tracking-tight">{selectedModule.name}</h2>
                      </div>
                      <div className="flex gap-2">
                        <button className="p-2.5 bg-white/5 rounded-xl text-slate-500 hover:text-indigo-400 transition-all"><Bookmark className="w-5 h-5" /></button>
                        <button className="p-2.5 bg-white/5 rounded-xl text-slate-500 hover:text-emerald-400 transition-all"><Notebook className="w-5 h-5" /></button>
                      </div>
                    </div>

                    <div className="prose prose-invert max-w-none flex-1">
                      <p className="text-slate-400 leading-8 text-[15px] font-medium whitespace-pre-wrap">{selectedModule.notes}</p>
                    </div>

                    <div className="mt-12 pt-8 border-t border-white/5 space-y-6">
                      <div className="flex items-center justify-between">
                         <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400">Deep Dive Tutorials</h4>
                         <span className="text-[9px] text-slate-600 font-bold italic">AI Recommended</span>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        {selectedModule.tutorials.slice(0, 2).map((t: string, i: number) => (
                          <div key={i} className="group relative overflow-hidden h-32 rounded-3xl bg-slate-900 border border-white/5 flex items-center justify-center cursor-pointer">
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                            <Play className="w-10 h-10 text-white/50 group-hover:text-indigo-400 group-hover:scale-110 transition-all z-20" />
                            <div className="absolute bottom-4 left-4 z-20 pr-4">
                               <p className="text-[10px] font-bold text-white line-clamp-1">{t}</p>
                               <p className="text-[9px] text-slate-500 font-black uppercase mt-1">Video Module</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ) : showMockTest ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-12 glass-panel-heavy rounded-[3rem] border-white/5"
                  >
                    {/* Mock Test UI is relatively stable, keeping core logic but polishing look */}
                    <div className="flex items-center justify-between mb-12">
                      <div>
                        <h2 className="text-2xl font-black text-white mb-2">Neural Assessment</h2>
                        <p className="text-xs font-bold text-slate-500">Subject: {examName || 'Open Domain'}</p>
                      </div>
                      <button onClick={() => setShowMockTest(false)} className="p-3 bg-white/5 rounded-2xl text-slate-600 hover:text-white transition-colors"><X className="w-6 h-6" /></button>
                    </div>

                    {testResultScore !== null ? (
                      <div className="text-center py-16 space-y-8">
                        <div className="w-32 h-32 rounded-full border-8 border-indigo-500/20 flex items-center justify-center mx-auto mb-8 relative">
                          <div className="absolute inset-0 rounded-full border-8 border-indigo-500 border-t-transparent animate-spin-slow"></div>
                          <span className="text-4xl font-black text-white">{Math.round(testResultScore)}%</span>
                        </div>
                        <div>
                          <h3 className="text-2xl font-black text-white mb-3 tracking-tight">Assessment Matrix Complete</h3>
                          <p className="text-slate-400 text-sm max-w-sm mx-auto leading-relaxed">
                            {testResultScore > 75 ? "Neural patterns indicate deep conceptual mastery. Proceed to elite-level topics." : "Foundation stable but requires optimization. Recommended focus: Weekly revision cycles."}
                          </p>
                        </div>
                        <div className="flex gap-4 justify-center pt-6">
                           <Button onClick={startMockTest} className="rounded-2xl px-12 h-14 bg-indigo-600 hover:bg-indigo-700 uppercase text-[11px] font-black tracking-widest shadow-xl shadow-indigo-500/20">Restart Probe</Button>
                           <Button onClick={() => setShowMockTest(false)} variant="outline" className="rounded-2xl px-10 h-14 border-white/10 text-slate-400 hover:bg-white/5 uppercase text-[11px] font-black tracking-widest">Back to Roadmap</Button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-10">
                        <div className="space-y-6">
                          <div className="flex items-center justify-between">
                             <div className="px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-[10px] font-black text-indigo-400 uppercase tracking-widest">Question {currentQuestion + 1} of {result.simulatedMockTest.questions.length}</div>
                             <div className="text-xs font-bold text-slate-600 italic">Progress: {Math.round(((currentQuestion) / result.simulatedMockTest.questions.length) * 100)}%</div>
                          </div>
                          <p className="text-xl font-bold text-white leading-relaxed tracking-tight">{result.simulatedMockTest.questions[currentQuestion].q}</p>
                        </div>

                        <div className="grid gap-4">
                          {result.simulatedMockTest.questions[currentQuestion].options.map((opt: string, i: number) => (
                            <button
                              key={i}
                              onClick={() => handleAnswer(opt)}
                              className={`w-full text-left p-6 rounded-3xl border transition-all text-[15px] font-bold group
                                ${userAnswers[currentQuestion] === opt 
                                  ? "bg-indigo-600 text-white border-indigo-500 shadow-2xl shadow-indigo-500/20" 
                                  : "bg-white/2 border-white/5 text-slate-400 hover:bg-white/5 hover:border-white/20"}
                              `}
                            >
                              <div className="flex items-center gap-4">
                                <div className={`w-8 h-8 rounded-xl border flex items-center justify-center text-xs font-black transition-all ${userAnswers[currentQuestion] === opt ? "bg-white/20 border-white/40" : "bg-white/5 border-white/10 group-hover:border-indigo-500/50"}`}>
                                  {String.fromCharCode(65 + i)}
                                </div>
                                <span>{opt}</span>
                              </div>
                            </button>
                          ))}
                        </div>

                        <div className="flex items-center justify-between pt-10 border-t border-white/5">
                          <button 
                            onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
                            disabled={currentQuestion === 0}
                            className="px-6 py-3 text-slate-600 hover:text-white transition-all text-sm font-bold disabled:opacity-20 flex items-center gap-2"
                          >
                             Previous
                          </button>
                          {currentQuestion < result.simulatedMockTest.questions.length - 1 ? (
                            <Button 
                              onClick={() => setCurrentQuestion(prev => prev + 1)}
                              disabled={!userAnswers[currentQuestion]}
                              className="rounded-2xl bg-indigo-600 px-12 h-14 uppercase text-[11px] font-black tracking-widest shadow-xl shadow-indigo-500/20"
                            >
                              Proceed Next
                            </Button>
                          ) : (
                            <Button 
                              onClick={submitTest}
                              disabled={!userAnswers[currentQuestion]}
                              className="rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-slate-900 px-12 h-14 uppercase text-[11px] font-black tracking-widest shadow-xl shadow-emerald-500/20"
                            >
                              Finalize Simulation
                            </Button>
                          )}
                        </div>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10">
                    
                    {/* Primary Video Embed */}
                    <div className="glass-panel-heavy rounded-[3rem] p-10 border-white/5 space-y-8">
                       <div className="flex items-center justify-between">
                          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-indigo-400 flex items-center gap-3">
                            <Play className="w-5 h-5" /> Masterclass Entry
                          </h3>
                          <span className="text-[10px] font-bold text-slate-600">Hand-Picked for {duration} Plan</span>
                       </div>
                       
                       <div className="aspect-video w-full rounded-[2.5rem] bg-black overflow-hidden border border-white/5 shadow-2xl relative group">
                          {result.bestRecommendedVideo.videoUrl ? (
                             <iframe 
                               src={result.bestRecommendedVideo.videoUrl.includes('youtube.com/watch?v=') 
                                 ? result.bestRecommendedVideo.videoUrl.replace('watch?v=', 'embed/') 
                                 : result.bestRecommendedVideo.videoUrl.includes('youtu.be/')
                                 ? result.bestRecommendedVideo.videoUrl.replace('youtu.be/', 'youtube.com/embed/')
                                 : result.bestRecommendedVideo.videoUrl
                               }
                               className="w-full h-full border-none"
                               allowFullScreen
                               title={result.bestRecommendedVideo.title}
                             />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center bg-slate-950 p-10 text-center">
                               <Video className="w-12 h-12 text-slate-800 mb-4" />
                               <p className="text-sm font-bold text-slate-500">Video Matrix Loading...</p>
                            </div>
                          )}
                       </div>

                       <div className="space-y-3">
                          <h4 className="text-xl font-bold text-white tracking-tight">{result.bestRecommendedVideo.title}</h4>
                          <p className="text-sm text-slate-400 leading-relaxed font-medium">{result.bestRecommendedVideo.description}</p>
                       </div>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8">
                       {/* Study Timeline */}
                      <div className="glass-panel-heavy p-10 rounded-[3rem] border-white/5 space-y-8">
                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-emerald-400 flex items-center gap-3">
                          <Calendar className="w-5 h-5" /> Phase Blueprint
                        </h3>
                        <div className="space-y-6">
                          {result.studyPlan.map((plan: string, i: number) => (
                            <div key={i} className="flex gap-6 group">
                              <div className="flex flex-col items-center shrink-0">
                                <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center font-black text-[10px] text-slate-500 group-hover:border-emerald-500 group-hover:text-emerald-400 transition-all shadow-lg">
                                  {i+1}
                                </div>
                                {i < result.studyPlan.length - 1 && <div className="w-px flex-1 bg-white/5 my-3"></div>}
                              </div>
                              <div className="pb-4 pt-1">
                                <p className="text-slate-300 text-xs font-bold leading-relaxed transition-colors group-hover:text-white pr-4">{plan}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Sideboard Actions */}
                      <div className="space-y-8">
                         <div className="glass-panel-heavy p-8 rounded-[2.5rem] border-white/5 space-y-6">
                            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-indigo-400">Preparation Tools</h3>
                            <div className="grid gap-4">
                               <Button 
                                onClick={startMockTest}
                                className="h-20 rounded-[2rem] bg-indigo-600 hover:bg-indigo-700 text-white font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-4 shadow-xl shadow-indigo-500/10"
                               >
                                <FileCheck className="w-6 h-6" /> Start Proficiency Scan
                              </Button>
                              <Button 
                                onClick={() => setSelectedModule(result.modules[0])}
                                className="h-20 rounded-[2rem] bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-4 shadow-xl"
                              >
                                <Notebook className="w-6 h-6" /> Open Reference Notes
                              </Button>
                            </div>
                         </div>

                         <div className="glass-panel-heavy p-8 rounded-[2.5rem] border-amber-500/10 bg-amber-500/2 space-y-4">
                            <div className="flex items-center gap-3 text-amber-400">
                               <Lightbulb className="w-5 h-5 shrink-0" />
                               <h3 className="text-[10px] font-black uppercase tracking-widest leading-none">Neural Revision Strategy</h3>
                            </div>
                            <p className="text-xs text-slate-400 leading-relaxed font-bold italic">“{result.revisionSchedule}”</p>
                         </div>

                         <div className="glass-panel-heavy p-8 rounded-[2.5rem] border-white/5 space-y-6">
                            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-indigo-400 flex items-center gap-3">
                              <Video className="w-4 h-4" /> Neural Reference Stream
                            </h3>
                            <div className="space-y-3">
                               {result.videoReferences?.map((ref: string, i: number) => (
                                 <a 
                                  key={i} 
                                  href={ref.startsWith('http') ? ref : `https://www.youtube.com/results?search_query=${encodeURIComponent(ref)}`} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="flex items-center justify-between p-4 bg-white/2 border border-white/5 rounded-2xl group hover:bg-white/5 transition-all"
                                 >
                                   <div className="flex items-center gap-4">
                                     <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                                       <Play className="w-4 h-4" />
                                     </div>
                                     <span className="text-xs font-bold text-slate-400 group-hover:text-slate-200 transition-colors line-clamp-1">{ref.startsWith('http') ? "External Course Resource" : ref}</span>
                                   </div>
                                   <ArrowRight className="w-4 h-4 text-slate-700 group-hover:text-white group-hover:translate-x-1 transition-all" />
                                 </a>
                               ))}
                            </div>
                         </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </>
        ) : (
          <div className="lg:col-span-3 py-32 text-center glass-panel-heavy rounded-[4rem] border-dashed border-white/5 flex flex-col items-center">
            <div className="w-24 h-24 bg-white/2 rounded-full flex items-center justify-center mb-8 border border-white/5 shadow-inner">
               <Target className="w-10 h-10 text-slate-800 opacity-20" />
            </div>
            <p className="text-slate-600 font-black uppercase tracking-[0.4em] text-[10px] max-w-sm mb-2">Neural Link Idle - Select Exam & Preparation Window</p>
            <p className="text-slate-700 text-xs font-bold italic">Awaiting strategic parameters...</p>
          </div>
        )}
      </div>
    </div>
  );
};
