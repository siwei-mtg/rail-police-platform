import React from 'react';
import { motion } from 'motion/react';

export const ThinkingIndicator = () => {
  return (
    <div className="flex w-full gap-4 max-w-3xl mx-auto justify-start">
      <div className="w-8 h-8 rounded-full bg-cyan-950/50 border border-cyan-500/30 flex items-center justify-center shrink-0 mt-1">
          <motion.div 
             animate={{ rotate: 360 }}
             transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
             className="w-4 h-4 rounded-full border-2 border-cyan-500/30 border-t-cyan-400"
          />
      </div>

      <div className="px-5 py-3.5 rounded-2xl bg-slate-900/60 rounded-tl-sm border border-slate-800 backdrop-blur-sm flex items-center gap-1.5 min-w-[80px]">
        <motion.div
            className="w-2 h-2 rounded-full bg-cyan-400"
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0 }}
        />
        <motion.div
            className="w-2 h-2 rounded-full bg-cyan-400"
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
        />
        <motion.div
            className="w-2 h-2 rounded-full bg-cyan-400"
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
        />
      </div>
    </div>
  );
};
