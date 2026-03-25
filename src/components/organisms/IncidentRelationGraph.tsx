import React from 'react';
import { Info } from 'lucide-react';
import { cn } from '../ui/utils';
import { KnowledgeGraph, GraphNodeData, GraphLinkData } from './KnowledgeGraph';

interface IncidentRelationGraphProps {
  className?: string;
}

export const IncidentRelationGraph = ({ className }: IncidentRelationGraphProps) => {
  // Define nodes matching the previous SVG context but using KnowledgeGraph data structure
  const nodes: GraphNodeData[] = [
    // Center Node (Current Incident)
    { 
      id: 'center', 
      type: 'incident', 
      label: '当前警情', 
      subLabel: '人员纠纷', 
      x: 50, 
      y: 50 
    },
    // Person 1 (Wang)
    { 
      id: 'p1', 
      type: 'person', 
      label: '王某某', 
      subLabel: '当事人 / 重点关注', 
      image: 'https://images.unsplash.com/photo-1695800998493-ccff5ea292ea?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=200&w=200',
      x: 25, 
      y: 25 
    },
    // Person 2 (Police)
    { 
      id: 'p2', 
      type: 'person', 
      label: '张警官', 
      subLabel: '处警人 / 025811', 
      image: 'https://images.unsplash.com/photo-1741950903579-a455b460d10d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=200&w=200',
      x: 75, 
      y: 25 
    },
    // Station
    { 
      id: 's1', 
      type: 'station', 
      label: '奥体中心', 
      subLabel: '站厅层东侧', 
      x: 50, 
      y: 80 
    },
    // History Incident
    { 
      id: 'h1', 
      type: 'incident', 
      label: '历史纠纷', 
      subLabel: '2025-11-12', 
      x: 20, 
      y: 65 
    },
  ];

  const links: GraphLinkData[] = [
    { source: 'center', target: 'p1' },
    { source: 'center', target: 'p2' },
    { source: 'center', target: 's1' },
    { source: 'p1', target: 'h1' }, // Link person to history
  ];

  return (
    <div className={cn("flex flex-col flex-shrink-0 bg-[#0f172a]/90", className)}>
      <div className="p-4 border-b border-slate-800">
        <h2 className="text-xl font-semibold text-slate-100 flex items-center gap-2">
          关联图谱
          <Info size={16} className="text-slate-500" />
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          基于多维数据的智能关联分析
        </p>
      </div>
      
      <div className="flex-1 relative overflow-hidden bg-[#020617] flex items-center justify-center">
         {/* Reusing the KnowledgeGraph component from Tactical View */}
         <KnowledgeGraph 
            nodes={nodes}
            links={links}
            nodeSize="md"
            showGrid={true}
         />
      </div>
      
      {/* Legend - Updated to match KnowledgeGraph styles */}
      <div className="p-4 border-t border-slate-800 bg-[#0f172a]">
        <div className="flex flex-wrap gap-4 justify-center text-sm text-slate-400">
           <div className="flex items-center gap-1">
             <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div> 警情
           </div>
           <div className="flex items-center gap-1">
             <div className="w-2.5 h-2.5 rounded-sm bg-slate-500"></div> 人员
           </div>
           <div className="flex items-center gap-1">
             <div className="w-2.5 h-2.5 rounded-sm bg-emerald-500"></div> 地点
           </div>
        </div>
      </div>
    </div>
  );
};
