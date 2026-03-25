import React from 'react';
import { Clock } from 'lucide-react';
import { AttendanceWarningCard } from '../../molecules/AttendanceWarningCard';

interface FeedItem {
    id: string;
    time: string;
    content: React.ReactNode;
    type: 'normal' | 'warning';
}

const FEED_DATA: FeedItem[] = [
    { 
        id: '1', 
        time: '11:10', 
        type: 'normal',
        content: (
            <span>
                <span className="text-slate-200 font-medium">赵六</span> 完成签到 (一中队)
            </span>
        )
    },
    { 
        id: '2', 
        time: '09:15', 
        type: 'warning',
        content: (
            <span>
                <span className="text-red-400 font-medium">王五</span> 缺勤 (09:00班次)
            </span>
        )
    },
    { 
        id: '3', 
        time: '08:15', 
        type: 'warning',
        content: (
            <span>
                <span className="text-amber-400 font-medium">李四</span> 迟到签到 (08:00班次)
            </span>
        )
    },
    { 
        id: '4', 
        time: '08:05', 
        type: 'normal',
        content: (
            <span>
                <span className="text-slate-200 font-medium">吴九</span> 完成签到
            </span>
        )
    },
     { 
        id: '5', 
        time: '08:01', 
        type: 'normal',
        content: (
            <span>
                <span className="text-slate-200 font-medium">周八</span> 完成签到
            </span>
        )
    },
     { 
        id: '6', 
        time: '07:58', 
        type: 'normal',
        content: (
            <span>
                <span className="text-slate-200 font-medium">赵六</span> 完成签到
            </span>
        )
    },
];

export const AttendanceFeed = () => {
    return (
        <div className="w-64 bg-slate-900/30 border-l border-slate-800 flex flex-col h-full">
            <div className="p-4 border-b border-slate-800">
                <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                    <Clock size={14} className="text-cyan-400" />
                    实时动态
                </h3>
            </div>

            <div className="flex-1 overflow-y-auto p-4 scrollbar-thin scrollbar-thumb-slate-800">
                <AttendanceWarningCard
                    name="王五"
                    unit="一中队"
                    shift="09:00"
                    overdueMinutes={15}
                />

                <div className="space-y-4">
                    {FEED_DATA.map((item) => (
                        <div key={item.id} className="relative pl-4 pb-4 border-l border-slate-800 last:border-0 last:pb-0">
                            <div className={`absolute -left-1.5 top-0 w-3 h-3 rounded-full border-2 bg-[#020617] ${
                                item.type === 'warning' ? "border-red-500/50" : "border-cyan-500/50"
                            }`} />
                            <div className="flex flex-col gap-1 -mt-1">
                                <span className="text-[10px] text-slate-500 font-mono">{item.time}</span>
                                <div className="text-xs text-slate-400 leading-relaxed">
                                    {item.content}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
