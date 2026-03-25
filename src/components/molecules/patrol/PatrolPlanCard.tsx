import React from 'react';
import { MapPin, ChevronRight } from 'lucide-react';
import { cn } from '../../ui/utils';

export interface PatrolPlanProps {
    id: string;
    name: string;
    status: 'active' | 'pending' | 'completed' | 'warning';
    teamName: string;
    progress: number; // 0-100
    completedPoints: number;
    totalPoints: number;
    startTime: string;
    stationName?: string;
    shift?: 'morning' | 'afternoon' | 'evening' | 'night';
    isSelected?: boolean;
    onClick?: () => void;
}

export const PatrolPlanCard = ({
    name,
    completedPoints,
    totalPoints,
    isSelected,
    onClick
}: PatrolPlanProps) => {
    
    return (
        <div 
            onClick={onClick}
            className={cn(
                "group relative p-3 rounded-lg border transition-all cursor-pointer hover:bg-slate-800/50",
                isSelected 
                    ? "bg-cyan-950/20 border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.15)]" 
                    : "bg-[#0B1626] border-slate-800"
            )}
        >
            {isSelected && <div className="absolute left-0 top-0 bottom-0 w-1 bg-cyan-500 rounded-l-lg" />}
            
            <div className="flex justify-between items-center">
                <div className="flex-1">
                    <h3 className={cn("font-medium text-sm mb-1.5", isSelected ? "text-cyan-100" : "text-slate-200")}>
                        {name}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <MapPin size={12} className={isSelected ? "text-cyan-500" : "text-slate-600"} />
                        <span>打卡点: <span className={cn("font-mono", isSelected ? "text-cyan-400" : "text-slate-400")}>{totalPoints}</span></span>
                    </div>
                </div>
                
                <ChevronRight size={14} className={cn("transition-transform ml-2", isSelected ? "text-cyan-400 translate-x-1" : "text-slate-600 opacity-0 group-hover:opacity-100")} />
            </div>
        </div>
    );
};
