import React from 'react';
import { cn } from '../ui/utils';

interface TechCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  children: React.ReactNode;
  backgroundImage?: string;
  backgroundOpacity?: number;
  enableFlashing?: boolean;
  action?: React.ReactNode;
}

export const TechCard = ({ 
  title, 
  children, 
  className, 
  backgroundImage, 
  backgroundOpacity = 0.3,
  enableFlashing = false,
  action,
  ...props 
}: TechCardProps) => {
  return (
    <div 
      className={cn(
        "relative flex flex-col min-w-0 min-h-0",
        "bg-[hsl(var(--card))/80] backdrop-blur-md border border-[hsl(var(--border))] rounded-[16px] overflow-hidden p-5",
        "group transition-all duration-300 hover:bg-[hsl(var(--card))/95] hover:border-[hsl(var(--primary)/0.4)] hover:shadow-[0_8px_30px_hsl(var(--primary)/0.2)]",
        className
      )} 
      {...props}
    >
      {/* 0. Optional Image Background */}
      {backgroundImage && (
        <div className="absolute inset-0 z-0">
          <img 
            src={backgroundImage} 
            alt="" 
            className={cn(
              "w-full h-full object-cover mix-blend-screen pointer-events-none group-hover:scale-110 transition-transform duration-700",
              enableFlashing && "animate-[police-flash_3s_ease-in-out_infinite]"
            )}
            style={{ opacity: backgroundOpacity }}
          />
          <div 
            className="absolute inset-0 bg-gradient-to-t from-[#0a0e27] via-[#0a0e27]/60 to-[#0a0e27]/20" 
          />
        </div>
      )}

      {/* 1. Background Effects */}
      <div className="absolute -right-10 -top-10 w-40 h-40 bg-[hsl(var(--primary))] blur-[100px] opacity-[0.05] group-hover:opacity-[0.1] transition-opacity duration-500 pointer-events-none" />
      
      {/* 2. Header Section */}
      {title && (
        <div className="relative z-10 flex items-center justify-between shrink-0 mb-4 pb-2 border-b border-white/5">
          <div className="flex items-center gap-2">
             {/* Tech Accent Mark */}
             <div className="w-0.5 h-3.5 bg-gradient-to-b from-[hsl(var(--primary))] to-transparent rounded-full opacity-80" />
             <h3 className="text-sm font-semibold text-slate-300 tracking-wider uppercase font-mono group-hover:text-[hsl(var(--primary))] transition-colors duration-300">
               {title}
             </h3>
          </div>
          
          {/* Action or Tech Dots */}
          {action ? (
            <div className="flex items-center">
              {action}
            </div>
          ) : (
            <div className="flex gap-1 opacity-30 group-hover:opacity-60 transition-opacity">
              <div className="w-1 h-1 rounded-full bg-slate-500"></div>
              <div className="w-1 h-1 rounded-full bg-slate-500"></div>
            </div>
          )}
        </div>
      )}

      {/* 
          3. Content Section
          Robust layout for Recharts:
          Use absolute positioning to ensure the container has strict dimensions
          derived from the parent flex item, avoiding "0" or "-1" size issues during initial render.
      */}
      <div className="relative z-10 flex-1 min-h-0 w-full">
         <div className="absolute inset-0 w-full h-full overflow-hidden">
            {children}
         </div>
      </div>

      {/* 4. Bottom Interactive Progress Line */}
      <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[hsl(var(--primary))] to-transparent group-hover:w-full transition-all duration-700 ease-out" />
    </div>
  );
};
