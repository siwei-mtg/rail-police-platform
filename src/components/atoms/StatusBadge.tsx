import React from 'react';
import { cn } from '../ui/utils';

interface StatusBadgeProps {
  status: 'thinking' | 'completed' | 'error' | 'idle';
  label?: string;
  className?: string;
}

export const StatusBadge = ({ status, label, className }: StatusBadgeProps) => {
  const configs = {
    thinking: {
      color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
      dot: "bg-cyan-400 animate-pulse",
      defaultLabel: "思考中..."
    },
    completed: {
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
      dot: "bg-emerald-400",
      defaultLabel: "已完成"
    },
    error: {
      color: "text-rose-400 bg-rose-500/10 border-rose-500/20",
      dot: "bg-rose-400",
      defaultLabel: "异常"
    },
    idle: {
      color: "text-slate-400 bg-slate-500/10 border-slate-500/20",
      dot: "bg-slate-400",
      defaultLabel: "待命"
    }
  };

  const config = configs[status];

  return (
    <div className={cn(
      "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-[10px] font-medium font-mono uppercase tracking-wider",
      config.color,
      className
    )}>
      <span className={cn("w-1.5 h-1.5 rounded-full", config.dot)} />
      {label || config.defaultLabel}
    </div>
  );
};
