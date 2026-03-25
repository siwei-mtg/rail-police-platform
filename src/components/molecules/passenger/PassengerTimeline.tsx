import React from 'react';
import { Clock, Train, Camera } from 'lucide-react';
import { cn } from '../../ui/utils';

const mockTimelineData = [
  { time: '18:20:15', type: 'in', station: '凤林站', gate: '01号闸机', line: '2号线', hasCapture: true },
  { time: '17:45:00', type: 'out', station: '越王路站', gate: '05号闸机', line: '2号线', hasCapture: false },
  { time: '14:02:30', type: 'in', station: '奥体中心站', gate: '02号闸机', line: '1号线', hasCapture: true },
  { time: '08:15:10', type: 'out', station: '梅山广场站', gate: '03号闸机', line: '1号线', hasCapture: true },
  { time: '07:30:05', type: 'in', station: '镜湖站', gate: '04号闸机', line: '1号线', hasCapture: true },
  // Extra data to demonstrate scrolling
  { time: 'Yesterday', type: 'out', station: '鲁迅故里站', gate: '02号闸机', line: '1号线', hasCapture: false },
  { time: 'Yesterday', type: 'in', station: '城市广场站', gate: 'A口', line: '1号线', hasCapture: true },
];

export const PassengerTimeline = () => {
    return (
        <div className="flex-1 flex flex-col min-h-0 mt-4 border-t border-slate-800 pt-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center justify-between shrink-0">
                <span>出行轨迹时序线</span>
                <span className="font-mono font-normal opacity-70">Today</span>
            </h3>
            
            {/* Scroll Container */}
            <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800 pr-2 min-h-0">
                {/* Content Wrapper for Relative Positioning */}
                <div className="space-y-4 relative pl-2 pb-2">
                    {/* Vertical Line */}
                    <div className="absolute left-[13px] top-2 bottom-2 w-px bg-slate-800 z-0" />

                    {mockTimelineData.map((item, index) => (
                        <div key={index} className="flex gap-3 group relative z-10">
                             {/* Dot */}
                            <div className="mt-1.5 w-1.5 h-1.5 rounded-full border border-slate-900 z-10 shrink-0 outline outline-1 outline-slate-700 bg-slate-900 group-hover:bg-cyan-500 group-hover:outline-cyan-500/50 transition-colors" />

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-xs font-mono text-slate-400 group-hover:text-cyan-400 transition-colors">{item.time}</span>
                                    <span className={cn(
                                        "text-[10px] px-1 py-0.5 rounded border uppercase leading-none",
                                        item.type === 'in' 
                                            ? "bg-emerald-950/30 text-emerald-400 border-emerald-500/20" 
                                            : "bg-amber-950/30 text-amber-400 border-amber-500/20"
                                    )}>
                                        {item.type === 'in' ? '进' : '出'}
                                    </span>
                                </div>
                                
                                <div className="bg-slate-900/50 border border-slate-800 rounded p-2 hover:border-slate-700 transition-colors">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-xs font-bold text-slate-200">{item.station}</span>
                                        <span className="text-[10px] text-slate-500 flex items-center gap-1">
                                            <Train size={10} /> {item.line}
                                        </span>
                                    </div>
                                    <div className="text-[10px] text-slate-500 font-mono mb-1">{item.gate}</div>
                                    
                                    {item.hasCapture && (
                                         <div className="flex items-center gap-2 text-[10px] text-cyan-500/80 bg-cyan-950/20 px-1.5 py-0.5 rounded border border-cyan-500/10 w-fit mt-1">
                                            <Camera size={10} />
                                            <span>有抓拍记录</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
