import React, { useMemo, useState, useEffect } from 'react';
import { 
    User, 
    Shield, 
    Briefcase, 
    Users, 
    Clock, 
    Activity, 
    TrendingUp,
    MapPin,
    AlertCircle,
    Calendar,
    Sun,
    Moon,
    Sunset,
    Sunrise,
    Info,
    CheckCircle2,
    X,
    Edit2,
    ArrowLeft,
    Save,
    Repeat,
    Palette,
    Type,
    Grid,
    Hash,
    Layers,
    Plus,
    Check
} from 'lucide-react';
import { cn } from '../../ui/utils';
import { GlassPanel } from '../../atoms/GlassPanel';
import { ScheduleRow, ScheduleSlot, ShiftItem } from './data';

// --- Atoms ---

const IconButton = ({ onClick, icon: Icon, className, active }: { onClick: () => void, icon: any, className?: string, active?: boolean }) => (
    <button 
        onClick={onClick}
        className={cn(
            "p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors",
            active && "text-indigo-400 bg-indigo-500/10 hover:bg-indigo-500/20",
            className
        )}
    >
        <Icon size={18} />
    </button>
);

const StatCard = ({ label, value, icon: Icon, colorClass }: { label: string, value: string | number, icon: any, colorClass: string }) => (
    <div className="bg-slate-900/50 border border-slate-800 rounded p-3 flex items-center gap-3">
        <div className={cn("w-10 h-10 rounded-full flex items-center justify-center shrink-0", colorClass.replace('text-', 'bg-').replace('500', '500/10'), colorClass)}>
            <Icon size={18} />
        </div>
        <div>
            <div className="text-xs text-slate-500">{label}</div>
            <div className="text-lg font-semibold text-slate-200">{value}</div>
        </div>
    </div>
);

const DetailRow = ({ icon: Icon, label, value, className }: { icon: any, label: string, value: React.ReactNode, className?: string }) => (
    <div className={cn("flex items-center justify-between py-2 border-b border-slate-800/50 last:border-0", className)}>
        <div className="flex items-center gap-2 text-slate-400">
            <Icon size={14} />
            <span className="text-xs">{label}</span>
        </div>
        <div className="text-sm text-slate-200 font-medium text-right max-w-[60%] truncate">
            {value}
        </div>
    </div>
);

// Form Components
const FormLabel = ({ children, icon: Icon }: { children: React.ReactNode, icon?: any }) => (
    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
        {Icon && <Icon size={12} />}
        {children}
    </label>
);

const FormInput = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <input 
        {...props}
        className={cn(
            "w-full bg-slate-950/50 border border-slate-800 rounded px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-slate-600",
            props.className
        )}
    />
);

const ColorSwatch = ({ color, selected, onClick }: { color: string, selected: boolean, onClick: () => void }) => (
    <button
        onClick={onClick}
        className={cn(
            "w-6 h-6 rounded-full border-2 transition-all relative",
            selected ? "border-white scale-110 shadow-[0_0_10px_rgba(255,255,255,0.3)]" : "border-transparent hover:scale-105"
        )}
        style={{ backgroundColor: color }}
    >
        {selected && <div className="absolute inset-0 flex items-center justify-center"><CheckCircle2 size={12} className="text-white drop-shadow-md" /></div>}
    </button>
);

// --- Molecules ---

const DrawerHeader = ({ title, subtitle, icon: Icon, onClose, extraAction }: { title: string, subtitle: React.ReactNode, icon?: any, onClose: () => void, extraAction?: React.ReactNode }) => (
    <div className="p-5 border-b border-white/10 shrink-0 bg-gradient-to-r from-transparent to-white/5 relative overflow-hidden flex items-start justify-between">
         {Icon && (
            <div className="absolute top-0 right-12 p-3 opacity-10 pointer-events-none">
                <Icon size={64} />
            </div>
        )}
        
        <div className="flex-1 min-w-0 mr-4 z-10">
            {subtitle}
            <h2 className="text-xl font-bold text-white mt-1 truncate">{title}</h2>
        </div>

        <div className="flex items-center gap-1 shrink-0 -mr-2 -mt-2 z-10">
            {extraAction}
            <IconButton icon={X} onClick={onClose} />
        </div>
    </div>
);

// --- Sub-Components ---

const PostDetails = ({ row, onClose }: { row: ScheduleRow, onClose: () => void }) => {
    // Derived Statistics
    const stats = useMemo(() => {
        const totalSlots = row.slots.length;
        const assignedCount = row.slots.filter(s => s.assignedUser).length;
        const coverageRate = Math.round((assignedCount / totalSlots) * 100) || 0;
        const dayCount = row.slots.filter(s => s.shiftType === 'day').length;
        const nightCount = row.slots.filter(s => s.shiftType === 'night').length;
        
        return { assignedCount, coverageRate, dayCount, nightCount };
    }, [row]);

    const headerSubtitle = (
        <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-indigo-500 text-white uppercase tracking-wider">
                岗位
            </span>
            <span className="text-xs text-emerald-400 font-mono flex items-center gap-1">
                <Activity size={10} />
                运行中
            </span>
        </div>
    );

    return (
        <div className="flex flex-col h-full w-80">
            <DrawerHeader 
                title={row.name} 
                subtitle={headerSubtitle} 
                icon={Briefcase} 
                onClose={onClose} 
            />

            {/* Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-6">
                <div className="flex items-center gap-4 text-xs text-slate-400 px-1">
                    <span className="flex items-center gap-1">
                        <MapPin size={12} />
                        核心区域
                    </span>
                    <span className="flex items-center gap-1">
                        <Users size={12} />
                        编制 {row.required} 人
                    </span>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-3">
                    <StatCard 
                        label="人员覆盖率" 
                        value={`${stats.coverageRate}%`} 
                        icon={TrendingUp} 
                        colorClass="text-emerald-500" 
                    />
                    <StatCard 
                        label="在岗人数" 
                        value={stats.assignedCount} 
                        icon={Users} 
                        colorClass="text-blue-500" 
                    />
                </div>

                {/* Shift Distribution */}
                <div>
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                        <Clock size={12} />
                        班次分布
                    </h4>
                    <div className="space-y-3">
                        <div>
                            <div className="flex justify-between text-xs mb-1">
                                <span className="text-slate-300">白班 (06:00 - 18:00)</span>
                                <span className="text-slate-500">{stats.dayCount} 班次</span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                                <div 
                                    className="h-full bg-amber-500 rounded-full" 
                                    style={{ width: `${row.slots.length ? (stats.dayCount / row.slots.length) * 100 : 0}%` }} 
                                />
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between text-xs mb-1">
                                <span className="text-slate-300">夜班 (18:00 - 06:00)</span>
                                <span className="text-slate-500">{stats.nightCount} 班次</span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                                <div 
                                    className="h-full bg-indigo-500 rounded-full" 
                                    style={{ width: `${row.slots.length ? (stats.nightCount / row.slots.length) * 100 : 0}%` }} 
                                />
                            </div>
                        </div>
                    </div>
                </div>

                 {/* Alerts */}
                 <div className="bg-rose-500/10 border border-rose-500/20 rounded p-3">
                    <div className="flex items-start gap-2">
                        <AlertCircle size={14} className="text-rose-500 mt-0.5 shrink-0" />
                        <div>
                            <h5 className="text-xs font-bold text-rose-400 mb-0.5">缺口预警</h5>
                            <p className="text-[10px] text-rose-300/80 leading-relaxed">
                                当前岗位在周六、周日时段存在 2 个班次的人员缺口，建议尽快补充。
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const SlotEditor = ({ 
    slot, 
    parentRow, 
    onClose, 
    onBack,
    onUpdateRow, 
    onUpdateSlot 
}: { 
    slot: ScheduleSlot, 
    parentRow: ScheduleRow, 
    onClose: () => void,
    onBack: () => void,
    onUpdateRow: (rowId: string, updates: Partial<ScheduleRow>) => void,
    onUpdateSlot: (rowId: string, slotId: string, updates: Partial<ScheduleSlot>) => void
}) => {
    // Parse time
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    
    useEffect(() => {
        if (slot.shiftTime) {
            const [start, end] = slot.shiftTime.split('-');
            setStartTime(start || '');
            setEndTime(end || '');
        }
    }, [slot.shiftTime]);

    const handleTimeChange = (newStart: string, newEnd: string) => {
        setStartTime(newStart);
        setEndTime(newEnd);
        if (newStart && newEnd) {
            onUpdateSlot(parentRow.id, slot.id, { shiftTime: `${newStart}-${newEnd}` });
        }
    };

    const colors = ['#f59e0b', '#f97316', '#ef4444', '#3b82f6', '#6366f1', '#8b5cf6', '#10b981', '#64748b'];

    return (
        <div className="flex flex-col h-full w-80 animate-in slide-in-from-right duration-300">
             <div className="p-5 border-b border-white/10 shrink-0 bg-gradient-to-r from-indigo-500/10 to-transparent flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <IconButton icon={ArrowLeft} onClick={onBack} />
                    <div>
                        <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">编辑模式</div>
                        <h2 className="text-lg font-bold text-white">班次编辑</h2>
                    </div>
                </div>
                <IconButton icon={X} onClick={onClose} />
             </div>

             <div className="flex-1 overflow-y-auto custom-scrollbar p-5 space-y-8">
                
                {/* 1. Post/Row Info */}
                <div className="space-y-3">
                    <FormLabel icon={Briefcase}>岗位设置</FormLabel>
                    <div className="space-y-3 pl-1">
                        <div>
                            <span className="text-xs text-slate-400 block mb-1.5">岗位名称</span>
                            <FormInput 
                                value={parentRow.name} 
                                onChange={(e) => onUpdateRow(parentRow.id, { name: e.target.value })} 
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <span className="text-xs text-slate-400 block mb-1.5">岗位类别</span>
                                <FormInput 
                                    value={parentRow.postCategory?.name || ''} 
                                    onChange={(e) => onUpdateRow(parentRow.id, { 
                                        postCategory: { ...parentRow.postCategory!, name: e.target.value } 
                                    })} 
                                />
                            </div>
                            <div>
                                <span className="text-xs text-slate-400 block mb-1.5">人数需求</span>
                                <FormInput 
                                    type="number"
                                    min="0"
                                    value={parentRow.required} 
                                    onChange={(e) => onUpdateRow(parentRow.id, { required: parseInt(e.target.value) || 0 })} 
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="h-px bg-white/5" />

                {/* 2. Slot Info */}
                <div className="space-y-3">
                    <FormLabel icon={Clock}>班次信息</FormLabel>
                    <div className="space-y-3 pl-1">
                        <div>
                            <span className="text-xs text-slate-400 block mb-1.5">班次名称</span>
                            <FormInput 
                                value={slot.timeLabel} 
                                onChange={(e) => onUpdateSlot(parentRow.id, slot.id, { timeLabel: e.target.value })} 
                            />
                        </div>
                        <div>
                            <span className="text-xs text-slate-400 block mb-1.5">时间范围</span>
                            <div className="flex items-center gap-2">
                                <FormInput 
                                    value={startTime} 
                                    onChange={(e) => handleTimeChange(e.target.value, endTime)}
                                    placeholder="08:00"
                                />
                                <span className="text-slate-500">-</span>
                                <FormInput 
                                    value={endTime} 
                                    onChange={(e) => handleTimeChange(startTime, e.target.value)}
                                    placeholder="16:00"
                                />
                            </div>
                        </div>
                        <div>
                             <span className="text-xs text-slate-400 block mb-1.5">重复设置</span>
                             <select className="w-full bg-slate-950/50 border border-slate-800 rounded px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500/50">
                                 <option>不重复</option>
                                 <option>每天</option>
                                 <option>每周</option>
                                 <option>工作日</option>
                             </select>
                        </div>
                    </div>
                </div>

                <div className="h-px bg-white/5" />

                {/* 3. Appearance */}
                <div className="space-y-3">
                    <FormLabel icon={Palette}>显示样式</FormLabel>
                    <div className="space-y-4 pl-1">
                        <div>
                            <span className="text-xs text-slate-400 block mb-2">显示颜色</span>
                            <div className="flex flex-wrap gap-2">
                                {colors.map(c => (
                                    <ColorSwatch 
                                        key={c} 
                                        color={c} 
                                        selected={slot.customColor === c} 
                                        onClick={() => onUpdateSlot(parentRow.id, slot.id, { customColor: c })} 
                                    />
                                ))}
                            </div>
                        </div>
                        <div>
                            <span className="text-xs text-slate-400 block mb-2">纹路样式</span>
                             <div className="grid grid-cols-3 gap-2">
                                {['none', 'striped', 'dotted'].map(t => (
                                    <button
                                        key={t}
                                        onClick={() => onUpdateSlot(parentRow.id, slot.id, { customTexture: t as any })}
                                        className={cn(
                                            "h-8 rounded border border-slate-700 flex items-center justify-center text-[10px] text-slate-400 uppercase transition-all hover:bg-slate-800",
                                            slot.customTexture === t || (!slot.customTexture && t === 'none') ? "bg-indigo-500/20 border-indigo-500 text-indigo-300" : ""
                                        )}
                                    >
                                        {t === 'none' ? '纯色' : t === 'striped' ? '斜纹' : '点状'}
                                    </button>
                                ))}
                             </div>
                        </div>
                    </div>
                </div>

             </div>
        </div>
    );
};

const TemplateShiftEditor = ({ 
    shift, 
    postName,
    variantName,
    onClose, 
    onUpdate 
}: { 
    shift: ShiftItem, 
    postName: string,
    variantName: string,
    onClose: () => void,
    onUpdate: (id: string, updates: Partial<ShiftItem>) => void
}) => {
    // Parse time
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    
    useEffect(() => {
        if (shift.timeRange) {
            const [start, end] = shift.timeRange.split('-');
            setStartTime(start || '');
            setEndTime(end || '');
        }
    }, [shift.timeRange]);

    const handleTimeChange = (newStart: string, newEnd: string) => {
        setStartTime(newStart);
        setEndTime(newEnd);
        if (newStart && newEnd) {
            onUpdate(shift.id, { timeRange: `${newStart}-${newEnd}` });
        }
    };

    const colors = ['#f59e0b', '#f97316', '#ef4444', '#3b82f6', '#6366f1', '#8b5cf6', '#10b981', '#64748b'];

    const headerSubtitle = (
        <div className="flex items-center gap-2 mb-1">
            <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-indigo-500 text-white uppercase tracking-wider">
                {variantName}
            </span>
            <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                <Briefcase size={10} />
                {postName}
            </span>
        </div>
    );

    return (
        <div className="flex flex-col h-full w-80 animate-in slide-in-from-right duration-300">
             <DrawerHeader 
                title="班次定义" 
                subtitle={headerSubtitle} 
                icon={Layers} 
                onClose={onClose} 
            />

             <div className="flex-1 overflow-y-auto custom-scrollbar p-5 space-y-8">
                
                {/* 1. Shift Definition */}
                <div className="space-y-3">
                    <FormLabel icon={Clock}>班次定义</FormLabel>
                    <div className="space-y-3 pl-1">
                        <div>
                            <span className="text-xs text-slate-400 block mb-1.5">班次名称</span>
                            <FormInput 
                                value={shift.name} 
                                onChange={(e) => onUpdate(shift.id, { name: e.target.value })} 
                            />
                        </div>
                        <div>
                            <span className="text-xs text-slate-400 block mb-1.5">时间范围</span>
                            <div className="flex items-center gap-2">
                                <FormInput 
                                    value={startTime} 
                                    onChange={(e) => handleTimeChange(e.target.value, endTime)}
                                    placeholder="08:00"
                                />
                                <span className="text-slate-500">-</span>
                                <FormInput 
                                    value={endTime} 
                                    onChange={(e) => handleTimeChange(startTime, e.target.value)}
                                    placeholder="16:00"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="h-px bg-white/5" />

                {/* 2. Appearance */}
                <div className="space-y-3">
                    <FormLabel icon={Palette}>默认样式</FormLabel>
                    <div className="space-y-4 pl-1">
                        <div>
                            <span className="text-xs text-slate-400 block mb-2">默认颜色</span>
                            <div className="flex flex-wrap gap-2">
                                {colors.map(c => (
                                    <ColorSwatch 
                                        key={c} 
                                        color={c} 
                                        selected={shift.color === c} 
                                        onClick={() => onUpdate(shift.id, { color: c })} 
                                    />
                                ))}
                            </div>
                        </div>
                        <div>
                            <span className="text-xs text-slate-400 block mb-2">纹路样式</span>
                             <div className="grid grid-cols-3 gap-2">
                                {['none', 'striped', 'dotted'].map(t => (
                                    <button
                                        key={t}
                                        onClick={() => onUpdate(shift.id, { texture: t as any })}
                                        className={cn(
                                            "h-8 rounded border border-slate-700 flex items-center justify-center text-[10px] text-slate-400 uppercase transition-all hover:bg-slate-800",
                                            shift.texture === t || (!shift.texture && t === 'none') ? "bg-indigo-500/20 border-indigo-500 text-indigo-300" : ""
                                        )}
                                    >
                                        {t === 'none' ? '纯色' : t === 'striped' ? '斜纹' : '点状'}
                                    </button>
                                ))}
                             </div>
                        </div>
                    </div>
                </div>

             </div>
        </div>
    );
};

const ShiftCreator = ({ 
    postName,
    variantName,
    onClose, 
    onCreate 
}: { 
    postName: string,
    variantName: string,
    onClose: () => void,
    onCreate: (data: Partial<ShiftItem>) => void
}) => {
    // Local state for creation
    const [name, setName] = useState('');
    const [startTime, setStartTime] = useState('08:00');
    const [endTime, setEndTime] = useState('16:00');
    const [color, setColor] = useState('#f59e0b');
    const [texture, setTexture] = useState<'solid' | 'striped' | 'dotted'>('solid');

    const handleCreate = () => {
        if (!name) return;
        onCreate({
            name,
            timeRange: `${startTime}-${endTime}`,
            color,
            texture,
            type: 'morning' // Default fallback
        });
        onClose();
    };

    const colors = ['#f59e0b', '#f97316', '#ef4444', '#3b82f6', '#6366f1', '#8b5cf6', '#10b981', '#64748b'];

    const headerSubtitle = (
        <div className="flex items-center gap-2 mb-1">
            <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-indigo-500 text-white uppercase tracking-wider">
                {variantName}
            </span>
            <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                <Plus size={10} />
                新增班次
            </span>
        </div>
    );

    return (
        <div className="flex flex-col h-full w-80 animate-in slide-in-from-right duration-300">
             <DrawerHeader 
                title="新增班次" 
                subtitle={headerSubtitle} 
                icon={Layers} 
                onClose={onClose} 
            />

             <div className="flex-1 overflow-y-auto custom-scrollbar p-5 space-y-8">
                
                {/* 1. Shift Definition */}
                <div className="space-y-3">
                    <FormLabel icon={Clock}>基本信息</FormLabel>
                    <div className="space-y-3 pl-1">
                        <div>
                            <span className="text-xs text-slate-400 block mb-1.5">班次名称</span>
                            <FormInput 
                                value={name} 
                                onChange={(e) => setName(e.target.value)} 
                                placeholder="请输入班次名称，如：早班"
                                autoFocus
                            />
                        </div>
                        <div>
                            <span className="text-xs text-slate-400 block mb-1.5">时间范围</span>
                            <div className="flex items-center gap-2">
                                <FormInput 
                                    value={startTime} 
                                    onChange={(e) => setStartTime(e.target.value)}
                                    placeholder="08:00"
                                />
                                <span className="text-slate-500">-</span>
                                <FormInput 
                                    value={endTime} 
                                    onChange={(e) => setEndTime(e.target.value)}
                                    placeholder="16:00"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="h-px bg-white/5" />

                {/* 2. Appearance */}
                <div className="space-y-3">
                    <FormLabel icon={Palette}>显示样式</FormLabel>
                    <div className="space-y-4 pl-1">
                        <div>
                            <span className="text-xs text-slate-400 block mb-2">默认颜色</span>
                            <div className="flex flex-wrap gap-2">
                                {colors.map(c => (
                                    <ColorSwatch 
                                        key={c} 
                                        color={c} 
                                        selected={color === c} 
                                        onClick={() => setColor(c)} 
                                    />
                                ))}
                            </div>
                        </div>
                        <div>
                            <span className="text-xs text-slate-400 block mb-2">纹路样式</span>
                             <div className="grid grid-cols-3 gap-2">
                                {['solid', 'striped', 'dotted'].map(t => (
                                    <button
                                        key={t}
                                        onClick={() => setTexture(t as any)}
                                        className={cn(
                                            "h-8 rounded border border-slate-700 flex items-center justify-center text-[10px] text-slate-400 uppercase transition-all hover:bg-slate-800",
                                            texture === t || (t === 'solid' && !texture) ? "bg-indigo-500/20 border-indigo-500 text-indigo-300" : ""
                                        )}
                                    >
                                        {t === 'solid' ? '纯色' : t === 'striped' ? '斜纹' : '点状'}
                                    </button>
                                ))}
                             </div>
                        </div>
                    </div>
                </div>

                {/* Footer Action */}
                <div className="pt-4">
                    <button 
                        onClick={handleCreate}
                        disabled={!name}
                        className={cn(
                            "w-full py-2.5 rounded-lg flex items-center justify-center gap-2 text-sm font-bold transition-all",
                            name 
                                ? "bg-indigo-500 hover:bg-indigo-400 text-white shadow-lg shadow-indigo-500/25" 
                                : "bg-slate-800 text-slate-500 cursor-not-allowed"
                        )}
                    >
                        <Check size={16} />
                        确认添加
                    </button>
                </div>

             </div>
        </div>
    );
};

const SlotDetails = ({ 
    slot, 
    parentRow, 
    onClose, 
    onEdit 
}: { 
    slot: ScheduleSlot, 
    parentRow: ScheduleRow, 
    onClose: () => void,
    onEdit: () => void 
}) => {
    const isAssigned = !!slot.assignedUser;
    const isRest = slot.shiftType === 'off';
    const isEmpty = slot.status === 'empty';

    // Helper to get icon based on slot type/iconType
    const ShiftIcon = () => {
        const type = slot.iconType || slot.shiftType; // fallback
        switch (type) {
            case 'morning': case 'day': return <Sunrise size={20} className="text-amber-500" />;
            case 'noon': case 'middle': return <Sun size={20} className="text-orange-500" />;
            case 'evening': return <Sunset size={20} className="text-indigo-500" />;
            case 'night': return <Moon size={20} className="text-blue-500" />;
            case 'off': return <Calendar size={20} className="text-slate-500" />;
            default: return <Info size={20} className="text-slate-500" />;
        }
    };

    const headerSubtitle = (
        <div className="flex items-center gap-2 mb-1">
            <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-indigo-500 text-white uppercase tracking-wider">
                班次
            </span>
            <span className={cn(
                "text-xs font-mono flex items-center gap-1",
                isAssigned ? "text-emerald-400" : isEmpty ? "text-slate-500" : "text-amber-400"
            )}>
                <Activity size={10} />
                {isAssigned ? '已分配' : isEmpty ? '空闲' : '待定'}
            </span>
        </div>
    );

    const EditButton = (
        <button 
            onClick={onEdit}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 hover:text-indigo-300 transition-all text-xs font-medium border border-indigo-500/20"
        >
            <Edit2 size={12} />
            班次编辑
        </button>
    );

    return (
        <div className="flex flex-col h-full w-80">
            <DrawerHeader 
                title={slot.timeLabel} 
                subtitle={headerSubtitle} 
                icon={Clock} 
                onClose={onClose} 
            />
            
            <div className="px-5 pb-2 -mt-2 flex items-center justify-between">
                 <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                        <ShiftIcon />
                    </div>
                    <p className="text-sm text-slate-400 font-mono">
                        {slot.shiftTime || '未设定时间'}
                    </p>
                </div>
            </div>

            <div className="px-5 pt-2">
                {EditButton}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-6">
                
                {/* Basic Info */}
                <div className="space-y-1">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">基本信息</h4>
                    <DetailRow icon={Briefcase} label="所属岗位" value={parentRow.name} />
                    <DetailRow icon={Calendar} label="排班日期" value="2026-02-09 (周一)" /> {/* Mock Date */}
                    <DetailRow icon={Clock} label="班次时长" value={slot.shiftTime ? "6 小时" : "-"} />
                    <DetailRow icon={Shield} label="岗位类型" value={parentRow.type === 'post' ? '固定岗' : '轮岗'} />
                </div>
            </div>
        </div>
    );
};

// --- Organism ---

export type SelectionData = 
    | { type: 'row', data: ScheduleRow } 
    | { type: 'slot', data: ScheduleSlot, parentRow: ScheduleRow }
    | { type: 'template-shift', data: ShiftItem, postName: string, variantName: string }
    | { type: 'new-shift', postName: string, variantName: string }
    | null;

interface ScheduleRightSidebarProps {
    selection?: SelectionData;
    onClose?: () => void;
    onUpdateRow?: (rowId: string, updates: Partial<ScheduleRow>) => void;
    onUpdateSlot?: (rowId: string, slotId: string, updates: Partial<ScheduleSlot>) => void;
    onUpdateTemplateShift?: (shiftId: string, updates: Partial<ShiftItem>) => void;
    onCreateShift?: (data: Partial<ShiftItem>) => void;
}

export const ScheduleRightSidebar = ({ 
    selection, 
    onClose = () => {},
    onUpdateRow = () => {},
    onUpdateSlot = () => {},
    onUpdateTemplateShift = () => {},
    onCreateShift = () => {}
}: ScheduleRightSidebarProps) => {
    // Mode state
    const [mode, setMode] = useState<'details' | 'edit'>('details');

    // Reset mode when selection changes
    useEffect(() => {
        setMode('details');
    }, [selection]);

    // Determine open state based on selection presence
    const isOpen = !!selection;

    return (
        <div 
            className={cn(
                "flex flex-col h-full z-10 overflow-hidden transition-all duration-300 ease-in-out",
                // Width transition: 0 when closed, 20rem (80) when open
                isOpen ? "w-80 mr-4 my-4 opacity-100" : "w-0 mr-0 my-0 opacity-0 pointer-events-none"
            )}
        >
            <div className="w-80 h-full flex flex-col">
                <GlassPanel className="flex-1 flex flex-col overflow-hidden">
                    {selection ? (
                        selection.type === 'new-shift' ? (
                            <ShiftCreator 
                                postName={selection.postName}
                                variantName={selection.variantName}
                                onClose={onClose}
                                onCreate={onCreateShift}
                            />
                        ) : selection.type === 'template-shift' ? (
                            <TemplateShiftEditor 
                                shift={selection.data}
                                postName={selection.postName}
                                variantName={selection.variantName}
                                onClose={onClose}
                                onUpdate={onUpdateTemplateShift}
                            />
                        ) : mode === 'edit' && selection.type === 'slot' ? (
                            <SlotEditor 
                                slot={selection.data} 
                                parentRow={selection.parentRow} 
                                onClose={onClose}
                                onBack={() => setMode('details')}
                                onUpdateRow={onUpdateRow}
                                onUpdateSlot={onUpdateSlot}
                            />
                        ) : selection.type === 'row' ? (
                            <PostDetails row={selection.data} onClose={onClose} />
                        ) : selection.type === 'slot' ? (
                            <SlotDetails 
                                slot={selection.data} 
                                parentRow={selection.parentRow} 
                                onClose={onClose}
                                onEdit={() => setMode('edit')}
                            />
                        ) : null
                    ) : null}
                </GlassPanel>
            </div>
        </div>
    );
};
