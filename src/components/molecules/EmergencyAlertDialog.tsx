import React from 'react';
import { 
  AlertDialog, 
  AlertDialogContent, 
  AlertDialogHeader, 
  AlertDialogTitle, 
  AlertDialogDescription, 
  AlertDialogFooter,
  AlertDialogAction
} from '../ui/alert-dialog';
import { ShieldAlert, AlertTriangle, MapPin, Clock } from 'lucide-react';
import { cn } from '../ui/utils';

export type AlertSeverity = 'critical' | 'high' | 'medium' | 'low';

interface EmergencyAlertDialogProps {
  open: boolean;
  onConfirm: () => void;
  title: string;
  description: string;
  location?: string;
  time?: string;
  severity?: AlertSeverity;
}

const severityConfig = {
  critical: {
    color: 'text-red-500',
    borderColor: 'border-red-500',
    bgColor: 'bg-red-500/10',
    glowColor: 'shadow-red-500/50',
    icon: ShieldAlert,
    label: '高预警等级'
  },
  high: {
    color: 'text-red-500', // Changed to Red
    borderColor: 'border-red-500',
    bgColor: 'bg-red-500/10',
    glowColor: 'shadow-red-500/50',
    icon: AlertTriangle,
    label: '高预警等级'
  },
  medium: {
    color: 'text-yellow-500',
    borderColor: 'border-yellow-500',
    bgColor: 'bg-yellow-500/10',
    glowColor: 'shadow-yellow-500/50',
    icon: AlertTriangle,
    label: '中预警等级'
  },
  low: {
    color: 'text-blue-500',
    borderColor: 'border-blue-500',
    bgColor: 'bg-blue-500/10',
    glowColor: 'shadow-blue-500/50',
    icon: AlertTriangle,
    label: '低预警等级'
  }
};

export const EmergencyAlertDialog = ({ 
  open, 
  onConfirm, 
  title, 
  description, 
  location,
  time,
  severity = 'critical' 
}: EmergencyAlertDialogProps) => {
  const config = severityConfig[severity];
  const Icon = config.icon;

  return (
    <AlertDialog open={open}>
      <AlertDialogContent className={cn(
        "bg-[#020617] border-2 max-w-md",
        config.borderColor,
        "shadow-2xl",
        config.glowColor
      )}>
        {/* Animated Border Glow */}
        <div className={cn(
          "absolute inset-0 -z-10 opacity-30 blur-xl rounded-lg animate-pulse",
          config.bgColor
        )} />

        <AlertDialogHeader>
          {/* Severity Badge */}
          <div className="flex items-center gap-3 mb-3">
            <div className={cn(
              "w-12 h-12 flex items-center justify-center border-2 rounded bg-black/40",
              config.borderColor,
              config.color,
              "animate-pulse"
            )}>
              <Icon size={24} />
            </div>
            <div className="flex-1">
              <div className={cn(
                "text-xs uppercase tracking-widest font-mono font-bold mb-1",
                config.color
              )}>
                {config.label}
              </div>
              <div className="text-xs text-slate-500 font-mono flex items-center gap-1">
                <Clock size={10} />
                {time || '刚刚'}
              </div>
            </div>
          </div>

          {/* Title */}
          <AlertDialogTitle className="text-xl font-bold text-white uppercase tracking-wide">
            ⚠️ {title}
          </AlertDialogTitle>

          {/* Description */}
          <AlertDialogDescription className="text-slate-300 leading-relaxed mt-3">
            {description}
          </AlertDialogDescription>

          {/* Location Info */}
          {location && (
            <div className={cn(
              "mt-4 p-3 border rounded flex items-center gap-2",
              config.borderColor,
              config.bgColor
            )}>
              <MapPin size={16} className={config.color} />
              <span className="text-sm text-slate-300 font-mono">{location}</span>
            </div>
          )}
        </AlertDialogHeader>

        <AlertDialogFooter className="mt-6">
          <AlertDialogAction 
            onClick={onConfirm}
            className={cn(
              "w-full h-11 font-bold uppercase tracking-widest border-2",
              config.borderColor,
              config.bgColor,
              config.color,
              "hover:bg-opacity-20 transition-all duration-300",
              "shadow-lg hover:shadow-xl"
            )}
          >
            确认接收预警
          </AlertDialogAction>
        </AlertDialogFooter>

        {/* Corner Decorations */}
        <div className={cn("absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2", config.borderColor)} />
        <div className={cn("absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2", config.borderColor)} />
        <div className={cn("absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2", config.borderColor)} />
        <div className={cn("absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2", config.borderColor)} />
      </AlertDialogContent>
    </AlertDialog>
  );
};
