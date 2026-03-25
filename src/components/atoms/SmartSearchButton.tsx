import React from 'react';
import { Sparkles, X } from 'lucide-react';
import { cn } from '../ui/utils';

interface SmartSearchButtonProps {
  onClick: () => void;
  activeQuery?: string | null;
  onClear?: () => void;
  className?: string;
}

export const SmartSearchButton = ({ 
  onClick, 
  activeQuery, 
  onClear, 
  className 
}: SmartSearchButtonProps) => {
  if (activeQuery) {
    return (
      <button
        onClick={(e) => {
          e.stopPropagation();
          onClear?.();
        }}
        className={cn(
          "flex items-center gap-1.5 px-2 py-1 bg-cyan-950/80 border border-cyan-500/50 text-cyan-300 text-[10px] rounded hover:bg-red-950/50 hover:border-red-500/50 hover:text-red-400 transition-all group",
          className
        )}
        title="清除搜索结果"
      >
        <Sparkles className="w-3 h-3 text-cyan-400 group-hover:text-red-400" />
        <span className="max-w-[100px] truncate">{activeQuery}</span>
        <X className="w-3 h-3 ml-1 opacity-50 group-hover:opacity-100" />
      </button>
    );
  }

  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex items-center gap-1.5 px-2.5 py-1 bg-purple-950/30 border border-purple-500/30 text-purple-300 text-[10px] rounded hover:bg-purple-900/50 transition-colors uppercase font-bold tracking-wider",
        className
      )}
    >
      <Sparkles className="w-3 h-3" />
      智能体检索
    </button>
  );
};
