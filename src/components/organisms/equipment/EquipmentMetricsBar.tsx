import React from 'react';
import { Package, Download, Wrench, Clock, RotateCcw } from 'lucide-react';
import { Button } from '../../ui/button';

interface MetricCardProps {
    label: string;
    value: string | number;
    icon: React.ReactNode;
    trend?: string;
    trendUp?: boolean;
    color?: string; // Icon/Trend color
}

const MetricCard = ({ label, value, icon, trend, trendUp, color = "text-cyan-400" }: MetricCardProps) => (
    <div className="flex flex-col p-4 bg-slate-900/50 border border-slate-800 rounded-lg relative overflow-hidden group h-32 justify-between">
        <div className={`absolute top-0 right-0 p-3 opacity-20 group-hover:opacity-40 transition-opacity ${color}`}>
            {React.cloneElement(icon as React.ReactElement, { size: 40 })}
        </div>
        <div>
            <div className="text-xs text-slate-500 mb-1 z-10 uppercase tracking-wider">{label}</div>
            <div className="text-2xl font-bold text-white z-10 font-display">{value}</div>
        </div>
        {trend && (
             <div className="text-[10px] z-10 flex items-center gap-1">
                <span className={trendUp ? "text-emerald-400" : "text-rose-400"}>{trend}</span>
                <span className="text-slate-600">vs 上月</span>
             </div>
        )}
    </div>
);

export const EquipmentMetricsBar = () => {
    return (
        <div className="flex gap-4 p-4 bg-[#0B1221] border-b border-slate-800 shrink-0">
             {/* Metrics Grid - Flexible width */}
             <div className="grid grid-cols-3 gap-4 flex-1">
                {/* 1. Equipment Total */}
                <MetricCard 
                    label="装备总数" 
                    value="8,540" 
                    icon={<Package />} 
                    color="text-blue-400"
                    trend="+120"
                    trendUp
                />
                
                {/* 2. Pending Repair */}
                 <MetricCard 
                    label="待维修" 
                    value="12" 
                    icon={<Wrench />} 
                    color="text-orange-400"
                    trend="-2"
                    trendUp={true} // Lower is better, so technically 'green' direction, but let's stick to standard up/down semantics or color
                />

                {/* 3. Pending Return */}
                <MetricCard 
                    label="待归还" 
                    value="45" 
                    icon={<RotateCcw />} 
                    color="text-purple-400"
                    trend="+5"
                    trendUp={false} // Higher pending return might be bad?
                />
             </div>

             {/* Action Area */}
             <div className="flex items-center pl-4 border-l border-slate-800">
                <Button variant="outline" className="h-full border-slate-700 hover:bg-slate-800 text-slate-300 gap-2">
                    <Download size={16} />
                    导出报表
                </Button>
             </div>
        </div>
    );
};
