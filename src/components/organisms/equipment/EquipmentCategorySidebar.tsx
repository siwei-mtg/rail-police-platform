import React, { useState } from 'react';
import { ChevronRight, ChevronDown, Folder, Shield, Radio, Car, Laptop } from 'lucide-react';
import { ScrollArea } from '../../ui/scroll-area';
import { cn } from '../../ui/utils';

// Mock Data
const CATEGORY_TREE = [
    {
        id: '1',
        name: '单警装备',
        count: 850,
        icon: <Shield size={16} />,
        children: [
            { id: '1-1', name: '执法记录仪', count: 850 },
        ]
    },
    {
        id: '2',
        name: '通讯设备',
        count: 900,
        icon: <Radio size={16} />,
        children: [
            { id: '2-1', name: '数字对讲机', count: 600 },
            { id: '2-2', name: '车载记录仪', count: 300 },
        ]
    },
    {
        id: '4',
        name: '交通装备',
        count: 150,
        icon: <Car size={16} />,
        children: [
            { id: '4-1', name: '警务摩托', count: 100 },
            { id: '4-2', name: '巡逻车', count: 50 },
        ]
    },
    {
        id: '5',
        name: '办公资产',
        count: 2590,
        icon: <Laptop size={16} />,
        children: [
            { id: '5-1', name: '台式电脑', count: 1000 },
            { id: '5-2', name: '打印机', count: 200 },
            { id: '5-3', name: '办公桌椅', count: 1390 },
        ]
    },
];

interface EquipmentCategorySidebarProps {
    className?: string;
    onSelectCategory: (id: string) => void;
}

const TreeNode = ({ node, level = 0, onSelect, selectedId }: { node: any, level?: number, onSelect: (id: string) => void, selectedId: string | null }) => {
    const [isOpen, setIsOpen] = useState(true);
    const hasChildren = node.children && node.children.length > 0;
    const isSelected = selectedId === node.id;

    return (
        <div>
            <div 
                className={cn(
                    "flex items-center gap-2 px-3 py-2 cursor-pointer transition-colors text-sm hover:bg-slate-800/50 rounded-md mb-0.5",
                    isSelected ? "bg-cyan-950/30 text-cyan-400" : "text-slate-400"
                )}
                style={{ paddingLeft: `${level * 12 + 12}px` }}
                onClick={() => onSelect(node.id)}
            >
                {hasChildren ? (
                    <div 
                        onClick={(e) => { e.stopPropagation(); setIsOpen(!isOpen); }}
                        className="p-0.5 hover:bg-slate-700 rounded cursor-pointer"
                    >
                        {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    </div>
                ) : (
                    <div className="w-[18px]" />
                )}
                
                {node.icon ? node.icon : <Folder size={16} className="shrink-0" />}
                
                <span className="truncate flex-1">{node.name}</span>
                <span className="text-xs text-slate-600 font-mono bg-slate-900 px-1.5 py-0.5 rounded">{node.count}</span>
            </div>

            {hasChildren && isOpen && (
                <div className="animate-in fade-in slide-in-from-top-1 duration-200">
                    {node.children.map((child: any) => (
                        <TreeNode key={child.id} node={child} level={level + 1} onSelect={onSelect} selectedId={selectedId} />
                    ))}
                </div>
            )}
        </div>
    );
}

export const EquipmentCategorySidebar = ({ className, onSelectCategory }: EquipmentCategorySidebarProps) => {
    const [selectedId, setSelectedId] = useState<string>('1');

    const handleSelect = (id: string) => {
        setSelectedId(id);
        onSelectCategory(id);
    };

    return (
        <div className={cn("flex flex-col h-full bg-[#020617] border-r border-slate-800", className)}>
            <div className="p-4 border-b border-slate-800/50">
                <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                    <Folder size={14} />
                    装备分类
                </h2>
            </div>
            <ScrollArea className="flex-1 p-2">
                 {CATEGORY_TREE.map(node => (
                    <TreeNode key={node.id} node={node} onSelect={handleSelect} selectedId={selectedId} />
                ))}
            </ScrollArea>
        </div>
    );
};
