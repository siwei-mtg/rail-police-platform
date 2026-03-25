import React from 'react';
import { cn } from '../ui/utils';
import { TrendIndicator } from '../atoms/TrendIndicator';

// --- Atoms ---

interface RankBadgeProps {
  rank: number;
}

const RankBadge = ({ rank }: RankBadgeProps) => {
  // Styles based on rank
  const isTop3 = rank <= 3;
  
  return (
    <div className={cn(
      "flex items-center justify-center w-6 h-6 rounded-sm text-xs font-bold font-mono shadow-lg skew-x-[-10deg]",
      // Rank 1-3: Cyber Cyan/Blue with strong glow
      isTop3 && "bg-cyan-500 text-black shadow-[0_0_12px_rgba(6,182,212,0.6)] border border-cyan-300",
      // Rank 4+: Dark tech blue
      !isTop3 && "bg-slate-800 text-slate-400 border border-slate-700"
    )}>
      <span className="skew-x-[10deg]">{rank}</span>
    </div>
  );
};

// --- Molecules ---

export interface RankItem {
  id?: string | number;
  name: string;
  value: number | string;
  unit?: string;
  trend?: number; // Added trend support
  reverseTrend?: boolean; // Added reverse trend support
}

interface TechRankListProps {
  data: RankItem[];
  className?: string;
  /**
   * Only show top N items
   * @default 5
   */
  limit?: number;
}

export const TechRankList = ({ data, className, limit = 5 }: TechRankListProps) => {
  const displayData = data.slice(0, limit);

  return (
    <div className={cn("flex flex-col gap-1 w-full h-full overflow-hidden", className)}>
      {displayData.map((item, index) => {
        const rank = index + 1;
        const isTop3 = rank <= 3;
        
        return (
          <div 
            key={item.id || item.name}
            className={cn(
              "group relative flex flex-1 items-center justify-between px-3 rounded-sm min-h-0",
              "border-l-2 transition-all duration-300",
              // Background & Border styling
              isTop3 
                ? "bg-cyan-950/20 border-cyan-500/50 hover:bg-cyan-900/30" 
                : "bg-slate-900/20 border-slate-700/30 hover:bg-slate-800/40",
            )}
          >
            {/* Hover Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

            {/* Left: Rank + Name */}
            <div className="flex items-center gap-3 z-10 min-w-0 flex-1">
              <RankBadge rank={rank} />
              <span className={cn(
                "text-sm font-medium transition-colors truncate",
                isTop3 ? "text-cyan-100 group-hover:text-white group-hover:shadow-[0_0_10px_rgba(34,211,238,0.4)]" : "text-slate-400 group-hover:text-slate-200"
              )}>
                {item.name}
              </span>
            </div>

            {/* Right: Value & Trend */}
            <div className="flex items-center gap-3 z-10 shrink-0">
               {/* Trend Indicator */}
               {item.trend !== undefined && (
                  <TrendIndicator 
                    value={item.trend} 
                    reverseColor={item.reverseTrend}
                    className="text-xs"
                    showIcon={true}
                  />
               )}
               
               <div className="flex items-end gap-1">
                  <span className={cn(
                    "text-base font-bold font-mono tracking-widest",
                    isTop3 ? "text-cyan-400" : "text-slate-500"
                  )}>
                    {item.value}
                  </span>
                  {item.unit && (
                    <span className="text-xs text-slate-600 mb-0.5 transform scale-90 origin-bottom-left">{item.unit}</span>
                  )}
               </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
