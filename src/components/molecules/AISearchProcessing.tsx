import React, { useState, useEffect } from 'react';
import { cn } from '../ui/utils';
import { Brain, Database, Search, Cpu, CheckCircle2 } from 'lucide-react';
import { LoadingSpinner } from '../atoms/LoadingSpinner';

const STEPS = [
  { id: 'query', label: '语义语义解析', icon: Search },
  { id: 'db', label: '全量特征比对', icon: Database },
  { id: 'ai', label: '智能目标锁定', icon: Brain },
  { id: 'render', label: '画面实时回传', icon: Cpu },
];

export const AISearchProcessing = ({ className }: { className?: string }) => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep(prev => (prev < STEPS.length ? prev + 1 : prev));
    }, 800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={cn("p-4 bg-cyan-950/20 rounded-lg border border-cyan-500/30 animate-in fade-in zoom-in duration-300", className)}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
        <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest font-mono">
          智能体深度检索中...
        </h4>
      </div>

      <div className="space-y-3">
        {STEPS.map((step, index) => {
          const Icon = step.icon;
          const isActive = index === currentStep;
          const isComplete = index < currentStep;
          const isPending = index > currentStep;

          return (
            <div 
              key={step.id}
              className={cn(
                "flex items-center gap-3 p-2.5 rounded border transition-all duration-300",
                isActive && "border-cyan-500/50 bg-cyan-500/10 shadow-[0_0_10px_rgba(34,211,238,0.1)]",
                isComplete && "border-emerald-500/30 bg-emerald-500/5",
                isPending && "border-slate-800 bg-slate-900/50 opacity-40"
              )}
            >
              <div className={cn(
                "w-7 h-7 rounded flex items-center justify-center flex-shrink-0 transition-colors",
                isActive && "bg-cyan-500/20 text-cyan-400",
                isComplete && "bg-emerald-500/20 text-emerald-400",
                isPending && "bg-slate-800 text-slate-600"
              )}>
                {isActive ? (
                  <LoadingSpinner size="sm" />
                ) : isComplete ? (
                  <CheckCircle2 size={14} />
                ) : (
                  <Icon size={14} />
                )}
              </div>

              <div className="flex-1">
                <div className={cn(
                  "text-[10px] font-mono transition-colors tracking-tighter",
                  isActive && "text-cyan-300 font-bold",
                  isComplete && "text-emerald-400/80",
                  isPending && "text-slate-600"
                )}>
                  {step.label}
                </div>
              </div>

              {isActive && (
                <div className="text-[9px] font-mono text-cyan-400/80 animate-pulse">
                  SCANNING
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Progress Bar */}
      <div className="mt-4 pt-4 border-t border-white/5">
         <div className="flex justify-between text-[8px] font-mono text-slate-500 mb-1">
            <span>DATA FUSION</span>
            <span>{Math.min(Math.round((currentStep / STEPS.length) * 100), 100)}%</span>
         </div>
         <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
            <div 
                className="h-full bg-cyan-500 transition-all duration-500 ease-out shadow-[0_0_8px_rgba(34,211,238,0.5)]"
                style={{ width: `${(currentStep / STEPS.length) * 100}%` }}
            />
         </div>
      </div>
    </div>
  );
};
