import React, { useMemo, useState, useCallback } from 'react';
import { SystemNode } from '../../molecules/system-map/SystemNode';
import { ConnectionLine } from '../../atoms/system-map/ConnectionLine';
import {
  SYSTEM_MAP_NODES,
  SYSTEM_MAP_CONNECTIONS,
} from '../../../data/system-map-topology';
import type { NodeData } from '../../../data/system-map-topology';

// Re-export types so consumers can still import from here if needed
export type { NodeData, ConnectionData } from '../../../data/system-map-topology';

// ─── Region bounds computation ──────────────────────────────────────────────

interface RegionBounds {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * 根据画布尺寸和 CSS Grid 参数（grid-cols-12 gap-3 p-3, rows 1fr 1fr 0.5fr）
 * 计算三个网络区域的绝对像素边界。
 */
function computeRegionBounds(canvasW: number, canvasH: number) {
  const pad = 12; // p-3
  const gap = 12; // gap-3

  const availW = canvasW - 2 * pad;
  const availH = canvasH - 2 * pad;

  // 12 columns with 11 gaps
  const colW = (availW - 11 * gap) / 12;

  // Rows: 1fr 1fr 0.5fr (total 2.5fr) with 2 row-gaps
  const frUnit = (availH - 2 * gap) / 2.5;

  const rail: RegionBounds = {
    left: pad,
    top: pad,
    width: 10 * colW + 9 * gap,
    height: 2 * frUnit + gap, // row-span-2 includes 1 inner gap
  };

  const security: RegionBounds = {
    left: pad + rail.width + gap,
    top: pad,
    width: 2 * colW + 1 * gap,
    height: 2 * frUnit + gap,
  };

  const video: RegionBounds = {
    left: pad,
    top: pad + rail.height + gap,
    width: 12 * colW + 11 * gap,
    height: 0.5 * frUnit,
  };

  return { rail, security, video };
}

// ─── Props ──────────────────────────────────────────────────────────────────

interface ApplicationLayerProps {
  width: number;
  height: number;
}

// ─── Component ──────────────────────────────────────────────────────────────

export const ApplicationLayer: React.FC<ApplicationLayerProps> = ({ width, height }) => {
  const nodes = SYSTEM_MAP_NODES;
  const connections = SYSTEM_MAP_CONNECTIONS;

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  const regions = useMemo(() => computeRegionBounds(width, height), [width, height]);

  /** 将节点的区域相对百分比坐标转换为画布绝对像素 */
  const toAbsolute = (node: NodeData): { x: number; y: number } => {
    const regionMap: Record<string, RegionBounds> = {
      rail: regions.rail,
      security: regions.security,
      video: regions.video,
    };
    const r = regionMap[node.layer];
    if (!r) return { x: 0, y: 0 };
    return {
      x: r.left + (node.x / 100) * r.width,
      y: r.top + (node.y / 100) * r.height,
    };
  };

  // Helper: 根据 node id 查找绝对像素坐标
  const getNodePos = (id: string) => {
    const node = nodes.find((n) => n.id === id);
    if (!node) return { x: 0, y: 0 };
    return toAbsolute(node);
  };

  // Build a set of highlighted connection ids based on selected node
  const highlightedConnIds = useMemo(() => {
    if (!selectedNodeId) return null; // null means no node selected → all muted
    const ids = new Set<string>();
    for (const conn of connections) {
      if (conn.from === selectedNodeId || conn.to === selectedNodeId) {
        ids.add(conn.id);
      }
    }
    return ids;
  }, [selectedNodeId, connections]);

  const handleNodeClick = useCallback((nodeId: string) => {
    setSelectedNodeId((prev) => (prev === nodeId ? null : nodeId));
  }, []);

  const handleCanvasClick = useCallback((e: React.MouseEvent) => {
    // Only deselect if clicking on the canvas itself, not on a node
    if (e.target === e.currentTarget) {
      setSelectedNodeId(null);
    }
  }, []);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none" onClick={handleCanvasClick} style={{ pointerEvents: 'auto' }}>
      {/* Connections Layer (SVG) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
        {connections.map((conn) => {
          const start = getNodePos(conn.from);
          const end = getNodePos(conn.to);
          // Determine highlight state: if no node is selected → all muted (false)
          // If a node is selected → only related connections are highlighted
          const highlighted = highlightedConnIds === null ? false : highlightedConnIds.has(conn.id);
          return (
            <ConnectionLine
              key={conn.id}
              x1={start.x}
              y1={start.y}
              x2={end.x}
              y2={end.y}
              routeMode={conn.routeMode}
              status={conn.status}
              theme={conn.theme}
              flowDirection={conn.flowDirection ?? 'forward'}
              showArrow={conn.showArrow}
              label={conn.label}
              animationDuration={conn.animationDuration}
              highlighted={highlighted}
            />
          );
        })}
      </svg>

      {/* Nodes Layer */}
      {nodes.map((node) => {
        const pos = toAbsolute(node);
        return (
          <div
            key={node.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
            style={{
              left: `${pos.x}px`,
              top: `${pos.y}px`,
            }}
          >
            <SystemNode
              id={node.id}
              title={node.title}
              icon={node.icon}
              status={node.status}
              description={node.description}
              selected={selectedNodeId === node.id}
              onClick={() => handleNodeClick(node.id)}
            />
          </div>
        );
      })}
    </div>
  );
};