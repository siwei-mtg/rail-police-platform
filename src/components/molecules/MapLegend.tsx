import React from 'react';

export const MapLegend = ({ className }: { className?: string }) => {
  return (
    <div className={`bg-black/60 backdrop-blur border border-white/10 p-3 text-xs text-white rounded shadow-lg ${className}`}>
      <div className="mb-3 pb-2 border-b border-white/10">
        <div className="text-[10px] text-gray-400 mb-2">地铁线路</div>
        <div className="flex items-center gap-2 mb-1.5">
          <div className="w-8 h-0.5 bg-red-500 shadow-[0_0_5px_rgba(239,68,68,0.8)]"></div> 
          1号线
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-0.5 bg-blue-500 shadow-[0_0_5px_rgba(59,130,246,0.8)]"></div> 
          2号线
        </div>
      </div>
      <div>
        <div className="text-[10px] text-gray-400 mb-2">事故等级</div>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_5px_rgba(239,68,68,0.8)]"></div> 
          特大
        </div>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_5px_rgba(249,115,22,0.8)]"></div> 
          重大
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-yellow-500 shadow-[0_0_5px_rgba(234,179,8,0.8)]"></div> 
          一般
        </div>
      </div>
    </div>
  );
};