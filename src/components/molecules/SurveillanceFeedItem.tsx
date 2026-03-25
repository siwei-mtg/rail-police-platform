import React from 'react';
import { cn } from '../ui/utils';
import { Disc, Search, MapPin } from 'lucide-react';

export interface SurveillanceFeedProps {
  id: string;
  location: string;
  url: string;
  status: 'normal' | 'warning' | 'error' | 'ai-match';
  timestamp?: string;
  matchText?: string;
  matchType?: 'semantic' | 'image-feature';
  onPersonSearch?: (id: string) => void;
  onLocate?: (id: string) => void;
  className?: string;
}

export const SurveillanceFeedItem = ({
  id,
  location,
  url,
  status,
  matchText,
  matchType = 'semantic',
  onPersonSearch,
  onLocate,
  className
}: SurveillanceFeedProps) => {
  const statusColor = {
    normal: "text-emerald-500",
    warning: "text-amber-500",
    error: "text-red-500",
    'ai-match': "text-cyan-400"
  }[status];

  const statusBg = {
    normal: "bg-emerald-500/20",
    warning: "bg-amber-500/20",
    error: "bg-red-500/20",
    'ai-match': "bg-cyan-500/30"
  }[status];

  const statusBorder = {
    normal: "border-emerald-500/30",
    warning: "border-amber-500/30",
    error: "border-red-500/30",
    'ai-match': "border-cyan-400/50"
  }[status];

  return (
    <div className={cn(
      "group relative w-full aspect-video rounded-lg overflow-hidden border bg-slate-950 transition-all",
      status === 'ai-match' ? "border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.2)] scale-[1.02] z-10" : "border-slate-800",
      className
    )}>
      {/* Video Feed Image */}
      <img 
        src={url} 
        alt={location}
        className={cn(
            "w-full h-full object-cover transition-transform duration-700 group-hover:scale-105",
            status === 'ai-match' ? "opacity-100" : "opacity-80 group-hover:opacity-100"
        )}
      />
      
      {/* Scanline Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] pointer-events-none opacity-20" />
      
      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />

      {/* Header Info */}
      <div className="absolute top-2 left-2 right-2 flex justify-between items-start">
         <div className={cn(
            "px-2 py-0.5 rounded text-[10px] font-mono border backdrop-blur-sm",
            status === 'ai-match' ? "bg-cyan-500 text-black border-cyan-400 font-bold" : "text-slate-300 border-white/10",
            statusBg
         )}>
            {status === 'ai-match' ? (matchType === 'image-feature' ? "图像特征匹配" : "语义匹配") : "实时"}
         </div>
         <Disc className={cn("w-3 h-3 animate-pulse", statusColor)} />
      </div>

      {/* Footer Location */}
      <div className="absolute bottom-2 left-2 right-2">
        <div className="flex items-center gap-2">
          <div className={cn(
              "w-1 h-3 rounded-full", 
              status === 'ai-match' ? "bg-cyan-400" : statusColor.replace("text-", "bg-")
          )} />
          <span className="text-xs font-medium text-slate-200 truncate font-mono shadow-sm">
            {status === 'ai-match' && matchText ? (
              <span className="flex items-center gap-1.5">
                <span className="text-cyan-400">{matchType === 'image-feature' ? "图像特征匹配:" : "语义匹配:"}</span>
                <span className="text-white italic">"{matchText}"</span>
              </span>
            ) : location}
          </span>
        </div>
      </div>

      {/* Hover Border Glow */}
      <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-[hsl(var(--primary)/0.5)] transition-colors pointer-events-none" />

      {/* Action Buttons Container */}
      {status === 'ai-match' && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-3">
          {/* Person Search Action Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPersonSearch?.(id);
            }}
            className="w-12 h-12 rounded-full bg-cyan-500/80 hover:bg-cyan-400 text-black flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.5)] transition-all scale-0 group-hover:scale-100 backdrop-blur-sm delay-75"
            title="搜此人特征"
          >
            <Search size={22} strokeWidth={3} />
          </button>
          
          {/* Locate Action Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onLocate?.(id);
            }}
            className="w-12 h-12 rounded-full bg-blue-600/80 hover:bg-blue-500 text-white flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.5)] transition-all scale-0 group-hover:scale-100 backdrop-blur-sm"
            title="地图定位"
          >
            <MapPin size={22} strokeWidth={3} />
          </button>
        </div>
      )}
    </div>
  );
};
