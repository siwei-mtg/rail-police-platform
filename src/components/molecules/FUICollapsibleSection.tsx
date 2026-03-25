import React, { useState, useEffect } from 'react';
import { cn } from '../ui/utils';
import { ChevronRight, ChevronDown } from 'lucide-react';

interface FUICollapsibleSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  isOpen?: boolean;
  onToggle?: (isOpen: boolean) => void;
  className?: string;
}

export const FUICollapsibleSection = ({ 
  title, 
  children, 
  defaultOpen = false, 
  isOpen: controlledOpen,
  onToggle,
  className 
}: FUICollapsibleSectionProps) => {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);

  const isExpanded = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const handleClick = () => {
    const newState = !isExpanded;
    if (controlledOpen === undefined) {
      setInternalOpen(newState);
    }
    onToggle?.(newState);
  };

  return (
    <div className={cn("border-b border-[#2a3b4c]", className)}>
      <button
        onClick={handleClick}
        className={cn(
          "w-full flex items-center gap-2 p-2 text-xs font-bold uppercase tracking-wide text-left transition-colors",
          isExpanded ? "bg-[#1e293b]/50 text-cyan-400" : "hover:bg-[#1e293b]/30 text-slate-400"
        )}
      >
        {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        {title}
      </button>
      
      {isExpanded && (
        <div className="p-3 bg-[#0f172a]/30 text-slate-300 text-sm animate-in slide-in-from-top-2 duration-200">
          {children}
        </div>
      )}
    </div>
  );
};
