import React, { useEffect, useState, useRef } from 'react';
import { X, Check, Search, MapPin, User, FileText, Zap, Paperclip } from 'lucide-react';
import { cn } from '../ui/utils';
import { Task } from './TaskMonitorPanel';
import { metroStationsData } from '../../data/shaoxing_metro_stations';

interface CreateTaskFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (task: Partial<Task>) => void;
  policeUnits: Array<{ id: string; name: string }>;
  initialValues?: Task | null; // Added for edit mode
}

// Atom: File Item
const FileItem = ({ file, onRemove }: { file: File, onRemove: () => void }) => (
    <div className="flex items-center justify-between p-2 bg-slate-800 rounded border border-slate-700 group">
        <div className="flex items-center gap-2 overflow-hidden">
            <div className="w-8 h-8 rounded bg-slate-700 flex items-center justify-center text-slate-400 shrink-0">
                <FileText size={14} />
            </div>
            <div className="flex flex-col min-w-0">
                <span className="text-xs text-slate-200 truncate">{file.name}</span>
                <span className="text-[10px] text-slate-500">{(file.size / 1024).toFixed(1)} KB</span>
            </div>
        </div>
        <button 
          type="button"
          onClick={onRemove}
          className="text-slate-500 hover:text-red-400 transition-colors p-1"
        >
            <X size={14} />
        </button>
    </div>
  );

export const SideDrawer = ({ 
    isOpen, 
    onClose, 
    children, 
    title, 
    side = 'right',
    offset = 0,
    topOffset = 0,
    zIndex = "z-[101]",
    backdropZIndex
}: { 
    isOpen: boolean; 
    onClose: () => void; 
    children: React.ReactNode; 
    title: string; 
    side?: 'left' | 'right';
    offset?: number; 
    topOffset?: number | string;
    zIndex?: string;
    backdropZIndex?: string;
}) => {
  const [visible, setVisible] = useState(isOpen);

  useEffect(() => {
    if (isOpen) setVisible(true);
    else setTimeout(() => setVisible(false), 300);
  }, [isOpen]);

  if (!visible && !isOpen) return null;

  return (
    <>
      {/* Transparent Backdrop for Click-to-Dismiss */}
      <div 
        className={cn(
          "absolute inset-0",
          backdropZIndex || "z-[100]",
          isOpen ? "block" : "hidden"
        )}
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div 
        className={cn(
          "absolute w-[400px] bg-[#0f172a] border-slate-800 shadow-2xl transition-transform duration-300 ease-out transform",
          zIndex,
          side === 'left' ? "border-r" : "border-l",
          isOpen ? "translate-x-0" : side === 'left' ? "-translate-x-full" : "translate-x-full"
        )}
        style={{ 
          left: side === 'left' ? offset : undefined,
          right: side === 'right' ? offset : undefined,
          top: topOffset,
          height: `calc(100% - ${typeof topOffset === 'number' ? `${topOffset}px` : topOffset})`
        }}
      >
        <div className="flex flex-col h-full">
           <div className="h-14 border-b border-slate-800 flex items-center justify-between px-6 shrink-0 bg-[#0f172a]">
              <h2 className="text-lg font-bold text-slate-200">{title}</h2>
              <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
                 <X size={20} />
              </button>
           </div>
           <div className="flex-1 overflow-y-auto p-6 bg-[#0f172a]">
              {children}
           </div>
        </div>
      </div>
    </>
  );
};

export const CreateTaskForm = ({ isOpen, onClose, onSubmit, policeUnits, initialValues }: CreateTaskFormProps) => {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<'medium' | 'critical'>('medium');
  const [station, setStation] = useState('');
  const [locationDetail, setLocationDetail] = useState('');
  const [executor, setExecutor] = useState('');
  const [description, setDescription] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Effect to populate form when initialValues change
  useEffect(() => {
    if (initialValues) {
      setTitle(initialValues.title || '');
      // Map task type to priority (simple mapping for now)
      setPriority(initialValues.type === 'critical' ? 'critical' : 'medium');
      setExecutor(initialValues.executor || '');
      
      // Attempt to parse station and detail from description
      // Assuming format "[Station] Detail \n Description"
      let desc = initialValues.description || '';
      let parsedStation = '';
      let parsedDetail = '';
      let parsedDesc = desc;

      if (desc.startsWith('[')) {
        const endBracketIndex = desc.indexOf(']');
        if (endBracketIndex !== -1) {
          parsedStation = desc.substring(1, endBracketIndex);
          const rest = desc.substring(endBracketIndex + 1).trim();
          const newlineIndex = rest.indexOf('\n');
          if (newlineIndex !== -1) {
            parsedDetail = rest.substring(0, newlineIndex);
            parsedDesc = rest.substring(newlineIndex + 1).trim();
          } else {
             parsedDetail = rest;
             parsedDesc = '';
          }
        }
      }
      
      setStation(parsedStation);
      setLocationDetail(parsedDetail);
      setDescription(parsedDesc);
      
      // Note: We cannot restore File objects from initialValues (mock data), so we skip attachments restoration or mock it if we had URL support.
      // For now, edit mode starts with empty attachments list for new uploads.
      setFiles([]);

    } else {
      // Reset logic for create mode
      setTitle('');
      setPriority('medium');
      setStation('');
      setLocationDetail('');
      setExecutor('');
      setDescription('');
      setFiles([]);
    }
  }, [initialValues, isOpen]); // Re-run when drawer opens or initialValues change

  // Quick Templates
  const applyTemplate = (type: 'reinforce' | 'medical' | 'dispute') => {
    if (type === 'reinforce') {
      setTitle('紧急增援请求');
      setPriority('critical');
      setDescription('现场警力不足，请求立即增援。');
    } else if (type === 'medical') {
      setTitle('乘客突发疾病');
      setPriority('medium');
      setDescription('站台层有乘客晕倒，需联系120并进行现场急救。');
    } else if (type === 'dispute') {
      setTitle('站内纠纷处理');
      setPriority('medium');
      setDescription('安检口发生乘客纠纷，请前往协调。');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
        setFiles(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Find coordinates for station
    const stationFeature = metroStationsData.features.find((f: any) => f.properties.name === station);
    const coords = stationFeature ? [stationFeature.geometry.coordinates[1], stationFeature.geometry.coordinates[0]] : 
                   (initialValues?.location || [30.05, 120.53]); // Use existing coords if editing and no station change, else default

    onSubmit({
      ...initialValues, // Preserve ID and other fields
      title,
      type: priority === 'critical' ? 'critical' : 'high', // Map to task types
      location: coords as [number, number],
      description: `${station ? `[${station}] ` : ''}${locationDetail}\n${description}`,
      executor: executor || undefined,
      attachments: files.map(f => ({ name: f.name, size: f.size })), // Transform File to simplified object for mock persistence
    });
    onClose();
    
    if (!initialValues) {
        // Only reset if it was create mode
        setTitle('');
        setPriority('medium');
        setStation('');
        setLocationDetail('');
        setExecutor('');
        setDescription('');
        setFiles([]);
    }
  };

  const isEditMode = !!initialValues;

  return (
    <SideDrawer 
      isOpen={isOpen} 
      onClose={onClose} 
      title={isEditMode ? "编辑任务详情" : "新增指派任务"}
      side="left"
      offset={320}
      zIndex="z-[5]" // Low z-index to appear 'behind' the monitor panel if overlapping, or just properly layered
      backdropZIndex="z-[4]"
      topOffset={0}    
    >
      <form onSubmit={handleSubmit} className="space-y-6">
         
         {/* Task Name */}
         <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400">任务名称</label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="输入简要任务标题..."
              className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-slate-200 focus:border-cyan-500 focus:outline-none placeholder:text-slate-600"
              required
            />
         </div>

         {/* Priority */}
         <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400">优先级</label>
            <div className="flex gap-4">
               <label className="flex items-center gap-2 cursor-pointer">
                  <div className={cn("w-4 h-4 rounded-full border flex items-center justify-center", priority === 'medium' ? "border-cyan-500" : "border-slate-600")}>
                     {priority === 'medium' && <div className="w-2 h-2 rounded-full bg-cyan-500" />}
                  </div>
                  <input type="radio" className="hidden" checked={priority === 'medium'} onChange={() => setPriority('medium')} />
                  <span className="text-slate-300 text-sm">常规任务</span>
               </label>
               <label className="flex items-center gap-2 cursor-pointer">
                  <div className={cn("w-4 h-4 rounded-full border flex items-center justify-center", priority === 'critical' ? "border-red-500" : "border-slate-600")}>
                     {priority === 'critical' && <div className="w-2 h-2 rounded-full bg-red-500" />}
                  </div>
                  <input type="radio" className="hidden" checked={priority === 'critical'} onChange={() => setPriority('critical')} />
                  <span className="text-red-400 text-sm font-bold">紧急处置</span>
               </label>
            </div>
         </div>

         {/* Location */}
         <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400">任务地点</label>
            <div className="space-y-2">
               <div className="relative">
                  <MapPin className="absolute left-3 top-2.5 text-slate-500" size={16} />
                  <select 
                    value={station}
                    onChange={(e) => setStation(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-md pl-9 pr-3 py-2 text-slate-200 focus:border-cyan-500 focus:outline-none appearance-none"
                  >
                     <option value="">选择站点...</option>
                     {metroStationsData.features.map((s: any) => (
                        <option key={s.properties.name} value={s.properties.name}>{s.properties.name}</option>
                     ))}
                  </select>
               </div>
               <input 
                  type="text" 
                  value={locationDetail}
                  onChange={(e) => setLocationDetail(e.target.value)}
                  placeholder="详细位置（如：A出入口、站厅中部）"
                  className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-slate-200 focus:border-cyan-500 focus:outline-none placeholder:text-slate-600 text-sm"
               />
            </div>
         </div>

         {/* Executor */}
         <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400">指派执行人</label>
            <div className="relative">
               <User className="absolute left-3 top-2.5 text-slate-500" size={16} />
               <select 
                  value={executor}
                  onChange={(e) => setExecutor(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-md pl-9 pr-3 py-2 text-slate-200 focus:border-cyan-500 focus:outline-none appearance-none"
               >
                  <option value="">智能推荐 / 待定...</option>
                  {policeUnits.map(unit => (
                     <option key={unit.id} value={unit.name}>{unit.name}</option>
                  ))}
               </select>
            </div>
         </div>

         {/* Description */}
         <div className="space-y-2">
            <label className="text-sm font-medium text-slate-400">指令描述</label>
            <textarea 
               value={description}
               onChange={(e) => setDescription(e.target.value)}
               placeholder="输入具体的任务指令..."
               rows={4}
               className="w-full bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-slate-200 focus:border-cyan-500 focus:outline-none placeholder:text-slate-600 resize-none"
            />
         </div>

         {/* Attachments (Atom + Interaction) */}
         <div className="space-y-2">
            <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-slate-400">附件信息</label>
                <button 
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
                >
                    <Paperclip size={12} />
                    添加附件
                </button>
                <input 
                    type="file" 
                    multiple 
                    className="hidden" 
                    ref={fileInputRef} 
                    onChange={handleFileChange}
                />
            </div>
            
            {files.length > 0 && (
                <div className="space-y-2">
                    {files.map((f, i) => (
                        <FileItem key={i} file={f} onRemove={() => setFiles(prev => prev.filter((_, idx) => idx !== i))} />
                    ))}
                </div>
            )}
         </div>

         {/* Quick Templates - Only show in create mode to avoid overwriting existing detailed info accidentally */}
         {!isEditMode && (
            <div className="pt-4 border-t border-slate-800">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 block">快捷模版</label>
                <div className="grid grid-cols-3 gap-2">
                <button 
                    type="button"
                    onClick={() => applyTemplate('reinforce')}
                    className="flex flex-col items-center justify-center p-2 rounded bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-red-500/50 transition-colors group"
                >
                    <Zap size={16} className="text-red-500 mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-xs text-slate-300">快速增援</span>
                </button>
                <button 
                    type="button"
                    onClick={() => applyTemplate('medical')}
                    className="flex flex-col items-center justify-center p-2 rounded bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-emerald-500/50 transition-colors group"
                >
                    <div className="text-emerald-500 font-bold text-lg mb-[-2px] leading-none">+</div>
                    <span className="text-xs text-slate-300">医疗急救</span>
                </button>
                <button 
                    type="button"
                    onClick={() => applyTemplate('dispute')}
                    className="flex flex-col items-center justify-center p-2 rounded bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-blue-500/50 transition-colors group"
                >
                    <FileText size={16} className="text-blue-500 mb-1 group-hover:scale-110 transition-transform" />
                    <span className="text-xs text-slate-300">纠纷处理</span>
                </button>
                </div>
            </div>
         )}

         {/* Footer Actions */}
         <div className="pt-4 flex gap-3">
             <button 
               type="button" 
               onClick={onClose}
               className="flex-1 py-2.5 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors font-medium"
             >
               取消
             </button>
             <button 
               type="submit" 
               className="flex-1 py-2.5 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-lg shadow-cyan-900/20 transition-all font-bold flex items-center justify-center gap-2"
             >
               <Check size={18} />
               {isEditMode ? '保存修改' : '立即下发'}
             </button>
         </div>

      </form>
    </SideDrawer>
  );
};
