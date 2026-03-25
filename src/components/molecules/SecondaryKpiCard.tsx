import React from "react";
import { ArrowUp, ArrowDown } from "lucide-react";

interface SecondaryKpiCardProps {
  title: string;
  value: string;
  trend: number; // Percentage value (e.g., 12.3)
  trendLabel?: string; // e.g., "环比"
  unit?: string;
  className?: string;
}

export const SecondaryKpiCard = ({
  title,
  value,
  trend,
  trendLabel = "环比",
  unit,
  className = "",
}: SecondaryKpiCardProps) => {
  const isPositive = trend >= 0;

  return (
    <div
      className={`relative flex flex-col p-4 bg-[linear-gradient(180deg,rgba(6,182,212,0.1)_0%,rgba(2,6,23,0.8)_100%)] border border-cyan-500/30 rounded-xl overflow-hidden group ${className}`}
    >
      {/* Corner Accents (FUI Style) - Standard Cyan */}
      <div className="absolute top-0 left-0 w-2 h-2 border-l-2 border-t-2 border-cyan-400 rounded-tl-[2px]" />
      <div className="absolute top-0 right-0 w-2 h-2 border-r-2 border-t-2 border-cyan-400 rounded-tr-[2px]" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-l-2 border-b-2 border-cyan-400 rounded-bl-[2px]" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-r-2 border-b-2 border-cyan-400 rounded-br-[2px]" />

      {/* Ambient Glow - Subtle Cyan (matching system) */}
      <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[100px] h-[100px] bg-cyan-400/10 blur-[50px] rounded-full pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 mb-1">
        <h3 className="text-slate-400 font-medium text-xs tracking-widest opacity-90">
          {title}
        </h3>
      </div>

      {/* Main Value - Warm Glow Only Here */}
      <div className="relative z-10 mb-2">
        <div className="flex items-baseline gap-1">
          <div className="text-4xl font-bold text-white tracking-tight font-sans drop-shadow-[0_0_15px_rgba(245,158,11,0.6)]">
            {value}
          </div>
          {unit && <span className="text-sm text-slate-500 font-medium">{unit}</span>}
        </div>
      </div>

      {/* Trend Badge */}
      <div className="relative z-10 flex items-center gap-2">
        <div
          className={`
          flex items-center gap-1 px-2 py-0.5 rounded-[4px] text-xs font-bold border backdrop-blur-sm
          ${
            isPositive
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.15)]"
              : "bg-rose-500/10 border-rose-500/30 text-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.15)]"
          }
        `}
        >
          {isPositive ? (
            <ArrowUp size={12} strokeWidth={3} />
          ) : (
            <ArrowDown size={12} strokeWidth={3} />
          )}
          {Math.abs(trend)}%
        </div>
        <span className="text-slate-600 text-[10px] font-mono">
          {trendLabel}
        </span>
      </div>
    </div>
  );
};
