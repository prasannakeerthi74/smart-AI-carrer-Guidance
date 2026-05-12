import React, { useState, useRef } from "react";
import { Button, Card, Input, Textarea } from "./ui";
import { 
  GraduationCap, 
  Loader2, 
  Target, 
  CheckCircle2, 
  AlertCircle, 
  ExternalLink, 
  Search, 
  FileText, 
  Upload, 
  FileUp, 
  Trophy, 
  Calendar, 
  Sparkles,
  MapPin,
  Briefcase,
  DollarSign,
  Star,
  Bookmark,
  Notebook,
  Share2,
  Lightbulb,
  ArrowLeft
} from "lucide-react";
import { analyzeProfile, generateSmartMockTest } from "@/src/lib/gemini";
import { motion, AnimatePresence } from "motion/react";
import * as pdfjs from "pdfjs-dist";
import mammoth from "mammoth";
import { SmartMockTest, MockTestResult } from "./SmartMockTest";
import { AIChatbot } from "./AIChatbot";
import { NexorLogo } from "./NexorLogo";
import { WebviewModal } from "./WebviewModal";

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export const JobGuidance = ({ onBack }: { onBack?: () => void }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const [activeWebviewUrl, setActiveWebviewUrl] = useState<string | null>(null);
  const [activeTest, setActiveTest] = useState<any>(null);
  const [testLoading, setTestLoading] = useState(false);
  const [testResult, setTestResult] = useState<any>(null);
  const [bookmarkedJobs, setBookmarkedJobs] = useState<string[]>([]);
  const [testHistory, setTestHistory] = useState<any[]>(() => {
    const saved = localStorage.getItem('nexor_test_history');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [formData, setFormData] = useState({
    degree: "",
    skills: "",
    github: "",
    leetcode: "",
    resumeText: ""
  });

  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const extractTextFromFile = async (file: File) => {
    setIsExtracting(true);
    try {
      if (file.type === "application/pdf") {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
        let fullText = "";
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          const strings = content.items.map((item: any) => item.str);
          fullText += strings.join(" ") + "\n";
        }
        setFormData(prev => ({ ...prev, resumeText: fullText }));
      } else if (file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        setFormData(prev => ({ ...prev, resumeText: result.value }));
      }
      setUploadedFile(file);
    } catch (error) {
      console.error("Extraction error:", error);
      alert("Failed to extract text from file. Please try pasting the text manually.");
    } finally {
      setIsExtracting(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) extractTextFromFile(file);
  };

  const clearFile = () => {
    setUploadedFile(null);
    setFormData(prev => ({ ...prev, resumeText: "" }));
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const analysis = await analyzeProfile(formData);
      setResult(analysis);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Neural alignment failed. Try refining your vector input.");
    } finally {
      setLoading(false);
    }
  };

  const toggleBookmark = (jobId: string) => {
    setBookmarkedJobs(prev => 
      prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]
    );
  };

  const initiateMockTest = async () => {
    setTestLoading(true);
    try {
      const test = await generateSmartMockTest({ ...formData, domain: formData.degree });
      setActiveTest(test);
    } catch (error) {
      console.error("Test gen error:", error);
      alert("Failed to generate test. AI Brain is saturated.");
    } finally {
      setTestLoading(false);
    }
  };

  const handleTestComplete = (evaluation: any) => {
    const newEntry = {
      date: new Date().toISOString(),
      score: evaluation.scorePercentage,
      readiness: evaluation.jobReadiness,
      role: activeTest.targetRole
    };
    const updatedHistory = [newEntry, ...testHistory].slice(0, 10);
    setTestHistory(updatedHistory);
    localStorage.setItem('nexor_test_history', JSON.stringify(updatedHistory));
    
    setTestResult(evaluation);
    setActiveTest(null);
  };

  const getJobSearchLink = (role: string, platform: 'LinkedIn' | 'Indeed') => {
    const query = encodeURIComponent(role);
    return platform === 'LinkedIn' 
      ? `https://www.linkedin.com/jobs/search/?keywords=${query}`
      : `https://www.indeed.com/jobs?q=${query}`;
  };

  if (testResult) {
    return <MockTestResult evaluation={testResult} onRestart={() => setTestResult(null)} />;
  }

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
      <AIChatbot context="Job Career Guidance & Neural Logic Analysis" />
      {activeTest && (
        <SmartMockTest 
          testData={activeTest} 
          userProfile={formData} 
          onComplete={handleTestComplete} 
          onCancel={() => setActiveTest(null)} 
        />
      )}

      <header className="text-center">
        <div className="w-16 h-16 mx-auto mb-6">
          <NexorLogo variant="icon" className="w-full h-full" />
        </div>
        <h1 className="text-4xl font-bold mb-3 tracking-tight text-white">Neural Job Stream</h1>
        <p className="text-slate-400 font-medium">Hyper-personalized career alignment detected through 2026 algorithmic profiles.</p>
      </header>

      <div className="grid lg:grid-cols-2 gap-10 items-start">
        {/* Form Column */}
        <div className="space-y-8">
          <Card className="p-8 glass-panel-heavy rounded-[3rem] border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
               <Briefcase className="w-24 h-24 text-white" />
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 pl-1">Professional Domain</label>
                <Input 
                  placeholder="e.g., Senior Fullstack Architect" 
                  className="h-14 bg-white/2 border-white/5 focus:border-indigo-500/30 rounded-2xl text-[13px] font-bold"
                  value={formData.degree} 
                  onChange={(e: any) => setFormData({...formData, degree: e.target.value})}
                  required 
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 pl-1">Neural Keywords (Skills)</label>
                <Textarea 
                  placeholder="e.g., React, Gemini, Node.js, Cloud Native..." 
                  className="h-32 bg-white/2 border-white/5 focus:border-indigo-500/30 rounded-2xl text-[13px] font-bold"
                  value={formData.skills}
                  onChange={(e: any) => setFormData({...formData, skills: e.target.value})}
                  required
                />
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 flex items-center gap-2 pl-1">
                  <FileUp className="w-3 h-3 text-indigo-400" /> Vector Input (Resume)
                </label>
                
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className={`
                    relative h-40 rounded-[2.5rem] border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all duration-500
                    ${uploadedFile ? "border-emerald-500/30 bg-emerald-500/5" : "border-white/5 hover:border-indigo-500/30 hover:bg-white/5"}
                  `}
                >
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept=".pdf,.docx" 
                    onChange={handleFileChange} 
                  />
                  
                  {isExtracting ? (
                    <div className="flex flex-col items-center gap-4">
                      <Loader2 className="w-8 h-8 animate-spin text-indigo-400" />
                      <p className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400 animate-pulse">Scanning Bio-Data...</p>
                    </div>
                  ) : uploadedFile ? (
                    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                         <FileText className="w-6 h-6 text-emerald-400" />
                      </div>
                      <p className="text-[11px] font-black text-emerald-400 uppercase tracking-tight">{uploadedFile.name}</p>
                      <button 
                        onClick={(e) => { e.stopPropagation(); clearFile(); }}
                        className="px-4 py-1.5 bg-rose-500/10 text-rose-400 text-[10px] font-black uppercase rounded-lg hover:bg-rose-500/20 transition-all mt-2"
                      >
                        Reset Vector
                      </button>
                    </motion.div>
                  ) : (
                    <>
                      <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 text-slate-600 group-hover:text-indigo-400 transition-colors">
                        <Upload className="w-5 h-5" />
                      </div>
                      <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Ingest Professional Vector</p>
                      <p className="text-[9px] text-slate-700 font-bold uppercase mt-2">Support: PDF, DOCX (Max 2MB)</p>
                    </>
                  )}
                </div>

                <AnimatePresence>
                  {formData.resumeText && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <Textarea 
                        placeholder="Extracted intelligence will appear here..." 
                        className="h-40 text-[11px] font-mono leading-loose opacity-60 bg-transparent border-white/5 rounded-2xl scrollbar-hide"
                        value={formData.resumeText}
                        onChange={(e: any) => setFormData({...formData, resumeText: e.target.value})}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 pl-1">GitHub Link</label>
                  <Input 
                    placeholder="github_id" 
                    className="h-12 bg-white/2 border-white/5 rounded-xl font-bold"
                    value={formData.github}
                    onChange={(e: any) => setFormData({...formData, github: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 pl-1">LeetCode Link</label>
                  <Input 
                    placeholder="leetcode_id" 
                    className="h-12 bg-white/2 border-white/5 rounded-xl font-bold"
                    value={formData.leetcode}
                    onChange={(e: any) => setFormData({...formData, leetcode: e.target.value})}
                  />
                </div>
              </div>

              <Button type="submit" className="w-full h-16 rounded-2xl bg-indigo-600 hover:bg-indigo-700 font-black uppercase tracking-widest" disabled={loading}>
                {loading ? <Loader2 className="w-6 h-6 animate-spin mr-3" /> : "Initiate Global Alignment"}
              </Button>
            </form>
          </Card>

          {/* Test History Section */}
          <div className="space-y-6">
             <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-600 px-4 flex items-center gap-3">
               <Calendar className="w-4 h-4 text-indigo-500/50" /> Alignment History
             </h3>
             <div className="space-y-3">
               {testHistory.length > 0 ? (
                 testHistory.map((entry, i) => (
                   <div key={i} className="p-5 bg-white/2 border border-white/5 rounded-[2rem] flex items-center justify-between group hover:bg-white/5 transition-all">
                     <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-600">
                           <Trophy className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs font-black text-white tracking-tight">{entry.role}</p>
                          <p className="text-[9px] text-slate-600 font-bold uppercase tracking-widest">{new Date(entry.date).toLocaleDateString()}</p>
                        </div>
                     </div>
                     <div className="text-right">
                       <p className="text-sm font-black text-indigo-400">{entry.score}%</p>
                       <p className="text-[9px] font-black text-slate-600 uppercase tracking-tighter">{entry.readiness}</p>
                     </div>
                   </div>
                 ))
               ) : (
                 <div className="p-12 text-center text-slate-700 border border-white/5 rounded-[2.5rem] border-dashed">
                   <p className="text-[10px] font-black uppercase tracking-widest opacity-50">No historical data detected</p>
                 </div>
               )}
             </div>
          </div>
        </div>

        {/* Results Column */}
        <div className="space-y-10">
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 bg-rose-500/10 border border-rose-500/20 rounded-[2rem] flex items-start gap-4"
            >
              <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-1" />
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-rose-500 mb-1">Neural Fault Detected</p>
                <p className="text-sm font-bold text-slate-400 leading-relaxed">{error}</p>
                <Button 
                  onClick={() => setError(null)} 
                  variant="ghost" 
                  className="p-0 h-auto text-[10px] uppercase font-black tracking-widest text-slate-500 mt-2 hover:text-white"
                >
                  Dismiss Fault
                </Button>
              </div>
            </motion.div>
          )}

          {!result && !loading && (
            <div className="h-[600px] flex flex-col items-center justify-center p-12 bg-white/2 border border-white/5 border-dashed rounded-[4rem] text-center text-slate-700 group">
              <div className="w-20 h-20 rounded-full bg-white/2 mb-8 flex items-center justify-center border border-white/5 group-hover:scale-110 transition-transform duration-500">
                <Target className="w-10 h-10 opacity-20" />
              </div>
              <p className="font-black uppercase tracking-[0.4em] text-[10px] max-w-[200px] leading-loose">Neural Link Idle - Submit Profile to Activate Global Stream</p>
            </div>
          )}

          {loading && (
            <div className="space-y-8 p-10 glass-panel-heavy rounded-[3rem] border-white/5">
              <div className="h-12 bg-white/5 rounded-2xl w-3/4 animate-pulse"></div>
              <div className="space-y-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="h-4 bg-white/5 rounded-full w-full animate-pulse" style={{ opacity: 1 - i * 0.2 }}></div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="h-32 bg-white/5 rounded-3xl animate-pulse"></div>
                <div className="h-32 bg-white/5 rounded-3xl animate-pulse"></div>
              </div>
            </div>
          )}

          {result && (
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-10"
            >
              {/* Start Mock Test Button */}
              <Button 
                onClick={initiateMockTest}
                disabled={testLoading}
                className="w-full h-24 rounded-[3rem] bg-indigo-600 hover:bg-indigo-700 font-black uppercase tracking-[0.3em] text-[11px] flex items-center justify-center gap-6 shadow-2xl shadow-indigo-500/20 group relative overflow-hidden"
              >
                {testLoading ? (
                  <Loader2 className="w-8 h-8 animate-spin" />
                ) : (
                  <>
                    <Sparkles className="w-8 h-8 animate-pulse text-indigo-300" />
                    <span>Trigger Smart Assessment</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer" />
                  </>
                )}
              </Button>

              {/* Status Header */}
              <div className="flex items-center justify-between px-2">
                 <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-3xl bg-indigo-600 flex items-center justify-center text-3xl font-black text-white shadow-xl shadow-indigo-600/20">
                      {result.probabilityScore}%
                    </div>
                    <div>
                       <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400 mb-1">Global Compatibility</h3>
                       <p className="text-xl font-black text-white tracking-tight">Level: {result.probabilityScore > 80 ? 'Master' : result.probabilityScore > 60 ? 'Architect' : 'Aspirant'}</p>
                    </div>
                 </div>
                 <div className="text-right hidden sm:block">
                    <p className="text-[9px] font-black text-slate-700 uppercase tracking-widest mb-1 italic">Neural Hash</p>
                    <p className="text-[10px] font-mono font-bold text-slate-500">#RX-4402-NXR</p>
                 </div>
              </div>

              {/* Interactive Job Cards Section */}
              <div className="space-y-6">
                <div className="flex items-center justify-between px-2">
                   <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-600 flex items-center gap-3">
                    <Briefcase className="w-4 h-4 text-emerald-400" /> Filtered Openings
                  </h3>
                   <span className="text-[9px] font-bold text-slate-700 italic">Targeting LinkedIn/Indeed</span>
                </div>
                
                <div className="grid gap-4">
                  {result.interactiveJobCards?.map((job: any, i: number) => (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      key={i}
                      className="group glass-panel-heavy p-8 rounded-[3rem] border-white/5 hover:border-white/10 transition-all shadow-xl relative"
                    >
                      <div className="flex flex-col sm:flex-row items-start justify-between gap-6">
                        <div className="space-y-4 flex-1">
                           <div className="flex items-center gap-3">
                              <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${job.platform === 'LinkedIn' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'}`}>
                                {job.platform}
                              </span>
                              <span className="text-[9px] font-black text-slate-700 uppercase tracking-widest">Matched 98%</span>
                           </div>
                           <div>
                              <h4 className="text-xl font-bold text-white tracking-tight leading-tight group-hover:text-indigo-400 transition-colors">{job.title}</h4>
                              <p className="text-sm font-bold text-slate-400 mt-1">{job.company}</p>
                           </div>
                           <div className="flex flex-wrap gap-4 pt-2">
                              <div className="flex items-center gap-2 text-slate-500">
                                <MapPin className="w-3.5 h-3.5" />
                                <span className="text-[10px] font-bold">{job.location}</span>
                              </div>
                              <div className="flex items-center gap-2 text-slate-500">
                                <DollarSign className="w-3.5 h-3.5" />
                                <span className="text-[10px] font-bold text-emerald-400">{job.salary}</span>
                              </div>
                              <div className="flex items-center gap-2 text-slate-500">
                                <Star className="w-3.5 h-3.5" />
                                <span className="text-[10px] font-bold">{job.experience}</span>
                              </div>
                           </div>
                           <div className="flex flex-wrap gap-2 pt-2">
                              {job.skills?.slice(0, 4).map((skill: string, skIdx: number) => (
                                <span key={skIdx} className="px-3 py-1 bg-white/2 rounded-lg text-[9px] font-bold text-slate-500">
                                  {skill}
                                </span>
                              ))}
                           </div>
                        </div>
                        
                        <div className="flex flex-row sm:flex-col gap-3 shrink-0">
                           <button 
                            onClick={() => toggleBookmark(job.title + i)}
                            className={`p-4 rounded-2xl border transition-all ${bookmarkedJobs.includes(job.title + i) ? 'bg-indigo-600 text-white border-indigo-500' : 'bg-white/2 border-white/5 text-slate-600 hover:text-white hover:border-white/20'}`}
                           >
                              <Bookmark className="w-5 h-5" />
                           </button>
                            <button 
                              onClick={() => {
                                const el = document.getElementById('learning-hubs');
                                el?.scrollIntoView({ behavior: 'smooth' });
                              }}
                              className="p-4 rounded-2xl bg-white/2 border border-white/5 text-slate-600 hover:text-emerald-400 hover:border-emerald-500/30 transition-all"
                            >
                               <Notebook className="w-5 h-5" />
                            </button>
                            <Button 
                              onClick={() => setActiveWebviewUrl(job.searchUrl)}
                              className="px-8 h-full min-h-[50px] bg-indigo-600 hover:bg-indigo-700 text-white font-black text-[10px] uppercase tracking-widest rounded-2xl shadow-lg"
                            >
                               Apply Mode
                            </Button>
                         </div>
                       </div>
                       
                       <div className="mt-8 pt-6 border-t border-white/5">
                          <p className="text-xs text-slate-500 leading-relaxed font-bold italic line-clamp-2">“{job.description}”</p>
                       </div>
                     </motion.div>
                   ))}
                 </div>
               </div>

               {/* Recommended Learning Hubs */}
               <div id="learning-hubs" className="space-y-6 pt-10">
                 <div className="flex items-center justify-between px-2">
                    <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-600 flex items-center gap-3">
                      <GraduationCap className="w-4 h-4 text-indigo-400" /> Learning Hubs & Certifications
                    </h3>
                    <span className="text-[9px] font-bold text-slate-700 italic">Neural Matches for Skill Growth</span>
                 </div>
                 <div className="grid sm:grid-cols-3 gap-6">
                   {result.learningHubs?.map((hub: any, i: number) => (
                     <motion.div
                       initial={{ opacity: 0, scale: 0.9 }}
                       animate={{ opacity: 1, scale: 1 }}
                       transition={{ delay: i * 0.1 }}
                       key={i}
                       className="p-6 glass-panel-heavy rounded-3xl border border-white/5 hover:border-indigo-500/30 transition-all group"
                     >
                       <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4 group-hover:bg-indigo-500/10 transition-colors">
                         <Star className="w-5 h-5 text-indigo-400" />
                       </div>
                       <p className="text-[9px] font-black uppercase tracking-widest text-slate-600 mb-1">{hub.platform || hub.type}</p>
                       <h4 className="text-sm font-bold text-white mb-4 line-clamp-2 leading-tight group-hover:text-indigo-400 transition-colors">{hub.title}</h4>
                       <Button 
                         variant="outline" 
                         size="sm" 
                         className="w-full text-[10px] font-black uppercase tracking-widest border-white/5 hover:bg-white/5 rounded-xl h-9"
                         onClick={() => {
                           const query = encodeURIComponent(hub.title + ' ' + (hub.platform || ''));
                           setActiveWebviewUrl(hub.link || `https://www.google.com/search?q=${query}`);
                         }}
                       >
                         Open HUB
                       </Button>
                     </motion.div>
                   ))}
                 </div>
               </div>

              {/* ATS & Gap Highlights Card */}
              <div className="grid sm:grid-cols-2 gap-8">
                {result.atsAnalysis && (
                  <div className="glass-panel-heavy p-8 rounded-[3rem] border-white/5 space-y-6">
                    <div className="flex items-center justify-between">
                       <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400">ATS Assessment</h4>
                       <span className="text-xs font-black text-white">{result.atsAnalysis.score}/100</span>
                    </div>
                    <div className="space-y-4">
                       <div className="space-y-2">
                          <p className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">Optimized Factors</p>
                          {result.atsAnalysis.positives.slice(0, 2).map((p: string, i: number) => (
                            <div key={i} className="flex gap-2 items-start">
                               <CheckCircle2 className="w-3 h-3 text-emerald-500 mt-0.5" />
                               <p className="text-[10px] font-bold text-slate-400">{p}</p>
                            </div>
                          ))}
                       </div>
                       <div className="space-y-2 pt-2">
                          <p className="text-[9px] font-black text-rose-400 uppercase tracking-widest">Detected Gaps</p>
                          {result.atsAnalysis.deltas.slice(0, 2).map((d: string, i: number) => (
                            <div key={i} className="flex gap-2 items-start">
                               <AlertCircle className="w-3 h-3 text-rose-500 mt-0.5" />
                               <p className="text-[10px] font-bold text-slate-400">{d}</p>
                            </div>
                          ))}
                       </div>
                    </div>
                  </div>
                )}
                
                <div className="glass-panel-heavy p-8 rounded-[3rem] border-amber-500/10 bg-amber-500/2 space-y-6">
                   <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-400">Differential logic</h3>
                   <div className="relative">
                      <p className="text-xs font-bold text-slate-400 leading-relaxed italic pr-6 h-32 overflow-y-auto scrollbar-hide">“{result.skillGapAnalysis}”</p>
                      <Sparkles className="absolute bottom-0 right-0 w-4 h-4 text-amber-500/20" />
                   </div>
                </div>
              </div>

              {/* Actionable Intelligence Grid */}
              <div className="space-y-6">
                 <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-600 px-4">Neural Improvements</h3>
                 <div className="grid sm:grid-cols-2 gap-4">
                    {result.improvements.map((tip: string, i: number) => (
                      <div key={i} className="p-6 bg-white/2 border border-white/5 rounded-[2.5rem] flex gap-5 hover:bg-white/5 transition-colors">
                        <div className="w-10 h-10 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center shrink-0">
                           <Lightbulb className="w-5 h-5 text-indigo-400" />
                        </div>
                        <p className="text-xs font-bold text-slate-400 leading-relaxed pr-2">{tip}</p>
                      </div>
                    ))}
                 </div>
              </div>

            </motion.div>
          )}
        </div>
      </div>

      <WebviewModal 
        url={activeWebviewUrl} 
        onClose={() => setActiveWebviewUrl(null)} 
      />
    </div>
  );
};
