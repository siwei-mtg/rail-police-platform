import React from 'react';
import { cn } from '../ui/utils';
import { KnowledgeGraphNode, NodeType } from '../molecules/KnowledgeGraphNode';

export interface GraphNodeData {
  id: string;
  type: NodeType;
  label: string;
  subLabel?: string;
  image?: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
}

export interface GraphLinkData {
  source: string;
  target: string;
}

interface KnowledgeGraphProps {
  nodes: GraphNodeData[];
  links: GraphLinkData[];
  className?: string;
  nodeSize?: 'sm' | 'md' | 'lg';
  showGrid?: boolean;
}

export const KnowledgeGraph = ({ 
  nodes, 
  links, 
  className, 
  nodeSize = 'md',
  showGrid = true 
}: KnowledgeGraphProps) => {

  const getNode = (id: string) => nodes.find(n => n.id === id);

  return (
    <div className={cn("relative w-full h-full bg-[#0b1015] overflow-hidden select-none", className)}>
      {/* Background Grid */}
      {showGrid && (
          <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(rgba(148,163,184,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.1)_1px,transparent_1px)] bg-[size:40px_40px]" />
      )}
      
      {/* Edges Layer (SVG) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
            <marker id="arrowhead" markerWidth="4" markerHeight="3" refX="4" refY="1.5" orient="auto">
                <polygon points="0 0, 4 1.5, 0 3" fill="#475569" />
            </marker>
        </defs>
        {links.map((link, idx) => {
          const source = getNode(link.source);
          const target = getNode(link.target);
          if (!source || !target) return null;

          return (
            <g key={`${link.source}-${link.target}-${idx}`}>
                {/* Orthogonal Line Logic */}
                <path
                    d={`M ${source.x} ${source.y} 
                       C ${source.x} ${(source.y + target.y) / 2}, ${target.x} ${(source.y + target.y) / 2}, ${target.x} ${target.y}`}
                    fill="none"
                    stroke="#94a3b8" 
                    strokeWidth="1"
                    strokeOpacity="0.5"
                    vectorEffect="non-scaling-stroke"
                />
            </g>
          );
        })}
      </svg>

      {/* Nodes Layer */}
      {nodes.map(node => (
        <div
          key={node.id}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
        >
          <KnowledgeGraphNode 
            type={node.type}
            label={node.label}
            subLabel={node.subLabel}
            image={node.image}
            size={nodeSize}
          />
        </div>
      ))}
    </div>
  );
};
