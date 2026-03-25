import React from 'react';
import { LucideIcon } from 'lucide-react';
import { MapNodeIcon } from '../../atoms/system-map/MapNodeIcon';
import { cn } from '../../utils/cn';

interface SystemNodeProps {
  id: string;
  title: string;
  icon: LucideIcon;
  status?: 'active' | 'warning' | 'error' | 'offline';
  description?: string;
  x?: number; // percentage or pixels, handled by parent mostly
  y?: number;
  className?: string;
  selected?: boolean;
  onClick?: () => void;
}

export const SystemNode: React.FC<SystemNodeProps> = ({
  title,
  icon,
  status = 'active',
  description,
  className,
  selected,
  onClick
}) => {
  return (
    <div 
      className={cn(
        "flex flex-col items-center gap-2 group cursor-pointer w-24", // Fixed width for alignment
        className
      )}
      onClick={onClick}
    >
      <div className="relative">
        <MapNodeIcon 
          icon={icon} 
          status={status} 
          size="md"
          className={cn(
            "group-hover:scale-110 transition-transform duration-300",
            selected && "ring-2 ring-cyan-400 ring-offset-2 ring-offset-slate-900"
          )}
        />
        
        {/* Status Dot */}
        <span className={cn(
          "absolute -top-1 -right-1 flex h-3 w-3",
          status === 'offline' && "hidden"
        )}>
          <span className={cn(
            "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
            status === 'active' && "bg-cyan-400",
            status === 'warning' && "bg-amber-400",
            status === 'error' && "bg-red-400",
          )}></span>
          <span className={cn(
            "relative inline-flex rounded-full h-3 w-3",
            status === 'active' && "bg-cyan-500",
            status === 'warning' && "bg-amber-500",
            status === 'error' && "bg-red-500",
          )}></span>
        </span>
      </div>

      <div className="text-center">
        <h3 className={cn(
          "text-xs font-semibold text-slate-300 group-hover:text-cyan-400 transition-colors bg-slate-950/80 px-2 py-0.5 rounded shadow-sm border border-slate-800/50 backdrop-blur-sm truncate max-w-[120px]",
        )}>
          {title}
        </h3>
        {description && (
          <p className="text-[10px] text-slate-500 mt-0.5 max-w-[100px] truncate mx-auto hidden group-hover:block transition-all">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};
