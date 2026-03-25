import React from 'react';
import { Clock, MapPin, AlertCircle, CheckCircle2, Circle } from 'lucide-react';
import { cn } from '../ui/utils';

export interface Task {
  id: string;
  title: string;
  source: string;
  type: 'critical' | 'high' | 'medium' | 'low';
  status: 'pending' | 'processing' | 'completed';
  timestamp: Date;
  location: [number, number];
  executor?: string;
  description?: string;
  attachments?: { name: string; size: number }[];
}

interface TaskMonitorPanelProps {
  tasks: Task[];
  selectedTaskId: string | null;
  onTaskSelect: (task: Task) => void;
  onCreateTask: () => void;
}

const StatusCard = ({ label, count, colorClass, icon: Icon }: any) => (
  <div className="flex-1 bg-slate-900/50 border border-slate-800 p-3 rounded-lg flex flex-col items-center justify-center gap-1 group hover:border-slate-700 transition-colors">
    <div className={cn("text-2xl font-bold font-display", colorClass)}>{count}</div>
    <div className="text-[10px] text-slate-500 uppercase tracking-wider flex items-center gap-1">
      {Icon && <Icon size={10} />}
      {label}
    </div>
  </div>
);

export const TaskMonitorPanel = ({ tasks, selectedTaskId, onTaskSelect, onCreateTask }: TaskMonitorPanelProps) => {
  const pendingCount = tasks.filter(t => t.status === 'pending').length;
  const processingCount = tasks.filter(t => t.status === 'processing').length;
  const todayCount = tasks.length; // Mock logic

  return (
    <div className="w-[320px] h-full flex flex-col bg-[#0f172a]/90 backdrop-blur-md border-r border-slate-800 z-10">
      
      {/* Header Stats */}
      <div className="p-4 border-b border-slate-800 shrink-0">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold text-slate-200 flex items-center gap-2">
             <div className="w-1 h-4 bg-cyan-500 rounded-full"/>
             任务监控看板
          </h2>
          <button 
            onClick={onCreateTask}
            className="px-2 py-1 bg-cyan-600/20 hover:bg-cyan-600/40 text-cyan-400 text-xs rounded border border-cyan-500/30 transition-colors flex items-center gap-1"
          >
            <span className="text-lg leading-none mb-[1px]">+</span>
            新增任务
          </button>
        </div>
        <div className="flex gap-2">
          <StatusCard label="待指派" count={pendingCount} colorClass="text-orange-500" icon={Circle} />
          <StatusCard label="处置中" count={processingCount} colorClass="text-blue-500" icon={Clock} />
          <StatusCard label="今日预警" count={todayCount} colorClass="text-cyan-500" icon={AlertCircle} />
        </div>
      </div>

      {/* Task List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 scrollbar-thin scrollbar-thumb-slate-800">
        {tasks.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()).map(task => {
          const isSelected = selectedTaskId === task.id;
          const timeElapsed = Math.floor((new Date().getTime() - task.timestamp.getTime()) / 60000); // minutes

          return (
            <div 
              key={task.id}
              onClick={() => onTaskSelect(task)}
              className={cn(
                "p-3 rounded-lg border cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98]",
                isSelected 
                  ? "bg-cyan-950/30 border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.1)]" 
                  : "bg-slate-900/50 border-slate-800 hover:border-slate-700"
              )}
            >
              <div className="flex justify-between items-start mb-2">
                 <div className="flex items-center gap-2">
                    <span className={cn(
                      "w-2 h-2 rounded-full",
                      task.type === 'critical' ? "bg-red-500 animate-pulse" :
                      task.type === 'high' ? "bg-orange-500" : "bg-blue-500"
                    )} />
                    <span className="text-sm font-medium text-slate-200">{task.title}</span>
                 </div>
                 <span className={cn(
                   "text-[10px] px-1.5 py-0.5 rounded border",
                   task.status === 'pending' ? "text-orange-400 border-orange-500/30 bg-orange-950/30" :
                   task.status === 'processing' ? "text-blue-400 border-blue-500/30 bg-blue-950/30" :
                   "text-emerald-400 border-emerald-500/30 bg-emerald-950/30"
                 )}>
                   {task.status === 'pending' ? '待指派' : task.status === 'processing' ? '处置中' : '已完成'}
                 </span>
              </div>

              <div className="space-y-1.5">
                 <div className="flex items-center text-xs text-slate-500 gap-2">
                    <AlertCircle size={12} />
                    <span>来源: {task.source}</span>
                 </div>
                 <div className="flex items-center text-xs text-slate-500 gap-2">
                    <Clock size={12} />
                    <span>已耗时: <span className="text-slate-300 font-mono">{timeElapsed}分</span></span>
                 </div>
                 <div className="flex items-center text-xs text-slate-500 gap-2">
                    <MapPin size={12} />
                    <span className="truncate max-w-[200px]">{task.description || '无详细位置信息'}</span>
                 </div>
              </div>

              {task.executor && (
                <div className="mt-3 pt-2 border-t border-slate-800 flex items-center gap-2">
                   <div className="w-5 h-5 rounded-full bg-slate-700 flex items-center justify-center text-[10px] text-white">
                      {task.executor[0]}
                   </div>
                   <span className="text-xs text-slate-300">{task.executor} 执行中</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
