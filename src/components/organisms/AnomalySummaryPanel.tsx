import React, { useMemo } from 'react';
import { AnomalyListItem, Anomaly } from '../molecules/AnomalyListItem';
import { AnomalyDetailPanel } from './AnomalyDetailPanel';
import { cn } from '../ui/utils';
import { Globe, ListFilter } from 'lucide-react';

interface AnomalySummaryPanelProps {
  anomalies: Anomaly[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  className?: string;
  onItemClick?: (type: 'plan' | 'intelligence' | 'camera' | 'scheme' | 'timeline', id: string, label: string, data?: any) => void;
  tags?: { label: string; value: string }[];
  customIntelligence?: string[];
  loadingStates?: {
    tags?: boolean;
    intelligence?: boolean;
  };
  newItemIds?: Set<string>;
}

export const AnomalySummaryPanel = ({ anomalies, selectedId, onSelect, className, onItemClick, tags, customIntelligence, loadingStates, newItemIds }: AnomalySummaryPanelProps) => {
  const selectedAnomaly = useMemo(() => anomalies.find(a => a.id === selectedId), [anomalies, selectedId]);

  return (
    <div className={cn(
      "w-[380px] bg-[#020617]/90 backdrop-blur-md border border-[#1e293b] flex flex-col pointer-events-auto overflow-hidden transition-all duration-300",
      className
    )}>
      {selectedAnomaly ? (
        <AnomalyDetailPanel 
            anomaly={selectedAnomaly} 
            onBack={() => onSelect(null)} 
            className="h-full w-full animate-in slide-in-from-right-4 duration-300"
            onItemClick={onItemClick}
            tags={tags}
            customIntelligence={customIntelligence}
            loadingStates={loadingStates}
        />
      ) : (
        <>
            {/* Header */}
            <div className="h-10 border-b border-[#1e293b] flex items-center px-4 bg-[#0f172a]/50">
                <div className="flex items-center gap-2 text-sm font-bold text-cyan-400 uppercase tracking-widest">
                <Globe size={14} />
                <span>案事件汇总</span>
                </div>
                <div className="ml-auto flex items-center gap-2">
                    <span className="text-xs text-slate-500 font-mono">{anomalies.length} 活跃事件</span>
                </div>
            </div>

            {/* Toolbar */}
            <div className="h-8 border-b border-[#1e293b] flex items-center px-2 gap-2 bg-[#020617]/50">
                <button className="h-5 px-2 text-xs bg-cyan-950/30 text-cyan-400 border border-cyan-900/50 rounded hover:bg-cyan-900/50 flex items-center gap-1">
                <ListFilter size={10} /> 筛选
                </button>
                <div className="h-3 w-px bg-[#1e293b] mx-1" />
                <span className="text-xs text-slate-600">排序: 时间顺序</span>
            </div>

            {/* List Content */}
            <div className="flex-1 overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
                {anomalies.map(anomaly => (
                <AnomalyListItem 
                    key={anomaly.id} 
                    data={anomaly} 
                    isActive={selectedId === anomaly.id} 
                    onSelect={() => onSelect(anomaly.id)}
                    onClick={() => onSelect(anomaly.id)}
                    isNew={newItemIds?.has(anomaly.id)}
                />
                ))}
            </div>
            
            {/* Footer */}
            <div className="h-8 border-t border-[#1e293b] flex items-center justify-center bg-[#0f172a]/50">
                <span className="text-xs text-slate-600 font-mono tracking-widest cursor-pointer hover:text-cyan-400 transition-colors">
                    显示历史事件
                </span>
            </div>
        </>
      )}
    </div>
  );
};