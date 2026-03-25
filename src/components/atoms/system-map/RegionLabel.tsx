import React from 'react';
import { cn } from '../../utils/cn';

interface RegionLabelProps {
  label: string;
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';
  className?: string;
}

export const RegionLabel: React.FC<RegionLabelProps> = ({
  label,
  position = 'top-left',
  className
}) => {
  const positionClasses = {
    'top-left': 'top-4 left-4',
    'top-right': 'top-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'bottom-right': 'bottom-4 right-4',
    'center': 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
  };

  return (
    <div className={cn(
      "absolute px-3 py-1 bg-slate-900/80 border border-slate-700 rounded text-xs font-mono tracking-wider text-slate-400 uppercase backdrop-blur-sm z-10",
      positionClasses[position],
      className
    )}>
      {label}
    </div>
  );
};
