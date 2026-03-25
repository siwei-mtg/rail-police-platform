import React from 'react';
import { cn } from '../ui/utils';

export interface Person {
  id: string;
  name: string;
  role: string;
  avatar: string;
  type: 'essential' | 'non-essential' | 'security';
}

interface PersonnelListProps {
  personnel: Person[];
  className?: string;
}

export const PersonnelList = ({ personnel, className }: PersonnelListProps) => {
  const [filter, setFilter] = React.useState<'all' | 'essential' | 'security'>('all');

  const filtered = personnel.filter(p => {
    if (filter === 'all') return true;
    if (filter === 'security') return p.type === 'security';
    return p.type === 'essential';
  });

  return (
    <div className={cn("flex flex-col", className)}>
      {/* Tabs */}
      <div className="flex border-b border-[#2a3b4c] bg-[#0b1015]/50">
        {[
          { id: 'all', label: '全部人员' },
          { id: 'essential', label: '核心人员' },
          { id: 'security', label: '安保力量' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id as any)}
            className={cn(
              "px-3 py-2 text-[10px] font-bold uppercase tracking-wider transition-colors border-b-2",
              filter === tab.id 
                ? "border-cyan-500 text-cyan-400 bg-cyan-950/20" 
                : "border-transparent text-slate-500 hover:text-slate-300 hover:bg-slate-800/30"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="flex-1 max-h-[250px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
        {filtered.map((person) => (
          <div key={person.id} className="flex items-center gap-3 p-3 border-b border-[#1e293b] hover:bg-[#1e293b]/50 transition-colors cursor-pointer group">
            <div className="w-8 h-8 rounded bg-slate-800 overflow-hidden border border-slate-700 group-hover:border-cyan-500/50 transition-colors">
              <img src={person.avatar} alt={person.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-bold text-slate-200 group-hover:text-cyan-400 transition-colors truncate">
                {person.name}
              </div>
              <div className="text-[10px] text-slate-500 truncate font-mono">
                {person.role}
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
            <div className="p-4 text-center text-xs text-slate-600 italic">
                该分类下无相关人员
            </div>
        )}
      </div>
    </div>
  );
};
