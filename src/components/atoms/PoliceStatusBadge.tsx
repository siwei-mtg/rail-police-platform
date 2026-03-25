import React from 'react';
import { cn } from '../ui/utils';

export type PoliceStatus = 'available' | 'busy' | 'offline' | 'responding';

interface PoliceStatusBadgeProps {
  status: PoliceStatus;
  className?: string;
}

const statusConfig = {
  available: {
    label: '空闲',
    color: 'text-green-400',
    bgColor: 'bg-green-500/20',
    borderColor: 'border-green-500/50',
    dotColor: 'bg-green-400'
  },
  busy: {
    label: '出警中',
    color: 'text-orange-400',
    bgColor: 'bg-orange-500/20',
    borderColor: 'border-orange-500/50',
    dotColor: 'bg-orange-400'
  },
  responding: {
    label: '响应中',
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-500/20',
    borderColor: 'border-yellow-500/50',
    dotColor: 'bg-yellow-400'
  },
  offline: {
    label: '休息',
    color: 'text-slate-500',
    bgColor: 'bg-slate-500/20',
    borderColor: 'border-slate-500/50',
    dotColor: 'bg-slate-500'
  }
};

export const PoliceStatusBadge = ({ status, className }: PoliceStatusBadgeProps) => {
  const config = statusConfig[status];

  return (
    <div className={cn(
      "inline-flex items-center gap-1.5 px-2 py-0.5 rounded border text-xs font-mono font-semibold uppercase tracking-wider",
      config.color,
      config.bgColor,
      config.borderColor,
      className
    )}>
      <div className={cn(
        "w-1.5 h-1.5 rounded-full",
        config.dotColor,
        status === 'available' && "animate-pulse"
      )} />
      {config.label}
    </div>
  );
};
