import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

export interface AttendanceStatCardProps {
    title: string;
    value: number | string;
    total?: number;
    icon: React.ReactNode;
    trend?: 'up' | 'down' | 'neutral';
    trendValue?: string;
    color: 'blue' | 'emerald' | 'rose' | 'amber';
}

const COLOR_STYLES: Record<string, { wrapper: string; icon: string }> = {
    blue: {
        wrapper: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
        icon: 'text-blue-400',
    },
    emerald: {
        wrapper: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        icon: 'text-emerald-400',
    },
    rose: {
        wrapper: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
        icon: 'text-rose-400',
    },
    amber: {
        wrapper: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
        icon: 'text-amber-400',
    },
};

export const AttendanceStatCard = ({ title, value, total, icon, trend, trendValue, color }: AttendanceStatCardProps) => {
    const style = COLOR_STYLES[color] || COLOR_STYLES.blue;

    return (
        <div className={`flex flex-col p-4 rounded-xl border bg-slate-900/50 backdrop-blur-sm ${style.wrapper}`}>
            <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-medium uppercase tracking-wider opacity-80">{title}</span>
                <div className={`p-1.5 rounded-lg bg-black/20 ${style.icon}`}>
                    {icon}
                </div>
            </div>
            <div className="flex items-end gap-2 mt-auto">
                <span className="text-2xl font-bold text-white">{value}</span>
                {total && <span className="text-sm text-slate-400 mb-1">/ {total}</span>}
            </div>
            {trendValue && (
                <div className="flex items-center gap-1 mt-2 text-xs opacity-70">
                    {trend === 'up' ? <ArrowUp size={12} /> : trend === 'down' ? <ArrowDown size={12} /> : null}
                    <span>{trendValue} 较昨日</span>
                </div>
            )}
        </div>
    );
};
