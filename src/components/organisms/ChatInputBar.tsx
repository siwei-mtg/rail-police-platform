import React, { useRef, useEffect } from 'react';
import { ArrowUp, Sparkles, X, Loader2 } from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from '../ui/utils';
import { motion, AnimatePresence } from 'motion/react';

interface ChatInputBarProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onSend: () => void;
  isLoading?: boolean;
  activeTag?: string | null;
  onClearTag?: () => void;
  className?: string;
}

export const ChatInputBar = ({ 
  value, 
  onChange, 
  onSend, 
  isLoading = false,
  activeTag, 
  onClearTag,
  className
}: ChatInputBarProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 200) + 'px';
    }
  }, [value]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <motion.div 
       layoutId="chat-input-container"
       className={cn(
        "w-full max-w-4xl mx-auto bg-slate-900/80 border border-slate-800/60 rounded-[32px] p-3 pr-3 shadow-2xl shadow-black/40 backdrop-blur-xl relative group ring-1 ring-white/5 hover:ring-white/10 transition-all",
        className
       )}
    >
      
      {/* Input Area */}
      <div className="relative flex items-end gap-3 pl-5">
         
         <div className="py-3 text-cyan-500 shrink-0">
            <Sparkles size={24} className={isLoading ? "animate-pulse" : ""} />
         </div>
         
         <div className="flex flex-col gap-1 w-full py-4">
            <AnimatePresence>
                {activeTag && (
                <motion.div 
                    initial={{ opacity: 0, y: 5, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                    exit={{ opacity: 0, y: 0, height: 0 }}
                    className="flex items-start overflow-hidden mb-1.5"
                >
                    <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 text-xs font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                        {activeTag}
                        <button 
                        onClick={onClearTag}
                        className="ml-1 p-0.5 rounded-full hover:bg-cyan-900/50 text-cyan-500 hover:text-cyan-200 transition-colors"
                        >
                        <X size={12} />
                        </button>
                    </span>
                </motion.div>
                )}
            </AnimatePresence>
            
            <textarea 
                ref={textareaRef}
                value={value}
                onChange={onChange}
                onKeyDown={handleKeyDown}
                placeholder={activeTag ? `在"${activeTag}"模式下提问...` : "提出问题或发送指令..."}
                className="w-full min-h-[56px] max-h-[260px] bg-transparent border-none outline-none resize-none text-slate-200 placeholder:text-slate-500 py-1 text-lg leading-relaxed scrollbar-thin scrollbar-thumb-slate-700 font-medium"
                rows={1}
             />
         </div>
         
         {/* Send Button */}
         <div className="pb-1.5">
            <Button 
              onClick={onSend}
              disabled={isLoading || (!value.trim() && !isLoading)}
              className={cn(
                "h-12 w-12 p-0 rounded-full transition-all duration-300 shadow-lg flex items-center justify-center shrink-0",
                value.trim().length > 0 || isLoading
                  ? "bg-cyan-500 hover:bg-cyan-400 text-white shadow-cyan-500/20" 
                  : "bg-slate-800 text-slate-500 hover:bg-slate-700 hover:text-slate-300"
              )}
            >
               {isLoading ? (
                   <Loader2 size={22} className="animate-spin" />
               ) : (
                   <ArrowUp size={24} strokeWidth={2.5} />
               )}
            </Button>
         </div>
      </div>
    </motion.div>
  );
};