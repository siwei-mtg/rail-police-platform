import React, { useState } from 'react';
import { StationSidebarLeft } from '../organisms/station-archive/StationSidebarLeft';
import { StationSidebarRight } from '../organisms/station-archive/StationSidebarRight';
import { StationMapViewer } from '../organisms/station-archive/StationMapViewer';
import { mockItems } from '../organisms/station-archive/StationMapViewer';
import { ChevronRight, Home } from 'lucide-react';
import { StationSelector, StationOption } from '../molecules/StationSelector';

export type StationLayer = 'video' | 'equipment' | 'duty';
export type StationFloor = 'B1' | 'B2' | 'B3';

export interface StationItem {
  id: string;
  type: 'camera' | 'equipment' | 'post' | 'patrol_point' | 'room';
  name: string;
  floor: StationFloor;
  x: number; // Percentage 0-100
  y: number; // Percentage 0-100
  details: Record<string, string>;
  status?: 'normal' | 'warning' | 'offline';
}

export const StationProfilePage = () => {
  const [currentFloor, setCurrentFloor] = useState<StationFloor>('B1');
  const [activeLayers, setActiveLayers] = useState<StationLayer[]>(['video', 'equipment', 'duty']);
  const [selectedItem, setSelectedItem] = useState<StationItem | null>(null);
  const [currentStation, setCurrentStation] = useState('城市广场');

  const toggleLayer = (layer: StationLayer) => {
    setActiveLayers(prev => 
      prev.includes(layer) ? prev.filter(l => l !== layer) : [...prev, layer]
    );
  };

  return (
    <div className="flex flex-col w-full h-full bg-[#020617] text-slate-200 overflow-hidden">
      {/* Top Navigation Bar */}
      <header className="h-14 border-b border-slate-800/60 bg-[#0B1121] flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <span className="flex items-center gap-1 hover:text-cyan-400 cursor-pointer transition-colors">
            <Home size={14} /> 实战平台
          </span>
          <ChevronRight size={14} />
          <span className="text-slate-200 font-medium">站点档案</span>
        </div>

        <div className="flex items-center gap-4">
          <StationSelector
            value={currentStation}
            onChange={(station: StationOption) => setCurrentStation(station.name)}
            variant="badge"
          />
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <StationSidebarLeft 
          activeLayers={activeLayers} 
          onToggleLayer={toggleLayer}
          onSelectJump={(item) => setSelectedItem(item)}
          currentFloor={currentFloor}
          mapItems={mockItems}
        />

        {/* Center Map Viewer */}
        <main className="flex-1 relative bg-[#050B19] overflow-hidden flex flex-col">
          <StationMapViewer 
            currentFloor={currentFloor}
            onFloorChange={setCurrentFloor}
            activeLayers={activeLayers}
            onSelectItem={setSelectedItem}
            selectedItem={selectedItem}
          />
        </main>

        {/* Right Sidebar */}
        <StationSidebarRight 
          selectedItem={selectedItem}
        />
      </div>
    </div>
  );
};