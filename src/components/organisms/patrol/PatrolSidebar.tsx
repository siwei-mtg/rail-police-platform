import React, { useState, useMemo } from 'react';
import { Search, Plus, Filter, SortAsc, ChevronDown, ChevronRight, Building2 } from 'lucide-react';
import { Input } from '../../ui/input';
import { Button } from '../../ui/button';
import { ScrollArea } from '../../ui/scroll-area';
import { PatrolPlanCard, PatrolPlanProps } from '../../molecules/patrol/PatrolPlanCard';
import { cn } from '../../ui/utils';
import { SidebarShell } from '../../molecules/SidebarShell';

interface PatrolSidebarProps {
    plans: PatrolPlanProps[];
    selectedId: string | null;
    onSelect: (id: string) => void;
    onAddRoute: () => void;
}

export const PatrolSidebar = ({ plans, selectedId, onSelect, onAddRoute }: PatrolSidebarProps) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [expandedStations, setExpandedStations] = useState<Set<string>>(new Set(['钱清', '中国轻纺城', '绍兴北站', '奥体中心']));

    const filteredPlans = plans.filter(p =>
        p.name.includes(searchTerm) ||
        p.teamName.includes(searchTerm) ||
        (p.stationName || '').includes(searchTerm)
    );

    const toggleStation = (station: string) => {
        const newSet = new Set(expandedStations);
        if (newSet.has(station)) {
            newSet.delete(station);
        } else {
            newSet.add(station);
        }
        setExpandedStations(newSet);
    };

    const groupedPlans = useMemo(() => {
        const groups: Record<string, Record<string, PatrolPlanProps[]>> = {};

        filteredPlans.forEach(plan => {
            const station = plan.stationName || '其他区域';
            const shift = plan.shift || 'other';

            if (!groups[station]) groups[station] = {};
            if (!groups[station][shift]) groups[station][shift] = [];

            groups[station][shift].push(plan);
        });
        return groups;
    }, [filteredPlans]);

    const shiftLabels: Record<string, string> = {
        'morning': '早班 (07:00 - 15:00)',
        'afternoon': '中班 (15:00 - 23:00)',
        'evening': '晚班 (18:00 - 02:00)',
        'night': '夜班 (23:00 - 07:00)',
        'other': '临时勤务'
    };

    const shiftOrder = ['morning', 'afternoon', 'evening', 'night', 'other'];

    return (
        <SidebarShell
            glass
            width="w-[320px]"
            header={
                <>
                    <div className="p-4">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-base font-semibold text-slate-200">巡逻计划</h2>
                            <Button
                                size="sm"
                                onClick={onAddRoute}
                                className="h-8 bg-cyan-600 hover:bg-cyan-500 text-white gap-1.5 text-xs font-medium"
                            >
                                <Plus size={14} />
                                新增路线
                            </Button>
                        </div>
                        <div className="relative">
                            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                            <Input
                                placeholder="搜索站点、路线或小组..."
                                className="pl-9 h-9 bg-slate-900/50 border-slate-700 text-sm focus:border-cyan-500/50"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800/30 bg-slate-900/20">
                        <div className="text-xs text-slate-500">
                            共 <span className="text-cyan-400 font-mono">{filteredPlans.length}</span> 个任务
                        </div>
                        <div className="flex gap-1">
                            <Button variant="ghost" size="icon" className="h-6 w-6 text-slate-500 hover:text-slate-300">
                                <Filter size={12} />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-6 w-6 text-slate-500 hover:text-slate-300">
                                <SortAsc size={12} />
                            </Button>
                        </div>
                    </div>
                </>
            }
        >
            <ScrollArea className="h-full">
                <div className="p-3 space-y-3">
                    {filteredPlans.length === 0 && (
                        <div className="text-center py-10 text-slate-500 text-sm">
                            未找到相关巡逻计划
                        </div>
                    )}

                    {Object.entries(groupedPlans).map(([station, shifts]) => (
                        <div key={station} className="rounded-lg border border-slate-800/50 bg-slate-900/10 overflow-hidden">
                            <div
                                className="flex items-center gap-2 p-2.5 bg-slate-900/40 cursor-pointer hover:bg-slate-800/60 transition-colors select-none"
                                onClick={() => toggleStation(station)}
                            >
                                {expandedStations.has(station) ?
                                    <ChevronDown size={14} className="text-slate-500"/> :
                                    <ChevronRight size={14} className="text-slate-500"/>
                                }
                                <Building2 size={14} className="text-cyan-500/80" />
                                <span className="text-sm font-medium text-slate-200">{station}</span>
                                <span className="text-xs text-slate-500 ml-auto bg-slate-800/50 px-1.5 py-0.5 rounded-full border border-slate-700/50">
                                    {Object.values(shifts).flat().length}
                                </span>
                            </div>

                            {expandedStations.has(station) && (
                                <div className="p-2 space-y-3 bg-[#0B1221]/50">
                                    {shiftOrder.filter(shift => shifts[shift]).map(shift => (
                                        <div key={shift} className="animate-in fade-in slide-in-from-top-1 duration-200">
                                            <div className="flex items-center gap-2 px-2 mb-2">
                                                <div className={cn(
                                                    "w-1.5 h-1.5 rounded-full",
                                                    shift === 'morning' ? "bg-amber-400" :
                                                    shift === 'afternoon' ? "bg-orange-500" :
                                                    shift === 'evening' ? "bg-indigo-400" :
                                                    shift === 'night' ? "bg-purple-500" : "bg-slate-500"
                                                )}></div>
                                                <span className="text-xs font-medium text-slate-400">{shiftLabels[shift] || shift}</span>
                                            </div>
                                            <div className="flex flex-col gap-2 pl-3 border-l border-slate-800/50 ml-2.5">
                                                {shifts[shift].map(plan => (
                                                    <PatrolPlanCard
                                                        key={plan.id}
                                                        {...plan}
                                                        isSelected={selectedId === plan.id}
                                                        onClick={() => onSelect(plan.id)}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </ScrollArea>
        </SidebarShell>
    );
};
