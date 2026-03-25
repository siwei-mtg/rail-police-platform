import React from 'react';
import { Search, LayoutGrid, MapPin, Camera } from 'lucide-react';
import { Input } from '../../ui/input';
import { ScrollArea } from '../../ui/scroll-area';
import { cn } from '../../ui/utils';
import { ResourceTreeNode } from '../../molecules/ResourceTreeNode';
import { SidebarShell } from '../../molecules/SidebarShell';

interface CameraSidebarProps {
    treeData: any[]; // Typed properly in usage
    expandedNodes: Set<string>;
    onToggleNode: (id: string) => void;
    selectedNodeId: string | null;
    onSelectNode: (id: string) => void;
    searchQuery: string;
    onSearchChange: (val: string) => void;
    selectedTags: string[];
    onToggleTag: (tag: string) => void;
    availableTags: string[];
    collectCameras: (node: any) => any[];
}

export const CameraSidebar = ({
    treeData,
    expandedNodes,
    onToggleNode,
    selectedNodeId,
    onSelectNode,
    searchQuery,
    onSearchChange,
    selectedTags,
    onToggleTag,
    availableTags,
    collectCameras
}: CameraSidebarProps) => {

    const renderTree = () => {
        if (treeData.length === 0) {
            return (
                <div className="flex flex-col items-center justify-center py-10 text-slate-500 gap-2">
                    <Search className="w-8 h-8 opacity-30" />
                    <span className="text-xs">未找到相关监控资源</span>
                </div>
            );
        }

        return (
            <div className="flex flex-col pb-4">
                {treeData.map((line: any) => (
                    <ResourceTreeNode
                        key={line.id}
                        label={line.name}
                        level={0}
                        isOpen={expandedNodes.has(line.id)}
                        onToggle={() => onToggleNode(line.id)}
                        onSelect={() => onSelectNode(line.id)}
                        isActive={selectedNodeId === line.id}
                        icon={LayoutGrid}
                        matchCount={collectCameras(line).length}
                    >
                        {line.stations.map((station: any) => (
                            <ResourceTreeNode
                                key={station.id}
                                label={station.name}
                                level={1}
                                isOpen={expandedNodes.has(station.id)}
                                onToggle={() => onToggleNode(station.id)}
                                onSelect={() => onSelectNode(station.id)}
                                isActive={selectedNodeId === station.id}
                                icon={MapPin}
                                matchCount={collectCameras(station).length}
                            >
                                {station.areas.map((area: any) => (
                                    <ResourceTreeNode
                                        key={area.id}
                                        label={area.name}
                                        level={2}
                                        isOpen={expandedNodes.has(area.id)}
                                        onToggle={() => onToggleNode(area.id)}
                                        onSelect={() => onSelectNode(area.id)}
                                        isActive={selectedNodeId === area.id}
                                        icon={LayoutGrid}
                                        matchCount={collectCameras(area).length}
                                    >
                                        {area.cameras.map((cam: any) => (
                                            <ResourceTreeNode
                                                key={cam.id}
                                                label={cam.name}
                                                level={3}
                                                isActive={selectedNodeId === cam.id}
                                                onSelect={() => onSelectNode(cam.id)}
                                                icon={Camera}
                                            />
                                        ))}
                                    </ResourceTreeNode>
                                ))}
                            </ResourceTreeNode>
                        ))}
                    </ResourceTreeNode>
                ))}
            </div>
        );
    };

    return (
        <SidebarShell
            glass
            width="w-[300px]"
header={
                <div className="p-3 space-y-3 bg-[#0f172a]/20">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-cyan-700" />
                        <Input
                            placeholder="搜索线路/站点/摄像机..."
                            className="pl-8 h-8 bg-[#020617] border-cyan-900/30 text-xs text-cyan-100 placeholder:text-slate-600 focus-visible:ring-1 focus-visible:ring-cyan-500/50"
                            value={searchQuery}
                            onChange={(e) => onSearchChange(e.target.value)}
                        />
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                        {availableTags.map(tag => (
                            <button
                                key={tag}
                                onClick={() => onToggleTag(tag)}
                                className={cn(
                                    "text-[10px] px-2 py-0.5 rounded border transition-all duration-200 flex items-center gap-1",
                                    selectedTags.includes(tag)
                                        ? "bg-cyan-950/60 text-cyan-300 border-cyan-500/50"
                                        : "bg-[#0f172a] text-slate-500 border-slate-800 hover:border-cyan-900/50"
                                )}
                            >
                                <span className={cn("w-1 h-1 rounded-full bg-current opacity-50", selectedTags.includes(tag) ? "bg-cyan-400" : "bg-slate-500")} />
                                {tag}
                            </button>
                        ))}
                    </div>
                </div>
            }
        >
            <ScrollArea className="h-full">
                <div className="p-2">
                    {renderTree()}
                </div>
            </ScrollArea>
        </SidebarShell>
    );
};
