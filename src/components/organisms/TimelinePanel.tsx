import React from 'react';
import { X, Clock } from 'lucide-react';
import { cn } from '../ui/utils';

interface TimelinePanelProps {
  children: React.ReactNode;
  onClose: () => void;
  title?: string;
  className?: string;
}

export const TimelinePanel = ({ children, onClose, title = "Operation Timeline", className }: TimelinePanelProps) => {
  return (
    <div className={cn(
      "absolute bottom-6 left-1/2 -translate-x-1/2 w-[800px] max-w-[90vw] bg-[#020617]/95 backdrop-blur-xl border border-[#1e293b] shadow-2xl shadow-black/80 rounded-lg flex flex-col overflow-hidden pointer-events-auto z-30 animate-in slide-in-from-bottom-10 duration-500",
      className
    )}>
      {/* Header */}
      <div className="h-10 border-b border-[#1e293b] flex items-center justify-between px-4 bg-[#0f172a]/50 shrink-0">
         <div className="flex items-center gap-2">
            <Clock size={14} className="text-cyan-400" />
            <span className="text-xs font-bold text-slate-200 uppercase tracking-widest">
                {title}
            </span>
         </div>
         <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
            <X size={14} />
         </button>
      </div>

      {/* Content */}
      <div className="p-4">
        {children}
      </div>
    </div>
  );
};
