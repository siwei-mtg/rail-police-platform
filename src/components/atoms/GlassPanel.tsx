import React from 'react';
import { cn } from '../ui/utils';

interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const GlassPanel = ({ children, className, ...props }: GlassPanelProps) => {
  return (
    <div
      className={cn(
        // Base Glass Styles
        "bg-[#0f172a]/60 backdrop-blur-md rounded-2xl border border-white/10 shadow-2xl",
        // Hover Glow Effect
        "transition-all duration-500 ease-in-out",
        "hover:border-blue-400/50 hover:shadow-[0_0_40px_-10px_rgba(59,130,246,0.5)]",
        // Allow overriding/extending
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
