import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, MapPin, Video, Phone, Shield, Battery, Clock, AlertCircle, FileText, X, Paperclip } from 'lucide-react';
import { cn } from '../ui/utils';
import { Task } from './TaskMonitorPanel';
import { PoliceResource } from './PoliceResourceOrgChart';

interface TaskDetailDrawerProps {
  task: Task | null;
  onClose: () => void;
  onAssign: (taskId: string, unitId: string) => void;
  onEdit?: (task: Task) => void;
}

// Atom: Detail Row
const DetailItem = ({ icon: Icon, label, value, className }: { icon: any, label: string, value: React.ReactNode, className?: string }) => (
  <div className={cn("flex flex-col gap-1", className)}>
    <span className="text-[10px] uppercase tracking-wider text-slate-500 flex items-center gap-1">
       <Icon size={10} /> {label}
    </span>
    <div className="text-sm text-slate-200 font-medium break-words">
       {value || <span className="text-slate-600 italic">未指定</span>}
    </div>
  </div>
);

// Atom: File Preview Item
const FilePreviewItem = ({ name, size }: { name: string, size: number }) => (
    <div className="flex items-center gap-3 p-2.5 bg-slate-800/60 rounded border border-slate-700/50 hover:bg-slate-800 hover:border-slate-600 transition-colors cursor-pointer group">
        <div className="w-10 h-10 rounded bg-slate-700/80 flex items-center justify-center text-slate-400 group-hover:text-cyan-400 group-hover:bg-slate-700 transition-colors">
            <FileText size={20} />
        </div>
        <div className="flex flex-col min-w-0">
            <span className="text-sm text-slate-200 truncate font-medium group-hover:text-cyan-100">{name}</span>
            <span className="text-[10px] text-slate-500">{(size / 1024).toFixed(1)} KB</span>
        </div>
    </div>
);

export const TaskDetailDrawer = ({ task, onClose, onAssign, onEdit }: TaskDetailDrawerProps) => {
  const timeElapsed = task ? Math.floor((new Date().getTime() - task.timestamp.getTime()) / 60000) : 0;
  
  const locationText = task?.description?.startsWith('[') 
      ? task.description.split('\n')[0] 
      : (task?.location ? `${task.location[0].toFixed(4)}, ${task.location[1].toFixed(4)}` : '未知位置');

  const displayDescription = task?.description?.startsWith('[')
      ? task.description.split('\n').slice(1).join('\n')
      : task?.description;

  return (
    <AnimatePresence>
        {task && (
            <motion.div
                initial={{ x: '100%', opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: '100%', opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="absolute top-0 right-[280px] h-full w-[400px] bg-[#0f172a]/95 backdrop-blur-xl border-l border-slate-700/50 shadow-[-10px_0_30px_rgba(0,0,0,0.5)] z-30 flex flex-col"
            >
                 <div className="flex-1 flex flex-col min-h-0">
                    {/* Header */}
                    <div className="p-4 border-b border-slate-700/50 flex justify-between items-start bg-slate-900/50">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <span className={cn(
                                    "w-2 h-2 rounded-full animate-pulse",
                                    task.type === 'critical' ? "bg-red-500" :
                                    task.type === 'high' ? "bg-orange-500" : "bg-blue-500"
                                )} />
                                <span className="text-xs font-mono text-slate-400">ID: {task.id.toUpperCase()}</span>
                            </div>
                            <h2 className="text-lg font-bold text-white leading-tight">{task.title}</h2>
                        </div>
                        <button 
                            onClick={onClose}
                            className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors"
                        >
                            <X size={18} />
                        </button>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto p-5 space-y-6">
                        
                        {/* Status Bar */}
                        <div className="flex items-center gap-2">
                           <span className={cn(
                              "text-xs px-2.5 py-1 rounded-md border font-semibold uppercase tracking-wide",
                              task.type === 'critical' ? "text-red-400 border-red-500/30 bg-red-950/30" :
                              task.type === 'high' ? "text-orange-400 border-orange-500/30 bg-orange-950/30" :
                              task.type === 'medium' ? "text-blue-400 border-blue-500/30 bg-blue-950/30" :
                              "text-slate-400 border-slate-700 bg-slate-800"
                           )}>
                              {task.type === 'critical' ? '紧急处置' : task.type === 'high' ? '高优先级' : '常规任务'}
                           </span>
                           <span className={cn(
                              "text-xs px-2.5 py-1 rounded-md border font-semibold uppercase tracking-wide",
                              task.status === 'pending' ? "text-orange-400 border-orange-500/30 bg-orange-950/20" :
                              task.status === 'processing' ? "text-blue-400 border-blue-500/30 bg-blue-950/20" :
                              "text-emerald-400 border-emerald-500/30 bg-emerald-950/20"
                           )}>
                              {task.status === 'pending' ? '待指派' : task.status === 'processing' ? '处置中' : '已完成'}
                           </span>
                           
                           {onEdit && (
                                <button 
                                    onClick={() => onEdit(task)}
                                    className="ml-auto text-xs text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-1"
                                >
                                    <div className="w-4 h-4 rounded border border-slate-700 flex items-center justify-center">
                                        <div className="w-2 h-0.5 bg-current" />
                                    </div>
                                    编辑
                                </button>
                           )}
                        </div>
        
                        {/* Info Grid */}
                        <div className="grid grid-cols-2 gap-y-6 gap-x-4 p-5 bg-slate-900/40 rounded-xl border border-slate-800/60">
                            <DetailItem icon={AlertCircle} label="来源渠道" value={task.source} />
                            <DetailItem icon={Clock} label="持续时间" value={<span className="font-mono text-orange-400">{timeElapsed} min</span>} />
                            <DetailItem icon={MapPin} label="发生地点" value={locationText} className="col-span-2" />
                            <DetailItem icon={User} label="执行警力" value={
                                task.executor ? (
                                    <span className="text-emerald-400 font-semibold">{task.executor}</span>
                                ) : (
                                    <span className="text-slate-500 text-xs bg-slate-800 px-2 py-0.5 rounded border border-slate-700">等待指派</span>
                                )
                            } className="col-span-2" />
                        </div>
        
                        {/* Description */}
                        <div className="space-y-2">
                            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                               <FileText size={12} />
                                指令详情
                            </h4>
                            <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800 text-sm text-slate-300 leading-relaxed min-h-[100px] whitespace-pre-wrap shadow-inner shadow-black/20">
                               {displayDescription || "无详细描述"}
                            </div>
                        </div>

                         {/* Attachments Preview */}
                         {task.attachments && task.attachments.length > 0 && (
                            <div className="space-y-2">
                                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                                   <Paperclip size={12} />
                                    附件列表
                                </h4>
                                <div className="space-y-2">
                                    {task.attachments.map((file, index) => (
                                        <FilePreviewItem key={index} name={file.name} size={file.size} />
                                    ))}
                                </div>
                            </div>
                        )}
        
                     </div>
                </div>
            </motion.div>
        )}
    </AnimatePresence>
  );
};
