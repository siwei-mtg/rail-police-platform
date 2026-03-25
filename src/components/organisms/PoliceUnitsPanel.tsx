import React from 'react';
import { cn } from '../ui/utils';
import { PoliceUnitCard, PoliceUnit } from '../molecules/PoliceUnitCard';
import { Shield, AlertCircle, X } from 'lucide-react';
import { AgentComputingLoader } from '../molecules/AgentComputingLoader';

interface PoliceUnitsPanelProps {
  units: PoliceUnit[];
  onUnitClick?: (unit: PoliceUnit) => void;
  onClose?: () => void;
  className?: string;
  isRetrievalComplete?: boolean;
  loading?: boolean;
}

export const PoliceUnitsPanel = ({ units, onUnitClick, onClose, className, isRetrievalComplete = true, loading = false }: PoliceUnitsPanelProps) => {
  // Sort logic based on retrieval status
  const sortedUnits = React.useMemo(() => {
    // If retrieval is not complete, sort alphabetically by name (simulating a roster)
    if (!isRetrievalComplete) {
       return [...units].sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'));
    }

    // Once retrieval is complete, sort by distance (nearest first) and then by status
    const statusPriority = { available: 0, responding: 1, busy: 2, offline: 3 };
    return [...units].sort((a, b) => {
      // First sort by distance
      if (a.distance !== b.distance) {
        return a.distance - b.distance;
      }
      // Then by status
      return statusPriority[a.status] - statusPriority[b.status];
    });
  }, [units, isRetrievalComplete]);

  const nearestUnit = sortedUnits[0];

  return (
    <div className={cn(
      "bg-[#020617]/95 backdrop-blur-md border border-cyan-500/30 rounded-lg shadow-2xl overflow-hidden relative flex flex-col",
      "pointer-events-auto",
      className
    )}>
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-b border-cyan-500/30 px-4 py-3 shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="text-cyan-400" size={18} />
            <h3 className="font-bold text-white uppercase tracking-wide text-sm">
              周边警力情况
            </h3>
          </div>
          <div className="flex items-center gap-3">
            {onClose && (
              <button 
                onClick={onClose}
                className="p-1 hover:bg-white/10 rounded text-slate-400 hover:text-white transition-colors"
                aria-label="关闭面板"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>
        
        {/* Quick Info */}
        {nearestUnit && isRetrievalComplete && (
          <div className="mt-2 flex items-center gap-2 text-xs text-cyan-300 font-mono animate-in slide-in-from-top-2 fade-in duration-500">
            <AlertCircle size={12} />
            <span>
              最近力量：<span className="font-bold text-white">{nearestUnit.leaderName || nearestUnit.name}</span> ({(nearestUnit.distance / 1000).toFixed(1)}km)
            </span>
          </div>
        )}
      </div>

      {/* Police Units List */}
      <div className="p-3 space-y-2 flex-1 overflow-y-auto custom-scrollbar min-h-0">
        {loading ? (
             <div className="h-full flex items-center justify-center p-4">
                 <AgentComputingLoader text="智能体计算中" className="w-full" />
             </div>
        ) : sortedUnits.length > 0 ? (
          sortedUnits.map((unit) => (
            <PoliceUnitCard 
              key={unit.id}
              unit={unit}
              onClick={onUnitClick ? () => onUnitClick(unit) : undefined}
              showDistance={isRetrievalComplete}
            />
          ))
        ) : (
          <div className="text-center py-8 text-slate-500">
            <Shield size={32} className="mx-auto mb-2 opacity-30" />
            <p className="text-sm">暂无可用警力</p>
          </div>
        )}
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-cyan-500/50 pointer-events-none" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-cyan-500/50 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-cyan-500/50 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-cyan-500/50 pointer-events-none" />
    </div>
  );
};