import React from 'react';
import { MessageCircleQuestion } from 'lucide-react';
import { cn } from '../ui/utils';

interface CommonQuestionItemProps {
  text: string;
  onClick?: () => void;
  className?: string;
}

export const CommonQuestionItem = ({ text, onClick, className }: CommonQuestionItemProps) => {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "group w-full flex items-center gap-4 p-3 rounded-xl border border-slate-800/60 bg-slate-900/40 hover:bg-slate-800/60 hover:border-slate-700 hover:shadow-lg transition-all text-left animate-in fade-in slide-in-from-bottom-2 duration-500",
        className
      )}
    >
      <div className="shrink-0 w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500/20 group-hover:text-cyan-300 transition-colors">
        <MessageCircleQuestion size={18} />
      </div>
      <span className="text-sm text-slate-300 group-hover:text-white font-medium tracking-wide transition-colors">
        {text}
      </span>
    </button>
  );
};
