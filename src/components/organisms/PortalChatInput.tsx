import React, { useState } from 'react';
import { ArrowUp, Sparkles, X } from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from '../ui/utils';

interface PortalChatInputProps {
  activeTag?: string | null;
  onClearTag?: () => void;
}

export const PortalChatInput = ({ activeTag, onClearTag }: PortalChatInputProps) => {
  const [inputValue, setInputValue] = useState("");

  return (
    <div className="w-full bg-slate-900/40 border border-slate-800/60 rounded-3xl p-4 shadow-2xl shadow-black/40 backdrop-blur-sm relative group ring-1 ring-white/5 hover:ring-white/10 transition-all">
      
      {/* Input Area */}
      <div className="relative">
         <div className="absolute left-3 top-3 text-slate-500">
            <Sparkles size={18} />
         </div>
         
         <div className="flex flex-col gap-2 w-full pl-10 pr-14">
            {activeTag && (
              <div className="flex items-start">
                 <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 text-xs font-medium animate-in fade-in zoom-in duration-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                    {activeTag}
                    <button 
                      onClick={onClearTag}
                      className="ml-1 p-0.5 rounded-full hover:bg-cyan-900/50 text-cyan-500 hover:text-cyan-200 transition-colors"
                    >
                      <X size={10} />
                    </button>
                 </span>
              </div>
            )}
            
            <textarea 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={activeTag ? `在"${activeTag}"上下文中提问...` : "提出问题或发送指令..."}
                className="w-full min-h-[40px] max-h-[200px] bg-transparent border-none outline-none resize-none text-slate-200 placeholder:text-slate-500/80 py-1 text-[15px] leading-relaxed scrollbar-none"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    // Handle submit
                  }
                }}
             />
         </div>
         
         {/* Send Button positioned absolutely within input area */}
         <div className="absolute right-0 bottom-2">
            <Button 
              className={cn(
                "h-9 w-9 p-0 rounded-xl transition-all duration-300 shadow-lg",
                inputValue.trim().length > 0 
                  ? "bg-cyan-500 hover:bg-cyan-400 text-white shadow-cyan-500/20" 
                  : "bg-slate-800 text-slate-500 hover:bg-slate-700 hover:text-slate-300"
              )}
            >
               <ArrowUp size={18} strokeWidth={2.5} />
            </Button>
         </div>
      </div>
    </div>
  );
};
