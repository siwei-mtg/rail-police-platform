import React, { useMemo } from 'react';
import { cn } from '../../utils/cn';

// ─── Types ───────────────────────────────────────────────────────────────────

export type ConnectionRouteMode = 'bezier' | 'elbow' | 'straight';
export type ConnectionFlowDirection = 'forward' | 'reverse' | 'none';
export type ConnectionTheme = 'cyan' | 'purple' | 'blue' | 'amber' | 'emerald' | 'red' | 'slate';

export interface ConnectionLineProps {
  /** Start X coordinate (absolute px in SVG viewBox) */
  x1: number;
  /** Start Y coordinate */
  y1: number;
  /** End X coordinate */
  x2: number;
  /** End Y coordinate */
  y2: number;
  /** Routing mode for the path */
  routeMode?: ConnectionRouteMode;
  /** Whether the connection is active */
  status?: 'active' | 'inactive';
  /** Color theme */
  theme?: ConnectionTheme;
  /** Show animated flow particles along the path */
  animated?: boolean;
  /** Flow direction for animation */
  flowDirection?: ConnectionFlowDirection;
  /** Animation duration in seconds */
  animationDuration?: number;
  /** Show arrowhead at the end */
  showArrow?: boolean;
  /** Stroke width of the line */
  strokeWidth?: number;
  /** Dash pattern for inactive lines, e.g. "6 4" */
  dashPattern?: string;
  /** Number of flowing particles */
  particleCount?: number;
  /** Size of each particle */
  particleSize?: number;
  /** Elbow offset ratio (0-1) controlling where the bend occurs, default 0.5 */
  elbowBias?: number;
  /** Additional className on the <g> wrapper */
  className?: string;
  /** Optional label displayed at midpoint */
  label?: string;
  /**
   * Whether this connection is highlighted (related to the selected node).
   * - `true`  → render with full theme color + animations
   * - `false` → render muted gray, no animations
   * - `undefined` → treat as `true` (backwards-compatible default)
   */
  highlighted?: boolean;
}

// ─── Theme map ───────────────────────────────────────────────────────────────

const THEME_COLORS: Record<ConnectionTheme, { stroke: string; glow: string; particle: string; arrow: string }> = {
  cyan:    { stroke: '#22d3ee', glow: 'rgba(34,211,238,0.25)',  particle: '#22d3ee', arrow: '#22d3ee' },
  purple:  { stroke: '#a78bfa', glow: 'rgba(167,139,250,0.25)', particle: '#a78bfa', arrow: '#a78bfa' },
  blue:    { stroke: '#60a5fa', glow: 'rgba(96,165,250,0.25)',  particle: '#60a5fa', arrow: '#60a5fa' },
  amber:   { stroke: '#fbbf24', glow: 'rgba(251,191,36,0.25)',  particle: '#fbbf24', arrow: '#fbbf24' },
  emerald: { stroke: '#34d399', glow: 'rgba(52,211,153,0.25)',  particle: '#34d399', arrow: '#34d399' },
  red:     { stroke: '#f87171', glow: 'rgba(248,113,113,0.25)', particle: '#f87171', arrow: '#f87171' },
  slate:   { stroke: '#64748b', glow: 'rgba(100,116,139,0.12)', particle: '#94a3b8', arrow: '#94a3b8' },
};

const MUTED_COLORS = { stroke: '#334155', glow: 'rgba(51,65,85,0.06)', particle: '#475569', arrow: '#475569' };

// ─── Path builders ──────────────────────────────────────────────────────────

function buildStraightPath(x1: number, y1: number, x2: number, y2: number): string {
  return `M ${x1} ${y1} L ${x2} ${y2}`;
}

function buildBezierPath(x1: number, y1: number, x2: number, y2: number): string {
  const isHorizontal = Math.abs(x2 - x1) > Math.abs(y2 - y1);
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;
  if (isHorizontal) {
    return `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
  }
  return `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
}

function buildElbowPath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  bias: number = 0.5,
): string {
  const isHorizontal = Math.abs(x2 - x1) >= Math.abs(y2 - y1);
  const r = 6; // corner radius

  if (isHorizontal) {
    // Horizontal-first elbow: go right → turn → go vertical → turn → go right
    const midX = x1 + (x2 - x1) * bias;
    const dirX = x2 > x1 ? 1 : -1;
    const dirY = y2 > y1 ? 1 : -1;
    const dy = Math.abs(y2 - y1);
    const clampedR = Math.min(r, Math.abs(midX - x1) - 1, dy / 2, Math.abs(x2 - midX) - 1);
    const cr = Math.max(clampedR, 0);

    if (dy < 2 || cr < 1) {
      // Nearly collinear, just do straight segments
      return `M ${x1} ${y1} L ${midX} ${y1} L ${midX} ${y2} L ${x2} ${y2}`;
    }
    return [
      `M ${x1} ${y1}`,
      `L ${midX - dirX * cr} ${y1}`,
      `Q ${midX} ${y1} ${midX} ${y1 + dirY * cr}`,
      `L ${midX} ${y2 - dirY * cr}`,
      `Q ${midX} ${y2} ${midX + dirX * cr} ${y2}`,
      `L ${x2} ${y2}`,
    ].join(' ');
  } else {
    // Vertical-first elbow: go down → turn → go horizontal → turn → go down
    const midY = y1 + (y2 - y1) * bias;
    const dirX = x2 > x1 ? 1 : -1;
    const dirY = y2 > y1 ? 1 : -1;
    const dx = Math.abs(x2 - x1);
    const clampedR = Math.min(r, Math.abs(midY - y1) - 1, dx / 2, Math.abs(y2 - midY) - 1);
    const cr = Math.max(clampedR, 0);

    if (dx < 2 || cr < 1) {
      return `M ${x1} ${y1} L ${x1} ${midY} L ${x2} ${midY} L ${x2} ${y2}`;
    }
    return [
      `M ${x1} ${y1}`,
      `L ${x1} ${midY - dirY * cr}`,
      `Q ${x1} ${midY} ${x1 + dirX * cr} ${midY}`,
      `L ${x2 - dirX * cr} ${midY}`,
      `Q ${x2} ${midY} ${x2} ${midY + dirY * cr}`,
      `L ${x2} ${y2}`,
    ].join(' ');
  }
}

// ─── Unique ID generator ────────────────────────────────────────────────────

let _idCounter = 0;
function useUniqueId(prefix: string) {
  return useMemo(() => `${prefix}-${++_idCounter}`, [prefix]);
}

// ─── Component ──────────────────────────────────────────────────────────────

export const ConnectionLine: React.FC<ConnectionLineProps> = ({
  x1,
  y1,
  x2,
  y2,
  routeMode = 'bezier',
  status = 'active',
  theme = 'cyan',
  animated = true,
  flowDirection = 'forward',
  animationDuration = 2,
  showArrow = false,
  strokeWidth = 1.5,
  dashPattern,
  particleCount = 1,
  particleSize = 3,
  elbowBias = 0.5,
  className,
  label,
  highlighted,
}) => {
  const uniqueId = useUniqueId('conn');
  const arrowId = `${uniqueId}-arrow`;
  const glowFilterId = `${uniqueId}-glow`;

  // If highlighted is undefined, default to true (backward-compatible)
  const isHighlighted = highlighted !== false;
  const colors = isHighlighted ? (THEME_COLORS[theme] ?? THEME_COLORS.cyan) : MUTED_COLORS;
  const isActive = status === 'active';
  // Only animate when highlighted
  const shouldAnimate = isActive && animated && isHighlighted;

  // Build path
  const d = useMemo(() => {
    switch (routeMode) {
      case 'straight':
        return buildStraightPath(x1, y1, x2, y2);
      case 'elbow':
        return buildElbowPath(x1, y1, x2, y2, elbowBias);
      case 'bezier':
      default:
        return buildBezierPath(x1, y1, x2, y2);
    }
  }, [routeMode, x1, y1, x2, y2, elbowBias]);

  // Reverse path for reverse direction particles
  const motionPath = flowDirection === 'reverse'
    ? (() => {
        switch (routeMode) {
          case 'straight': return buildStraightPath(x2, y2, x1, y1);
          case 'elbow': return buildElbowPath(x2, y2, x1, y1, 1 - elbowBias);
          case 'bezier': default: return buildBezierPath(x2, y2, x1, y1);
        }
      })()
    : d;

  // Label midpoint
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;

  return (
    <g className={cn('pointer-events-none', className)}>
      {/* Defs: arrowhead & glow filter */}
      <defs>
        {showArrow && (
          <marker
            id={arrowId}
            markerWidth="8"
            markerHeight="6"
            refX="7"
            refY="3"
            orient="auto"
            markerUnits="userSpaceOnUse"
          >
            <path
              d="M 0 0 L 8 3 L 0 6 Z"
              fill={isActive ? colors.arrow : '#475569'}
              opacity={isActive ? 0.9 : 0.4}
            />
          </marker>
        )}
        {isActive && animated && (
          <filter id={glowFilterId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        )}
      </defs>

      {/* Background shadow line */}
      <path
        d={d}
        fill="none"
        stroke="rgba(15,23,42,0.6)"
        strokeWidth={strokeWidth + 2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Main path */}
      <path
        d={d}
        fill="none"
        stroke={isActive ? colors.stroke : '#334155'}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={!isActive ? (dashPattern ?? '4 4') : undefined}
        opacity={isActive ? (isHighlighted ? 0.7 : 0.18) : 0.12}
        markerEnd={showArrow ? `url(#${arrowId})` : undefined}
        style={{ transition: 'stroke 0.3s ease, opacity 0.3s ease' }}
      />

      {/* Glow layer for active connections */}
      {isActive && isHighlighted && (
        <path
          d={d}
          fill="none"
          stroke={colors.glow}
          strokeWidth={strokeWidth + 4}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.3}
        />
      )}

      {/* Animated flow dashes */}
      {shouldAnimate && flowDirection !== 'none' && (
        <path
          d={d}
          fill="none"
          stroke={colors.stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="6 12"
          opacity={0.9}
        >
          <animate
            attributeName="stroke-dashoffset"
            from={flowDirection === 'reverse' ? '0' : '36'}
            to={flowDirection === 'reverse' ? '36' : '0'}
            dur={`${animationDuration}s`}
            repeatCount="indefinite"
          />
        </path>
      )}

      {/* Flowing particles */}
      {shouldAnimate && flowDirection !== 'none' && Array.from({ length: particleCount }).map((_, i) => (
        <circle
          key={`${uniqueId}-p-${i}`}
          r={particleSize}
          fill={colors.particle}
          opacity={0.9}
          filter={`url(#${glowFilterId})`}
        >
          <animateMotion
            dur={`${animationDuration}s`}
            repeatCount="indefinite"
            path={motionPath}
            begin={`${(i / particleCount) * animationDuration}s`}
          />
        </circle>
      ))}

      {/* Label */}
      {label && (
        <g transform={`translate(${midX}, ${midY})`}>
          <rect
            x={-label.length * 3.5 - 6}
            y={-9}
            width={label.length * 7 + 12}
            height={18}
            rx={4}
            fill="rgba(2,6,23,0.85)"
            stroke={isActive ? colors.stroke : '#334155'}
            strokeWidth={0.5}
            opacity={isHighlighted ? 0.9 : 0.2}
          />
          <text
            textAnchor="middle"
            dy="4"
            fill={isActive ? colors.stroke : '#94a3b8'}
            fontSize="10"
            fontFamily="monospace"
            opacity={isHighlighted ? 1 : 0.25}
          >
            {label}
          </text>
        </g>
      )}
    </g>
  );
};