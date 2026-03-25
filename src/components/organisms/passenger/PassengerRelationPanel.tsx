import React from 'react';
import { Share2 } from 'lucide-react';
import { KnowledgeGraph, GraphNodeData, GraphLinkData } from '../../organisms/KnowledgeGraph';
import { PassengerWarningHistory } from '../../molecules/passenger/PassengerWarningHistory';
import person1 from 'figma:asset/8943c7f546e5ab868a398212871571e4313013ea.png';
import person2 from 'figma:asset/8fff58432020363405388d273f3eb3177044fe1c.png';
import person3 from 'figma:asset/0660979a96be9070c43173854ef9cba916851a16.png';

export const PassengerRelationPanel = () => {
    // 1. Graph Data
    const nodes: GraphNodeData[] = [
        { id: 'root', type: 'person', label: '王*亮', subLabel: '当前档案', x: 50, y: 50 },
        { id: 'n1', type: 'person', label: '李某某', subLabel: '同行32次', x: 25, y: 30, image: person1 },
        { id: 'n2', type: 'person', label: '张某', subLabel: '同行15次', x: 75, y: 30, image: person2 },
        { id: 'n3', type: 'person', label: '陈某某', subLabel: '同行8次', x: 50, y: 80, image: person3 },
        { id: 's1', type: 'station', label: '凤林站', subLabel: '常去', x: 20, y: 70 },
        { id: 's2', type: 'station', label: '奥体中心', subLabel: '常去', x: 80, y: 70 },
    ];

    const links: GraphLinkData[] = [
        { source: 'root', target: 'n1' },
        { source: 'root', target: 'n2' },
        { source: 'root', target: 'n3' },
        { source: 'root', target: 's1' },
        { source: 'root', target: 's2' },
        { source: 'n1', target: 'n2' }, // Connected to each other
    ];

  return (
    <div className="w-[360px] h-full bg-[#0f172a]/80 border-l border-slate-800 flex flex-col z-10">
        
        {/* Top: Relation Graph */}
        <div className="h-[55%] flex flex-col border-b border-slate-800">
            <div className="p-4 border-b border-slate-800/50 flex justify-between items-center bg-[#0f172a]">
                 <h3 className="text-sm font-bold text-slate-300 flex items-center gap-2">
                    <Share2 size={14} className="text-cyan-500"/>
                    同行关系图谱
                </h3>
                <span className="text-[10px] text-slate-500 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                    Force-Directed
                </span>
            </div>
            <div className="flex-1 relative bg-[#020617] overflow-hidden">
                <KnowledgeGraph 
                    nodes={nodes}
                    links={links}
                    nodeSize="sm"
                    showGrid={true}
                    className="bg-transparent"
                />
            </div>
        </div>

        {/* Bottom: Warning History (Moved from Left Panel) */}
        <PassengerWarningHistory />

    </div>
  );
};
