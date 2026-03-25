import React from 'react';
import { Network } from 'lucide-react';
import { SystemMapCanvas } from '../organisms/system-map/SystemMapCanvas';

export const SystemMapPage = () => {
  return (
    <div className="flex flex-col h-full w-full bg-[#020617] overflow-hidden">
      {/* Page Header */}
      <div className="flex-shrink-0 border-b border-slate-800/50 bg-slate-900/30 px-6 py-4 z-20 relative">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
            <Network size={20} className="text-cyan-400" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-slate-100">系统全景图</h1>
            <p className="text-xs text-slate-500 mt-0.5">
              视频网 · 公安网 · 轨交网 / 多网融合架构视图
            </p>
          </div>
        </div>
      </div>

      {/* Map Content */}
      <div className="flex-1 relative">
        <SystemMapCanvas />
      </div>
    </div>
  );
};
