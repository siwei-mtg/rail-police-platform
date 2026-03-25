import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../ui/utils';
import { AgentReasoningBlock } from './AgentReasoningBlock';
import { AgentTodoList, TodoItem } from './AgentTodoList';

// Input format for the component (template for the process)
export interface ThinkingStepTemplate {
  id: string;
  text: string;
  detail?: string; // System Reasoning detail
}

interface ThinkingProcessProps {
  reasoning: string;
  steps: ThinkingStepTemplate[];
  onComplete?: () => void;
  className?: string;
}

export const ThinkingProcess = ({ reasoning, steps, onComplete, className }: ThinkingProcessProps) => {
  const [isReasoningFinished, setIsReasoningFinished] = useState(false);
  const [todoItems, setTodoItems] = useState<TodoItem[]>(
    steps.map(s => ({
      id: s.id,
      text: s.text,
      status: 'pending',
      processingText: s.detail
    }))
  );
  
  // Simulation State Machine
  useEffect(() => {
    let mounted = true;
    let stepTimeouts: NodeJS.Timeout[] = [];

    // 1. Simulate Reasoning Phase
    // Estimate typing duration: 50ms per char + buffer
    const reasoningDuration = reasoning.length * 50 + 800; 

    const reasoningTimeout = setTimeout(() => {
      if (!mounted) return;
      setIsReasoningFinished(true);

      // 2. Start Execution Plan Phase
      let currentDelay = 500; // Small pause after reasoning

      steps.forEach((step, index) => {
        // Schedule Start of Step
        const startTimeout = setTimeout(() => {
          if (!mounted) return;
          setTodoItems(prev => prev.map(item => 
            item.id === step.id ? { ...item, status: 'running' } : item
          ));
        }, currentDelay);
        stepTimeouts.push(startTimeout);

        // Determine step duration
        // If it has details, give it more time to "read"
        const stepDuration = step.detail ? 2500 : 1200; 
        currentDelay += stepDuration;

        // Schedule Completion of Step
        const completeTimeout = setTimeout(() => {
          if (!mounted) return;
          setTodoItems(prev => prev.map(item => 
            item.id === step.id ? { ...item, status: 'completed' } : item
          ));

          // If this is the last step, trigger onComplete
          if (index === steps.length - 1) {
            setTimeout(() => {
                if (mounted) onComplete?.();
            }, 500);
          }
        }, currentDelay);
        stepTimeouts.push(completeTimeout);
        
        // Add small gap between steps
        currentDelay += 300; 
      });

    }, reasoningDuration);
    stepTimeouts.push(reasoningTimeout);

    return () => {
      mounted = false;
      stepTimeouts.forEach(clearTimeout);
    };
  }, [reasoning, steps, onComplete]);

  return (
    <div className={cn("flex flex-col gap-4 w-full max-w-lg py-2", className)}>
      {/* 1. Reasoning Block */}
      <AgentReasoningBlock 
        content={reasoning} 
        isFinished={isReasoningFinished} 
      />

      {/* 2. Execution Plan - Only appears after reasoning is finished */}
      <AnimatePresence>
        {isReasoningFinished && (
          <motion.div 
            initial={{ opacity: 0, height: 0, y: 10 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="space-y-2 overflow-hidden"
          >
             <div className="flex items-center gap-2 px-1 pt-2">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-500/50" />
                <span className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">Execution Plan</span>
             </div>
             <AgentTodoList items={todoItems} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};