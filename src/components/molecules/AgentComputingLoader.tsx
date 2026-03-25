import React from 'react';
import { RefreshCw, Sparkles } from 'lucide-react';
import { cn } from '../ui/utils';

interface AgentComputingLoaderProps {
  text?: string;
  className?: string;
}

export const AgentComputingLoader = ({ text = "智能体计算中...", className }: AgentComputingLoaderProps) => {
  return (
    <div className={cn(
      "py-6 px-4 flex flex-col items-center justify-center bg-cyan-950/10 border border-cyan-500/20 rounded-lg border-dashed animate-pulse",
      className
    )}>
      <div className="flex items-center gap-2 mb-3">
        <div className="relative">
             <RefreshCw className="w-4 h-4 text-cyan-400 animate-spin" />
             <Sparkles className="w-2 h-2 text-cyan-200 absolute -top-1 -right-1 animate-pulse" />
        </div>
        <span className="text-xs font-bold text-cyan-400 tracking-wider">{text}</span>
      </div>
      <div className="w-32 h-0.5 bg-slate-800 rounded-full overflow-hidden opacity-50">
        <div className="h-full bg-cyan-500 animate-[loading_1.5s_ease-in-out_infinite]" />
      </div>
    </div>
  );
};
