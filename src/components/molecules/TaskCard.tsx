import React from 'react';
import { AlertCircle, Clock, MapPin } from 'lucide-react';
import { cn } from '../ui/utils';
import { Task } from '../organisms/TaskMonitorPanel';

interface TaskCardProps {
  task: Task;
  isSelected: boolean;
  onSelect: (task: Task) => void;
}

// 样式配置单
const TASK_TYPE_STYLES = {
  critical: 'bg-red-500 animate-pulse',
  high: 'bg-orange-500',
  medium: 'bg-blue-500',
  low: 'bg-blue-500',
} as const;

const TASK_STATUS_STYLES = {
  pending: {
    text: 'text-orange-400',
    border: 'border-orange-500/30',
    bg: 'bg-orange-950/30',
    label: '待指派',
  },
  processing: {
    text: 'text-blue-400',
    border: 'border-blue-500/30',
    bg: 'bg-blue-950/30',
    label: '处置中',
  },
  completed: {
    text: 'text-emerald-400',
    border: 'border-emerald-500/30',
    bg: 'bg-emerald-950/30',
    label: '已完成',
  },
} as const;

export const TaskCard = ({ task, isSelected, onSelect }: TaskCardProps) => {
  const timeElapsed = Math.floor((new Date().getTime() - task.timestamp.getTime()) / 60000); // minutes
  const statusStyle = TASK_STATUS_STYLES[task.status];
  const typeStyle = TASK_TYPE_STYLES[task.type];

  return (
    <div
      onClick={() => onSelect(task)}
      className={cn(
        "p-3 rounded-lg border cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98]",
        isSelected
          ? "bg-cyan-950/30 border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.1)]"
          : "bg-slate-900/50 border-slate-800 hover:border-slate-700"
      )}
    >
      {/* Title and Status */}
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center gap-2">
          <span className={cn("w-2 h-2 rounded-full", typeStyle)} />
          <span className="text-sm font-medium text-slate-200">{task.title}</span>
        </div>
        <span
          className={cn(
            "text-[10px] px-1.5 py-0.5 rounded border",
            statusStyle.text,
            statusStyle.border,
            statusStyle.bg
          )}
        >
          {statusStyle.label}
        </span>
      </div>

      {/* Details */}
      <div className="space-y-1.5">
        <div className="flex items-center text-xs text-slate-500 gap-2">
          <AlertCircle size={12} />
          <span>来源: {task.source}</span>
        </div>
        <div className="flex items-center text-xs text-slate-500 gap-2">
          <Clock size={12} />
          <span>
            已耗时: <span className="text-slate-300 font-mono">{timeElapsed}分</span>
          </span>
        </div>
        <div className="flex items-center text-xs text-slate-500 gap-2">
          <MapPin size={12} />
          <span className="truncate max-w-[200px]">{task.description || '无详细位置信息'}</span>
        </div>
      </div>

      {/* Executor */}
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
};
