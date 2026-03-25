import React from 'react';
import { AlertCircle, Circle, Plus, Clock } from 'lucide-react';
import { NavButton } from '../atoms/NavButton';
import { StatusCard } from '../atoms/StatusCard';
import { TaskCard } from '../molecules/TaskCard';
import { SidebarShell } from '../molecules/SidebarShell';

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

export const TaskMonitorPanel = ({ tasks, selectedTaskId, onTaskSelect, onCreateTask }: TaskMonitorPanelProps) => {
  const pendingCount = tasks.filter(t => t.status === 'pending').length;
  const processingCount = tasks.filter(t => t.status === 'processing').length;
  const todayCount = tasks.length; // Mock logic

  const header = (
    <>
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-slate-200 flex items-center gap-2">
          <div className="w-1 h-4 bg-cyan-500 rounded-full" />
          任务监控看板
        </h2>
        <NavButton
          onClick={onCreateTask}
          color="cyan"
          size="sm"
          icon={<Plus size={16} />}
        >
          新增任务
        </NavButton>
      </div>
      <div className="flex gap-2 mt-4">
        <StatusCard label="待指派" count={pendingCount} colorClass="text-orange-500" icon={Circle} />
        <StatusCard label="处置中" count={processingCount} colorClass="text-blue-500" icon={Clock} />
        <StatusCard label="今日预警" count={todayCount} colorClass="text-cyan-500" icon={AlertCircle} />
      </div>
    </>
  );

  return (
    <SidebarShell
      header={header}
      width="w-[320px]"
      side="left"
      glass
      contentClassName="p-3 space-y-3 scrollbar-thin scrollbar-thumb-slate-800"
    >
      {tasks.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()).map(task => (
        <TaskCard
          key={task.id}
          task={task}
          isSelected={selectedTaskId === task.id}
          onSelect={onTaskSelect}
        />
      ))}
    </SidebarShell>
  );
};
