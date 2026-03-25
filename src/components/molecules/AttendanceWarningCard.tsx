import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface AttendanceWarningCardProps {
    name: string;
    unit: string;
    shift: string;
    overdueMinutes: number;
    onUrge?: () => void;
    onDismiss?: () => void;
}

export const AttendanceWarningCard = ({ name, unit, shift, overdueMinutes, onUrge, onDismiss }: AttendanceWarningCardProps) => (
    <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 mb-4 animate-pulse">
        <div className="flex items-center gap-2 text-red-400 mb-1">
            <AlertTriangle size={14} />
            <span className="text-xs font-bold uppercase">异常预警</span>
        </div>
        <div className="text-xs text-red-300">
            <span className="font-bold">{name}</span> ({unit}) {shift} 班次未签到，已超时 {overdueMinutes} 分钟。
        </div>
        <div className="mt-2 flex gap-2">
            <button
                onClick={onUrge}
                className="flex-1 bg-red-500/20 hover:bg-red-500/30 text-red-400 text-[10px] py-1 rounded transition-colors"
            >
                一键催办
            </button>
            <button
                onClick={onDismiss}
                className="flex-1 bg-slate-900/50 hover:bg-slate-900 text-slate-400 text-[10px] py-1 rounded transition-colors border border-red-500/20"
            >
                忽略
            </button>
        </div>
    </div>
);
