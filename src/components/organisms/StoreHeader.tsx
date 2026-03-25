import React from 'react';
import { Search, Plus, Bell, User } from 'lucide-react';
import { Button } from '../ui/button';

export const StoreHeader = () => {
  return (
    <div className="w-full h-20 border-b border-slate-800 bg-[#020617]/50 backdrop-blur-sm flex items-center justify-between px-8 shrink-0">
      <h1 className="text-2xl font-display font-semibold text-white tracking-tight">智能体超市</h1>
      
      <div className="flex items-center gap-4">
        {/* Search Bar */}
        <div className="relative group">
           <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
           <input 
             type="text" 
             placeholder="搜索智能体..." 
             className="w-64 h-10 bg-slate-900/50 border border-slate-700 rounded-lg pl-10 pr-4 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
           />
        </div>

        <div className="h-6 w-[1px] bg-slate-800 mx-2" />

        {/* Actions */}
        <div className="flex items-center gap-2">
           <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white hover:bg-slate-800">
             <Bell size={20} />
           </Button>
           <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white hover:bg-slate-800">
             <User size={20} />
           </Button>
        </div>

        <Button className="bg-cyan-600 hover:bg-cyan-500 text-white gap-2 pl-3 pr-4 shadow-lg shadow-cyan-900/20">
           <Plus size={18} />
           <span className="font-medium">创建智能体</span>
        </Button>
      </div>
    </div>
  );
};
