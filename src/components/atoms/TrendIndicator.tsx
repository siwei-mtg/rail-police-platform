import React from 'react';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';
import { cn } from '../ui/utils';

export interface TrendIndicatorProps {
  /** The trend value (can be percentage or absolute, but typically rendered as % in badge mode) */
  value: number;
  /** Label to display next to the indicator (optional) */
  label?: string;
  /** Suffix for the value (default: '%') */
  suffix?: string;
  /**
   * Style variant:
   * - 'simple': Text with icon (default)
   * - 'badge': FUI-style capsule with background
   */
  variant?: 'simple' | 'badge';
  /**
   * If true, positive values are red (bad) and negative are green (good).
   * Default: false (positive is green/good).
   */
  reverseColor?: boolean;
  className?: string;
}

export const TrendIndicator = ({
  value,
  label,
  suffix = '%',
  variant = 'simple',
  reverseColor = false,
  className
}: TrendIndicatorProps) => {
  const isPositive = value > 0;
  const isZero = value === 0;
  const isNegative = value < 0;

  // Color Logic
  // Default: Positive = Green (Good), Negative = Red (Bad)
  // Reverse: Positive = Red (Bad), Negative = Green (Good)
  const isGood = reverseColor ? isNegative : isPositive;
  const isBad = reverseColor ? isPositive : isNegative;

  if (variant === 'badge') {
    // FUI Badge Style (from dashboard/molecules/TrendIndicator)
    return (
      <div className={cn("flex items-center gap-2", className)}>
        <div className={cn(
          "flex items-center gap-1 px-1.5 py-0.5 rounded-[4px] border text-[10px] md:text-xs font-bold backdrop-blur-sm transition-colors",
          isGood ? "bg-[#00ffc8]/10 border-[#00ffc8]/40 text-[#00ffc8]" :
          isBad ? "bg-red-500/10 border-red-500/40 text-red-400" :
          "bg-gray-500/10 border-gray-500/40 text-gray-400"
        )}>
           <span className="flex items-center">
             {isPositive ? (
                 <ArrowUp className="w-2.5 h-2.5" strokeWidth={3} />
             ) : isNegative ? (
                 <ArrowDown className="w-2.5 h-2.5" strokeWidth={3} />
             ) : (
                 <Minus className="w-2.5 h-2.5" strokeWidth={3} />
             )}
           </span>
           <span>{Math.abs(value)}{suffix}</span>
        </div>
        {label && (
            <span className="text-[#b8d4e6] text-[10px] md:text-xs font-medium opacity-70 whitespace-nowrap overflow-hidden text-ellipsis">
                {label}
            </span>
        )}
      </div>
    );
  }

  // Simple Text Style (from atoms/TrendIndicator)
  let colorClass = "text-slate-400";
  if (!isZero) {
    colorClass = isGood ? "text-green-500" : "text-red-500";
  }

  return (
    <div className={cn("flex items-center gap-1.5 text-xs font-medium", className)}>
      {label && <span className="text-slate-500 opacity-80">{label}</span>}
      <div className={cn("flex items-center gap-0.5", colorClass)}>
        {isPositive && <ArrowUp className="w-3 h-3" />}
        {!isPositive && !isZero && <ArrowDown className="w-3 h-3" />}
        {isZero && <Minus className="w-3 h-3" />}
        <span>{Math.abs(value)}{suffix}</span>
      </div>
    </div>
  );
};
