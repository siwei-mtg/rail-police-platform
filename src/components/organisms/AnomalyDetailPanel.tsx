import React, { useEffect, useState } from 'react';
import { Anomaly } from '../molecules/AnomalyListItem';
import { FUICollapsibleSection } from '../molecules/FUICollapsibleSection';
import { IntelligenceGraph } from './IntelligenceGraph';
import { ArrowLeft, Clock, Database, Tag } from 'lucide-react';
import { cn } from '../ui/utils';
import { LoadingSpinner } from '../atoms/LoadingSpinner';
import { AgentComputingLoader } from '../molecules/AgentComputingLoader';

interface AnomalyDetailPanelProps {
  anomaly: Anomaly & { isUpdating?: boolean };
  onBack: () => void;
  className?: string;
  onItemClick?: (type: 'plan' | 'intelligence' | 'camera' | 'scheme' | 'timeline', id: string, label: string, data?: any) => void;
  tags?: { label: string; value: string }[];
  customIntelligence?: string[];
  loadingStates?: {
    tags?: boolean;
    intelligence?: boolean;
  };
}

export const AnomalyDetailPanel = ({ anomaly, onBack, className, onItemClick, tags, customIntelligence, loadingStates = {} }: AnomalyDetailPanelProps) => {
  const [expandedItems, setExpandedItems] = React.useState<string[]>([]);
  const [intelligenceOpen, setIntelligenceOpen] = useState(false);

  // Auto-expand intelligence section when new intelligence arrives
  useEffect(() => {
    if (customIntelligence && customIntelligence.length > 0) {
        setIntelligenceOpen(true);
    }
  }, [customIntelligence]);

  const levelColors = {
    critical: "bg-red-900/40 text-red-200 border-red-700",
    high: "bg-red-900/40 text-red-200 border-red-700",
    medium: "bg-yellow-900/40 text-yellow-200 border-yellow-700",
    low: "bg-blue-900/40 text-blue-200 border-blue-700",
  };

  const levelText = {
    critical: "高预警",
    high: "高预警",
    medium: "中预警",
    low: "低预警",
  };

  return (
    <div className={cn("flex flex-col h-full bg-[#020617]/90 backdrop-blur-md", className)}>
      {/* Header Bar */}
      <div className="flex items-center gap-3 p-3 border-b border-[#2a3b4c] bg-[#0f172a]/80">
        <button 
          onClick={onBack}
          className="p-1 hover:bg-white/10 rounded text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={18} />
        </button>
        <div className="flex-1 min-w-0 flex items-center gap-3">
          <h2 className="text-base font-bold text-white uppercase tracking-wide truncate">
            {anomaly.title}
          </h2>
          <LoadingSpinner size="sm" className="opacity-40" />
        </div>
      </div>

      {/* Meta Info Panel */}
      <div className="p-4 bg-[#0b1015]/50 border-b border-[#2a3b4c] space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-500 font-mono flex items-center gap-2">
            <Clock size={14} /> {anomaly.time}
          </span>
          <span className="text-slate-500 font-mono">
             ID: {anomaly.id}
          </span>
        </div>
        
        <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">预警等级:</span>
            <span className={cn(
                "px-2 py-0.5 text-xs font-bold border rounded uppercase",
                levelColors[anomaly.level]
            )}>
                {levelText[anomaly.level]}
            </span>
        </div>
        
        {anomaly.source && (
            <div className="text-sm text-slate-500 italic border-l-2 border-slate-700 pl-2">
                {anomaly.source}
            </div>
        )}
      </div>

      {/* Content Area - Shows Details Immediately */}
      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent animate-in fade-in duration-500">
          
          {/* 1. Event Details (Default Open) */}
          <FUICollapsibleSection title="事件详情" defaultOpen={true}>
              {anomaly.isUpdating ? (
                  <AgentComputingLoader text="智能体计算中" />
              ) : (
                  <p className="leading-relaxed text-slate-300 text-sm animate-in fade-in duration-700">
                      {anomaly.description}
                  </p>
              )}
          </FUICollapsibleSection>

          {/* 1.5 Event Tags (Auto-appear when data is ready) */}
          {(loadingStates.tags || (tags && tags.length > 0)) && (
            <FUICollapsibleSection title="事件标签" defaultOpen={true}>
               {loadingStates.tags ? (
                   <AgentComputingLoader text="智能体计算中" className="py-4" />
               ) : (
                   <div className="flex flex-wrap gap-2 animate-in fade-in slide-in-from-left-2 duration-500">
                     {tags?.map((tag, idx) => (
                       <div key={idx} className="flex items-center text-xs border border-slate-700 rounded bg-slate-900/50 overflow-hidden group hover:border-cyan-500/50 transition-colors">
                          <span className="px-1.5 py-1 bg-slate-800 text-slate-400 border-r border-slate-700 flex items-center gap-1">
                            <Tag size={10} className="opacity-50" />
                            {tag.label}
                          </span>
                          <span className="px-1.5 py-1 text-cyan-300 font-mono group-hover:text-cyan-200">{tag.value}</span>
                       </div>
                     ))}
                   </div>
               )}
            </FUICollapsibleSection>
          )}

          {/* 2. Intelligence Details (Controlled State) */}
          <FUICollapsibleSection 
              title="情报信息" 
              isOpen={intelligenceOpen || !!loadingStates.intelligence}
              onToggle={setIntelligenceOpen}
          >
              <div className="space-y-2">
                  {loadingStates.intelligence ? (
                      <AgentComputingLoader text="智能体计算中" />
                  ) : (
                      <>
                        {/* Graph View for Key Personnel only (Not for missing persons) */}
                        {anomaly.title.includes("重点人员") && (
                            <IntelligenceGraph centerName="张某" className="mb-3" />
                        )}

                        {(customIntelligence || anomaly.intelligence)?.map((info, idx) => {
                            const isHistory = info.includes("历史轨迹");
                            const isExpanded = expandedItems.includes(`INTEL-${idx}`);

                            return (
                                <div 
                                    key={idx} 
                                    onClick={() => {
                                        onItemClick?.('intelligence', `INTEL-${idx}`, info);
                                        if (isHistory && !isExpanded) {
                                            setExpandedItems(prev => [...prev, `INTEL-${idx}`]);
                                        }
                                    }}
                                    className={cn(
                                        "flex flex-col gap-1 p-2 bg-[#0f172a] border border-[#2a3b4c] rounded hover:border-purple-500/30 hover:bg-[#1e293b] cursor-pointer group transition-all animate-in slide-in-from-left-2 duration-500 fill-mode-backwards",
                                        "border border-transparent", // Default border
                                        isExpanded && "border-purple-500/50 bg-[#1e293b]"
                                    )}
                                    style={{ animationDelay: `${idx * 100}ms` }}
                                >
                                    <div className="flex items-start gap-2">
                                        <Database size={14} className="mt-0.5 text-purple-500 shrink-0" />
                                        <span className="text-sm text-slate-300 group-hover:text-purple-300 transition-colors">{info}</span>
                                    </div>
                                    
                                    {/* Summary Text for History Trajectory */}
                                    {isHistory && isExpanded && (
                                        <div className="ml-6 mt-1 pt-1 border-t border-dashed border-purple-500/20 text-xs text-slate-400 font-mono animate-in fade-in slide-in-from-top-1 duration-300">
                                            <span className="text-purple-400 font-bold">高频站点统计:</span> 中国轻纺城 (12次), 绍兴北站 (8次), 城市广场 (6次)
                                        </div>
                                    )}
                                </div>
                            );
                        }) || <div className="text-sm text-slate-600 italic">暂无情报关联</div>}
                      </>
                  )}
              </div>
          </FUICollapsibleSection>
      </div>

    </div>
  );
};
