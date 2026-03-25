import React, { useState } from 'react';
import { useDrag } from 'react-dnd';
import { ChevronRight, ChevronDown, User, Shield, Search, Building2, MapPin } from 'lucide-react';
import { cn } from '../ui/utils';

// Re-defining type to be safe if we change the other file
export interface PoliceResource {
  id: string;
  name: string;
  status: 'online' | 'busy' | 'offline';
  role: string;
  battery?: number;
  parentId?: string; // specific field for org chart if we had real data, but we'll mock it
}

// Mock Hierarchy Data Construction
interface OrgNode {
  id: string;
  label: string;
  type: 'department' | 'station' | 'post' | 'unit';
  children?: OrgNode[];
  data?: PoliceResource;
}

// --- Atoms ---

const UnitItem = ({ unit }: { unit: PoliceResource }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'POLICE_UNIT',
    item: { id: unit.id, name: unit.name },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  return (
    <div 
      ref={drag}
      className={cn(
        "flex items-center gap-2 py-1.5 px-2 rounded hover:bg-slate-800/50 cursor-grab active:cursor-grabbing group transition-all border border-transparent hover:border-slate-700/50 ml-2",
        isDragging && "opacity-50 ring-1 ring-cyan-500"
      )}
    >
        <div className="relative shrink-0">
             <div className="w-5 h-5 rounded bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-cyan-400 transition-colors">
                <User size={12} />
             </div>
        </div>
        <div className="flex flex-col min-w-0">
            <span className="text-xs font-medium text-slate-300 group-hover:text-cyan-100 truncate">{unit.name}</span>
            <span className="text-[10px] text-slate-500 truncate">{unit.role}</span>
        </div>
    </div>
  );
};

const TreeNode = ({ node, level = 0 }: { node: OrgNode, level?: number }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const hasChildren = node.children && node.children.length > 0;

  if (node.type === 'unit' && node.data) {
    return <UnitItem unit={node.data} />;
  }

  const Icon = node.type === 'department' ? Shield :
               node.type === 'station' ? Building2 :
               node.type === 'post' ? MapPin : User;

  const typeColor = node.type === 'department' ? "text-cyan-400" :
                    node.type === 'station' ? "text-blue-400" :
                    node.type === 'post' ? "text-slate-400" : "text-slate-500";

  return (
    <div className="select-none">
      <div 
        className={cn(
            "flex items-center gap-2 py-1.5 px-2 rounded cursor-pointer hover:bg-slate-800/30 transition-colors",
            level === 0 && "bg-slate-900/50 mb-1"
        )}
        onClick={() => setIsExpanded(!isExpanded)}
        style={{ paddingLeft: `${level * 12 + 8}px` }}
      >
        {hasChildren ? (
            <div className="w-4 h-4 flex items-center justify-center">
               {isExpanded ? <ChevronDown size={10} className="text-slate-600" /> : <ChevronRight size={10} className="text-slate-600" />}
            </div>
        ) : <span className="w-4" />}
        
        <Icon size={12} className={typeColor} />
        
        <span className={cn(
            "text-xs font-semibold truncate",
            typeColor
        )}>
            {node.label}
        </span>
        {hasChildren && node.type !== 'department' && (
            <span className="text-[9px] text-slate-600 bg-slate-900/80 px-1.5 py-0.5 rounded-full ml-auto border border-slate-800">
                {node.children?.filter(c => c.type === 'unit').length || node.children?.length}
            </span>
        )}
      </div>
      
      {isExpanded && hasChildren && (
        <div className="flex flex-col gap-0.5 border-l border-slate-800/40 ml-[18px]">
          {node.children!.map(child => (
            <TreeNode key={child.id} node={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

// --- Organism ---

interface PoliceResourceOrgChartProps {
    units: PoliceResource[];
}

export const PoliceResourceOrgChart = ({ units }: PoliceResourceOrgChartProps) => {
    
    // Hardcoded structure generator to match user request: 分局 -> 派出所 -> 警务站 -> 民警
    const buildHierarchy = (flatUnits: PoliceResource[]): OrgNode[] => {
        // Create base structure
        const structure: OrgNode = {
            id: 'bureau-1',
            label: '轨道交通分局',
            type: 'department',
            children: [
                {
                    id: 'station-1',
                    label: '柯桥派出所',
                    type: 'station',
                    children: [
                        { id: 'post-1-1', label: '鉴湖警务站', type: 'post', children: [] },
                        { id: 'post-1-2', label: '柯桥中心警务站', type: 'post', children: [] }
                    ]
                },
                {
                    id: 'station-2',
                    label: '越城派出所',
                    type: 'station',
                    children: [
                         { id: 'post-2-1', label: '奥体中心警务站', type: 'post', children: [] },
                         { id: 'post-2-2', label: '梅山广场警务站', type: 'post', children: [] }
                    ]
                },
                 {
                    id: 'station-3',
                    label: '特警大队',
                    type: 'station',
                    children: [
                         { id: 'post-3-1', label: '特警一中队', type: 'post', children: [] },
                         { id: 'post-3-2', label: '特警二中队', type: 'post', children: [] }
                    ]
                }
            ]
        };

        // Distribute units into the leaf nodes (posts) cyclically for demo purposes
        const posts: OrgNode[] = [];
        structure.children?.forEach(station => {
             station.children?.forEach(post => posts.push(post));
        });

        flatUnits.forEach((u, index) => {
             // Assign to a random post or cycle through them
             const targetPost = posts[index % posts.length];
             targetPost.children?.push({
                 id: u.id,
                 label: u.name,
                 type: 'unit',
                 data: u
             });
        });

        return [structure];
    };

    const treeData = buildHierarchy(units);

    return (
        <div className="w-[280px] bg-[#020617] border-l border-slate-800 flex flex-col h-full z-20 shadow-[-5px_0_15px_rgba(0,0,0,0.3)]">
            {/* Header */}
            <div className="p-4 border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                        <Building2 size={14} className="text-cyan-500" />
                        组织架构
                    </h3>
                </div>
                
                <div className="relative">
                    <Search size={14} className="absolute left-2.5 top-2 text-slate-500" />
                    <input 
                        type="text" 
                        placeholder="搜索警员、部门..." 
                        className="w-full bg-slate-900/50 border border-slate-700/50 rounded-md text-xs text-slate-200 pl-8 pr-3 py-1.5 focus:outline-none focus:border-cyan-500/50 transition-colors placeholder:text-slate-600"
                    />
                </div>
            </div>

            {/* Tree Content */}
            <div className="flex-1 overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-slate-800">
                <div className="space-y-1">
                    {treeData.map(node => (
                        <TreeNode key={node.id} node={node} />
                    ))}
                </div>
            </div>

            {/* Footer Stats - REMOVED */}
        </div>
    );
};
