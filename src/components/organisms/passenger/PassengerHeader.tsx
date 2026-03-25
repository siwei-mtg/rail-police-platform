import React from 'react';
import { Search, ShieldAlert, Download, Siren } from 'lucide-react';
import { Button } from '../../ui/button';
import { cn } from '../../ui/utils';

export const PassengerHeader = () => {
  return (
    <div className="h-16 border-b border-slate-800 bg-[#0f172a]/95 flex items-center justify-between px-6 shrink-0 z-20">
      {/* Left: Search */}
      <div className="flex items-center gap-4 flex-1">
        <h1 className="text-xl font-bold text-slate-100 tracking-tight flex items-center gap-2">
          <span className="text-cyan-500">乘客档案</span>
          <span className="text-xs font-normal text-slate-500 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">MVP v1.0</span>
        </h1>
        <div className="h-6 w-px bg-slate-700 mx-2" />
        <div className="relative w-96 group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-500 group-focus-within:text-cyan-500 transition-colors" />
            </div>
            <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-slate-700 rounded-md leading-5 bg-slate-900/50 text-slate-300 placeholder-slate-500 focus:outline-none focus:bg-slate-900 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 sm:text-sm transition-all"
                placeholder="输入人脸 / 票卡号 / 身份证 / 手机号 组合检索..."
            />
        </div>
      </div>

      {/* Right: Actions & Status */}
      <div className="flex items-center gap-4">
        <Button variant="outline" className="gap-2 border-slate-700 text-slate-300 hover:bg-slate-800">
            <Download size={14} />
            导出研判报告
        </Button>
      </div>
    </div>
  );
};
