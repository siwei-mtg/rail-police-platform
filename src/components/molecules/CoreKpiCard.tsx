import React, { useMemo } from "react";
import ReactECharts from "echarts-for-react";
import { ArrowUp, ArrowDown } from "lucide-react";
import * as echarts from "echarts";

interface CoreKpiCardProps {
  title: string;
  value: string;
  trend: number; // Percentage value (e.g., 12.3)
  trendLabel?: string; // e.g., "vs 昨日"
  chartData?: { value: number }[]; // Array for sparkline
  className?: string;
}

export const CoreKpiCard = ({
  title,
  value,
  trend,
  trendLabel = "环比",
  chartData,
  className = "",
}: CoreKpiCardProps) => {
  const isPositive = trend >= 0;

  // Default dummy data if none provided
  const data = useMemo(() => {
    return chartData && chartData.length > 0
      ? chartData
      : [
          { value: 40 },
          { value: 30 },
          { value: 45 },
          { value: 50 },
          { value: 65 },
          { value: 60 },
          { value: 80 },
        ];
  }, [chartData]);

  const option = useMemo(() => {
    return {
      grid: {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        show: false,
      },
      xAxis: {
        type: "category",
        show: false,
        boundaryGap: false,
        data: data.map((_, i) => i),
      },
      yAxis: {
        type: "value",
        show: false,
        min: (value: { min: number }) => value.min * 0.8, // Dynamic min to make chart look good
      },
      series: [
        {
          data: data.map((d) => d.value),
          type: "line",
          smooth: true,
          showSymbol: false,
          lineStyle: {
            width: 2,
            color: "#22d3ee",
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(
              0,
              0,
              0,
              1,
              [
                { offset: 0, color: "rgba(34, 211, 238, 0.5)" },
                { offset: 1, color: "rgba(34, 211, 238, 0)" },
              ],
            ),
          },
          animationDuration: 1500,
        },
      ],
    };
  }, [data]);

  return (
    <div
      className={`relative flex flex-col p-5 bg-[linear-gradient(180deg,rgba(6,182,212,0.1)_0%,rgba(2,6,23,0.8)_100%)] border border-cyan-500/30 rounded-xl overflow-hidden group ${className}`}
    >
      {/* Corner Accents (FUI Style) */}
      <div className="absolute top-0 left-0 w-2 h-2 border-l-2 border-t-2 border-cyan-400 rounded-tl-[2px]" />
      <div className="absolute top-0 right-0 w-2 h-2 border-r-2 border-t-2 border-cyan-400 rounded-tr-[2px]" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-l-2 border-b-2 border-cyan-400 rounded-bl-[2px]" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-r-2 border-b-2 border-cyan-400 rounded-br-[2px]" />

      {/* Ambient Glow */}
      <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[120px] h-[120px] bg-cyan-400/20 blur-[60px] rounded-full pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 mb-2">
        <h3 className="text-slate-300 font-medium text-sm tracking-widest opacity-90">
          {title}
        </h3>
      </div>

      {/* Main Value */}
      <div className="relative z-10 mb-3">
        <div className="text-5xl font-bold text-white tracking-tight font-sans drop-shadow-[0_0_15px_rgba(34,211,238,0.6)]">
          {value}
        </div>
      </div>

      {/* Trend Badge */}
      <div className="relative z-10 flex items-center gap-3 mb-4">
        <div
          className={`
          flex items-center gap-1 px-2.5 py-1 rounded-[6px] text-sm font-bold border backdrop-blur-sm
          ${
            isPositive
              ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.2)]"
              : "bg-rose-500/10 border-rose-500/40 text-rose-400 shadow-[0_0_10px_rgba(244,63,94,0.2)]"
          }
        `}
        >
          {isPositive ? (
            <ArrowUp size={14} strokeWidth={3} />
          ) : (
            <ArrowDown size={14} strokeWidth={3} />
          )}
          {Math.abs(trend)}%
        </div>
        <span className="text-slate-500 text-xs font-mono">
          {trendLabel}
        </span>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent mb-4" />

      {/* Sparkline Chart */}
      <div className="relative z-10 flex-1 min-h-[50px] w-full">
        <ReactECharts
          option={option}
          style={{ height: "100%", width: "100%" }}
        />
      </div>
    </div>
  );
};