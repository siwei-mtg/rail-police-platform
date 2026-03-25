import React, { useRef } from 'react';
import { cn } from '../../ui/utils';
import { AlertCircle, Plus, Trash2, X, Sun, Moon, Sunrise, Sunset, Loader2, Coffee, GripVertical } from 'lucide-react';
import { useDrop, useDrag, DropTargetMonitor } from 'react-dnd';
import { ShiftItem, ScheduleRow, ScheduleSlot } from './data';
import { GlassPanel } from '../../atoms/GlassPanel';
import type { Identifier, XYCoord } from 'dnd-core';

// --- Atoms ---

const ShiftIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'morning': return <Sunrise size={14} className="currentColor" />;
    case 'noon': return <Sun size={14} className="currentColor" />;
    case 'evening': return <Sunset size={14} className="currentColor" />;
    case 'night': return <Moon size={14} className="currentColor" />;
    case 'off': return <Coffee size={14} className="currentColor" />;
    default: return <Sun size={14} className="currentColor" />;
  }
};

const TimelineHeader = ({ days }: { days: string[] }) => (
  <div className="flex bg-slate-950/50 backdrop-blur-xl border-b border-white/10 h-12 shrink-0 sticky top-0 z-30">
    <div className="w-56 shrink-0 border-r border-white/10 bg-slate-950/50 backdrop-blur-xl sticky left-0 z-20 flex items-center px-4 text-sm font-semibold text-slate-400 uppercase tracking-wider">
      岗位 / 需求
    </div>
    <div className="flex flex-1 min-w-0">
      {days.map((day, i) => (
        <div key={i} className="flex-1 min-w-[120px] border-r border-white/10 flex items-center justify-center text-sm text-slate-400 bg-transparent">
          {day}
        </div>
      ))}
    </div>
  </div>
);

// --- Molecules ---

const ScheduledShiftCard = ({ 
    slot, 
    onDelete 
}: { 
    slot: ScheduleSlot, 
    onDelete: () => void 
}) => {
    // Reconstruct styles to match the sidebar card
    const hasCustomColor = !!slot.customColor;
    const baseColor = slot.customColor || (
        slot.shiftType === 'day' ? '#f59e0b' :
        slot.shiftType === 'middle' ? '#f97316' :
        slot.shiftType === 'night' ? '#3b82f6' : '#64748b'
    );
    
    const isRest = slot.shiftType === 'off';

    // Texture styles
    const textureStyle: React.CSSProperties = {};
    if (slot.customTexture === 'striped') {
        textureStyle.backgroundImage = `repeating-linear-gradient(45deg, ${baseColor}20 0, ${baseColor}20 2px, transparent 0, transparent 4px)`;
    } else if (slot.customTexture === 'dotted') {
        textureStyle.backgroundImage = `radial-gradient(${baseColor}40 1px, transparent 1px)`;
        textureStyle.backgroundSize = '4px 4px';
    } else {
        // Default solid-ish background for inserted cards to make them distinct
         textureStyle.backgroundColor = `${baseColor}10`;
    }

    if (hasCustomColor) {
        textureStyle.borderColor = `${baseColor}40`;
    }

    return (
        <div 
            className="w-full h-full rounded border flex flex-col justify-center px-2 py-1 relative group overflow-hidden transition-all hover:brightness-110"
            style={{ 
                ...textureStyle,
                borderColor: hasCustomColor ? `${baseColor}40` : 'rgba(30, 41, 59, 0.5)'
            }}
        >
             {/* Left Accent Bar */}
             <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: baseColor }} />

             {isRest ? (
                <div className="flex items-center justify-center w-full h-full z-10">
                    <span className="text-base font-bold text-slate-500/80">
                        {slot.timeLabel}
                    </span>
                </div>
             ) : (
                 <div className="flex items-center gap-1.5 z-10 w-full overflow-hidden">
                     {/* Text Info */}
                     <div className="flex flex-col min-w-0 flex-1">
                         <div className="flex items-center justify-between gap-1 w-full">
                             <span className="text-xs font-medium text-slate-200 leading-tight truncate" title={slot.timeLabel}>
                                 {slot.timeLabel}
                             </span>
                             {slot.shiftTime && (
                                 <span className="text-[11px] text-slate-400 font-mono leading-tight whitespace-nowrap opacity-80">
                                     {slot.shiftTime}
                                 </span>
                             )}
                         </div>
                         
                         {/* Show user if assigned, otherwise show 'Pending' */}
                         {slot.assignedUser ? (
                             <div className="flex items-center gap-1 mt-0.5">
                                 <div className="w-3.5 h-3.5 rounded-full bg-slate-700 overflow-hidden shrink-0">
                                     {slot.assignedUser.avatarUrl && <img src={slot.assignedUser.avatarUrl} className="w-full h-full" alt="" />}
                                 </div>
                                 <span className="text-xs text-slate-400 truncate">{slot.assignedUser.name}</span>
                             </div>
                         ) : (
                             <span className="text-[11px] text-slate-500 font-mono leading-tight mt-0.5">
                                未分配
                             </span>
                         )}
                     </div>
                 </div>
             )}

             {/* Delete Action (Top Right) */}
             <button 
                onClick={(e) => {
                    e.stopPropagation();
                    onDelete();
                }}
                className="absolute top-0.5 right-0.5 p-1 text-slate-500 hover:text-rose-500 hover:bg-slate-900/80 rounded opacity-0 group-hover:opacity-100 transition-all z-20"
                title="移除排班"
             >
                 <X size={12} />
             </button>
        </div>
    );
};

const TimelineCell = ({ 
    slot, 
    onSelect, 
    onDropShift,
    onDeleteShift
}: { 
    slot: ScheduleSlot, 
    onSelect: () => void, 
    onDropShift: (item: ShiftItem) => void,
    onDeleteShift: () => void
}) => {
  const isConflict = slot.status === 'conflict';
  const isEmpty = slot.status === 'empty';

  const [{ isOver, canDrop }, drop] = useDrop(() => ({
    accept: 'SHIFT_TEMPLATE',
    drop: (item: ShiftItem) => onDropShift(item),
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
      canDrop: !!monitor.canDrop(),
    }),
  }));

  return (
    <div 
      ref={drop}
      onClick={onSelect}
      className={cn(
        "flex-1 min-w-[120px] border-r border-slate-800/30 p-1 relative transition-all",
        isEmpty && "hover:bg-slate-900/30",
        isOver ? "bg-indigo-500/20 ring-2 ring-indigo-500/50 z-10" : ""
      )}
    >
      {/* Content Container */}
      <div className="w-full h-full rounded relative">
        {!isEmpty ? (
            <ScheduledShiftCard slot={slot} onDelete={onDeleteShift} />
        ) : (
            // Empty State
            <div className={cn(
                "w-full h-full border-2 border-dashed border-slate-800/50 rounded flex items-center justify-center gap-1 text-xs text-slate-600 transition-colors",
                isOver ? "border-indigo-500/50 text-indigo-400" : "hover:border-slate-700 hover:text-slate-500"
            )}>
                 {isOver ? <Plus size={16} /> : '空位'}
            </div>
        )}

        {/* Conflict Indicator Badge (Overlay) */}
        {isConflict && (
            <div className="absolute -top-1 -right-1 z-30 text-rose-500 animate-pulse bg-slate-950 rounded-full">
                <AlertCircle size={16} />
            </div>
        )}
      </div>
    </div>
  );
};

interface DragItem {
  index: number;
  id: string;
  type: string;
}

const RowHeader = ({ row, onDelete, onNameChange, dragHandleRef }: { row: ScheduleRow, onDelete: () => void, onNameChange: (name: string) => void, dragHandleRef?: React.Ref<HTMLDivElement> }) => (
    <div className="w-56 shrink-0 px-4 py-3 border-r border-white/10 bg-slate-950/30 backdrop-blur-md sticky left-0 z-10 flex flex-col justify-center group border-b border-white/5">
        <div className="flex items-center gap-2">
            {/* Drag Handle */}
            <div 
                ref={dragHandleRef} 
                className="text-slate-600 hover:text-slate-300 cursor-grab active:cursor-grabbing transition-colors"
            >
                <GripVertical size={14} />
            </div>

            <div className="flex-1 min-w-0 flex flex-col">
                <div className="flex items-center justify-between gap-1">
                    <input
                        value={row.name}
                        onChange={(e) => onNameChange(e.target.value)}
                        className="bg-transparent text-base font-medium text-slate-200 border-none outline-none focus:ring-1 focus:ring-indigo-500/50 rounded px-1 -ml-1 w-full placeholder:text-slate-600 transition-all hover:bg-white/5"
                        placeholder="输入岗位名称"
                        onClick={(e) => e.stopPropagation()}
                        onMouseDown={(e) => e.stopPropagation()} // Allow interaction with input
                    />
                    <button 
                        onClick={(e) => {
                            e.stopPropagation();
                            onDelete();
                        }}
                        className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-500 transition-all shrink-0"
                        title="删除此行"
                    >
                        <Trash2 size={14} />
                    </button>
                </div>
                {/* Required count temporarily hidden */}
            </div>
        </div>
    </div>
);

interface CategoryHeaderProps {
    category: { name: string, color?: string };
}

const CategoryHeader = ({ category }: CategoryHeaderProps) => (
    <div className="flex h-5 w-full shrink-0 border-b border-white/5">
        <div 
            className="w-56 shrink-0 border-r border-white/10 px-3 flex items-center sticky left-0 z-20 text-[10px] font-bold text-slate-950 uppercase tracking-wider shadow-[4px_0_10px_rgba(0,0,0,0.2)]"
            style={{ backgroundColor: category.color || '#f59e0b' }}
        >
            {category.name}
        </div>
        <div 
            className="flex-1 min-w-0"
            style={{ backgroundColor: `${category.color || '#f59e0b'}20` }} 
        />
    </div>
);

// Draggable Row Component
interface SortableRowProps {
  id: string;
  index: number;
  row: ScheduleRow;
  moveRow: (dragIndex: number, hoverIndex: number) => void;
  onUpdateRow: (id: string, updates: Partial<ScheduleRow>) => void;
  onDeleteRow: (id: string) => void;
  onSlotSelect: (id: string) => void;
  onDropShift: (rowId: string, slotId: string, item: ShiftItem) => void;
  onDeleteShift: (rowId: string, slotId: string) => void;
}

const SortableRow = ({
  id,
  index,
  row,
  moveRow,
  onUpdateRow,
  onDeleteRow,
  onSlotSelect,
  onDropShift,
  onDeleteShift
}: SortableRowProps) => {
  const ref = useRef<HTMLDivElement>(null);
  
  const [{ handlerId }, drop] = useDrop<DragItem, void, { handlerId: Identifier | null }>({
    accept: 'SCHEDULE_ROW',
    collect(monitor) {
      return {
        handlerId: monitor.getHandlerId(),
      };
    },
    hover(item: DragItem, monitor: DropTargetMonitor) {
      if (!ref.current) {
        return;
      }
      const dragIndex = item.index;
      const hoverIndex = index;

      // Don't replace items with themselves
      if (dragIndex === hoverIndex) {
        return;
      }

      // Determine rectangle on screen
      const hoverBoundingRect = ref.current?.getBoundingClientRect();

      // Get vertical middle
      const hoverMiddleY = (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;

      // Determine mouse position
      const clientOffset = monitor.getClientOffset();

      // Get pixels to the top
      const hoverClientY = (clientOffset as XYCoord).y - hoverBoundingRect.top;

      // Only perform the move when the mouse has crossed half of the items height
      // When dragging downwards, only move when the cursor is below 50%
      // When dragging upwards, only move when the cursor is above 50%

      // Dragging downwards
      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) {
        return;
      }

      // Dragging upwards
      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) {
        return;
      }

      // Time to actually perform the action
      moveRow(dragIndex, hoverIndex);

      // Note: we're mutating the monitor item here!
      // Generally it's better to avoid mutations,
      // but it's good here for the sake of performance
      // to avoid expensive index searches.
      item.index = hoverIndex;
    },
  });

  const [{ isDragging }, drag, preview] = useDrag({
    type: 'SCHEDULE_ROW',
    item: () => {
      return { id, index, type: 'SCHEDULE_ROW' };
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  // Use drag for the handle, preview for the whole row
  drag(drop(ref));

  const opacity = isDragging ? 0 : 1;

  return (
    <div 
        ref={preview} 
        style={{ opacity }} 
        data-handler-id={handlerId}
        className="flex flex-col border-b border-white/5 hover:bg-white/5 transition-colors group/row"
    >
        <div className="flex h-16">
            <RowHeader 
                row={row} 
                onDelete={() => onDeleteRow(row.id)}
                onNameChange={(name) => onUpdateRow(row.id, { name })}
                dragHandleRef={ref} // Attach drag handle here
            />
            <div className="flex flex-1 min-w-0">
                {row.slots.map(slot => (
                    <TimelineCell 
                        key={slot.id} 
                        slot={slot} 
                        onSelect={() => onSlotSelect(slot.id)}
                        onDropShift={(item) => onDropShift(row.id, slot.id, item)}
                        onDeleteShift={() => onDeleteShift(row.id, slot.id)}
                    />
                ))}
            </div>
        </div>
    </div>
  );
};


// Atom for the "Add Row" functionality
const AddRowPlaceholder = ({ days, onAdd }: { days: string[], onAdd: () => void }) => (
    <div 
        className="group flex h-16 border-b border-slate-800/30 hover:bg-white/5 transition-colors cursor-pointer"
        onClick={onAdd}
    >
        {/* Sticky Header Cell */}
        <div className="w-56 shrink-0 border-r border-white/10 sticky left-0 z-10 bg-slate-950/30 backdrop-blur-md group-hover:bg-slate-950/50 flex items-center justify-center">
            <div className="flex items-center gap-2 text-slate-600 group-hover:text-indigo-400 transition-colors px-4 py-1 rounded border border-dashed border-slate-700 group-hover:border-indigo-500/50 bg-slate-900/50">
                <Plus size={16} />
                <span className="text-sm font-medium">添加排班行</span>
            </div>
        </div>
        
        {/* Empty Cells for visual continuity */}
        <div className="flex flex-1 min-w-0 opacity-0 group-hover:opacity-100 transition-opacity">
            {days.map((_, i) => (
                <div key={i} className="flex-1 min-w-[120px] border-r border-white/5 flex items-center justify-center">
                    <div className="w-full h-full bg-indigo-500/5" />
                </div>
            ))}
        </div>
    </div>
);

// --- Organism ---

interface RowWithCategoryProps extends SortableRowProps {
    showCategoryHeader: boolean;
}

const RowWithCategory = ({ showCategoryHeader, ...props }: RowWithCategoryProps) => (
    <div className="flex flex-col">
        {showCategoryHeader && <CategoryHeader category={props.row.postCategory!} />}
        <SortableRow {...props} />
    </div>
);

interface ScheduleBoardProps {
    rows: ScheduleRow[];
    days?: string[];
    isDemandMode?: boolean;
    onSlotSelect: (slotId: string) => void;
    selectedRowId?: string | null;
    
    // Actions
    onAddRow: () => void;
    onUpdateRow: (rowId: string, updates: Partial<ScheduleRow>) => void;
    onDeleteRow: (rowId: string) => void;
    onDropShift: (rowId: string, slotId: string, item: ShiftItem) => void;
    onDeleteShift: (rowId: string, slotId: string) => void;
    onMoveRow: (dragIndex: number, hoverIndex: number) => void;
    
    // Loading State
    isGenerating?: boolean;
}

export const ScheduleBoard = ({ 
    rows,
    days = [], 
    isDemandMode, 
    onSlotSelect,
    onAddRow,
    onUpdateRow,
    onDeleteRow,
    onDropShift,
    onDeleteShift,
    onMoveRow,
    isGenerating = false
}: ScheduleBoardProps) => {

    return (
        <GlassPanel className="flex-1 flex flex-col min-w-0 overflow-hidden relative z-0 m-4">
             {/* Timeline Header */}
             <TimelineHeader days={days} />

             {/* Grid Body */}
             <div className="flex-1 overflow-y-auto custom-scrollbar pb-12 relative">
                
                {/* Loading Overlay */}
                {isGenerating && (
                    <div className="absolute inset-0 z-50 bg-slate-950/80 backdrop-blur-[1px] flex flex-col items-center justify-center animate-in fade-in duration-300">
                        <div className="bg-slate-900 border border-slate-700 rounded-lg p-6 flex flex-col items-center gap-4 shadow-2xl">
                            <div className="relative">
                                <Loader2 className="animate-spin text-indigo-500" size={32} />
                                <div className="absolute inset-0 bg-indigo-500/20 blur-lg rounded-full animate-pulse" />
                            </div>
                            <div className="text-center">
                                <p className="text-sm font-semibold text-slate-200">正在生成智能排班...</p>
                                <p className="text-xs text-slate-500 mt-1">分析警力资源 • 匹配岗位需求 • 优化排班规则</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Existing Rows */}
                {rows.map((row, index) => {
                    // Check if the previous row has the same category to determine if we should show the header
                    const prevRow = index > 0 ? rows[index - 1] : null;
                    const isSameCategory = prevRow?.postCategory?.name === row.postCategory?.name;
                    const showCategoryHeader = !!(row.postCategory && !isSameCategory);

                    return (
                        <RowWithCategory
                            key={row.id}
                            showCategoryHeader={showCategoryHeader}
                            id={row.id}
                            index={index}
                            row={row}
                            moveRow={onMoveRow}
                            onUpdateRow={onUpdateRow}
                            onDeleteRow={onDeleteRow}
                            onSlotSelect={onSlotSelect}
                            onDropShift={onDropShift}
                            onDeleteShift={onDeleteShift}
                        />
                    );
                })}

                {/* Always visible "Add Row" placeholder at the bottom */}
                <AddRowPlaceholder days={days} onAdd={onAddRow} />
             </div>

             {/* Bottom Gap Statistics Footer */}
             <div className="h-10 bg-slate-950/50 backdrop-blur-md border-t border-white/10 flex sticky bottom-0 z-20 shadow-[0_-4px_10px_rgba(0,0,0,0.2)]">
                 <div className="w-56 shrink-0 px-4 flex items-center border-r border-white/10 text-sm font-semibold text-slate-400">
                    缺口统计
                 </div>
                 <div className="flex flex-1 min-w-0">
                      {days.map((_, i) => (
                          <div key={i} className="flex-1 min-w-[120px] border-r border-white/10 flex items-center justify-center text-sm font-bold text-slate-500">
                              <span className="text-emerald-500/30">-</span>
                          </div>
                      ))}
                 </div>
             </div>
        </GlassPanel>
    );
};
