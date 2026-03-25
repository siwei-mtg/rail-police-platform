import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MonitorPlay, Pause, Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../ui/utils';
import { SurveillanceFeedItem, SurveillanceFeedProps } from '../molecules/SurveillanceFeedItem';

interface HorizontalSurveillanceWallProps {
  data: SurveillanceFeedProps[];
  className?: string;
  autoPlayInterval?: number;
}

export const HorizontalSurveillanceWall = ({ data, className, autoPlayInterval = 3000 }: HorizontalSurveillanceWallProps) => {
  const [startIndex, setStartIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const ITEMS_PER_VIEW = 3; // Number of items visible at once

  // Reset start index when data changes
  useEffect(() => {
    setStartIndex(0);
  }, [data]);

  // Auto-cycle logic
  useEffect(() => {
    if (!isPlaying || data.length <= ITEMS_PER_VIEW) return;
    
    const timer = setInterval(() => {
        setStartIndex((prev) => {
            const next = prev + 1;
            return next >= data.length ? 0 : next;
        });
    }, autoPlayInterval);
    
    return () => clearInterval(timer);
  }, [isPlaying, data.length, autoPlayInterval]);

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % data.length);
    setIsPlaying(false);
  };

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + data.length) % data.length);
    setIsPlaying(false);
  };

  // Calculate visible items with wrap-around
  const visibleItems = [];
  if (data.length > 0) {
      for (let i = 0; i < Math.min(ITEMS_PER_VIEW, data.length); i++) {
          const index = (startIndex + i) % data.length;
          visibleItems.push({ ...data[index], key: `${data[index].id}-${index}` }); // Unique key for animation
      }
  }

  return (
    <div className={cn("w-full flex flex-col gap-3", className)}>
        {/* Header Controls */}
        <div className="flex justify-between items-center px-4 py-2 bg-slate-900/50 rounded-xl border border-slate-800 backdrop-blur-sm shadow-sm">
            <div className="flex items-center gap-2 text-cyan-400">
                <MonitorPlay size={16} className={isPlaying ? "animate-pulse" : ""} />
                <span className="text-xs font-bold tracking-wider uppercase">重点区域监控智能轮巡</span>
            </div>
            
            <div className="flex items-center gap-3">
                 <div className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
                    <span className="text-slate-300 w-3 text-right">{startIndex + 1}</span>
                    <span className="text-slate-600">/</span>
                    <span className="w-3">{data.length}</span>
                </div>
                
                <div className="flex items-center gap-1 bg-slate-800/50 rounded-lg p-0.5 border border-slate-700/50">
                    <button 
                        onClick={handlePrev}
                        className="p-1.5 rounded hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
                    >
                        <ChevronLeft size={12} />
                    </button>
                    <button 
                        onClick={() => setIsPlaying(!isPlaying)}
                        className={cn(
                            "p-1.5 rounded transition-colors",
                            isPlaying ? "text-cyan-400 bg-cyan-950/30" : "text-slate-400 hover:text-white"
                        )}
                        title={isPlaying ? "暂停轮巡" : "开始轮巡"}
                    >
                        {isPlaying ? <Pause size={12} /> : <Play size={12} />}
                    </button>
                    <button 
                        onClick={handleNext}
                        className="p-1.5 rounded hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
                    >
                        <ChevronRight size={12} />
                    </button>
                </div>
            </div>
        </div>

        {/* Video Container (Horizontal) */}
        <div className="relative w-full overflow-hidden min-h-[180px]">
            <div className="flex gap-4 w-full">
                <AnimatePresence mode="popLayout" initial={false}>
                    {visibleItems.map(({ key, ...item }) => (
                        <motion.div
                            key={key} // Use constructed unique key
                            layout
                            initial={{ opacity: 0, scale: 0.9, x: 50 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.9, x: -50, transition: { duration: 0.2 } }}
                            transition={{ duration: 0.4, ease: "circOut" }}
                            className="flex-1 min-w-[280px]" // Make items flexible but with min width
                        >
                            <SurveillanceFeedItem 
                                {...item} 
                                className="shadow-lg shadow-black/40 h-full aspect-video" 
                            />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
            
            {/* Gradient Masks */}
            <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#020617] to-transparent pointer-events-none z-10" />
            <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#020617] to-transparent pointer-events-none z-10" />
        </div>

        {/* Status Bar */}
        <div className="h-0.5 w-full bg-slate-800 rounded-full overflow-hidden shrink-0 mt-1">
             {isPlaying && data.length > ITEMS_PER_VIEW && (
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
