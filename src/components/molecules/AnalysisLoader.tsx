import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '../ui/utils';

interface AnalysisLoaderProps {
  stages: string[];
  duration?: number; // Total duration in ms
  className?: string;
  onComplete?: () => void;
}

export const AnalysisLoader = ({ stages, duration = 3000, className, onComplete }: AnalysisLoaderProps) => {
  const [progress, setProgress] = useState(0);
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const intervalTime = 30; // Update every 30ms for smooth animation

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / duration) * 100, 100);
      
      setProgress(newProgress);

      // Calculate stage based on progress
      const currentStage = Math.min(
        Math.floor((newProgress / 100) * stages.length),
        stages.length - 1
      );
      setStageIndex(currentStage);

      if (newProgress >= 100) {
        clearInterval(timer);
        if (onComplete) {
            // Slight delay before unmounting visually if needed, but usually parent handles it
            setTimeout(onComplete, 200);
        }
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [duration, stages]); // Removed onComplete from dependency to avoid loop if passed inline without useCallback

  return (
    <div className={cn(
      "flex flex-col items-center justify-center p-8 space-y-4 h-full min-h-[300px] animate-in fade-in duration-500", 
      className
    )}>
       <div className="relative">
          <Loader2 className="w-12 h-12 text-cyan-500 animate-spin opacity-80" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-4 h-4 bg-cyan-200 rounded-full animate-pulse shadow-[0_0_15px_rgba(6,182,212,0.8)]" />
          </div>
       </div>

       <div className="text-center space-y-2 w-full max-w-[200px]">
          <div className="h-5 overflow-hidden">
             <div key={stageIndex} className="text-sm font-bold text-cyan-400 animate-in slide-in-from-bottom-2 duration-300 tracking-widest uppercase">
                {stages[stageIndex]}...
             </div>
          </div>
          
          <div className="w-full h-1 bg-cyan-950/50 rounded-full overflow-hidden border border-cyan-900/30">
              <div 
                  className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.6)] transition-all duration-75 ease-linear" 
                  style={{ width: `${progress}%` }} 
              />
          </div>
          
          <div className="flex justify-between text-[10px] text-cyan-700 font-mono">
              <span>SYSTEM_PROCESS</span>
              <span>{Math.round(progress)}%</span>
          </div>
       </div>
    </div>
  );
};
