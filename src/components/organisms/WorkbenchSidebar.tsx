import React, { useState } from 'react';
import { cn } from '../ui/utils';

type CategoryId = 'all' | 'productivity' | 'writing' | 'business' | 'finance' | 'marketing' | 'education';

export const WorkbenchSidebar = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [viewMode, setViewMode] = useState<'private' | 'shared'>('private');

  const categories: { id: CategoryId; label: string }[] = [
    { id: 'all', label: '全部助手' },
    { id: 'productivity', label: '生产力工具' },
    { id: 'writing', label: '写作与编辑' },
    { id: 'business', label: '商业分析' },
    { id: 'finance', label: '金融理财' },
    { id: 'marketing', label: '市场营销' },
    { id: 'education', label: '教育培训' },
  ];

  return (
    <div className="w-64 h-full flex flex-col gap-8 shrink-0 py-6 pr-6">
       
       {/* Private/Shared Toggle */}
       <div className="w-full bg-slate-900/50 p-1 rounded-xl border border-slate-800 flex relative">
          <div 
            className={cn(
              "absolute top-1 bottom-1 w-[calc(50%-4px)] bg-slate-700/50 rounded-lg transition-all duration-300",
              viewMode === 'private' ? "left-1 bg-slate-700 shadow-sm" : "left-[50%]"
            )} 
          />
          <button 
            onClick={() => setViewMode('private')}
            className={cn("flex-1 relative z-10 text-sm font-medium py-1.5 text-center transition-colors", viewMode === 'private' ? "text-white" : "text-slate-500 hover:text-slate-300")}
          >
            私有
          </button>
          <button 
             onClick={() => setViewMode('shared')}
             className={cn("flex-1 relative z-10 text-sm font-medium py-1.5 text-center transition-colors", viewMode === 'shared' ? "text-white" : "text-slate-500 hover:text-slate-300")}
          >
            共享
          </button>
       </div>

       {/* Categories */}
       <div className="flex flex-col gap-4">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider px-2">分类</h3>
          <div className="flex flex-col gap-1">
             {categories.map((cat) => (
               <button
                 key={cat.id}
                 onClick={() => setActiveCategory(cat.id)}
                 className={cn(
                   "text-sm font-medium px-3 py-2 rounded-lg text-left transition-all",
                   activeCategory === cat.id 
                     ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" 
                     : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent"
                 )}
               >
                 {cat.label}
               </button>
             ))}
          </div>
       </div>

    </div>
  );
};
