import React from 'react';
import { 
  Calendar, 
  ChevronDown, 
  Zap,
} from 'lucide-react';
import { Button } from '../../ui/button';
import { cn } from '../../ui/utils';
import { StationSelector, StationOption } from '../../molecules/StationSelector';

interface ScheduleHeaderProps {
  viewMode: 'day' | 'week' | 'month';
  onViewModeChange: (mode: 'day' | 'week' | 'month') => void;
  dateDisplay?: string;
  onAutoScheduleClick?: () => void;
  currentStation?: string;
  onStationChange?: (station: StationOption) => void;
}

export const ScheduleHeader = ({ 
  viewMode, 
  onViewModeChange,
  dateDisplay = '2026-02-05',
  onAutoScheduleClick,
  currentStation = '城市广场',
  onStationChange
}: ScheduleHeaderProps) => {
  return (
    <header className="h-16 bg-slate-950 border-b border-slate-800 flex items-center justify-between px-4 shrink-0 z-20 relative">
      {/* Left: Org Switcher */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-slate-200 font-semibold text-lg">
          <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center">
             <Calendar size={18} className="text-white" />
          </div>
          <span>勤务排班系统</span>
        </div>
        
        <div className="h-6 w-px bg-slate-800 mx-2" />
        
        <StationSelector
          value={currentStation}
          onChange={(station) => onStationChange?.(station)}
          variant="badge"
        />
      </div>

      {/* Center: Time & Mode */}
      <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-6">
        {/* Date Navigator */}
        <div className="flex items-center bg-slate-900 rounded-lg p-1 border border-slate-800">
             <Button variant="ghost" size="sm" className="h-7 px-2 text-slate-400 hover:text-white">
                 Prev
             </Button>
             <span className="px-4 text-sm font-medium text-slate-200 min-w-[200px] text-center">
                 {dateDisplay}
             </span>
             <Button variant="ghost" size="sm" className="h-7 px-2 text-slate-400 hover:text-white">
                 Next
             </Button>
        </div>

        {/* View Mode */}
        <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-800">
          {(['day', 'week', 'month'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => onViewModeChange(mode)}
              className={cn(
                "px-3 py-1 text-xs font-medium rounded-md transition-all capitalize",
                viewMode === mode 
                  ? "bg-slate-800 text-white shadow-sm" 
                  : "text-slate-400 hover:text-slate-200"
              )}
            >
              {mode === 'day' ? '日' : mode === 'week' ? '周' : '月'}
            </button>
          ))}
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        <Button 
            onClick={onAutoScheduleClick}
            className="bg-indigo-600 hover:bg-indigo-500 text-white border-0 gap-2 shadow-[0_0_15px_rgba(79,70,229,0.3)]"
        >
            <Zap size={16} />
            一键智能铺岗
        </Button>
        
        <Button variant="outline" className="border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700">
            发布排班
        </Button>
      </div>
    </header>
  );
};