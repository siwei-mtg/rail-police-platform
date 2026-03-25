import React from 'react';
import { cn } from '../ui/utils';
import { TrendIndicator } from '../atoms/TrendIndicator';

interface TrendData {
  label: string;
  value: number;
}

interface TechKpiCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon?: React.ReactNode;
  /**
   * Primary color for the accent bar/glow
   */
  accentColor?: string;
  /**
   * Array of trends (e.g., [ {label: '同比', value: 12}, {label: '环比', value: -5} ])
   */
  trends?: TrendData[];
  /**
   * Whether rising numbers are bad (true for accidents/deaths)
   */
  reverseTrend?: boolean;
  /**
   * Alignment of the content. 
   * 'left' aligns content to the left (default).
   * 'right' aligns content to the right.
   */
  align?: 'left' | 'right';
  className?: string;
}

export const TechKpiCard = ({
  title,
  value,
  unit,
  icon,
  accentColor = '#3b82f6', // Default blue
  trends = [],
  reverseTrend = false,
  align = 'left',
  className
}: TechKpiCardProps) => {
  const isRight = align === 'right';

  return (
    <div 
      className={cn(
        "flex flex-col justify-center h-full",
        isRight ? "items-end" : "items-start",
        className
      )}
    >
      {/* Top: Value & Trends */}
      <div className={cn("flex items-end gap-3 mb-2", isRight && "flex-row-reverse")}>
        {/* Big Value */}
        <div className={cn("flex items-baseline", isRight && "flex-row-reverse")}>
          <span 
            className="text-4xl font-bold text-white tracking-tight font-mono leading-none"
            style={{ textShadow: '0 0 15px rgba(255, 255, 255, 0.6)' }}
          >
            {value}
          </span>
          {unit && <span className={cn("text-sm text-slate-500 font-medium", isRight ? "mr-1" : "ml-1")}>{unit}</span>}
        </div>

        {/* Trends (Stacked to the side of value) */}
        {trends.length > 0 && (
          <div className={cn("flex flex-col gap-0.5 mb-1", isRight ? "items-end" : "items-start")}>
            {trends.map((trend, idx) => (
              <TrendIndicator
                key={idx}
                label={trend.label}
                value={trend.value}
                reverseColor={reverseTrend}
                className="text-xs font-medium" // Increased visibility
              />
            ))}
          </div>
        )}
      </div>

      {/* Middle: Decorative Divider (Mimics the image) */}
      <div className={cn("flex items-center gap-0 mb-2 opacity-80 w-full", isRight && "flex-row-reverse")}>
        {/* Dot/Icon anchor */}
        <div className={cn("relative flex items-center justify-center w-3 h-3", isRight ? "ml-1" : "mr-1")}>
           <div 
             className="absolute w-2 h-2 rounded-full opacity-60 animate-pulse" 
             style={{ backgroundColor: accentColor }}
           />
           <div 
             className="relative w-1 h-1 rounded-full bg-white" 
           />
        </div>
        {/* Line */}
        <div 
          className={cn(
            "h-[1px] flex-1",
            isRight 
              ? "bg-gradient-to-l from-slate-600 to-transparent" 
              : "bg-gradient-to-r from-slate-600 to-transparent"
          )}
        />
      </div>

      {/* Bottom: Title */}
      <div className={cn("flex items-center gap-2", isRight ? "pr-1 flex-row-reverse" : "pl-1")}>
        {/* We keep the icon optional, but text is the focus */}
        <span className="text-sm text-slate-400 font-medium tracking-wide">{title}</span>
      </div>
    </div>
  );
};
