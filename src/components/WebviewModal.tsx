import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ExternalLink, ShieldAlert } from "lucide-react";
import { Button } from "./ui";

interface WebviewModalProps {
  url: string | null;
  onClose: () => void;
}

export const WebviewModal = ({ url, onClose }: WebviewModalProps) => {
  return (
    <AnimatePresence>
      {url && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[300] flex items-center justify-center p-4 sm:p-10"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full h-full max-w-7xl glass-panel-heavy rounded-[2.5rem] border-white/10 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 sm:p-6 border-b border-white/5 bg-white/5 flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={onClose}
                  className="rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 gap-2 shrink-0"
                >
                  <X className="w-4 h-4" />
                  <span className="hidden sm:inline">Close Browser</span>
                </Button>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400 truncate">Embedded View</p>
                  <p className="text-xs text-slate-500 truncate font-mono">{url}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                 <a 
                  href={url} 
                  target="_blank" 
                  rel="noreferrer"
                  className="p-2 sm:px-4 sm:py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span className="hidden sm:inline">Open in New Tab</span>
                </a>
              </div>
            </div>

            {/* Content Buffer / Warning for X-Frame-Options */}
            <div className="absolute top-20 left-1/2 -translate-x-1/2 z-0 opacity-20 pointer-events-none text-center p-10">
                <ShieldAlert className="w-16 h-16 text-slate-500 mx-auto mb-4" />
                <p className="text-lg font-bold text-slate-500">Secure Neural Proxy Active</p>
                <p className="text-sm text-slate-600">If the page doesn't load, it may be blocked by the provider's security policy.</p>
            </div>

            {/* Iframe */}
            <div className="flex-1 w-full bg-white relative z-10">
              <iframe
                src={url}
                className="w-full h-full border-none"
                title="Job Portal"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
