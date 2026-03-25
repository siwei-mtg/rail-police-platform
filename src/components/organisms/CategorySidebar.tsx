import React from 'react';
import { cn } from '../ui/utils';
import { LayoutGrid, Database, CalendarClock, Settings } from 'lucide-react';
import { SidebarShell } from '../molecules/SidebarShell';

interface CategorySidebarProps {
  activeCategory: string;
  onSelect: (category: string) => void;
}

export const CategorySidebar = ({ activeCategory, onSelect }: CategorySidebarProps) => {
  const categories = [
    { id: 'all', label: '全部模块', icon: <LayoutGrid size={18} /> },
    { id: 'scheduling', label: '排班计划制定', icon: <CalendarClock size={18} /> },
    { id: 'basic', label: '基础资源建模', icon: <Database size={18} /> },
    { id: 'system', label: '系统管理', icon: <Settings size={18} /> },
  ];

  return (
    <SidebarShell glass width="w-64" contentClassName="pt-6 pb-4 px-4">
      <div className="mb-6 px-2">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">模块分类</h3>
      </div>

      <div className="flex flex-col gap-1">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onSelect(category.id)}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
              activeCategory === category.id
                ? "bg-cyan-950/30 text-cyan-400 shadow-sm shadow-cyan-900/10 border border-cyan-900/30"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent"
            )}
          >
            <span className={cn(
              "opacity-70 transition-colors",
              activeCategory === category.id ? "text-cyan-400" : "text-slate-500 group-hover:text-slate-300"
            )}>
              {category.icon}
            </span>
            {category.label}
          </button>
        ))}
      </div>
    </SidebarShell>
  );
};
