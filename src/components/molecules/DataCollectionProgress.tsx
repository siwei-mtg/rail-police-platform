import React from 'react';
import { cn } from '../ui/utils';
import { LoadingSpinner } from '../atoms/LoadingSpinner';
import { Database, Wifi, Brain, CheckCircle2 } from 'lucide-react';

export interface CollectionStep {
  id: string;
  label: string;
  icon: React.ElementType;
  status: 'pending' | 'loading' | 'complete';
}

interface DataCollectionProgressProps {
  steps: CollectionStep[];
  currentStep?: number;
  className?: string;
}

export const DataCollectionProgress = ({ steps, currentStep = 0, className }: DataCollectionProgressProps) => {
  return (
    <div className={cn("space-y-3", className)}>
      {steps.map((step, index) => {
        const Icon = step.icon;
        const isActive = index === currentStep;
        const isComplete = step.status === 'complete';
        const isPending = step.status === 'pending';

        return (
          <div 
            key={step.id}
            className={cn(
              "flex items-center gap-3 p-3 rounded border transition-all duration-300",
              isActive && "border-cyan-500/50 bg-cyan-500/10",
              isComplete && "border-green-500/50 bg-green-500/10",
              isPending && "border-slate-700/50 bg-slate-900/30"
            )}
          >
            {/* Icon */}
            <div className={cn(
              "w-8 h-8 rounded flex items-center justify-center flex-shrink-0",
              isActive && "bg-cyan-500/20 text-cyan-400",
              isComplete && "bg-green-500/20 text-green-400",
              isPending && "bg-slate-700/20 text-slate-500"
            )}>
              {isActive ? (
                <LoadingSpinner size="sm" />
              ) : isComplete ? (
                <CheckCircle2 size={18} />
              ) : (
                <Icon size={18} />
              )}
            </div>

            {/* Label */}
            <div className="flex-1">
              <div className={cn(
                "text-sm font-mono transition-colors",
                isActive && "text-cyan-300 font-semibold",
                isComplete && "text-green-300",
                isPending && "text-slate-500"
              )}>
                {step.label}
              </div>
            </div>

            {/* Status Badge */}
            {isActive && (
              <div className="text-xs font-mono text-cyan-400 animate-pulse">
                处理中...
              </div>
            )}
            {isComplete && (
              <div className="text-xs font-mono text-green-400">
                ✓ 完成
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
