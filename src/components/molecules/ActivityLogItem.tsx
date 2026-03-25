import React from 'react';
import { cn } from '../ui/utils';

export interface ActivityLogItemProps {
  time: string;
  content: React.ReactNode;
  isLatest?: boolean;
  dotColor?: string; // Tailwind color class e.g. "bg-cyan-500"
}

export const ActivityLogItem = ({ time, content, isLatest = false, dotColor }: ActivityLogItemProps) => {
  return (
    <div className="relative pb-4 last:pb-0 pl-4 border-l border-slate-800 ml-1.5">
      <div className={cn(
        "absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full ring-4 ring-[#020617]",
        dotColor ? dotColor : (isLatest ? "bg-cyan-500" : "bg-slate-600"),
        isLatest && "animate-pulse"
      )} />
      <div className="text-xs text-slate-500 mb-0.5 font-mono">{time}</div>
      <div className="text-sm text-slate-300 leading-relaxed">
        {content}
      </div>
    </div>
  );
};
