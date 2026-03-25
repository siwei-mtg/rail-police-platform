import React from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { cn } from '../ui/utils';

interface ResourceTreeNodeProps {
  label: string;
  level?: number;
  children?: React.ReactNode;
  isOpen?: boolean;
  onToggle?: () => void;
  onSelect?: () => void;
  icon?: React.ElementType;
  isActive?: boolean;
  matchCount?: number;
}

export const ResourceTreeNode: React.FC<ResourceTreeNodeProps> = ({ 
  label, 
  level = 0, 
  children, 
  isOpen, 
  onToggle, 
  onSelect,
  icon: Icon,
  isActive,
  matchCount
}) => {
  return (
    <div>
      <div 
        className={cn(
          "flex items-center gap-2 py-1.5 px-2 hover:bg-slate-800/50 cursor-pointer text-sm select-none transition-colors",
          isActive && "bg-slate-800 text-cyan-400 font-medium border-r-2 border-cyan-400"
        )}
        style={{ paddingLeft: `${level * 12 + 8}px` }}
        onClick={onSelect}
      >
        <span 
          className="opacity-70 hover:opacity-100 hover:text-cyan-400 transition-colors p-0.5"
          onClick={(e) => {
            if (children && onToggle) {
              e.stopPropagation();
              onToggle();
            }
          }}
        >
          {children ? (
            isOpen ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />
          ) : <span className="w-3 inline-block" />}
        </span>
        
        {Icon && <Icon className={cn("w-3.5 h-3.5 opacity-70", isActive && "opacity-100 text-cyan-400")} />}
        <span className="truncate flex-1">{label}</span>
        {matchCount !== undefined && matchCount > 0 && (
          <span className="text-[10px] text-slate-500 bg-slate-900/50 px-1.5 rounded-full">{matchCount}</span>
        )}
      </div>
      {isOpen && children && (
        <div className="border-l border-white/5 ml-3">
          {children}
        </div>
      )}
    </div>
  );
};
