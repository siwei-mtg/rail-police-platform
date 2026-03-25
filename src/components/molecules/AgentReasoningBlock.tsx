import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronRight, BrainCircuit, Sparkles } from 'lucide-react';
import { cn } from '../ui/utils';
import { TypingText } from '../atoms/TypingText';

interface AgentReasoningBlockProps {
  content: string;
  isFinished: boolean; // Corresponds to isPlanningCollapsed being true (meaning automatic flow finished)
}

export const AgentReasoningBlock = ({ content, isFinished }: AgentReasoningBlockProps) => {
  const [isOpen, setIsOpen] = useState(!isFinished);

  // Sync internal state when external finished state changes
  // When isFinished becomes true (auto-collapse), we close it.
  useEffect(() => {
    if (isFinished) {
      setIsOpen(false);
    } else {
      setIsOpen(true);
    }
  }, [isFinished]);

  return (
    <div className="mb-3 border border-slate-800 rounded-lg overflow-hidden bg-slate-900/30">
      {/* Header / Toggle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-full flex items-center gap-2 px-3 py-2 text-xs font-medium transition-colors hover:bg-slate-800/50",
          !isFinished ? "bg-cyan-950/30" : "bg-transparent"
        )}
      >
        <div className="flex items-center gap-2 flex-1">
           {/* Dynamic Icon & Text */}
          {!isFinished ? (
            <>
              <div className="relative">
                <BrainCircuit className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <motion.div 
                  className="absolute inset-0 bg-cyan-400 blur-[8px]"
                  animate={{ opacity: [0.2, 0.6, 0.2] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-x">
                思考中...
              </span>
            </>
          ) : (
            <>
              <BrainCircuit className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-slate-500">思考过程</span>
            </>
          )}
        </div>

        <div className={cn("text-slate-600 transition-transform duration-200", isOpen && "rotate-180")}>
          <ChevronDown size={14} />
        </div>
      </button>

      {/* Content Area */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-3 pb-3 pt-1 border-t border-slate-800/50">
              <div className="text-xs text-slate-400/90 font-mono leading-relaxed pl-6 border-l border-slate-800 ml-1.5 mt-1">
                {!isFinished ? (
                  <TypingText 
                    text={content} 
                    speed={50} 
                    className="whitespace-pre-wrap"
                  />
                ) : (
                  <div className="whitespace-pre-wrap">{content}</div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
