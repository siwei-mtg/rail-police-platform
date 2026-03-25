import React, { useState } from 'react';
import { Search, Siren, Clock, MapPin, Filter, ChevronRight, ChevronDown, Calendar, TrainFront } from 'lucide-react';
import { cn } from '../ui/utils';
import { Button } from '../../ui/button';

// --- Types & Mock Data ---

type CategoryMode = 'station' | 'date';

interface Incident {
  id: string;
  title: string;
  time: string;
  date: string;
  station: string;
  line: string;
  type: string;
  status: 'pending' | 'resolved' | 'investigating';
}

const INCIDENTS: Incident[] = [
  { id: 'INC-20260202-001', title: '奥体中心站人员争执事件', time: '08:45', date: '2026-02-02', station: '奥体中心站', line: '1号线', type: '纠纷', status: 'pending' },
  { id: 'INC-20260201-015', title: '梅山广场站遗失物品', time: '14:20', date: '2026-02-01', station: '梅山广场站', line: '1号线', type: '求助', status: 'resolved' },
  { id: 'INC-20260131-003', title: '闸机口试图冲卡', time: '09:12', date: '2026-01-31', station: '奥体中心站', line: '1号线', type: '治安', status: 'investigating' },
  { id: 'INC-20260130-008', title: '站台乘客晕倒', time: '18:05', date: '2026-01-30', station: '越王路站', line: '2号线', type: '救助', status: 'resolved' },
  { id: 'INC-20260203-002', title: '镜湖站可疑人员', time: '10:00', date: '2026-02-03', station: '镜湖站', line: '2号线', type: '治安', status: 'investigating' },
];

// --- Atomic Components ---

const ToggleButton = ({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) => (
    <button 
        onClick={onClick}
        className={cn(
            "flex items-center gap-1.5 px-3 py-1.5 rounded text-sm transition-colors border",
            active 
                ? "bg-cyan-950/40 border-cyan-500/50 text-cyan-400" 
                : "bg-slate-900/50 border-slate-700 text-slate-400 hover:text-slate-300"
        )}
    >
        {icon}
        {label}
    </button>
);

const IncidentCard = ({ item, selected, onClick }: { item: Incident, selected: boolean, onClick: () => void }) => (
    <div 
        onClick={onClick}
        className={cn(
            "p-3 ml-6 border-l border-slate-800/50 cursor-pointer hover:bg-slate-800/30 transition-colors group relative",
            selected ? "bg-slate-800/50 border-l-cyan-500" : "hover:border-l-slate-600"
        )}
    >
        <div className="flex justify-end items-start mb-1">
            <span className="text-xs text-slate-500">{item.time}</span>
        </div>
        <h4 className={cn(
            "font-medium text-base mb-1 line-clamp-1 transition-colors",
            selected ? "text-white" : "text-slate-400 group-hover:text-slate-300"
        )}>
            {item.title}
        </h4>
        <div className="flex items-center justify-between text-xs text-slate-600">
             <span className="flex items-center gap-1"><MapPin size={12}/> {item.station}</span>
             <span className="font-mono">{item.id.slice(-4)}</span>
        </div>
    </div>
);

// --- Molecules: Tree Node ---

interface TreeNodeProps {
    label: string;
    count?: number;
    defaultExpanded?: boolean;
    children: React.ReactNode;
    level?: number;
}

const TreeNode = ({ label, count, children, defaultExpanded = false, level = 0 }: TreeNodeProps) => {
    const [expanded, setExpanded] = useState(defaultExpanded);
    
    return (
        <div className="select-none">
            <div 
                className={cn(
                    "flex items-center gap-2 py-2 px-3 cursor-pointer hover:bg-slate-800/30 transition-colors text-slate-300 text-base",
                    level === 0 ? "font-medium bg-slate-900/20" : "text-sm pl-8"
                )}
                onClick={() => setExpanded(!expanded)}
            >
                {expanded ? <ChevronDown size={16} className="text-slate-500" /> : <ChevronRight size={16} className="text-slate-500" />}
                <span className={level === 0 ? "text-slate-200" : "text-slate-400"}>{label}</span>
                {count !== undefined && (
                    <span className="ml-auto text-xs bg-slate-800 text-slate-500 px-1.5 rounded-full min-w-[20px] text-center">{count}</span>
                )}
            </div>
            {expanded && (
                <div className="border-l border-slate-800/50 ml-4">
                    {children}
                </div>
            )}
        </div>
    );
};

// --- Organism ---

export const IncidentListSidebar = ({ onSelect, selectedId }: { onSelect: (id: string) => void, selectedId: string }) => {
    const [mode, setMode] = useState<CategoryMode>('station');

    // Grouping Logic
    const groupedData = React.useMemo(() => {
        const groups: Record<string, any> = {};

        if (mode === 'station') {
            // Group by Line -> Station
            INCIDENTS.forEach(incident => {
                if (!groups[incident.line]) groups[incident.line] = {};
                if (!groups[incident.line][incident.station]) groups[incident.line][incident.station] = [];
                groups[incident.line][incident.station].push(incident);
            });
        } else {
            // Group by Year -> Month -> Day (Simplified for demo to Month -> Date)
            INCIDENTS.forEach(incident => {
                const date = new Date(incident.date);
                const year = date.getFullYear() + '年';
                const month = (date.getMonth() + 1) + '月';
                
                if (!groups[year]) groups[year] = {};
                if (!groups[year][month]) groups[year][month] = {};
                // Using date string as key for day level
                if (!groups[year][month][incident.date]) groups[year][month][incident.date] = [];
                groups[year][month][incident.date].push(incident);
            });
        }
        return groups;
    }, [mode]);

    return (
        <div className="w-[300px] h-full flex flex-col bg-[#0f172a]/95 border-r border-slate-800 flex-shrink-0 z-20">
            
            {/* Header & Search */}
            <div className="p-4 border-b border-slate-800 space-y-3 shrink-0">
                <h2 className="text-xl font-semibold text-slate-100 flex items-center gap-2">
                  <Siren className="text-red-500" size={24} />
                  警情列表
                </h2>
                
                {/* Mode Toggles */}
                <div className="flex gap-2">
                    <ToggleButton 
                        active={mode === 'station'} 
                        onClick={() => setMode('station')} 
                        icon={<TrainFront size={16} />} 
                        label="按站点" 
                    />
                    <ToggleButton 
                        active={mode === 'date'} 
                        onClick={() => setMode('date')} 
                        icon={<Calendar size={16} />} 
                        label="按日期" 
                    />
                </div>

                <div className="relative">
                   <Search className="absolute left-3 top-2.5 text-slate-500" size={16} />
                   <input 
                     type="text" 
                     placeholder="搜索警情..." 
                     className="w-full h-10 pl-10 pr-4 bg-slate-900/50 border border-slate-700 rounded text-sm text-slate-200 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none placeholder:text-slate-600"
                   />
                </div>
            </div>

            {/* Tree List */}
            <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800 py-2">
                {mode === 'station' ? (
                    // Station View: Line -> Station -> Incidents
                    Object.entries(groupedData).map(([line, stations]: [string, any]) => (
                        <TreeNode key={line} label={line} count={Object.values(stations).flat().length as number} defaultExpanded>
                            {Object.entries(stations).map(([station, incidents]: [string, any]) => (
                                <TreeNode key={station} label={station} count={incidents.length} level={1}>
                                    {incidents.map((incident: Incident) => (
                                        <IncidentCard 
                                            key={incident.id} 
                                            item={incident} 
                                            selected={selectedId === incident.id} 
                                            onClick={() => onSelect(incident.id)} 
                                        />
                                    ))}
                                </TreeNode>
                            ))}
                        </TreeNode>
                    ))
                ) : (
                    // Date View: Year -> Month -> Day -> Incidents
                    Object.entries(groupedData).map(([year, months]: [string, any]) => (
                        <TreeNode key={year} label={year} defaultExpanded>
                            {Object.entries(months).map(([month, days]: [string, any]) => (
                                <TreeNode key={month} label={month} level={1} defaultExpanded>
                                     {Object.entries(days).map(([date, incidents]: [string, any]) => (
                                        <TreeNode key={date} label={date} level={2} count={incidents.length}>
                                            {incidents.map((incident: Incident) => (
                                                <IncidentCard 
                                                    key={incident.id} 
                                                    item={incident} 
                                                    selected={selectedId === incident.id} 
                                                    onClick={() => onSelect(incident.id)} 
                                                />
                                            ))}
                                        </TreeNode>
                                     ))}
                                </TreeNode>
                            ))}
                        </TreeNode>
                    ))
                )}
            </div>
        </div>
    );
};
