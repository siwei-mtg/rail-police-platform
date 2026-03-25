import React, { useState } from 'react';
import { Search, ChevronRight, Folder, Shield, Building2, MapPin } from 'lucide-react';
import { metroStationsData } from '../../data/shaoxing_metro_stations';

export interface SharedOrgSidebarProps {
    onSelect: (id: string, type: string, name: string) => void;
    selectedId: string;
    headerContent?: React.ReactNode;
    footerContent?: React.ReactNode;
    className?: string;
}

interface TreeNodeProps {
    label: string;
    count?: number;
    level?: number;
    defaultExpanded?: boolean;
    children?: React.ReactNode;
    active?: boolean;
    onClick?: () => void;
    icon?: React.ReactNode;
}

const TreeNode = ({ label, count, level = 0, defaultExpanded = false, children, active, onClick, icon }: TreeNodeProps) => {
    const [expanded, setExpanded] = useState(defaultExpanded);
    const hasChildren = React.Children.count(children) > 0;

    return (
        <div className="select-none">
            <div 
                className={`flex items-center gap-2 py-2 px-3 cursor-pointer transition-colors text-sm group relative ${
                    active ? "bg-cyan-950/30 text-cyan-400" : "text-slate-400 hover:bg-slate-800/30 hover:text-slate-200"
                } ${level > 0 ? "pl-[calc(0.75rem+var(--level)*1.2rem)]" : ""}`}
                style={{ '--level': level } as any}
                onClick={() => {
                    if (hasChildren) setExpanded(!expanded);
                    onClick?.();
                }}
            >
                {active && <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-cyan-500" />}
                
                <span className={`text-slate-600 transition-transform ${expanded ? "rotate-90" : ""}`}>
                    {hasChildren ? <ChevronRight size={14} /> : <span className="w-3.5" />}
                </span>
                
                <span className={active ? "text-cyan-500" : "text-slate-500 group-hover:text-slate-400"}>
                    {icon || (hasChildren ? <Folder size={14} /> : <MapPin size={14} />)}
                </span>
                
                <span className="flex-1 truncate">{label}</span>
                
                {count !== undefined && (
                    <span className="text-[10px] bg-slate-800 text-slate-500 px-1.5 rounded-full min-w-[20px] text-center border border-slate-700">
                        {count}
                    </span>
                )}
            </div>
            {expanded && children && (
                <div>{children}</div>
            )}
        </div>
    );
};

export const SharedOrgSidebar = ({ onSelect, selectedId, headerContent, footerContent, className = "" }: SharedOrgSidebarProps) => {
    // Helper to get station names from data
    const getStations = (names: string[]) => {
        return metroStationsData.features
            .filter(f => names.includes(f.properties.name))
            .map(f => ({ name: f.properties.name, id: f.properties.id }));
    };

    const qianqingStations = getStations(['钱清', '西沙路', '杨汛桥', '前梅']);
    const keqiaoStations = getStations(['中国轻纺城', '瓜渚湖', '鉴水路', '越州大道']);
    const yuechengStations = getStations(['绍兴北站', '鲁迅故里', '城市广场', '奥体中心']);

    return (
        <div className={`w-64 bg-slate-900/50 border-r border-slate-800 flex flex-col h-full shrink-0 ${className}`}>
            {/* Optional Header Actions */}
            {headerContent && (
                <div className="p-4 pb-0">
                    {headerContent}
                </div>
            )}

            {/* Header / Search */}
            <div className="p-4 border-b border-slate-800 space-y-3">
                <h3 className="text-sm font-semibold text-slate-200">组织架构</h3>
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 text-slate-500" size={14} />
                    <input 
                        type="text" 
                        placeholder="搜索派出所/站点/人员..." 
                        className="w-full h-9 pl-9 pr-3 bg-slate-950/50 border border-slate-800 rounded-lg text-xs text-slate-300 focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 outline-none transition-all placeholder:text-slate-600"
                    />
                </div>
            </div>

            {/* Tree Content */}
            <div className="flex-1 overflow-y-auto py-2 scrollbar-thin scrollbar-thumb-slate-800">
                {/* Level 0: 分局 */}
                <TreeNode 
                    label="轨道分局" 
                    count={156} 
                    defaultExpanded 
                    level={0}
                    icon={<Building2 size={14} />}
                    active={selectedId === 'bureau'}
                    onClick={() => onSelect('bureau', 'bureau', '轨道分局')}
                >
                    {/* Level 1: 派出所 - 钱清站 */}
                    <TreeNode 
                        label="钱清站派出所" 
                        count={42} 
                        defaultExpanded 
                        level={1}
                        icon={<Shield size={14} />}
                        active={selectedId === 'pcs-qianqing'}
                        onClick={() => onSelect('pcs-qianqing', 'police_station', '钱清站派出所')}
                    >
                        {/* Level 2: 站点 */}
                        {qianqingStations.map(station => (
                            <TreeNode 
                                key={station.id}
                                label={station.name}
                                count={Math.floor(Math.random() * 15) + 5} // Mock count
                                level={2}
                                active={selectedId === `station-${station.id}`}
                                onClick={() => onSelect(`station-${station.id}`, 'station', station.name)}
                                icon={<MapPin size={14} />}
                            />
                        ))}
                    </TreeNode>

                    {/* Level 1: 派出所 - 柯桥站 */}
                    <TreeNode 
                        label="柯桥站派出所" 
                        count={58} 
                        level={1}
                        icon={<Shield size={14} />}
                        active={selectedId === 'pcs-keqiao'}
                        onClick={() => onSelect('pcs-keqiao', 'police_station', '柯桥站派出所')}
                    >
                        {keqiaoStations.map(station => (
                            <TreeNode 
                                key={station.id}
                                label={station.name}
                                count={Math.floor(Math.random() * 15) + 5}
                                level={2}
                                active={selectedId === `station-${station.id}`}
                                onClick={() => onSelect(`station-${station.id}`, 'station', station.name)}
                                icon={<MapPin size={14} />}
                            />
                        ))}
                    </TreeNode>

                     {/* Level 1: 派出所 - 越城站 */}
                     <TreeNode 
                        label="越城站派出所" 
                        count={66} 
                        level={1}
                        icon={<Shield size={14} />}
                        active={selectedId === 'pcs-yuecheng'}
                        onClick={() => onSelect('pcs-yuecheng', 'police_station', '越城站派出所')}
                    >
                        {yuechengStations.map(station => (
                            <TreeNode 
                                key={station.id}
                                label={station.name}
                                count={Math.floor(Math.random() * 15) + 5}
                                level={2}
                                active={selectedId === `station-${station.id}`}
                                onClick={() => onSelect(`station-${station.id}`, 'station', station.name)}
                                icon={<MapPin size={14} />}
                            />
                        ))}
                    </TreeNode>
                </TreeNode>
            </div>

            {/* Optional Footer Actions */}
            {footerContent && (
                <div className="p-4 border-t border-slate-800 bg-slate-950/30">
                    {footerContent}
                </div>
            )}
        </div>
    );
};
