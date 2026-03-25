import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MonitorPlay, Pause, Play, RefreshCcw } from 'lucide-react';
import { cn } from '../ui/utils';
import { SurveillanceFeedItem, SurveillanceFeedProps } from '../molecules/SurveillanceFeedItem';

interface SurveillanceWallProps {
  data: SurveillanceFeedProps[];
  className?: string;
  autoPlayInterval?: number;
}

export const SurveillanceWall = ({ data, className, autoPlayInterval = 3000 }: SurveillanceWallProps) => {
  const [startIndex, setStartIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const ITEMS_PER_PAGE = 4;

  // Reset start index when data changes
  useEffect(() => {
    setStartIndex(0);
  }, [data]);

  // Auto-cycle logic
  useEffect(() => {
    if (!isPlaying || data.length <= ITEMS_PER_PAGE) return;
    
    const timer = setInterval(() => {
        setStartIndex((prev) => {
            const next = prev + 1;
            return next >= data.length ? 0 : next;
        });
    }, autoPlayInterval);
    
    return () => clearInterval(timer);
  }, [isPlaying, data.length, autoPlayInterval]);

  // Calculate visible items with wrap-around
  const visibleItems = [];
  if (data.length > 0) {
      for (let i = 0; i < Math.min(ITEMS_PER_PAGE, data.length); i++) {
          const index = (startIndex + i) % data.length;
          // We need a key that allows Framer Motion to track the item position
          // If we use item.id, it works for shifting. 
          // But when an item wraps from top to bottom (A leaves top, A appears at bottom),
          // Framer might get confused if we reuse the key immediately in the same list.
          // However, for a simple sliding window, A leaves and later A returns. 
          // If A is not in the DOM, it's fine.
          
          // Special case: if total items < ITEMS_PER_PAGE, we don't wrap, we just show all.
          // But the loop above uses min(ITEMS, length), so it's safe.
          
          visibleItems.push(data[index]);
      }
  }

  return (
    <div className={cn("flex flex-col h-full gap-3", className)}>
        {/* Header Controls */}
        <div className="flex justify-between items-center px-3 py-2 bg-slate-900/50 rounded border border-slate-800 backdrop-blur-sm shadow-sm">
            <div className="flex items-center gap-2 text-cyan-400">
                <MonitorPlay size={14} className={isPlaying ? "animate-pulse" : ""} />
                <span className="text-[10px] font-bold tracking-wider uppercase">智能轮巡阵列</span>
            </div>
            
            <div className="flex items-center gap-3">
                 <div className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
                    <span className="text-slate-300 w-3 text-right">{startIndex + 1}</span>
                    <span className="text-slate-600">/</span>
                    <span className="w-3">{data.length}</span>
                </div>
                
                {data.length > ITEMS_PER_PAGE && (
                    <button 
                        onClick={() => setIsPlaying(!isPlaying)}
                        className={cn(
                            "p-1.5 rounded hover:bg-slate-800 transition-colors border border-transparent",
                            isPlaying ? "text-cyan-400 border-cyan-900/30 bg-cyan-950/20" : "text-slate-500 hover:text-slate-300"
                        )}
                        title={isPlaying ? "暂停轮巡" : "开始轮巡"}
                    >
                        {isPlaying ? <Pause size={12} /> : <Play size={12} />}
                    </button>
                )}
            </div>
        </div>

        {/* Video Container */}
        <div className="flex-1 relative overflow-hidden flex flex-col gap-3 mask-gradient-bottom">
            <AnimatePresence mode="popLayout" initial={false}>
                {visibleItems.map((item) => (
                    <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: -20, transition: { duration: 0.2 } }}
                        transition={{ duration: 0.4, ease: "circOut" }}
                        className="flex-shrink-0"
                    >
                        <SurveillanceFeedItem {...item} className="shadow-lg shadow-black/40" />
                    </motion.div>
                ))}
            </AnimatePresence>
            
            {/* Empty State */}
            {data.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-2">
                    <RefreshCcw size={24} className="opacity-20" />
                    <span className="text-xs">无监控信号</span>
                </div>
            )}
        </div>

        {/* Status Bar / Progress Indicator */}
        <div className="h-0.5 bg-slate-800 rounded-full overflow-hidden shrink-0 mt-1">
             {isPlaying && data.length > ITEMS_PER_PAGE && (
                 <motion.div 
                    className="h-full bg-cyan-500 shadow-[0_0_10px_#06b6d4]"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ 
                        duration: autoPlayInterval / 1000, 
                        ease: "linear", 
                        repeat: Infinity,
                    }}
                 />
             )}
        </div>
    </div>
  );
};
