import React from 'react';
import { Button } from '../ui/button';
import { MoreHorizontal } from 'lucide-react';

export const PortalTopBar = () => {
  return (
    <div className="w-full h-20 flex items-center justify-end px-8 relative z-50 pointer-events-none">
      {/* Right Actions - Pointer events auto to allow clicking */}
      <div className="flex items-center gap-4 pointer-events-auto">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-3 p-1.5 rounded-full hover:bg-slate-800/50 transition-colors pr-3 cursor-pointer border border-transparent hover:border-slate-700/50">
             <img 
               src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" 
               alt="User" 
               className="w-10 h-10 rounded-full bg-slate-800 object-cover" 
             />
             <div className="flex flex-col items-start mr-1">
                <span className="text-sm font-medium text-slate-200">张警官</span>
                <span className="text-xs text-slate-500">zhang@police.gov.cn</span>
             </div>
             <MoreHorizontal size={16} className="text-slate-500" />
          </div>
        </div>
      </div>
    </div>
  );
};