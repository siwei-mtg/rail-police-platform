import React from 'react';
import { cn } from '../ui/utils';
import { PoliceStatusBadge, PoliceStatus } from '../atoms/PoliceStatusBadge';
import { Shield, MapPin, Users, Navigation } from 'lucide-react';

export type PoliceUnitType = 'patrol' | 'station' | 'swat' | 'detective' | 'security';

export type PersonnelType = 'officer' | 'assistant' | 'security';

export interface PoliceUnit {
  id: string;
  name: string;
  type: PoliceUnitType;
  status: PoliceStatus;
  distance: number; // in meters
  location?: string;
  lat?: number;
  lng?: number;
  leaderName?: string;
  leaderAvatar?: string;
  leaderType?: PersonnelType;
}

interface PoliceUnitCardProps {
  unit: PoliceUnit;
  onClick?: () => void;
  className?: string;
  showDistance?: boolean;
}

const typeConfig = {
  patrol: {
    label: '巡逻组',
    icon: Shield,
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-500/10'
  },
  station: {
    label: '派出所',
    icon: Shield,
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10'
  },
  swat: {
    label: '特警',
    icon: Shield,
    color: 'text-red-400',
    bgColor: 'bg-red-500/10'
  },
  detective: {
    label: '刑侦',
    icon: Shield,
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/10'
  },
  security: {
    label: '安保',
    icon: Shield,
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/10'
  }
};

const personnelTypeLabels: Record<PersonnelType, string> = {
  officer: '民警',
  assistant: '辅警',
  security: '保安'
};

const personnelTypeColors: Record<PersonnelType, string> = {
  officer: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  assistant: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  security: 'bg-amber-500/20 text-amber-300 border-amber-500/30'
};

const formatDistance = (meters: number): string => {
  if (meters < 1000) {
    return `${meters}m`;
  }
  return `${(meters / 1000).toFixed(1)}km`;
};

export const PoliceUnitCard = ({ unit, onClick, className, showDistance = true }: PoliceUnitCardProps) => {
  const config = typeConfig[unit.type];
  const Icon = config.icon;

  return (
    <div 
      onClick={onClick}
      className={cn(
        "group relative bg-[#0f172a]/80 backdrop-blur-sm border border-slate-700/50 rounded-lg p-3",
        "hover:border-cyan-500/50 hover:bg-[#0f172a]/95 transition-all duration-300",
        onClick && "cursor-pointer",
        className
      )}
    >
      {/* Top Row: Leader Info & Status */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          {/* Avatar / Photo */}
          <div className="relative">
            <div className="w-10 h-10 rounded-full border-2 border-cyan-500/30 overflow-hidden bg-slate-800">
              {unit.leaderAvatar ? (
                <img 
                  src={unit.leaderAvatar} 
                  alt={unit.leaderName} 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-cyan-500/50">
                   <Users size={16} />
                </div>
              )}
            </div>
            {/* Small Type Icon */}
            <div className={cn(
              "absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center border border-[#0f172a] shadow-lg",
              config.bgColor,
              config.color
            )}>
              <Icon size={10} />
            </div>
          </div>
          
          <div>
            <div className="flex items-center gap-2">
              <div className="text-sm font-bold text-white leading-tight">{unit.leaderName || unit.name}</div>
              {unit.leaderType && (
                <span className={cn(
                  "text-[10px] px-1.5 py-0.5 rounded border leading-none font-medium",
                  personnelTypeColors[unit.leaderType]
                )}>
                  {personnelTypeLabels[unit.leaderType]}
                </span>
              )}
            </div>
            <div className="text-[10px] text-slate-400 font-mono mt-0.5">
               {unit.name} · {config.label}
            </div>
          </div>
        </div>
        {unit.status === 'responding' && <PoliceStatusBadge status={unit.status} />}
      </div>

      {/* Bottom Row: Location & Distance */}
      <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2 pt-2 border-t border-slate-700/30">
        <div className="flex items-center gap-3">
          {unit.location && (
            <div className="flex items-center gap-1">
              <MapPin size={11} className="text-slate-500" />
              <span className="font-mono truncate max-w-[120px]">{unit.location}</span>
            </div>
          )}
        </div>
        
        {showDistance ? (
            <div className={cn(
            "flex items-center gap-1 font-mono font-bold animate-in zoom-in duration-300",
            unit.distance < 500 ? "text-green-400" : 
            unit.distance < 2000 ? "text-yellow-400" : 
            "text-orange-400"
            )}>
            <Navigation size={11} />
            {formatDistance(unit.distance)}
            </div>
        ) : (
            <div className="flex items-center gap-1 font-mono text-slate-600 animate-pulse">
                <div className="w-2 h-2 rounded-full bg-slate-600" />
                <span className="text-[10px]">检索中...</span>
            </div>
        )}
      </div>

      {/* Hover Glow Effect */}
      {onClick && (
        <div className="absolute inset-0 rounded-lg bg-cyan-500/0 group-hover:bg-cyan-500/5 transition-all duration-300 pointer-events-none" />
      )}
    </div>
  );
};
