import React from 'react';
import { cn } from '../ui/utils';
import { ArrowUp, ArrowDown } from 'lucide-react';

interface SubStat {
    label: string;
    value: string | number;
}

interface DataMetricCardProps {
    title: string;
    value: string;
    unit?: string;
    trend: number;
    subStats: SubStat[];
    isUpdateCard?: boolean;
    updateTime?: string;
    className?: string;
}

const DataMetricCard = ({
    title,
    value,
    unit,
    trend,
    subStats,
    isUpdateCard,
    updateTime,
    className
}: DataMetricCardProps) => {
    return (
        <div className={cn(
            "relative flex flex-col p-5 rounded-xl border border-cyan-500/30 bg-[#0A0E27]/60 backdrop-blur-sm overflow-hidden group hover:border-cyan-400/50 transition-all duration-300",
            className
        )}>
            {/* Background Gradient Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent pointer-events-none" />
            
            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-2 h-2 border-l-2 border-t-2 border-cyan-500/50 rounded-tl-sm" />
            <div className="absolute top-0 right-0 w-2 h-2 border-r-2 border-t-2 border-cyan-500/50 rounded-tr-sm" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-l-2 border-b-2 border-cyan-500/50 rounded-bl-sm" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-r-2 border-b-2 border-cyan-500/50 rounded-br-sm" />

            {/* Header */}
            <h3 className="text-sm font-bold text-white tracking-wider mb-1 uppercase relative z-10">
                {title}
            </h3>

            {/* Main Value Area */}
            <div className="mt-2 mb-4 relative z-10">
                {isUpdateCard ? (
                    <div className="flex flex-col">
                         <div className="text-xl font-bold text-white tracking-wide">
                            {updateTime}
                        </div>
                    </div>
                ) : (
                    <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-bold text-white tracking-tight font-sans">{value}</span>
                        {unit && <span className="text-lg text-cyan-400 font-medium">{unit}</span>}
                    </div>
                )}
            </div>

            {/* Trend & Chart Area */}
            <div className="flex items-center gap-3 mb-4 relative z-10">
                <div className={cn(
                    "flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold",
                    "bg-teal-500/20 text-teal-300 border border-teal-500/30"
                )}>
                    <ArrowUp size={10} strokeWidth={3} />
                    <span>+{trend}%</span>
                </div>
                <span className="text-xs text-slate-400">vs 昨日</span>
                
                {/* Simple Sparkline SVG */}
                <div className="flex-1 h-6 ml-2">
                    <svg width="100%" height="100%" viewBox="0 0 100 24" preserveAspectRatio="none" className="overflow-visible">
                        <path 
                            d="M0,20 C20,20 30,10 50,15 C70,20 80,5 100,2" 
                            fill="none" 
                            stroke="#06b6d4" 
                            strokeWidth="1.5"
                            className="drop-shadow-[0_0_4px_rgba(6,182,212,0.5)]"
                        />
                        <defs>
                            <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.2" />
                                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
                            </linearGradient>
                        </defs>
                        <path 
                            d="M0,20 C20,20 30,10 50,15 C70,20 80,5 100,2 V24 H0 Z" 
                            fill="url(#grad)" 
                        />
                    </svg>
                </div>
            </div>

            {/* Divider */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent mb-3" />

            {/* Sub Stats */}
            <div className="flex flex-col gap-2 relative z-10">
                {subStats.map((stat, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs">
                        <span className="text-slate-300">{stat.label}</span>
                        <span className="text-white font-mono font-medium">{stat.value}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DataMetricCard;
