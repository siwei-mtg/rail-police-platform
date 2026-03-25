import React from 'react';
import { cn } from '../ui/utils';
import { motion } from 'motion/react';
import { Bot, User } from 'lucide-react';

interface MessageBubbleProps {
  content: string;
  isUser: boolean;
  className?: string;
}

import { MessageActionBar } from './MessageActionBar';

export const MessageBubble = ({ content, isUser, className, showActions = true }: MessageBubbleProps & { showActions?: boolean }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={cn(
        "flex w-full gap-5 max-w-4xl mx-auto group",
        isUser ? "justify-end" : "justify-start",
        className
      )}
    >
      {!isUser && (
        <div className="w-10 h-10 rounded-full bg-cyan-950/50 border border-cyan-500/30 flex items-center justify-center shrink-0 mt-1">
          <Bot size={20} className="text-cyan-400" />
        </div>
      )}

      <div className={cn("flex flex-col max-w-[85%]", isUser ? "items-end" : "items-start")}>
        <div className={cn(
          "px-6 py-4 rounded-2xl text-lg leading-relaxed shadow-md break-words whitespace-pre-wrap",
          isUser 
            ? "bg-slate-800 text-slate-100 rounded-tr-sm border border-slate-700" 
            : "bg-slate-900/60 text-slate-200 rounded-tl-sm border border-slate-800 backdrop-blur-sm"
        )}>
          {content}
        </div>
        {!isUser && showActions && <MessageActionBar className="ml-1 mt-1" />}
      </div>

      {isUser && (
        <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 mt-1">
          <User size={20} className="text-slate-400" />
        </div>
      )}
    </motion.div>
  );
};