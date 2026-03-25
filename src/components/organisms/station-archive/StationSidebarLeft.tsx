import React from 'react';
import { Layers, Search, Map, Shield, Users, Video } from 'lucide-react';
import { Input } from '../../ui/input';
import { ScrollArea } from '../../ui/scroll-area';
import { cn } from '../../ui/utils';
import { StationItem, StationFloor } from '../../pages/StationArchivePage';

// Define types locally if needed or export from page
type StationLayer = 'video' | 'equipment' | 'duty';

interface SidebarLeftProps {
  activeLayers: StationLayer[];
  onToggleLayer: (layer: StationLayer) => void;
  onSelectJump: (item: any) => void;
  currentFloor: StationFloor;
  mapItems: StationItem[];
}

const layersConfig = [
  { id: 'video' as StationLayer, label: '视频点位', icon: <Video size={16} className="text-blue-400" />, itemTypes: ['camera'] },
  { id: 'equipment' as StationLayer, label: '装备器材', icon: <Shield size={16} className="text-cyan-400" />, itemTypes: ['equipment'] },
  { id: 'duty' as StationLayer, label: '警员岗位', icon: <Users size={16} className="text-green-400" />, itemTypes: ['post', 'patrol_point'] },
];

export const StationSidebarLeft = ({ activeLayers, onToggleLayer, onSelectJump, currentFloor, mapItems }: SidebarLeftProps) => {
  // Filter map items for current floor
  const floorItems = mapItems.filter(item => item.floor === currentFloor);

  return (
    <aside className="w-64 bg-[#081E3F]/80 border-r border-slate-700/50 flex flex-col backdrop-blur-md">
      {/* Search */}
      <div className="p-4 border-b border-slate-700/50">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <Input 
            placeholder="搜点位/设备/人员" 
            className="pl-9 bg-slate-900/50 border-slate-700 text-slate-200 placeholder:text-slate-500 focus:ring-cyan-500/50 h-9 text-sm"
          />
        </div>
      </div>

      <ScrollArea className="flex-1">
        {/* Layer Control */}
        <div className="p-4 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            <Layers size={14} /> 图层控制
          </div>
          <div className="space-y-1">
            {layersConfig.map((layer) => (
              <div 
                key={layer.id}
                onClick={() => onToggleLayer(layer.id as StationLayer)}
                className={cn(
                  "flex items-center justify-between p-2 rounded-md cursor-pointer transition-all border border-transparent",
                  activeLayers.includes(layer.id as StationLayer) 
                    ? "bg-cyan-950/30 border-cyan-500/30 shadow-[inset_0_0_10px_rgba(6,182,212,0.1)]" 
                    : "hover:bg-slate-800/50 hover:border-slate-700/50"
                )}
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-4 h-4 rounded border flex items-center justify-center transition-colors",
                    activeLayers.includes(layer.id as StationLayer)
                      ? "bg-cyan-500 border-cyan-500 text-black"
                      : "border-slate-600 bg-slate-800"
                  )}>
                    {activeLayers.includes(layer.id as StationLayer) && <CheckIcon size={12} strokeWidth={4} />}
                  </div>
                  <span className={cn(
                    "text-sm font-medium",
                    activeLayers.includes(layer.id as StationLayer) ? "text-cyan-100" : "text-slate-400"
                  )}>
                    {layer.label}
                  </span>
                </div>
                {layer.icon}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="p-4 pt-0 space-y-3">
           <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 mt-4 border-t border-slate-700/50 pt-4">
            <Map size={14} /> 快速跳转
          </div>
          <div className="space-y-4">
            {layersConfig
              .filter(layer => activeLayers.includes(layer.id))
              .map(layer => {
                const items = floorItems.filter(item => layer.itemTypes.includes(item.type));
                if (items.length === 0) return null;
                return (
                  <div key={layer.id} className="space-y-1">
                    <div className="flex items-center gap-2 text-[11px] text-slate-500 font-medium px-2 mb-1">
                      {layer.icon}
                      <span>{layer.label}</span>
                      <span className="ml-auto text-[10px] text-slate-600">{items.length}</span>
                    </div>
                    {items.map(item => (
                      <button 
                        key={item.id}
                        className="flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 hover:bg-slate-800/50 p-2 rounded-md transition-colors text-left w-full"
                        onClick={() => onSelectJump(item)}
                      >
                        <span className={cn(
                          "w-2 h-2 rounded-full shrink-0",
                          item.status === 'warning' ? "bg-orange-500" :
                          item.status === 'offline' ? "bg-slate-500" :
                          item.type === 'camera' ? "bg-blue-400" :
                          item.type === 'equipment' ? "bg-cyan-400" :
                          "bg-green-400"
                        )} />
                        <span className="truncate">{item.name}</span>
                      </button>
                    ))}
                  </div>
                );
              })}
          </div>
        </div>
      </ScrollArea>
      
      {/* Footer Info */}
      <div className="p-3 border-t border-slate-700/50 text-[10px] text-slate-500 text-center">
        数据同步时间: {new Date().toLocaleTimeString()}
      </div>
    </aside>
  );
};

const CheckIcon = ({ size, strokeWidth, className }: any) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth={strokeWidth} 
    strokeLinecap="round" 
    strokeLinejoin="round"
    className={className}
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);