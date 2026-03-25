import React, { useState } from 'react';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { DndProvider, useDrop } from 'react-dnd';
import { TaskMonitorPanel, Task } from '../organisms/TaskMonitorPanel';
import { PoliceResourceOrgChart, PoliceResource } from '../organisms/PoliceResourceOrgChart';
import { TaskDetailDrawer } from '../organisms/TaskDetailDrawer';
import { LeafletMetroMap } from '../organisms/LeafletMetroMap';
import { toast } from 'sonner@2.0.3';
import { Anomaly } from '../molecules/AnomalyListItem';
import { CreateTaskForm } from '../organisms/CreateTaskForm';

// Mock Data
const MOCK_TASKS: Task[] = [
  {
    id: 't1',
    title: '奥体中心大客流预警',
    source: 'AI 视频分析',
    type: 'high',
    status: 'pending',
    timestamp: new Date(new Date().getTime() - 1000 * 60 * 5), // 5 mins ago
    location: [30.1020, 120.5330],
    description: '奥体中心站 A 口 进站客流激增，瞬时流量超过阈值 150%，请立即疏导。'
  },
  {
    id: 't2',
    title: '2号线 可疑人员徘徊',
    source: '110 报警',
    type: 'medium',
    status: 'processing',
    timestamp: new Date(new Date().getTime() - 1000 * 60 * 25), // 25 mins ago
    location: [30.0811904, 120.5338048],
    executor: '特警一队',
    description: '接群众举报，一名身穿黑色风衣男子在站台长时间徘徊，行为异常。'
  },
  {
    id: 't3',
    title: '梅山广场 消防通道占用',
    source: '巡查上报',
    type: 'low',
    status: 'pending',
    timestamp: new Date(new Date().getTime() - 1000 * 60 * 2), // 2 mins ago
    location: [30.0500, 120.5500],
    description: '巡逻队员发现 B 区消防通道被临时货物占用。'
  }
];

const MOCK_POLICE: PoliceResource[] = [
  { id: 'p1', name: '张三', status: 'online', role: '特警一队', battery: 85 },
  { id: 'p2', name: '李四', status: 'busy', role: '巡逻二组', battery: 60 },
  { id: 'p3', name: '王五', status: 'online', role: '安检机动', battery: 92 },
  { id: 'p4', name: '赵六', status: 'offline', role: '调度中心', battery: 0 },
  { id: 'p5', name: '钱七', status: 'online', role: '特警一队', battery: 78 },
  { id: 'p6', name: '孙八', status: 'online', role: '巡逻大队', battery: 88 },
  { id: 'p7', name: '周九', status: 'busy', role: '安检大队', battery: 45 },
  { id: 'p8', name: '吴十', status: 'online', role: '特警二队', battery: 95 },
  { id: 'p9', name: '郑十一', status: 'online', role: '巡逻一组', battery: 82 },
];

// Wrapper to handle Drop on Map Area
const MapDropZone = ({ onDrop, children }: { onDrop: (item: any, monitor: any) => void, children: React.ReactNode }) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'POLICE_UNIT',
    drop: (item, monitor) => onDrop(item, monitor),
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  return (
    <div ref={drop} className="relative w-full h-full">
       {children}
       {isOver && (
         <div className="absolute inset-0 bg-cyan-500/10 z-[2000] pointer-events-none border-4 border-cyan-500/50 animate-pulse flex items-center justify-center">
            <div className="bg-black/80 text-cyan-400 px-4 py-2 rounded-lg font-bold border border-cyan-500">
               释放以派发警力
            </div>
         </div>
       )}
    </div>
  );
};

export const TaskDispatchPage = () => {
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [selectedTaskLocation, setSelectedTaskLocation] = useState<[number, number] | null>(null);
  const [isCreateDrawerOpen, setIsCreateDrawerOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const selectedTask = tasks.find(t => t.id === selectedTaskId) || null;

  const handleTaskSelect = (task: Task) => {
    // If clicking the same task, deselect it? No, drawers usually stay open.
    // But for UI toggle feel:
    if (selectedTaskId === task.id) {
        // Optional: toggle off
        // setSelectedTaskId(null);
    } else {
        setSelectedTaskId(task.id);
        setSelectedTaskLocation(task.location);
    }
  };

  const handleAssign = (taskId: string, unitId: string) => {
     const unit = MOCK_POLICE.find(p => p.id === unitId);
     const task = tasks.find(t => t.id === taskId);
     
     if (unit && task) {
       setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'processing', executor: unit.name } : t));
       toast.success(`已指派 ${unit.name} 前往处理 "${task.title}"`);
     }
  };

  const handleSubmitTask = (taskData: Partial<Task>) => {
    if (editingTask && taskData.id === editingTask.id) {
        // Update existing task
        setTasks(prev => prev.map(t => t.id === editingTask.id ? { ...t, ...taskData } as Task : t));
        toast.success('任务信息已更新');
        setEditingTask(null); // Close edit mode
    } else {
        // Create new task
        const task: Task = {
            id: `t${Date.now()}`,
            title: taskData.title || '未命名任务',
            source: taskData.source || '人工派发',
            type: taskData.type || 'medium',
            status: 'pending',
            timestamp: new Date(),
            location: taskData.location || [30.05, 120.53],
            description: taskData.description || '',
            executor: taskData.executor,
        };
        setTasks(prev => [task, ...prev]);
        toast.success('任务已成功下发');
        handleTaskSelect(task);
    }
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsCreateDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsCreateDrawerOpen(false);
    // Use timeout to clear editing task to allow drawer closing animation to finish with data present
    setTimeout(() => setEditingTask(null), 300);
  };

  const handleDropOnMap = (item: any) => {
      // Logic: If a task is selected, assign to it. 
      // Ideally we check drop coordinates vs task coordinates, but simplistic approach:
      if (selectedTaskId) {
         handleAssign(selectedTaskId, item.id);
      } else {
         toast.error("请先选中一个任务，再拖拽警力进行派发");
      }
  };

  // Convert Tasks to Anomalies for LeafletMap to render markers
  const taskAnomalies: Anomaly[] = tasks.map(t => ({
     id: t.id,
     location: t.location,
     level: t.type,
     title: t.title,
     category: 'security',
     timestamp: t.timestamp.toISOString(),
     status: 'active'
  }));

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex flex-col h-full w-full bg-[#020617] overflow-hidden animate-in fade-in duration-300 relative">
        
        {/* 3-Column Layout */}
        <div className="flex flex-1 overflow-hidden relative">
          
          {/* Left: Monitor */}
          <div className="absolute left-0 top-0 h-full z-10 ml-4 my-4">
            <TaskMonitorPanel
               tasks={tasks}
               selectedTaskId={selectedTaskId}
               onTaskSelect={handleTaskSelect}
               onCreateTask={() => setIsCreateDrawerOpen(true)}
            />
          </div>
          
          {/* Center: Map */}
          <div className="flex-1 relative z-0 bg-[#020617]">
             <MapDropZone onDrop={handleDropOnMap}>
                <LeafletMetroMap 
                   anomalies={taskAnomalies}
                   selectedAnomalyId={selectedTaskId}
                   onAnomalyClick={(id) => {
                      const t = tasks.find(task => task.id === id);
                      if (t) handleTaskSelect(t);
                   }}
                />
             </MapDropZone>
          </div>

          {/* Right: Police Resource Org Chart (Fixed Sidebar) */}
          <PoliceResourceOrgChart units={MOCK_POLICE} />

        </div>
        
        {/* Task Detail Drawer (Slides out next to Right Sidebar) */}
        <TaskDetailDrawer 
            task={selectedTask}
            onClose={() => setSelectedTaskId(null)}
            onAssign={handleAssign}
            onEdit={handleEditTask}
        />
        
        {/* Create/Edit Task Drawer (Standard Drawer) */}
        <CreateTaskForm 
           isOpen={isCreateDrawerOpen} 
           onClose={handleCloseDrawer} 
           onSubmit={handleSubmitTask}
           policeUnits={MOCK_POLICE}
           initialValues={editingTask}
        />

      </div>
    </DndProvider>
  );
};
