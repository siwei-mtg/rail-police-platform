import React, { useMemo } from 'react';
import { MapPin } from 'lucide-react';
import { LeafletMetroMap } from '../LeafletMetroMap';

export const PassengerTrajectoryPanel = () => {
    // GIS Heatmap Data (Derived from Tactical View -> Key Personnel Warning -> Intelligence -> Historical Trajectory)
    const heatmapData = useMemo(() => [
        { stationName: "湖西", count: 28 }, // Highest frequency
        { stationName: "中国轻纺城", count: 12 },
        { stationName: "绍兴北站", count: 8 },
        { stationName: "城市广场", count: 6 },
        { stationName: "鲁迅故里", count: 5 },
    ], []);

  return (
    <div className="flex-1 h-full flex flex-col bg-[#0f172a]/50 relative overflow-hidden">
      
      {/* GIS Map Container */}
      <div className="flex-1 border-b border-slate-800 relative group">
         <h3 className="absolute top-4 left-4 z-[400] text-sm font-bold text-slate-300 flex items-center gap-2 bg-slate-900/80 px-2 py-1 rounded backdrop-blur-sm border border-slate-700 pointer-events-none">
            <MapPin size={14} className="text-cyan-500"/> 
            历史轨迹 GIS 热力图 (近30天)
         </h3>
         
         <div className="w-full h-full">
            <LeafletMetroMap 
                heatmapData={heatmapData}
                heatmapBounds={[
                    [29.98, 120.45], // South-West (Zoomed In)
                    [30.12, 120.62]  // North-East
                ]}
                // Disable other layers to focus on Heatmap
                policeStations={[]} 
                anomalies={[]}
                policeUnits={[]}
            />
         </div>
      </div>
      
    </div>
  );
};
