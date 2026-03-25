import React from 'react';
import { cn } from '../ui/utils';

export interface VideoFeedData {
  id: string;
  location: string;
  url: string;
  status: 'normal' | 'warning';
  timestamp: string;
}

interface VideoFeedCardProps {
  data: VideoFeedData;
  index: number;
  onClick?: () => void;
  isSelected?: boolean;
}

export const VideoFeedCard: React.FC<VideoFeedCardProps> = ({ data, onClick, isSelected }) => {
  const statusBg = data.status === 'normal' ? "bg-emerald-500/20" : "bg-amber-500/20";

  return (
    <div 
      className={cn(
        "relative group bg-slate-900 rounded border transition-colors overflow-hidden h-full cursor-pointer",
        isSelected 
          ? "border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.2)]" 
          : "border-slate-800 hover:border-cyan-500/50"
      )}
      onClick={onClick}
    >
      {/* Corner Accents - Highlighted if selected */}
      {(isSelected) && (
        <>
          <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-cyan-400 opacity-100 z-20" />
          <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-cyan-400 opacity-100 z-20" />
          <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-cyan-400 opacity-100 z-20" />
          <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-cyan-400 opacity-100 z-20" />
        </>
      )}
      
      {/* Hover corners (only if not selected) */}
      {!isSelected && (
        <>
          <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-cyan-500/50 opacity-0 group-hover:opacity-100 transition-opacity z-20" />
          <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-cyan-500/50 opacity-0 group-hover:opacity-100 transition-opacity z-20" />
          <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-cyan-500/50 opacity-0 group-hover:opacity-100 transition-opacity z-20" />
          <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-cyan-500/50 opacity-0 group-hover:opacity-100 transition-opacity z-20" />
        </>
      )}

      {/* Video Feed Image */}
      <img 
        src={data.url}
        alt={data.location}
        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
      />
      
      {/* Scanline Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] pointer-events-none opacity-20 z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent z-10" />
      
      {/* Header Info */}
      <div className="absolute top-1 left-1 right-1 flex justify-between items-start z-20">
         <div className={cn("px-1.5 py-0.5 rounded text-[9px] font-mono border border-white/10 backdrop-blur-sm text-slate-300 flex items-center gap-1", statusBg)}>
            <div className={cn("w-1.5 h-1.5 rounded-full animate-pulse", data.status === 'normal' ? "bg-emerald-400" : "bg-amber-400")} />
            {data.id}
         </div>
         <div className="px-1 py-0.5 bg-black/40 backdrop-blur rounded text-[9px] font-mono text-cyan-200/70 border border-cyan-900/30">
            REC
         </div>
      </div>

      {/* Footer Controls/Info */}
      <div className="absolute bottom-0 left-0 right-0 p-2 z-20 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
        <div className="flex justify-between items-end">
          <div className="min-w-0">
            <div className="text-[10px] font-medium text-slate-200 truncate font-mono drop-shadow-md mb-0.5">
              {data.location}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
