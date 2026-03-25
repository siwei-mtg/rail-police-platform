import React from 'react';
import { X, Check, Clock, Users, Calendar, Palette, GripHorizontal } from 'lucide-react';
import { cn } from '../../ui/utils';

// --- Types (Shared or Local) ---
export interface ShiftEditData {
  id: string;
  postName: string;
  categoryName: string;
  shiftName: string;
  startTime: string;
  endTime: string;
  requiredCount: number;
  repeatDays: number[]; // 0=Sun, 1=Mon, etc.
  color: string;
  texture: 'solid' | 'striped' | 'dotted';
}

interface ShiftEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: ShiftEditData;
  onSave: (data: ShiftEditData) => void;
}

// --- Atoms ---

const Label = ({ children }: { children: React.ReactNode }) => (
  <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
    {children}
  </label>
);

const Input = ({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input 
    className={cn(
      "w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-sm text-slate-200 focus:outline-hidden focus:border-indigo-500 transition-colors",
      "disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-slate-900/50",
      className
    )}
    {...props}
  />
);

const Select = ({ className, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) => (
  <div className="relative">
    <select 
      className={cn(
        "w-full appearance-none bg-slate-950 border border-slate-800 rounded px-3 py-2 text-sm text-slate-200 focus:outline-hidden focus:border-indigo-500 transition-colors",
        "disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-slate-900/50",
        className
      )}
      {...props}
    >
      {children}
    </select>
    <div className="absolute right-3 top-2.5 text-slate-500 pointer-events-none">
      <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  </div>
);

// --- Molecules ---

const WeekdaySelector = ({ selected, onChange }: { selected: number[], onChange: (days: number[]) => void }) => {
  // Ordered Mon (1) to Sun (0)
  const weekDays = [
    { label: '一', value: 1 },
    { label: '二', value: 2 },
    { label: '三', value: 3 },
    { label: '四', value: 4 },
    { label: '五', value: 5 },
    { label: '六', value: 6 },
    { label: '日', value: 0 },
  ];
  
  const toggleDay = (val: number) => {
    if (selected.includes(val)) {
      onChange(selected.filter(d => d !== val));
    } else {
      onChange([...selected, val].sort());
    }
  };

  return (
    <div className="flex gap-1">
      {weekDays.map((day) => {
        const isSelected = selected.includes(day.value);
        return (
          <button
            key={day.value}
            type="button"
            onClick={() => toggleDay(day.value)}
            className={cn(
              "flex-1 h-8 rounded text-xs font-medium transition-all border",
              isSelected 
                ? "bg-indigo-600 border-indigo-500 text-white" 
                : "bg-slate-900 border-slate-800 text-slate-500 hover:bg-slate-800 hover:text-slate-300"
            )}
          >
            {day.label}
          </button>
        );
      })}
    </div>
  );
};

const ColorPicker = ({ selected, onChange }: { selected: string, onChange: (color: string) => void }) => {
  const colors = [
    '#f59e0b', // Amber
    '#f97316', // Orange
    '#6366f1', // Indigo
    '#3b82f6', // Blue
    '#10b981', // Emerald
    '#ec4899', // Pink
    '#8b5cf6', // Violet
    '#64748b', // Slate
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {colors.map(color => (
        <button
          key={color}
          type="button"
          onClick={() => onChange(color)}
          className={cn(
            "w-6 h-6 rounded-full border-2 transition-transform",
            selected === color ? "border-white scale-110" : "border-transparent hover:scale-105"
          )}
          style={{ backgroundColor: color }}
        />
      ))}
    </div>
  );
};

const TexturePicker = ({ selected, onChange }: { selected: string, onChange: (t: 'solid' | 'striped' | 'dotted') => void }) => {
  const textures: { id: 'solid' | 'striped' | 'dotted', label: string }[] = [
    { id: 'solid', label: '实心' },
    { id: 'striped', label: '条纹' },
    { id: 'dotted', label: '点状' },
  ];

  return (
    <div className="flex gap-2">
      {textures.map(t => (
        <button
          key={t.id}
          type="button"
          onClick={() => onChange(t.id)}
          className={cn(
            "flex-1 py-2 px-3 rounded border text-xs text-slate-300 flex items-center justify-center gap-2 transition-colors",
            selected === t.id 
              ? "bg-slate-800 border-indigo-500 text-indigo-400" 
              : "bg-slate-900 border-slate-800 hover:border-slate-700"
          )}
        >
          {/* Visual Preview */}
          <div 
            className="w-4 h-4 rounded border border-slate-600/50"
            style={{ 
              background: t.id === 'solid' ? 'currentColor' : 
                          t.id === 'striped' ? 'repeating-linear-gradient(45deg, currentColor 0, currentColor 2px, transparent 0, transparent 4px)' : 
                          'radial-gradient(currentColor 1px, transparent 1px) 0 0 / 4px 4px'
            }}
          />
          {t.label}
        </button>
      ))}
    </div>
  );
};

// --- Organism ---

export const ShiftEditModal = ({ isOpen, onClose, data, onSave }: ShiftEditModalProps) => {
  const [formData, setFormData] = React.useState<ShiftEditData>(data);

  // Update local state when prop data changes
  React.useEffect(() => {
    setFormData(data);
  }, [data, isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-[2px] animate-in fade-in duration-200">
      <div className="w-[420px] bg-slate-900 border border-slate-800 rounded-lg shadow-2xl flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Calendar className="text-indigo-500" size={18} />
            编辑班次信息
          </h2>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-300 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5 custom-scrollbar">
          
          {/* Basic Info Section */}
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-1">
               <Label>岗位名称</Label>
               <Input 
                 value={formData.postName} 
                 disabled
                 readOnly
                 title="继承自上级岗位"
               />
            </div>
            <div className="col-span-1">
               <Label>班次类别</Label>
               <Input 
                 value={formData.categoryName}
                 disabled
                 readOnly
                 title="继承自上级类别"
               />
            </div>
          </div>

          <div>
             <Label>班次名称</Label>
             <Input 
               value={formData.shiftName} 
               onChange={e => setFormData({...formData, shiftName: e.target.value})}
             />
          </div>

          {/* Time & Count */}
          <div className="grid grid-cols-3 gap-4">
             <div className="col-span-1">
               <Label>开始时间</Label>
               <div className="relative">
                 <Clock size={14} className="absolute left-2.5 top-2.5 text-slate-500" />
                 <Input 
                   type="time" 
                   className="pl-8"
                   value={formData.startTime}
                   onChange={e => setFormData({...formData, startTime: e.target.value})} 
                 />
               </div>
             </div>
             <div className="col-span-1">
               <Label>结束时间</Label>
               <div className="relative">
                 <Clock size={14} className="absolute left-2.5 top-2.5 text-slate-500" />
                 <Input 
                   type="time" 
                   className="pl-8"
                   value={formData.endTime}
                   onChange={e => setFormData({...formData, endTime: e.target.value})} 
                 />
               </div>
             </div>
             <div className="col-span-1">
               <Label>人数需求</Label>
               <div className="relative">
                 <Users size={14} className="absolute left-2.5 top-2.5 text-slate-500" />
                 <Input 
                   type="number" 
                   className="pl-8"
                   min={1}
                   value={formData.requiredCount}
                   onChange={e => setFormData({...formData, requiredCount: parseInt(e.target.value) || 0})} 
                 />
               </div>
             </div>
          </div>

          {/* Repeat */}
          <div>
            <Label>重复设置 (星期)</Label>
            <WeekdaySelector 
              selected={formData.repeatDays} 
              onChange={days => setFormData({...formData, repeatDays: days})}
            />
          </div>

          {/* Appearance */}
          <div className="space-y-4 pt-2 border-t border-slate-800/50">
             <div>
               <Label>显示颜色</Label>
               <ColorPicker 
                 selected={formData.color} 
                 onChange={color => setFormData({...formData, color})} 
               />
             </div>
             
             <div>
               <Label>显示纹路</Label>
               <TexturePicker 
                 selected={formData.texture} 
                 onChange={t => setFormData({...formData, texture: t})}
               />
             </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 flex justify-end gap-3 bg-slate-900/50">
           <button 
             onClick={onClose}
             className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-slate-200 transition-colors"
           >
             取消
           </button>
           <button 
             onClick={handleSave}
             className="flex items-center gap-2 px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium rounded shadow-lg shadow-indigo-500/20 transition-all"
           >
             <Check size={14} />
             保存修改
           </button>
        </div>

      </div>
    </div>
  );
};
