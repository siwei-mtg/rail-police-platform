import React from 'react';
import { cn } from '../ui/utils';
import { User, Smartphone, Wifi, CreditCard, Users, Building, Monitor, Siren, MapPin } from 'lucide-react';

export type NodeType = 'person' | 'phone' | 'mac' | 'card' | 'org' | 'device' | 'companion' | 'incident' | 'station';

interface KnowledgeGraphNodeProps {
  type: NodeType;
  label: string;
  subLabel?: string;
  image?: string;
  onClick?: () => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const KnowledgeGraphNode = ({ 
  type, 
  label, 
  subLabel, 
  image, 
  onClick, 
  className,
  size = 'md'
}: KnowledgeGraphNodeProps) => {

  const getIcon = () => {
    switch (type) {
      case 'person': return <User className="w-full h-full p-2 text-slate-400" />;
      case 'phone': return <Smartphone className="w-full h-full p-2 text-cyan-400" />;
      case 'mac': return <Wifi className="w-full h-full p-2 text-purple-400" />;
      case 'card': return <CreditCard className="w-full h-full p-2 text-emerald-400" />;
      case 'org': return <Building className="w-full h-full p-2 text-blue-400" />;
      case 'device': return <Monitor className="w-full h-full p-2 text-amber-400" />;
      case 'companion': return <Users className="w-full h-full p-2 text-rose-400" />;
      case 'incident': return <Siren className="w-full h-full p-2 text-red-500 animate-pulse" />;
      case 'station': return <MapPin className="w-full h-full p-2 text-emerald-500" />;
      default: return <User className="w-full h-full p-2 text-slate-400" />;
    }
  };

  const isPerson = type === 'person';
  const isIncident = type === 'incident';
  
  // Size calculations
  const containerSize = size === 'sm' ? 'w-10 h-10' : size === 'lg' ? 'w-16 h-16' : 'w-12 h-12';
  const textSize = size === 'sm' ? 'text-[10px]' : size === 'lg' ? 'text-sm' : 'text-xs';

  return (
    <div 
        onClick={onClick}
        className={cn(
            "flex flex-col items-center gap-1.5 group cursor-pointer transition-transform hover:scale-110 relative z-10 w-24", // Fixed width for centering
            className
        )}
    >
        {/* Avatar / Icon Container */}
        <div className={cn(
            "relative flex items-center justify-center rounded-full overflow-hidden shadow-lg border-2 transition-colors",
            containerSize,
            isPerson ? "border-slate-600 bg-slate-800" : 
            isIncident ? "border-red-500/50 bg-red-950/80 shadow-red-900/20" : 
            "border-slate-700 bg-slate-900/90 hover:border-cyan-500/50"
        )}>
            {isPerson && image ? (
                <img src={image} alt={label} className="w-full h-full object-cover" />
            ) : (
                getIcon()
            )}
        </div>

        {/* Minimal Label */}
        <div className="flex flex-col items-center">
            <span className={cn(
                "font-medium px-2 py-0.5 rounded-full bg-slate-900/80 backdrop-blur-sm border border-slate-800 text-slate-200 whitespace-nowrap shadow-sm",
                textSize
            )}>
                {label}
            </span>
            {subLabel && (
                <span className="text-[10px] text-slate-400 mt-0.5 px-1 bg-slate-950/50 rounded whitespace-nowrap hidden group-hover:block transition-opacity">
                    {subLabel}
                </span>
            )}
        </div>
    </div>
  );
};
