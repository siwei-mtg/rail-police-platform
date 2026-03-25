import React from 'react';
import { Plus } from 'lucide-react';
import { cn } from '../ui/utils';

export interface ShiftData {
  id: string;
  type: 'day' | 'night' | 'off' | 'custom';
  startTime?: string;
  endTime?: string;
  color?: string; // hex or tailwind class
  title?: string;
}

interface ShiftCellProps {
  date: Date;
  shift?: ShiftData;
  onClick: () => void;
  isToday?: boolean;
}

export const ShiftCell = ({ date, shift, onClick, isToday }: ShiftCellProps) => {
  return (
    <div 
      className={cn(
        "relative h-14 border-r border-b border-slate-800 transition-all group cursor-pointer",
        isToday ? "bg-cyan-950/10" : "bg-transparent hover:bg-slate-800/30"
      )}
      onClick={onClick}
    >
      {shift ? (
        <div className="absolute inset-1 rounded bg-opacity-90 flex items-center justify-center text-xs font-medium shadow-sm transition-transform hover:scale-[1.02]"
             style={{ 
               backgroundColor: shift.color || '#3b82f6',
               color: '#fff'
             }}
        >
          {shift.title || 'Shift'}
        </div>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
           <div className="flex items-center gap-1 px-3 py-1.5 rounded border border-dashed border-emerald-500/50 bg-emerald-950/20 text-emerald-500 text-xs font-medium">
             <Plus size={14} />
             <span>添加排班</span>
           </div>
        </div>
      )}
    </div>
  );
};
