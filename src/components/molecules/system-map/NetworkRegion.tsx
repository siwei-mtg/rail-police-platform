import React from 'react';
import { RegionLabel } from '../../atoms/system-map/RegionLabel';
import { cn } from '../../utils/cn';

interface NetworkRegionProps {
  title: string;
  className?: string;
  color?: 'blue' | 'purple' | 'emerald' | 'cyan' | 'slate';
  children?: React.ReactNode;
}

export const NetworkRegion: React.FC<NetworkRegionProps> = ({
  title,
  className,
  color = 'slate',
  children
}) => {
  const colorStyles = {
    blue: 'border-blue-400/25',
    purple: 'border-purple-400/25',
    emerald: 'border-emerald-400/25',
    cyan: 'border-cyan-400/25',
    slate: 'border-slate-500/30',
  };

  const glassGradients: Record<string, React.CSSProperties> = {
    blue: { background: 'linear-gradient(135deg, rgba(30,58,138,0.18) 0%, rgba(30,64,175,0.08) 50%, rgba(30,58,138,0.14) 100%)' },
    purple: { background: 'linear-gradient(135deg, rgba(88,28,135,0.22) 0%, rgba(126,34,206,0.10) 50%, rgba(88,28,135,0.18) 100%)' },
    emerald: { background: 'linear-gradient(135deg, rgba(6,78,59,0.18) 0%, rgba(16,185,129,0.08) 50%, rgba(6,78,59,0.14) 100%)' },
    cyan: { background: 'linear-gradient(135deg, rgba(8,51,68,0.18) 0%, rgba(6,182,212,0.08) 50%, rgba(8,51,68,0.14) 100%)' },
    slate: { background: 'linear-gradient(135deg, rgba(30,41,59,0.25) 0%, rgba(51,65,85,0.12) 50%, rgba(30,41,59,0.20) 100%)' },
  };

  return (
    <div
      className={cn(
        "relative border rounded-xl overflow-hidden backdrop-blur-xl transition-all duration-500",
        "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),inset_0_-1px_0_0_rgba(255,255,255,0.02),0_0_30px_-5px_rgba(0,0,0,0.3)]",
        colorStyles[color],
        className
      )}
      style={glassGradients[color]}
    >
      {/* Glass highlight - top edge shine */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />

      {/* Background Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, currentColor 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />
      
      {/* Label */}
      <div className="absolute top-0 left-0 px-4 py-2 bg-slate-950/50 border-b border-r border-slate-800 rounded-br-lg z-10">
        <span className={cn(
          "text-sm font-bold uppercase tracking-widest",
          color === 'blue' && "text-blue-400",
          color === 'purple' && "text-purple-400",
          color === 'emerald' && "text-emerald-400",
          color === 'cyan' && "text-cyan-400",
          color === 'slate' && "text-slate-400",
        )}>
          {title}
        </span>
      </div>

      {/* Corner Accents */}
      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-current opacity-20" />
      <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-current opacity-10" />

      {/* Content Area */}
      <div className="relative z-0 h-full w-full">
        {children}
      </div>
    </div>
  );
};