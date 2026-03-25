import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Circle, Loader2, Video, Shield, BrainCircuit, Activity, ChevronRight, ChevronDown } from 'lucide-react';
import { cn } from '../ui/utils';

export interface TodoItem {
  id: string;
  text: string;
  status: 'pending' | 'running' | 'completed';
  icon?: React.ReactNode;
  processingText?: string;
}

interface AgentTodoListProps {
  items: TodoItem[];
}

const TypewriterText = ({ text }: { text: string }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    setDisplayedText('');
    let index = 0;
    // Slower typing speed: 30ms per character
    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText((prev) => prev + text.charAt(index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 30);
    
    return () => clearInterval(interval);
  }, [text]);

  return <>{displayedText}<span className="animate-pulse inline-block w-1.5 h-3 bg-cyan-500/50 ml-0.5 align-middle" /></>;
};

export const AgentTodoList = ({ items }: AgentTodoListProps) => {
  const [expandedIds, setExpandedIds] = useState<string[]>([]);
  const prevRunningIdRef = useRef<string | null>(null);

  // Auto-expand logic: Whenever a NEW item starts running, exclusive-expand it.
  useEffect(() => {
    const runningItem = items.find(i => i.status === 'running');
    const runningId = runningItem ? runningItem.id : null;

    if (runningId && runningId !== prevRunningIdRef.current) {
      // A new item has started running. Auto-expand it and collapse others.
      setExpandedIds([runningId]);
    }
    
    prevRunningIdRef.current = runningId;
  }, [items]);

  const toggleExpand = (id: string) => {
    setExpandedIds(prev => 
      prev.includes(id) 
        ? prev.filter(i => i !== id) 
        : [...prev, id]
    );
  };

  return (
    <div className="space-y-2 w-full">
      {items.map((item, index) => {
        const isExpanded = expandedIds.includes(item.id);
        const hasDetails = !!item.processingText;

        return (
          <div key={item.id} className="flex flex-col">
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => hasDetails && toggleExpand(item.id)}
              className={cn(
                "flex items-center gap-3 p-3 rounded-lg border text-sm transition-all duration-300 relative z-10 group select-none",
                hasDetails ? "cursor-pointer" : "cursor-default",
                item.status === 'running' 
                  ? "bg-cyan-500/10 border-cyan-500/30 text-cyan-100 shadow-[0_0_15px_-3px_rgba(6,182,212,0.15)]" 
                  : item.status === 'completed'
                  ? "bg-slate-800/50 border-slate-700/50 text-slate-400 hover:bg-slate-800 hover:border-slate-600"
                  : "bg-slate-900/30 border-slate-800/50 text-slate-500"
              )}
            >
              <div className="shrink-0">
                {item.status === 'running' ? (
                  <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
                ) : item.status === 'completed' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-600" />
                )}
              </div>
              
              <span className={cn(
                "flex-1 font-medium",
                item.status === 'completed' && "line-through decoration-slate-600/50"
              )}>
                {item.text}
              </span>

              {/* Right side icons */}
              <div className="flex items-center gap-2">
                {item.icon && (
                  <div className={cn(
                    "shrink-0 opacity-50 transition-opacity duration-300",
                    item.status === 'running' && "opacity-100 text-cyan-400 animate-pulse"
                  )}>
                    {item.icon}
                  </div>
                )}
                
                {hasDetails && (
                  <div className={cn(
                    "shrink-0 transition-transform duration-300 text-slate-500 group-hover:text-slate-300",
                    isExpanded && "rotate-90",
                    item.status === 'running' && "text-cyan-400"
                  )}>
                    <ChevronRight size={14} />
                  </div>
                )}
              </div>
            </motion.div>
              
            {/* Expandable Processing Detail Panel */}
            <motion.div
              initial={false}
              animate={isExpanded ? "expanded" : "collapsed"}
              variants={{
                expanded: { height: "auto", opacity: 1, marginTop: 8, marginBottom: 4 },
                collapsed: { height: 0, opacity: 0, marginTop: 0, marginBottom: 0 }
              }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              {item.processingText && (
                <div className="relative pl-7 pr-2">
                  {/* Visual Connector Logic */}
                  <div className="absolute left-[23px] -top-3 bottom-0 w-px bg-gradient-to-b from-cyan-500/30 via-cyan-500/10 to-transparent" />
                  <div className="absolute left-[20px] top-[18px] w-[6px] h-px bg-cyan-500/30" />
                  
                  <div className="p-3 bg-slate-900/60 rounded-md border border-cyan-500/20 text-xs text-cyan-100/80 leading-relaxed font-mono shadow-inner relative overflow-hidden min-h-[60px]">
                    <div className="absolute top-0 right-0 p-1.5 opacity-20">
                       <Activity size={40} className="text-cyan-500 rotate-12" />
                    </div>
                    
                    <div className="flex items-center gap-2 mb-2 text-[10px] text-cyan-400 font-bold uppercase tracking-widest relative z-10">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                      System Reasoning
                    </div>
                    <div className="relative z-10 opacity-90">
                      {item.status === 'running' ? (
                        <TypewriterText text={item.processingText} />
                      ) : (
                        item.processingText
                      )}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        );
      })}
    </div>
  );
};
