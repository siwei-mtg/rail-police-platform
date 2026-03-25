import React from 'react';
import { cn } from '../ui/utils';

interface SectionHeaderProps {
  title: string;
  icon: React.ReactNode;
  className?: string;
}

export const SectionHeader = ({ title, icon, className }: SectionHeaderProps) => (
  <div className={cn("flex items-center gap-2 pl-2 border-l-4 border-cyan-500 h-6 shrink-0", className)}>
    <span className="text-cyan-400">
      {React.isValidElement(icon) ? React.cloneElement(icon as React.ReactElement, { size: 18 }) : icon}
    </span>
    <h2 className="text-base font-bold text-white tracking-wide uppercase font-mono shadow-cyan-500/50 drop-shadow-[0_0_5px_rgba(6,182,212,0.5)]">
      {title}
    </h2>
  </div>
);
