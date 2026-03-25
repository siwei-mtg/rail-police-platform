import React from 'react';
import { Clock, ShieldAlert, Zap, ChevronRight } from 'lucide-react';
import { cn } from '../ui/utils';

export interface Scheme {
  id: string;
  title: string;
  description: string;
  duration: string;
  risk: 'low' | 'medium' | 'high';
  successRate: number;
  tags: string[];
}

interface SchemeCardProps {
  scheme: Scheme;
  onClick: () => void;
  className?: string;
}

export const SchemeCard = ({ scheme, onClick, className }: SchemeCardProps) => {
  const riskColors = {
    low: "text-emerald-400 border-emerald-400/30 bg-emerald-950/20",
    medium: "text-yellow-400 border-yellow-400/30 bg-yellow-950/20",
    high: "text-red-400 border-red-400/30 bg-red-950/20",
  };

  return (
    <div 
      onClick={onClick}
      className={cn(
        "relative p-3 border border-[#2a3b4c] bg-[#0f172a] rounded cursor-pointer group hover:border-cyan-500/50 hover:bg-[#1e293b] transition-all",
        className
      )}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-sm font-bold text-slate-200 group-hover:text-cyan-300 transition-colors uppercase tracking-wide">
          {scheme.title}
        </h3>
        <span className={cn("text-xs px-1.5 py-0.5 rounded border uppercase font-bold", riskColors[scheme.risk])}>
          {scheme.risk === 'high' ? '高风险' : scheme.risk === 'medium' ? '中风险' : '低风险'}
        </span>
      </div>

      <p className="text-xs text-slate-400 mb-3 line-clamp-2 leading-relaxed">
        {scheme.description}
      </p>

      <div className="flex items-center gap-3 text-xs text-slate-500 font-mono">
        <span className="flex items-center gap-1">
          <Clock size={12} /> {scheme.duration}
        </span>
        <span className="flex items-center gap-1">
          <Zap size={12} className="text-yellow-500" /> {scheme.successRate}% 成功率
        </span>
      </div>

      <ChevronRight size={14} className="absolute right-2 bottom-2 text-slate-600 group-hover:text-cyan-400 transition-colors" />
    </div>
  );
};
