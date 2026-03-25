import React from 'react';
import { X, Building2, MapPin, Activity, Users } from 'lucide-react';
import { cn } from '../ui/utils';

interface ObjectProfileHeaderProps {
  title: string;
  category: string;
  onClose: () => void;
  className?: string;
}

export const ObjectProfileHeader = ({ title, category, onClose, className }: ObjectProfileHeaderProps) => {
  return (
    <div className={cn("flex items-start justify-between p-4 border-b border-[#2a3b4c] bg-[#0f172a]/80", className)}>
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400">
          <Building2 size={20} />
        </div>
        <div>
          <h2 className="text-base font-bold text-white uppercase tracking-wide">{title}</h2>
          <div className="text-xs text-slate-400 font-mono mt-0.5">{category}</div>
        </div>
      </div>
      <button 
        onClick={onClose}
        className="text-slate-500 hover:text-white transition-colors p-1"
      >
        <X size={16} />
      </button>
    </div>
  );
};
