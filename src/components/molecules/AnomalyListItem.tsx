import React, { useState, useEffect } from 'react';
import { cn } from '../ui/utils';
import { AlertCircle, AlertTriangle, Info, ShieldAlert } from 'lucide-react';

export type ThreatLevel = 'critical' | 'high' | 'medium' | 'low';

export interface Anomaly {
  id: string;
  title: string;
  time: string;
  level: ThreatLevel;
  location: [number, number]; // [lat, lng]
  description?: string;
  // Extended fields for detail view
  source?: string;
  responsePlans?: string[];
  intelligence?: string[];
  images?: string[];
}

interface AnomalyListItemProps {
  data: Anomaly;
  isActive: boolean;
  onClick: () => void;
  onSelect?: () => void; // Added for compatibility
  isNew?: boolean; // Newly appeared emphasis effect
}

const levelConfig = {
  critical: { 
    color: 'text-red-500', 
    border: 'border-red-500/50', 
    bg: 'bg-red-500/10', 
    icon: ShieldAlert,
    glow: 'drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]'
  },
  high: { 
    color: 'text-red-500', 
    border: 'border-red-500/50', 
    bg: 'bg-red-500/10', 
    icon: ShieldAlert,
    glow: 'drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]'
  },
  medium: { 
    color: 'text-yellow-500', 
    border: 'border-yellow-500/50', 
    bg: 'bg-yellow-500/10', 
    icon: AlertCircle,
    glow: 'drop-shadow-[0_0_8px_rgba(234,179,8,0.8)]'
  },
  low: { 
    color: 'text-blue-500', 
    border: 'border-blue-500/50', 
    bg: 'bg-blue-500/10', 
    icon: Info,
    glow: 'drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]'
  },
};

export const AnomalyListItem = ({ data, isActive, onClick, onSelect, isNew }: AnomalyListItemProps) => {
  const config = levelConfig[data.level];
  const Icon = config.icon;

  // Internal state to control the 2-second emphasis animation lifecycle
  const [emphasize, setEmphasize] = useState(false);

  useEffect(() => {
    if (isNew) {
      // Trigger emphasis on next frame to ensure CSS transition kicks in
      requestAnimationFrame(() => setEmphasize(true));
      const timer = setTimeout(() => setEmphasize(false), 2000);
      return () => clearTimeout(timer);
    } else {
      setEmphasize(false);
    }
  }, [isNew]);

  // Handle click to support both props
  const handleClick = () => {
    if (onClick) onClick();
    if (onSelect) onSelect();
  };

  return (
    <div 
      onClick={handleClick}
      className={cn(
        "relative p-3 mb-2 border cursor-pointer transition-all duration-200 group overflow-hidden",
        "hover:bg-white/5",
        isActive 
          ? `bg-[#0f172a]/90 ${config.border} border-l-4` 
          : "bg-[#0b1015]/60 border-[#2a3b4c] border-l border-l-transparent hover:border-l-cyan-500/50",
        // New item emphasis: pulsing glow border
        emphasize && "!border-red-500/80 !border-l-4"
      )}
      style={emphasize ? {
        boxShadow: '0 0 20px rgba(239,68,68,0.4), inset 0 0 20px rgba(239,68,68,0.06)',
        animation: 'anomaly-glow-pulse 0.6s ease-in-out 3',
      } : undefined}
    >
      {/* Scan-line sweep overlay — only during emphasis */}
      {emphasize && (
        <div 
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(239,68,68,0.15) 45%, rgba(255,255,255,0.18) 50%, rgba(239,68,68,0.15) 55%, transparent 100%)',
            backgroundSize: '200% 100%',
            animation: 'anomaly-scan-sweep 1s ease-out forwards',
          }}
        />
      )}

      {/* Bright flash overlay — brief initial flash */}
      {emphasize && (
        <div 
          className="absolute inset-0 pointer-events-none z-10 bg-red-500/10"
          style={{
            animation: 'anomaly-flash 0.4s ease-out forwards',
          }}
        />
      )}

      {/* Keyframe definitions */}
      {isNew && (
        <style>{`
          @keyframes anomaly-scan-sweep {
            0% { background-position: 200% 0; }
            100% { background-position: -200% 0; }
          }
          @keyframes anomaly-glow-pulse {
            0%, 100% { box-shadow: 0 0 12px rgba(239,68,68,0.3), inset 0 0 12px rgba(239,68,68,0.04); }
            50% { box-shadow: 0 0 28px rgba(239,68,68,0.6), inset 0 0 28px rgba(239,68,68,0.1); }
          }
          @keyframes anomaly-flash {
            0% { opacity: 1; }
            100% { opacity: 0; }
          }
        `}</style>
      )}

      {/* Background Hover Effect */}
      <div className={cn(
        "absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none",
        config.bg
      )} />

      <div className="flex items-start gap-3">
        {/* Icon Box */}
        <div className={cn(
          "w-8 h-8 shrink-0 flex items-center justify-center border bg-black/20",
          config.border,
          config.color
        )}>
          <Icon size={16} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <span className={cn(
              "text-xs uppercase tracking-widest font-mono font-bold transition-all duration-300",
              config.color,
              isActive && config.glow, // Strong glow when active
              "group-hover:drop-shadow-[0_0_5px_currentColor]" // Subtle glow on hover
            )}>
              {data.level === 'critical' || data.level === 'high' ? '高预警' : 
               data.level === 'medium' ? '中预警' : '低预警'}
            </span>
            <span className="text-xs text-slate-500 font-mono">
              {data.time}
            </span>
          </div>
          
          <h4 className={cn(
            "text-sm font-bold leading-tight uppercase tracking-wide truncate pr-2",
            isActive ? "text-white" : "text-slate-300"
          )}>
            {data.title}
          </h4>
          
          <div className="mt-2 flex items-center gap-2">
             <div className="h-1 w-12 bg-[#1e293b] rounded-full overflow-hidden">
                <div className={cn("h-full w-2/3", config.bg.replace('/10', ''))} />
             </div>
             <span className="text-xs text-slate-600 uppercase">预案: 3个激活</span>
          </div>
        </div>
      </div>
      
      {/* Active Indicator Corner */}
      {isActive && (
        <div className={cn(
          "absolute top-0 right-0 w-2 h-2 border-t border-r",
          config.border
        )} />
      )}
    </div>
  );
};