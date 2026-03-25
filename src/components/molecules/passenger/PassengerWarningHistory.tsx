import React from 'react';
import { Clock } from 'lucide-react';

export const PassengerWarningHistory = () => {
    return (
        <div className="flex-1 flex flex-col min-h-0 bg-[#0f172a]">
             <div className="p-4 border-b border-slate-800 flex justify-between items-center shrink-0">
                 <h3 className="text-sm font-bold text-slate-300 flex items-center gap-2">
                    <Clock size={14} className="text-cyan-500"/>
                    预警记录 (近30天)
                </h3>
            </div>
            
            <div className="flex-1 overflow-y-auto p-2 space-y-2">
                {[1, 2, 3].map((_, i) => (
                    <div key={i} className="flex items-start gap-3 p-2 rounded hover:bg-slate-800/50 transition-colors text-xs border border-transparent hover:border-slate-700">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 shrink-0 shadow-[0_0_8px_rgba(239,68,68,0.6)]" />
                        <div>
                            <div className="text-slate-300 font-medium">触发 [重点人员布控] 告警</div>
                            <div className="text-slate-500 mt-1 flex items-center gap-1 font-mono">
                                2026-02-0{6-i} 14:2{i*5} · 凤林站
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
