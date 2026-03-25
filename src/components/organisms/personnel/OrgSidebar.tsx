import React, { useState } from 'react';
import { Search, ChevronRight, ChevronDown, Building2, Users, UserPlus, Upload } from 'lucide-react';
import { Button } from '../../ui/button';
import { Input } from '../../ui/input';
import { ScrollArea } from '../../ui/scroll-area';
import { cn } from '../../ui/utils';

// Mock Data for Tree
type OrgNode = {
  id: string;
  name: string;
  type: 'dept' | 'unit';
  count?: number;
  children?: OrgNode[];
};

const MOCK_ORG_TREE: OrgNode[] = [
  {
    id: '1',
    name: '绍兴市公安局轨道交通分局',
    type: 'dept',
    count: 145,
    children: [
        {
            id: '1-1',
            name: '指挥中心',
            type: 'unit',
            count: 12
        },
        {
            id: '1-2',
            name: '政治处',
            type: 'unit',
            count: 8
        },
        {
            id: '1-3',
            name: '治安大队',
            type: 'dept',
            count: 45,
            children: [
                { id: '1-3-1', name: '特警一队', type: 'unit', count: 15 },
                { id: '1-3-2', name: '特警二队', type: 'unit', count: 15 },
                { id: '1-3-3', name: '巡逻中队', type: 'unit', count: 15 },
            ]
        },
        {
            id: '1-4',
            name: '刑侦大队',
            type: 'unit',
            count: 20
        },
        {
            id: '1-5',
            name: '派出所',
            type: 'dept',
            count: 60,
            children: [
                { id: '1-5-1', name: '奥体中心站派出所', type: 'unit', count: 20 },
                { id: '1-5-2', name: '梅山广场派出所', type: 'unit', count: 20 },
                { id: '1-5-3', name: '城市广场派出所', type: 'unit', count: 20 },
            ]
        }
    ]
  }
];

interface OrgSidebarProps {
  onSelectDept: (deptId: string) => void;
  onAddPersonnel?: () => void;
  onBatchImport?: () => void;
  className?: string;
}

const TreeNode = ({ node, level = 0, onSelect, selectedId }: { node: OrgNode, level?: number, onSelect: (id: string) => void, selectedId: string | null }) => {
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
                onClick={() => {
                   onSelect(node.id);
                //    if (hasChildren) setIsOpen(!isOpen); 
                }}
            >
                {hasChildren ? (
                    <div 
                        onClick={(e) => { e.stopPropagation(); setIsOpen(!isOpen); }}
                        className="p-0.5 hover:bg-slate-700 rounded cursor-pointer"
                    >
                        {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    </div>
                ) : (
                    <div className="w-[18px]" /> // Spacer
                )}
                
                {node.type === 'dept' ? <Building2 size={16} className="shrink-0" /> : <Users size={16} className="shrink-0" />}
                
                <span className="truncate flex-1">{node.name}</span>
                {node.count !== undefined && (
                    <span className="text-xs text-slate-600 font-mono bg-slate-900 px-1.5 py-0.5 rounded">{node.count}</span>
                )}
            </div>

            {hasChildren && isOpen && (
                <div className="animate-in fade-in slide-in-from-top-1 duration-200">
                    {node.children!.map(child => (
                        <TreeNode key={child.id} node={child} level={level + 1} onSelect={onSelect} selectedId={selectedId} />
                    ))}
                </div>
            )}
        </div>
    );
}

export const OrgSidebar = ({ onSelectDept, onAddPersonnel, onBatchImport, className }: OrgSidebarProps) => {
  const [selectedId, setSelectedId] = useState<string | null>('1');

  const handleSelect = (id: string) => {
      setSelectedId(id);
      onSelectDept(id);
  };

  return (
    <div className={cn("flex flex-col h-full bg-[#020617] border-r border-slate-800", className)}>
        {/* Action Buttons Area */}
        <div className="p-4 pb-2 grid grid-cols-2 gap-3">
             <Button 
                onClick={onAddPersonnel}
                className="bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg shadow-cyan-900/20 text-xs h-9"
             >
                 <UserPlus size={14} className="mr-2" />
                 人员录入
             </Button>
             <Button 
                onClick={onBatchImport}
                variant="outline"
                className="border-slate-700 hover:bg-slate-800 text-slate-300 text-xs h-9"
             >
                 <Upload size={14} className="mr-2" />
                 批量导入
             </Button>
        </div>

      {/* Search Header */}
      <div className="px-4 py-3 space-y-4 border-b border-slate-800/50">
        <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-2">
            <Building2 size={14} />
            组织架构
        </h2>
        <div className="relative">
             <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
             <Input 
                 placeholder="搜索部门..." 
                 className="h-9 pl-8 bg-slate-900/50 border-slate-800 focus:border-cyan-500/50 text-xs" 
             />
        </div>
      </div>

      {/* Tree */}
      <ScrollArea className="flex-1 p-2">
        {MOCK_ORG_TREE.map(node => (
            <TreeNode key={node.id} node={node} onSelect={handleSelect} selectedId={selectedId} />
        ))}
      </ScrollArea>
      
      {/* Footer Stat */}
      <div className="p-3 text-xs text-center text-slate-600 border-t border-slate-800/50 bg-slate-900/20">
         共 12 个部门，145 名警员
      </div>
    </div>
  );
};
