import React from 'react';
import { headerSvgPaths } from '../atoms/HeaderPaths';
import { cn } from '../ui/utils';

interface HeaderTitleProps {
  title: string;
  className?: string;
}

export const HeaderTitle = ({ title, className }: HeaderTitleProps) => {
  return (
    <div className={cn("relative flex items-center justify-center h-[60px] w-full max-w-[800px]", className)}>
        {/* Background SVG */}
        <div className="absolute inset-0 pointer-events-none text-cyan-500/10">
            <svg className="w-full h-full" viewBox="0 0 1070 63" preserveAspectRatio="none">
                 <path d={headerSvgPaths.centerTop} fill="currentColor" />
                 <path d={headerSvgPaths.centerTop} fill="none" stroke="currentColor" strokeOpacity="0.3" vectorEffect="non-scaling-stroke"/>
            </svg>
        </div>
        
        {/* Glowing Bottom Line */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[30%] h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-70 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />

        {/* Title Text */}
        <h1 className="relative z-10 text-2xl md:text-3xl font-bold tracking-[0.2em] text-white uppercase text-center" 
            style={{ 
                textShadow: '0 0 20px rgba(6,182,212,0.6), 0 0 40px rgba(6,182,212,0.2)',
                background: 'linear-gradient(to bottom, #fff 40%, #22d3ee 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
            }}>
            {title}
        </h1>
    </div>
  );
};
