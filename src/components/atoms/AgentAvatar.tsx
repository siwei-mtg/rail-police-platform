import React from 'react';
import { cn } from '../ui/utils';
import { Bot, User } from 'lucide-react';

interface AgentAvatarProps {
  type: 'agent' | 'user';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  status?: 'online' | 'thinking' | 'idle';
}

export const AgentAvatar = ({ type, size = 'md', className, status }: AgentAvatarProps) => {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
  };

  return (
    <div className={cn(
      "relative flex items-center justify-center rounded-lg border flex-shrink-0",
      type === 'agent' 
        ? "bg-cyan-500/10 border-cyan-500/30 text-cyan-400" 
        : "bg-slate-700/50 border-slate-500/30 text-slate-300",
      sizeClasses[size],
      className
    )}>
      {type === 'agent' ? <Bot size={size === 'sm' ? 14 : 18} /> : <User size={size === 'sm' ? 14 : 18} />}
      
      {status && (
        <span className={cn(
          "absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-[#0f172a]",
          status === 'online' && "bg-emerald-500",
          status === 'thinking' && "bg-cyan-400 animate-pulse",
          status === 'idle' && "bg-slate-500"
        )} />
      )}
    </div>
  );
};
