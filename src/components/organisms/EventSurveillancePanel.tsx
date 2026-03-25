import React from 'react';
import { cn } from '../ui/utils';
import { SurveillanceFeedItem, SurveillanceFeedProps } from '../molecules/SurveillanceFeedItem';
import { SmartSearchButton } from '../atoms/SmartSearchButton';
import { Video, X, Maximize2, RefreshCcw, Database } from 'lucide-react';
import { AgentComputingLoader } from '../molecules/AgentComputingLoader';

interface EventSurveillancePanelProps {
  feeds: SurveillanceFeedProps[];
  onClose?: () => void;
  className?: string;
  onAgentSearch?: () => void;
  activeSearchQuery?: string | null;
  onClearSearch?: () => void;
  isSearching?: boolean;
  loading?: boolean;
  onPersonSearch?: (id: string) => void;
  onLocate?: (id: string) => void;
  orientation?: 'vertical' | 'horizontal';
}

export const EventSurveillancePanel = ({ 
  feeds, 
  onClose, 
  className, 
  onAgentSearch,
  activeSearchQuery,
  onClearSearch,
  isSearching = false,
  loading = false,
  onPersonSearch,
  onLocate,
  orientation = 'vertical'
}: EventSurveillancePanelProps) => {
  const isHorizontal = orientation === 'horizontal';

  return (
    <div className={cn(
      "bg-[#020617]/95 backdrop-blur-md border border-cyan-500/30 rounded-lg shadow-2xl overflow-hidden pointer-events-auto flex flex-col relative transition-all duration-300",
      isHorizontal ? "w-auto max-w-full h-[260px]" : "w-[360px] h-auto max-h-full",
      className
    )}>
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-b border-cyan-500/30 px-4 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Video className="text-cyan-400" size={18} />
          <h3 className="font-bold text-white uppercase tracking-wide text-sm">
            警情关联监控
          </h3>
        </div>
        <div className="flex items-center gap-2">
          {/* Smart Search Button moved here */}
          <SmartSearchButton 
            onClick={() => onAgentSearch?.()} 
            activeQuery={activeSearchQuery}
            onClear={onClearSearch}
            className="mr-2"
          />
          <div className="h-4 w-px bg-white/10 mx-1" />
          
          <button className="p-1 hover:bg-white/10 rounded text-slate-400 hover:text-white transition-colors" title="刷新信号">
            <RefreshCcw size={14} />
          </button>
          <button className="p-1 hover:bg-white/10 rounded text-slate-400 hover:text-white transition-colors" title="全屏查看">
            <Maximize2 size={14} />
          </button>
          {onClose && (
            <button 
              onClick={onClose}
              className="p-1 hover:bg-white/10 rounded text-slate-400 hover:text-white transition-colors ml-1 border-l border-white/10 pl-2"
              aria-label="关闭面板"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Video Feeds or Processing */}
      <div className={cn(
        "p-3 custom-scrollbar flex-1",
        isHorizontal ? "flex flex-row space-x-3 overflow-x-auto overflow-y-hidden" : "space-y-3 overflow-y-auto"
      )}>
        {loading || isSearching ? (
             <div className="w-full h-full flex items-center justify-center p-4">
                 <AgentComputingLoader text="智能体计算中" />
             </div>
        ) : feeds.length > 0 ? (
          feeds.map((feed) => (
            <div key={feed.id} className={cn(isHorizontal ? "w-72 shrink-0" : "w-full", "animate-in fade-in slide-in-from-bottom-4 duration-500")}>
              <SurveillanceFeedItem 
                {...feed}
                onPersonSearch={onPersonSearch}
                onLocate={onLocate}
                className="border border-white/5 shadow-inner"
              />
            </div>
          ))
        ) : (
          <div className="text-center py-12 text-slate-500 w-full">
             <Video size={32} className="mx-auto mb-2 opacity-30" />
             <p className="text-sm">未调取到相关画面</p>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="px-3 py-2 bg-black/40 border-t border-white/5 flex justify-between items-center text-[10px] text-slate-500 font-mono shrink-0">
         <span>信号强度: 100%</span>
         <span>编码: H.265 / 4K</span>
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-cyan-500/50 pointer-events-none" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-cyan-500/50 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-cyan-500/50 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-cyan-500/50 pointer-events-none" />
    </div>
  );
};
