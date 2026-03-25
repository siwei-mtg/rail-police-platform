import React from 'react';
import { cn } from '../ui/utils';

interface StatusCardProps {
  label: string;
  count: number;
  colorClass: string;
  icon?: React.ComponentType<{ size?: number }>;
}

export const StatusCard = ({ label, count, colorClass, icon: Icon }: StatusCardProps) => (
  <div className="flex-1 bg-slate-900/50 border border-slate-800 p-3 rounded-lg flex flex-col items-center justify-center gap-1 group hover:border-slate-700 transition-colors">
    <div className={cn("text-2xl font-bold font-display", colorClass)}>{count}</div>
    <div className="text-[10px] text-slate-500 uppercase tracking-wider flex items-center gap-1">
      {Icon && <Icon size={10} />}
      {label}
    </div>
  </div>
);
