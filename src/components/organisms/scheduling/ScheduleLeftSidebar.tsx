import React, { useState } from 'react';
import { 
  Search, 
  ChevronRight, 
  ChevronDown, 
  User, 
  Sun,
  Moon,
  Sunset,
  Sunrise,
  GripVertical,
  Layers,
  Pencil,
  Briefcase,
  Clock,
  Plus
} from 'lucide-react';
import { cn } from '../../ui/utils';
import { useDrag } from 'react-dnd';
import { PostTemplate, ShiftItem, ShiftVariant } from './data';
import { GlassPanel } from '../../atoms/GlassPanel';

// --- Atoms ---

const HeaderActionButton = ({ 
    icon: Icon, 
    label, 
    onClick 
}: { 
    icon: React.ElementType, 
    label: string, 
    onClick?: () => void 
}) => (
    <button 
        onClick={onClick}
        className="flex items-center gap-1 px-2 py-1 rounded text-[10px] font-medium text-slate-400 border border-slate-700/50 bg-slate-800/30 hover:bg-indigo-500/20 hover:text-indigo-300 hover:border-indigo-500/30 transition-all duration-200 group"
    >
        <Icon size={12} className="group-hover:text-indigo-400" />
        {label}
    </button>
);

const ShiftIcon = ({ type }: { type: ShiftItem['type'] }) => {
  switch (type) {
    case 'morning': return <Sunrise size={14} className="currentColor" />;
    case 'noon': return <Sun size={14} className="currentColor" />;
    case 'evening': return <Sunset size={14} className="currentColor" />;
    case 'night': return <Moon size={14} className="currentColor" />;
  }
};

// --- Molecules ---

const ShiftCard = ({ 
  shift, 
  postName,
  variantName,
  onEdit 
}: { 
  shift: ShiftItem, 
  postName: string,
  variantName: string,
  onEdit: (shift: ShiftItem) => void 
}) => {
    // Determine dynamic styles based on edit settings
    const hasCustomColor = !!shift.color;
    const baseColor = shift.color || (
        shift.type === 'morning' ? '#f59e0b' :
        shift.type === 'noon' ? '#f97316' :
        shift.type === 'evening' ? '#6366f1' : '#3b82f6'
    );

    // Texture styles
    const textureStyle = shift.texture === 'striped' 
        ? { backgroundImage: `repeating-linear-gradient(45deg, ${baseColor}20 0, ${baseColor}20 2px, transparent 0, transparent 4px)` }
        : shift.texture === 'dotted'
        ? { backgroundImage: `radial-gradient(${baseColor}40 1px, transparent 1px)`, backgroundSize: '4px 4px' }
        : {};

    const [{ isDragging }, drag] = useDrag(() => ({
        type: 'SHIFT_TEMPLATE',
        item: { ...shift, categoryName: variantName, postName: postName },
        collect: (monitor) => ({
            isDragging: !!monitor.isDragging(),
        }),
    }));

    return (
        <div 
          ref={drag}
          className={cn(
             "group flex items-center gap-2 p-2.5 bg-slate-900 border border-slate-800 rounded mb-1 cursor-grab active:cursor-grabbing hover:border-slate-600 transition-all relative overflow-hidden",
             isDragging ? "opacity-50" : "opacity-100"
          )}
          style={hasCustomColor ? { borderColor: `${baseColor}40`, ...textureStyle } : { ...textureStyle }}
        >
            {/* Custom left accent if colored */}
            {hasCustomColor && (
                <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: baseColor }} />
            )}

            <div 
              className={cn(
                "w-7 h-7 rounded flex items-center justify-center bg-slate-950 border shrink-0 z-10",
                !hasCustomColor && "border-slate-800",
                !hasCustomColor && (
                    shift.type === 'morning' ? "text-amber-500" :
                    shift.type === 'noon' ? "text-orange-500" :
                    shift.type === 'evening' ? "text-indigo-500" : "text-blue-500"
                )
              )}
              style={hasCustomColor ? { borderColor: `${baseColor}40`, color: baseColor } : {}}
            >
                <ShiftIcon type={shift.type} />
            </div>
            
            <div className="flex-1 min-w-0 z-10">
                <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-300">{shift.name}</span>
                    <span className="text-xs text-slate-500 font-mono">{shift.timeRange}</span>
                </div>
            </div>
            
            {/* Actions: visible on hover */}
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                <button 
                    className="p-1 text-slate-400 hover:text-indigo-400 hover:bg-slate-700 rounded transition-colors"
                    onClick={(e) => {
                    e.stopPropagation();
                    onEdit(shift);
                    }}
                >
                    <Pencil size={12} />
                </button>
                <GripVertical size={14} className="text-slate-700" />
            </div>
        </div>
    );
};

const VariantGroup = ({ 
  variant,
  postName,
  onEditShift,
  onAddShift
}: { 
  variant: ShiftVariant,
  postName: string,
  onEditShift: (shift: ShiftItem) => void,
  onAddShift?: () => void
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="pl-2">
      <div 
        className={cn(
          "flex items-center gap-2 py-2 px-2 cursor-pointer rounded transition-colors text-sm select-none group/variant",
          isExpanded ? "text-indigo-200 bg-indigo-500/10 font-medium" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
        )}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <button className="p-0.5">
           {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        </button>
        <div className="flex items-center gap-1.5 flex-1">
           <Layers size={14} className={isExpanded ? "text-indigo-400" : "text-slate-500"} />
           <span>{variant.name}</span>
        </div>
        
        <div className="flex items-center gap-1">
            {/* Add Shift Button - Visible on group hover */}
            <button 
                className="opacity-0 group-hover/variant:opacity-100 p-0.5 rounded text-slate-500 hover:text-emerald-400 hover:bg-emerald-500/10 transition-all"
                onClick={(e) => {
                    e.stopPropagation();
                    if (onAddShift) onAddShift();
                    setIsExpanded(true);
                }}
                title="新增班次"
            >
                <Plus size={14} />
            </button>

            <span className="text-[10px] bg-slate-900/80 px-1.5 py-0.5 rounded text-slate-500 font-mono">
               {variant.shifts.length}
            </span>
        </div>
      </div>

      {isExpanded && (
        <div className="pl-6 pr-2 pt-1 pb-2 space-y-1 border-l border-slate-800 ml-3.5 my-1 animate-in slide-in-from-top-1 duration-150">
          {variant.shifts.map(shift => (
            <ShiftCard 
              key={shift.id} 
              shift={shift} 
              postName={postName}
              variantName={variant.name}
              onEdit={onEditShift}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const PostTemplateItem = ({ 
  template,
  onEditShift,
  onAddShift
}: { 
  template: PostTemplate,
  onEditShift: (shift: ShiftItem, postName: string, variantName: string) => void,
  onAddShift?: (postName: string, variantName: string) => void
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const Icon = template.icon;

  return (
    <div className="select-none mb-2">
      <div 
        className={cn(
          "flex items-center gap-3 px-3 py-3.5 cursor-pointer rounded-lg group transition-all duration-300 border-l-[3px]",
          "backdrop-blur-sm",
          isExpanded 
            ? "bg-indigo-500/10 border-indigo-400 text-indigo-100 shadow-[0_0_20px_-5px_rgba(99,102,241,0.3)]" 
            : "border-transparent bg-slate-800/40 text-slate-300 hover:bg-slate-700/60 hover:text-white hover:shadow-[0_0_15px_-3px_rgba(255,255,255,0.1)]"
        )}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <button className={cn(
            "p-0.5 transition-transform duration-300",
            isExpanded ? "rotate-90 text-indigo-400" : "text-slate-500 group-hover:text-slate-300"
        )}>
           <ChevronRight size={16} strokeWidth={2.5} />
        </button>
        
        <div className="flex items-center gap-2 flex-1 min-w-0">
            <Icon size={18} className={cn(
                "shrink-0 transition-colors duration-300",
                isExpanded ? "text-indigo-400 drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]" : "text-slate-400 group-hover:text-slate-200"
            )} />
            <span className="text-base font-bold tracking-wide truncate drop-shadow-sm">{template.name}</span>
        </div>
        
        {!isExpanded && (
           <span className="text-xs bg-slate-950/50 border border-slate-700/50 text-slate-400 px-2 py-0.5 rounded-full group-hover:text-slate-300 group-hover:border-slate-600 transition-colors">
             {template.variants.length}
           </span>
        )}
      </div>

      {isExpanded && (
        <div className="mt-1 mb-3 animate-in slide-in-from-left-2 duration-200">
          {template.variants.map(variant => (
            <VariantGroup 
              key={variant.id} 
              variant={variant} 
              postName={template.name}
              onEditShift={(shift) => onEditShift(shift, template.name, variant.name)}
              onAddShift={() => onAddShift && onAddShift(template.name, variant.name)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

interface ScheduleLeftSidebarProps {
  templates: PostTemplate[];
  onUpdateTemplates: (newTemplates: PostTemplate[]) => void;
  onManagePosts?: () => void;
  onManageShifts?: () => void;
  onEditTemplateShift?: (shift: ShiftItem, postName: string, variantName: string) => void;
  onAddTemplateShift?: (postName: string, variantName: string) => void;
}

export const ScheduleLeftSidebar = ({ 
    templates, 
    onUpdateTemplates,
    onManagePosts,
    onManageShifts,
    onEditTemplateShift,
    onAddTemplateShift
}: ScheduleLeftSidebarProps) => {

  return (
    <>
      <GlassPanel className="w-72 flex flex-col h-full shrink-0 z-10 ml-4 my-4 overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-white/5 shrink-0 bg-gradient-to-r from-transparent to-white/5">
          <div className="flex items-center justify-between">
               <span className="uppercase tracking-widest font-bold text-xs text-indigo-400 drop-shadow-[0_0_5px_rgba(99,102,241,0.5)]">岗位列表</span>
               
               <div className="flex items-center gap-2">
                   <button 
                       onClick={onManageShifts}
                       className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold text-white bg-indigo-600/80 hover:bg-indigo-500 border border-indigo-500/50 shadow-[0_0_10px_rgba(99,102,241,0.3)] transition-all duration-200 group backdrop-blur-sm"
                   >
                       <Clock size={14} className="group-hover:scale-110 transition-transform" />
                       班次编辑
                   </button>
               </div>
          </div>
          <div className="mt-3 h-px bg-gradient-to-r from-indigo-500/50 to-transparent w-full"></div>
        </div>

        {/* Flat List Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar py-3 px-2">
          {templates.map(template => (
             <PostTemplateItem 
               key={template.id} 
               template={template} 
               onEditShift={(shift, postName, variantName) => {
                   if (onEditTemplateShift) {
                       onEditTemplateShift(shift, postName, variantName);
                   }
               }}
               onAddShift={onAddTemplateShift}
             />
          ))}
        </div>
      </GlassPanel>
    </>
  );
};
