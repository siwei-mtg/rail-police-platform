import React from 'react';
import { cn } from '../ui/utils';

interface GanttTask {
  id: string;
  name: string;
  start: number; // 0-14 scale
  duration: number; // 0-14 scale
  status: 'completed' | 'active' | 'pending';
}

interface DeploymentGanttProps {
  schemeId: string;
  className?: string;
}

export const DeploymentGantt = ({ schemeId, className }: DeploymentGanttProps) => {
  // Mock tasks mapped to a 0-13 scale to match the FUI screenshot
  const getTasks = (id: string): GanttTask[] => {
    switch (id) {
      case 'SCHEME-A': // 枢纽站“外科手术式”拦截
        return [
          { id: '1', name: '视觉同步', start: 0, duration: 3, status: 'completed' },
          { id: '2', name: '警力调度', start: 2.5, duration: 3, status: 'active' },
          { id: '3', name: '视频追踪', start: 5, duration: 3, status: 'active' },
          { id: '4', name: '精准截流', start: 7.5, duration: 2, status: 'pending' },
        ];
      case 'SCHEME-B': // 出站口“隐蔽围猎”
        return [
          { id: '1', name: '外围布控', start: 0, duration: 4, status: 'completed' },
          { id: '2', name: '站厅诱导', start: 3, duration: 5, status: 'active' },
          { id: '3', name: '轨迹追踪', start: 5, duration: 4, status: 'pending' },
          { id: '4', name: '隐蔽抓捕', start: 8.5, duration: 2, status: 'pending' },
        ];
      case 'SCHEME-C': // 多站“动态滚动”封堵
        return [
          { id: '1', name: 'PTU集结', start: 0, duration: 3, status: 'completed' },
          { id: '2', name: '列车微调', start: 2, duration: 2, status: 'active' },
          { id: '3', name: '一站试探', start: 4, duration: 2, status: 'pending' },
          { id: '4', name: '二站拦截', start: 6, duration: 2, status: 'pending' },
          { id: '5', name: '三站封锁', start: 8, duration: 2, status: 'pending' },
        ];
      default: 
        return [
          { id: '1', name: '目标监视', start: 0, duration: 5, status: 'completed' },
          { id: '2', name: '队伍集结', start: 4, duration: 2, status: 'completed' },
          { id: '3', name: '抓捕行动', start: 5.5, duration: 2, status: 'active' },
          { id: '4', name: '撤离带离', start: 7, duration: 3, status: 'pending' },
        ];
    }
  };

  const tasks = getTasks(schemeId);
  const totalUnits = 13; // 0 to 13
  const nowPosition = 3.5; // Simulate "Now" at unit 3.5

  return (
    <div className={cn("w-full bg-[#050b14] border border-[#1e293b] rounded select-none overflow-hidden", className)}>
      <div className="relative h-48 w-full flex flex-col">
        
        {/* Main Content Area */}
        <div className="flex-1 relative border-b border-[#1e293b]">
             {/* Grid Lines (Vertical) */}
            <div className="absolute inset-0 flex justify-between px-4 pointer-events-none">
                {Array.from({ length: totalUnits + 1 }).map((_, i) => (
                    <div key={i} className="h-full w-px bg-[#1e293b]/50" />
                ))}
            </div>

            {/* Past Overlay (Dims everything before 'Now') */}
            <div 
                className="absolute top-0 bottom-0 left-0 bg-[#020617]/60 pointer-events-none z-10 backdrop-grayscale-[0.5]"
                style={{ width: `${(nowPosition / totalUnits) * 100}%` }}
            />

            {/* Now Line */}
            <div 
                className="absolute top-0 bottom-0 w-px bg-white z-30 shadow-[0_0_10px_rgba(255,255,255,0.5)]"
                style={{ left: `${(nowPosition / totalUnits) * 100}%` }}
            >
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-slate-200 text-black text-[10px] font-bold px-1.5 py-0.5 rounded-[1px] shadow-sm uppercase tracking-tight whitespace-nowrap">
                    当前
                </div>
            </div>

            {/* Tasks Container */}
            <div className="absolute inset-0 flex flex-col gap-3 pt-6 px-4 z-0">
                {tasks.map((task, idx) => {
                    const leftPct = (task.start / totalUnits) * 100;
                    const widthPct = (task.duration / totalUnits) * 100;
                    
                    // Stagger visually
                    const topOffset = idx * 28; 

                    return (
                        <div 
                            key={task.id}
                            className="absolute h-6 transition-all duration-500 hover:brightness-125 group cursor-crosshair"
                            style={{ 
                                left: `${leftPct}%`, 
                                width: `${widthPct}%`,
                                top: `${20 + topOffset}px`
                            }}
                        >
                            <div className={cn(
                                "w-full h-full border text-[10px] flex items-center px-2 truncate relative backdrop-blur-[2px]",
                                task.status === 'completed' 
                                    ? "border-sky-800/40 bg-sky-900/10 text-sky-600" 
                                    : task.status === 'active'
                                        ? "border-sky-400/80 bg-sky-500/10 text-sky-100 shadow-[0_0_15px_rgba(56,189,248,0.15)]"
                                        : "border-sky-700/50 bg-transparent text-sky-300 border-dashed"
                            )}>
                                {/* Task Name */}
                                <span className="relative z-10 font-medium tracking-wide">
                                    {task.name}
                                </span>
                                
                                {/* Background Gradient for Active */}
                                {task.status === 'active' && (
                                    <div className="absolute inset-0 bg-gradient-to-r from-sky-500/10 to-transparent pointer-events-none" />
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>

        {/* Axis Labels */}
        <div className="h-8 bg-[#020617] flex justify-between px-4 items-center border-t border-[#1e293b] relative z-10">
            {Array.from({ length: totalUnits + 1 }).map((_, i) => (
                <div key={i} className="flex flex-col items-center gap-1 w-px overflow-visible">
                    <span className="h-1 w-px bg-slate-600"></span>
                    <span className="text-[9px] font-mono text-slate-500">{i}</span>
                </div>
            ))}
        </div>

      </div>
    </div>
  );
};
