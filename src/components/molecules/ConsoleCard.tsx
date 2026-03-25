import React from 'react';
import { cn } from '../ui/utils';

interface ConsoleCardProps {
  index: string; // "01"
  title: string;
  subtitle: string;
  onClick?: () => void;
  className?: string;
}

export const ConsoleCard = ({
  index,
  title,
  subtitle,
  onClick,
  className
}: ConsoleCardProps) => {
  return (
    <div 
      onClick={onClick}
      className={cn(
        "relative w-[220px] h-[220px] rounded-[12px] cursor-pointer group transition-all duration-300",
        "bg-slate-900/60 hover:bg-slate-800/80 backdrop-blur-md",
        "border border-cyan-500/30 hover:border-cyan-400/80 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]",
        className
      )}
    >
      <div className="flex flex-col h-full justify-between p-6 relative overflow-hidden">
        {/* Number */}
        <div className="text-[56px] leading-none italic font-bold text-slate-700/50 group-hover:text-cyan-500/20 group-hover:scale-110 group-hover:translate-x-2 transition-all duration-500 origin-top-left font-['Futura',sans-serif]">
          {index}
        </div>
        
        {/* Text Content */}
        <div className="mt-auto z-10">
           <div className="text-[24px] font-bold text-slate-200 mb-1 group-hover:text-white transition-colors font-['YouSheBiaoTiHei',sans-serif]">
             {title}
           </div>
           <div className="text-[14px] text-slate-400 uppercase tracking-wider group-hover:text-cyan-400 transition-colors">
             {subtitle}
           </div>
        </div>

        {/* Decorative corner glow */}
        <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-cyan-500/10 blur-xl rounded-full group-hover:bg-cyan-400/20 transition-all" />
      </div>
    </div>
  );
};
