import React, { useState } from 'react';
import { cn } from '../ui/utils';
import { Maximize2, X } from 'lucide-react';
import { KnowledgeGraph, GraphNodeData, GraphLinkData } from './KnowledgeGraph';
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogClose, DialogDescription } from '../ui/dialog';
import suspectImage from 'figma:asset/f2292114259e8cdf8ba45020c0e599f50ae3e8b4.png';

interface IntelligenceGraphProps {
  centerName?: string;
  className?: string;
}

export const IntelligenceGraph = ({ centerName = "Target", className }: IntelligenceGraphProps) => {
  const [isOpen, setIsOpen] = useState(false);

  // Data for Preview (Simplified or smaller layout)
  const previewNodes: GraphNodeData[] = [
    { id: 'center', type: 'person', label: centerName, x: 50, y: 50, image: suspectImage },
    { id: 'p1', type: 'phone', label: '138****1234', x: 20, y: 30 },
    { id: 'm1', type: 'card', label: '6228 **** 9928', x: 80, y: 30 }, // Changed from Mac to Card
    { id: 'c1', type: 'card', label: '杭甬通', x: 20, y: 70 },
    { id: 'u1', type: 'companion', label: '同行人 (2)', x: 80, y: 70 },
  ];

  const previewLinks: GraphLinkData[] = [
    { source: 'center', target: 'p1' },
    { source: 'center', target: 'm1' },
    { source: 'center', target: 'c1' },
    { source: 'center', target: 'u1' },
  ];

  // Data for Full View (Expanded, Ungrouped, Hierarchical)
  const fullNodes: GraphNodeData[] = [
    // Root Level (Organization/Context - Optional, maybe just Start from Suspect)
    // Let's follow the screenshot style: Hierarchy
    
    // Level 1: Context
    { id: 'org', type: 'org', label: '盗窃团伙 (Group A)', subLabel: '风险等级: 高', x: 50, y: 15 }, // Changed from Fraud Group
    
    // Level 2: Suspect
    { id: 'center', type: 'person', label: centerName, subLabel: 'ID: 330602...', x: 50, y: 40, image: suspectImage },
    
    // Level 3: Devices & Assets
    { id: 'p1', type: 'phone', label: '138 1234 5678', subLabel: '中国移动 / 活跃', x: 20, y: 65 },
    { id: 'm1', type: 'card', label: '6228 **** 9928', subLabel: '招商银行 / 活跃', x: 50, y: 65 }, // Changed from Mac to Bank Card
    { id: 'c1', type: 'card', label: '杭甬通 99281', subLabel: '最近刷卡: 09:12', x: 80, y: 65 },
    
    // Level 4: Associates
    { id: 'comp1', type: 'person', label: '李四', subLabel: '关联度: 高', x: 30, y: 85, image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100&h=100' },
    { id: 'comp2', type: 'person', label: '王五', subLabel: '关联度: 中', x: 70, y: 85, image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100&h=100' },
  ];

  const fullLinks: GraphLinkData[] = [
    { source: 'org', target: 'center' },
    { source: 'center', target: 'p1' },
    { source: 'center', target: 'm1' },
    { source: 'center', target: 'c1' },
    { source: 'center', target: 'comp1' },
    { source: 'center', target: 'comp2' },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <div className={cn("relative w-full aspect-[16/10] bg-[#020617]/50 border border-slate-800 rounded-lg overflow-hidden my-2 group z-0", className)}>
        
        {/* Preview Graph */}
        <KnowledgeGraph 
            nodes={previewNodes} 
            links={previewLinks} 
            nodeSize="sm"
            showGrid={false}
        />

        {/* Maximize Button Overlay */}
        <DialogTrigger asChild>
            <button 
                className="absolute top-2 right-2 p-1.5 z-50 cursor-pointer bg-slate-900/80 hover:bg-cyan-900/80 border border-slate-700 hover:border-cyan-500 rounded text-slate-300 hover:text-cyan-100 transition-all duration-200"
                onClick={(e) => {
                    e.stopPropagation(); // Prevent bubbling issues
                    setIsOpen(true);
                }}
            >
                <Maximize2 size={14} />
            </button>
        </DialogTrigger>
        
        {/* Label Overlay */}
        <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/60 backdrop-blur rounded text-[9px] text-slate-400 font-mono border border-white/5 pointer-events-none z-10">
            GRAPH PREVIEW
        </div>
      </div>

      {/* Full Screen Modal Content */}
      <DialogContent className="max-w-[90vw] h-[85vh] bg-[#020617] border-slate-800 p-0 overflow-hidden flex flex-col gap-0">
         {/* Header */}
         <div className="h-12 border-b border-slate-800 bg-[#0f172a] flex items-center justify-between px-4 shrink-0">
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
                <DialogTitle className="text-sm text-slate-200 uppercase tracking-widest font-mono">
                    Intelligence Graph Explorer
                </DialogTitle>
                <DialogDescription className="sr-only">
                    Interactive visualization of entity relationships and intelligence data
                </DialogDescription>
            </div>
            {/* Controls (Visual only) */}
            <div className="flex items-center gap-2 mr-8">
                <div className="text-[10px] text-slate-500 font-mono">
                    NODES: {fullNodes.length} | EDGES: {fullLinks.length}
                </div>
            </div>
         </div>

         {/* Main Canvas */}
         <div className="flex-1 relative bg-[#050b14]">
            <KnowledgeGraph 
                nodes={fullNodes} 
                links={fullLinks} 
                nodeSize="lg" 
                showGrid={true}
            />
            
            {/* HUD / Overlay Controls */}
            <div className="absolute top-4 right-4 flex flex-col gap-2">
                <button className="w-8 h-8 bg-[#1e293b]/80 border border-slate-700 rounded flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-500 transition-colors">
                    <span className="text-lg leading-none">+</span>
                </button>
                <button className="w-8 h-8 bg-[#1e293b]/80 border border-slate-700 rounded flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-500 transition-colors">
                    <span className="text-lg leading-none">-</span>
                </button>
            </div>
         </div>
      </DialogContent>
    </Dialog>
  );
};
