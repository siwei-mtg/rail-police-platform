import React from 'react';
import { cn } from '../ui/utils';

export type TimePeriod = 'day' | 'week' | 'month' | 'year';

interface TimePeriodSelectorProps {
  value: TimePeriod;
  onChange: (value: TimePeriod) => void;
  className?: string;
}

export const TimePeriodSelector = ({ value, onChange, className }: TimePeriodSelectorProps) => {
  const options: { label: string; value: TimePeriod }[] = [
    { label: '本日', value: 'day' },
    { label: '本周', value: 'week' },
    { label: '本月', value: 'month' },
    { label: '本年', value: 'year' },
  ];

  return (
    <div className={cn("inline-flex items-center p-1 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-700/50 pointer-events-auto", className)}>
      {options.map((opt) => {
        const isActive = value === opt.value;
        return (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={cn(
              "px-4 py-1.5 text-xs font-medium rounded-full transition-all duration-300 relative overflow-hidden",
              isActive 
                ? "text-white shadow-[0_0_15px_hsl(var(--primary)/0.5)]" 
                : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
            )}
          >
            {isActive && (
              <div className="absolute inset-0 bg-primary opacity-100 z-[-1]" />
            )}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
};
