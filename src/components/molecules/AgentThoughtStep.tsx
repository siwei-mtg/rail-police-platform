import React from 'react';
import { cn } from '../ui/utils';
import { CheckCircle2, Circle, Loader2 } from 'lucide-react';

export interface ThoughtStep {
  id: string;
  label: string;
  status: 'pending' | 'running' | 'completed';
}

interface AgentThoughtStepProps {
  step: ThoughtStep;
  className?: string;
}

export const AgentThoughtStep = ({ step, className }: AgentThoughtStepProps) => {
  return (
    <div className={cn(
      "flex items-center gap-2.5 py-1.5 transition-all duration-300",
      step.status === 'pending' && "opacity-40 grayscale",
      className
    )}>
      <div className="flex-shrink-0">
        {step.status === 'completed' ? (
          <CheckCircle2 size={14} className="text-emerald-500" />
        ) : step.status === 'running' ? (
          <Loader2 size={14} className="text-cyan-400 animate-spin" />
        ) : (
          <Circle size={14} className="text-slate-600" />
        )}
      </div>
      <span className={cn(
        "text-xs font-mono tracking-tight",
        step.status === 'completed' && "text-slate-400",
        step.status === 'running' && "text-cyan-300 font-bold",
        step.status === 'pending' && "text-slate-600"
      )}>
        {step.label}
      </span>
    </div>
  );
};
