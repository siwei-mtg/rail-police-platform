import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '../../utils/cn'; // Assuming utils/cn exists, if not I'll use simple join or clsx

interface MapNodeIconProps {
  icon: LucideIcon;
  status?: 'active' | 'warning' | 'error' | 'offline';
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const MapNodeIcon: React.FC<MapNodeIconProps> = ({ 
  icon: Icon, 
  status = 'active', 
  className,
  size = 'md'
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8 p-1.5',
    md: 'w-12 h-12 p-2.5',
    lg: 'w-16 h-16 p-3.5',
  };

  const iconSizes = {
    sm: 16,
    md: 24,
    lg: 32
  };

  const statusColors = {
    active: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.3)]',
    warning: 'text-amber-400 bg-amber-500/10 border-amber-500/50 shadow-[0_0_15px_rgba(245,158,11,0.3)]',
    error: 'text-red-400 bg-red-500/10 border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.3)]',
    offline: 'text-slate-400 bg-slate-500/10 border-slate-500/50',
  };

  return (
    <div className={cn(
      "rounded-lg border backdrop-blur-sm flex items-center justify-center relative transition-all duration-300 group",
      sizeClasses[size],
      statusColors[status],
      className
    )}>
      <Icon size={iconSizes[size]} className="relative z-10" />
      
      {/* Glow effect for active status */}
      {status === 'active' && (
        <div className="absolute inset-0 rounded-lg bg-cyan-400/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      )}
      
      {/* Corner accents */}
      <div className="absolute -top-px -left-px w-2 h-2 border-t border-l border-current opacity-50" />
      <div className="absolute -bottom-px -right-px w-2 h-2 border-b border-r border-current opacity-50" />
    </div>
  );
};
