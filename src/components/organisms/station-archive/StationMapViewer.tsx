import React, { useRef, useEffect, useState } from 'react';
import { Button } from '../../ui/button';
import { cn } from '../../ui/utils';
import { Layers, Maximize2, ZoomIn, ZoomOut, Compass, Video, Shield, User, MapPin } from 'lucide-react';
import { StationFloor, StationLayer, StationItem } from '../../pages/StationArchivePage';
import cadMap from "figma:asset/cd734502d7fc9a356f3cfdc6e2e3848e77f1cfd3.png";

interface StationMapViewerProps {
  currentFloor: StationFloor;
  onFloorChange: (floor: StationFloor) => void;
  activeLayers: StationLayer[];
  onSelectItem: (item: StationItem | null) => void;
  selectedItem: StationItem | null;
}

// Mock items for the map
export const mockItems: StationItem[] = [
  // B1 Cameras
  { id: 'c1', type: 'camera', name: 'B1-E-Cam01', floor: 'B1', x: 20, y: 30, details: {}, status: 'normal' },
  { id: 'c2', type: 'camera', name: 'B1-W-Cam02', floor: 'B1', x: 80, y: 30, details: {}, status: 'normal' },
  { id: 'c3', type: 'camera', name: 'B1-Gate-Cam03', floor: 'B1', x: 50, y: 60, details: {}, status: 'warning' },
  
  // B1 Equipment
  { id: 'e1', type: 'equipment', name: 'AED-01', floor: 'B1', x: 45, y: 45, details: {}, status: 'normal' },
  { id: 'e2', type: 'equipment', name: '消防柜-01', floor: 'B1', x: 60, y: 20, details: {}, status: 'normal' },

  // B1 Posts
  { id: 'p1', type: 'post', name: '警务室', floor: 'B1', x: 15, y: 35, details: {}, status: 'normal' },

  // B2 Platform
  { id: 'c4', type: 'camera', name: 'B2-Plat-Cam01', floor: 'B2', x: 30, y: 40, details: {}, status: 'normal' },
];

export const StationMapViewer = ({ 
  currentFloor, 
  onFloorChange, 
  activeLayers,
  onSelectItem,
  selectedItem
}: StationMapViewerProps) => {
  const [scale, setScale] = useState(1);
  const [is2D, setIs2D] = useState(true);

  // Filter items based on floor and active layers
  const visibleItems = mockItems.filter(item => {
    if (item.floor !== currentFloor) return false;
    if (item.type === 'camera' && !activeLayers.includes('video')) return false;
    if (item.type === 'equipment' && !activeLayers.includes('equipment')) return false;
    if ((item.type === 'post' || item.type === 'patrol_point') && !activeLayers.includes('duty')) return false;
    return true;
  });

  const getItemIcon = (type: string) => {
    switch (type) {
      case 'camera': return <Video size={16} />;
      case 'equipment': return <Shield size={16} />;
      case 'post': return <User size={16} />;
      default: return <MapPin size={16} />;
    }
  };

  const getItemColor = (type: string, status: string) => {
    if (status === 'warning') return 'bg-orange-500 text-white';
    if (status === 'offline') return 'bg-slate-500 text-slate-200';
    
    switch (type) {
      case 'camera': return 'bg-blue-500 text-white';
      case 'equipment': return 'bg-cyan-500 text-black';
      case 'post': return 'bg-green-500 text-white';
      default: return 'bg-slate-500 text-white';
    }
  };

  return (
    <div className="w-full h-full relative bg-[#050B19] overflow-hidden flex flex-col">
      {/* Top Controls: Floor & View Mode */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4 bg-slate-900/80 backdrop-blur-md p-1.5 rounded-xl border border-slate-700/50 shadow-xl">
        {/* Floor Switcher */}
        <div className="flex items-center gap-1 bg-slate-800/50 p-1 rounded-lg">
          {(['B1', 'B2', 'B3'] as StationFloor[]).map((floor) => (
            <button
              key={floor}
              onClick={() => onFloorChange(floor)}
              className={cn(
                "px-4 py-1.5 rounded-md text-sm font-bold transition-all",
                currentFloor === floor 
                  ? "bg-cyan-600 text-white shadow-lg shadow-cyan-900/50" 
                  : "text-slate-400 hover:text-white hover:bg-slate-700/50"
              )}
            >
              {floor}
            </button>
          ))}
        </div>

        <div className="w-px h-6 bg-slate-700/50" />

        {/* 2D/3D Toggle */}
        <div className="flex items-center gap-1 bg-slate-800/50 p-1 rounded-lg">
           <button
              onClick={() => setIs2D(true)}
              className={cn(
                "px-3 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-1",
                is2D ? "bg-slate-700 text-white" : "text-slate-400 hover:text-white"
              )}
            >
              2D 平面
            </button>
            <button
              onClick={() => setIs2D(false)}
              className={cn(
                "px-3 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-1",
                !is2D ? "bg-slate-700 text-white" : "text-slate-400 hover:text-white"
              )}
            >
              2.5D 空间
            </button>
        </div>
      </div>

      {/* Map Canvas Area */}
      <div className="flex-1 relative overflow-hidden flex items-center justify-center p-8 cursor-grab active:cursor-grabbing">
        {/* The Map Container */}
        <div 
          className={cn(
            "relative transition-all duration-500 ease-in-out",
            is2D ? "w-[800px] h-[600px]" : "w-[800px] h-[600px] rotate-x-12 rotate-z-6 scale-90"
          )}
          style={{ transform: `scale(${scale}) ${!is2D ? 'perspective(1000px) rotateX(45deg) rotateZ(-15deg)' : ''}` }}
        >
          {/* Floor Plan Layer */}
          <div className="absolute inset-0 rounded-3xl overflow-hidden">
             <img 
               src={cadMap} 
               alt="站点平面图" 
               className="absolute inset-0 w-full h-full object-contain opacity-70"
               draggable={false}
             />
             
             <div className="absolute inset-0 bg-gradient-to-b from-[#050B19]/30 via-transparent to-[#050B19]/40 pointer-events-none" />

             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
               <span className="text-6xl font-bold text-white/[0.04] select-none tracking-widest">
                 {currentFloor}
               </span>
             </div>
          </div>

          {/* Interactive Items Layer */}
          {visibleItems.map(item => (
            <div
              key={item.id}
              onClick={(e) => {
                e.stopPropagation();
                onSelectItem(item);
              }}
              className={cn(
                "absolute cursor-pointer transition-all hover:scale-125 group z-10",
                selectedItem?.id === item.id ? "scale-125 z-20" : ""
              )}
              style={{ top: `${item.y}%`, left: `${item.x}%` }}
            >
               {(selectedItem?.id === item.id || item.status === 'warning') && (
                 <div className={cn(
                   "absolute -inset-2 rounded-full opacity-50 animate-ping",
                   item.status === 'warning' ? "bg-orange-500" : "bg-cyan-500"
                 )} />
               )}
               
               <div className={cn(
                 "w-8 h-8 rounded-full flex items-center justify-center shadow-lg border-2 border-slate-900 transition-colors relative",
                 getItemColor(item.type, item.status || 'normal'),
                 selectedItem?.id === item.id ? "ring-2 ring-white ring-offset-2 ring-offset-slate-900" : ""
               )}>
                 {getItemIcon(item.type)}
                 
                 <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-slate-700 z-50">
                    {item.name}
                 </div>
               </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Toolbar: Scale & Actions */}
      <div className="absolute bottom-6 right-6 flex flex-col gap-2">
        <div className="bg-slate-900/80 backdrop-blur border border-slate-700/50 rounded-lg p-1 flex flex-col gap-1 shadow-lg">
          <button onClick={() => setScale(s => Math.min(s + 0.1, 2))} className="p-2 hover:bg-slate-700 rounded text-slate-400 hover:text-white">
            <ZoomIn size={18} />
          </button>
          <div className="h-px bg-slate-700/50 w-full" />
          <button onClick={() => setScale(s => Math.max(s - 0.1, 0.5))} className="p-2 hover:bg-slate-700 rounded text-slate-400 hover:text-white">
            <ZoomOut size={18} />
          </button>
          <div className="h-px bg-slate-700/50 w-full" />
          <button onClick={() => setScale(1)} className="p-2 hover:bg-slate-700 rounded text-slate-400 hover:text-white">
            <Maximize2 size={18} />
          </button>
        </div>
      </div>
      
      {/* Compass / Scale Info */}
      <div className="absolute bottom-6 left-6 pointer-events-none">
         <div className="flex items-center gap-2 text-slate-500 bg-slate-900/50 px-3 py-1 rounded-full backdrop-blur-sm border border-slate-800">
           <Compass size={16} className="animate-pulse" />
           <span className="text-xs font-mono">SCALE: {Math.round(scale * 100)}% | ROT: {is2D ? '0°' : '45°'}</span>
         </div>
      </div>

    </div>
  );
};