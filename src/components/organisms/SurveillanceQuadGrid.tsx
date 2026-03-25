import React from 'react';
import { motion } from 'motion/react';
import { Grid, Activity } from 'lucide-react';
import { cn } from '../ui/utils';
import { SurveillanceFeedItem, SurveillanceFeedProps } from '../molecules/SurveillanceFeedItem';

interface SurveillanceQuadGridProps {
  data: SurveillanceFeedProps[];
  className?: string;
  title?: string;
}

export const SurveillanceQuadGrid = ({ 
  data, 
  className,
  title = "关联监控搜索结果"
}: SurveillanceQuadGridProps) => {
  // Ensure we only show 4 items max
  const displayItems = data.slice(0, 4);

  return (
    <div className={cn("w-full flex flex-col gap-3", className)}>
      {/* Header */}
      <div className="flex justify-between items-center px-4 py-2 bg-slate-900/50 rounded-xl border border-slate-800 backdrop-blur-sm shadow-sm">
        <div className="flex items-center gap-2 text-cyan-400">
          <Grid size={16} />
          <span className="text-xs font-bold tracking-wider uppercase">{title}</span>
        </div>
        
        <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono">
          <Activity size={12} className="animate-pulse text-emerald-500" />
          <span>LIVE FEEDS CONNECTED</span>
        </div>
      </div>

      {/* 2x2 Grid */}
      <div className="grid grid-cols-2 gap-3 w-full">
        {displayItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
          >
            <SurveillanceFeedItem 
              {...item} 
              className="shadow-lg shadow-black/40 aspect-video w-full" 
            />
          </motion.div>
        ))}
        
        {/* Fillers if less than 4 items */}
        {Array.from({ length: 4 - displayItems.length }).map((_, i) => (
           <div key={`empty-${i}`} className="aspect-video w-full bg-slate-900/30 rounded-lg border border-slate-800/50 flex items-center justify-center">
              <span className="text-slate-700 text-xs">NO SIGNAL</span>
           </div>
        ))}
      </div>
    </div>
  );
};
