import React, { useEffect, useRef, useState, useMemo } from 'react';
import { MapLegend } from '../molecules/MapLegend';
import { MapControls } from '../molecules/MapControls';
import { loadAMapScript } from '../utils/amap-loader';
import { AlertTriangle } from 'lucide-react';
import { StaticMapBackground } from '../atoms/StaticMapBackground';
import { InteractiveMapBoard } from '../molecules/InteractiveMapBoard';
import { HeatmapLayer } from '../atoms/HeatmapLayer';
import { MetroMapLayer } from '../molecules/MetroMapLayer';
import { MetroInfoPanel } from '../molecules/MetroInfoPanel';
import { MetroStationFeature } from '../atoms/MetroStationMarker';
import { MetroLineFeature } from '../atoms/MetroLineLayer';

// Import data modules
import { metroLinesData } from '../../data/shaoxing_metro_lines';
import { metroStationsData } from '../../data/shaoxing_metro_stations';

export interface AccidentPoint {
  lng: number;
  lat: number;
  type: string;
  weather: string;
  road: string;
  shape: string;
  vehicle: string;
  facility: string;
  violation: string;
  level: string;
}

export interface TrafficMapFilter {
  type: 'type' | 'weather' | 'road' | 'shape' | 'vehicle' | 'facility' | 'violation';
  value: string;
}

const USE_REAL_MAP = false; // Set to true only when you have a valid AMap Key

export const TrafficMapGL = ({ filter, onMarkerClick }: { filter?: TrafficMapFilter | null, onMarkerClick?: (point: AccidentPoint) => void }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]); 
  const [hasError, setHasError] = useState(false);
  const [isHeatmapActive, setIsHeatmapActive] = useState(false);
  const [isMetroActive, setIsMetroActive] = useState(true);
  const [selectedStation, setSelectedStation] = useState<MetroStationFeature | null>(null);

  // View State for Simulated Mode
  const [viewState, setViewState] = useState({ x: 0, y: 0, scale: 1.2 });

  // Parse metro data
  const metroLines = useMemo(() => metroLinesData.features as MetroLineFeature[], []);
  const metroStations = useMemo(() => metroStationsData.features as MetroStationFeature[], []);

  // --- Mock Data Generation (Moved out to be accessible by both modes) ---
  const allPoints = useMemo(() => {
       const center = [120.19, 30.26];
       return Array.from({ length: 100 }).map((_, i) => ({
          lng: center[0] + (Math.random() - 0.5) * 0.08,
          lat: center[1] + (Math.random() - 0.5) * 0.08,
          type: ['碰撞', '行人', '侧翻', '追尾'][Math.floor(Math.random() * 4)],
          weather: ['晴天', '雨天', '雾天', '雪天'][Math.floor(Math.random() * 4)],
          road: ['环城高速K12', '中山路口', '解放大道', '滨江路段'][Math.floor(Math.random() * 4)],
          shape: ['正面碰撞', '侧面碰撞', '追尾', '刮擦'][Math.floor(Math.random() * 4)],
          vehicle: ['小型轿车', '重型货车', '普通摩托', '电动车'][Math.floor(Math.random() * 4)],
          facility: ['护栏', '标志牌', '信号灯', '其他'][Math.floor(Math.random() * 4)],
          violation: ['超速', '酒驾', '闯红灯', '违规变道'][Math.floor(Math.random() * 4)],
          level: Math.random() > 0.7 ? 'high' : Math.random() > 0.4 ? 'medium' : 'low'
       }));
  }, []);

  const filteredPoints = useMemo(() => {
      return filter 
        ? allPoints.filter(p => p[filter.type] === filter.value)
        : allPoints;
  }, [allPoints, filter]);

  // Real Map Initialization
  useEffect(() => {
    if (!USE_REAL_MAP) return;

    let isMounted = true;
    const initMap = async () => {
      try {
        await loadAMapScript('853db242d3d34b79bfec911e20cf6753', 'dummy_security_code_placeholder');
        
        if (!isMounted || !mapRef.current) return;
        
        const AMap = (window as any).AMap;
        if (!AMap) throw new Error("AMap not found");
        
        if (!mapInstanceRef.current) {
            try {
              mapInstanceRef.current = new AMap.Map(mapRef.current, {
                viewMode: '3D',
                pitch: 50,
                rotation: -15,
                zoom: 14,
                center: [120.19, 30.26], 
                mapStyle: 'amap://styles/darkblue', 
                skyColor: '#081E3F', 
                features: ['bg', 'road', 'building'], 
              });
            } catch (createError) {
              console.error("Map creation failed:", createError);
              setHasError(true);
              return;
            }
        }

        const map = mapInstanceRef.current;

        // Clear existing markers
        if (markersRef.current) {
          map.remove(markersRef.current);
          markersRef.current = [];
        }

        // Add Markers
        filteredPoints.forEach(loc => {
          if (!Number.isFinite(loc.lng) || !Number.isFinite(loc.lat)) return;
          
          const color = loc.level === 'high' ? '#ef4444' : loc.level === 'medium' ? '#f97316' : '#eab308';
          const pulseColor = loc.level === 'high' ? 'rgba(239, 68, 68, 0.5)' : loc.level === 'medium' ? 'rgba(249, 115, 22, 0.5)' : 'rgba(234, 179, 8, 0.5)';
          const size = filter ? '60px' : '40px';
          
          const content = `
            <div style="width: ${size}; height: ${size}; position: relative; display: flex; align-items: center; justify-content: center;">
              <div style="width: ${size}; height: ${size}; background: ${pulseColor}; border-radius: 50%; animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
              <div style="position: absolute; width: ${filter ? '16px' : '12px'}; height: ${filter ? '16px' : '12px'}; background: ${color}; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 10px ${color};"></div>
            </div>
          `;

          try {
            const marker = new AMap.Marker({
              position: [loc.lng, loc.lat], 
              content: content,
              anchor: 'center',
              cursor: 'pointer',
              extData: loc
            });

            marker.on('click', () => {
              if (onMarkerClick) onMarkerClick(loc);
            });

            map.add(marker);
            markersRef.current.push(marker);
          } catch (e) {
            console.warn("Failed to create marker:", e);
          }
        });

      } catch (error) {
        console.error("Failed to load AMap:", error);
        setHasError(true);
      }
    };

    initMap();

    return () => {
      isMounted = false;
    };
  }, [filteredPoints, filter]); // Re-run when points change

  // --- Fallback / Simulated Map Render ---
  if (!USE_REAL_MAP || hasError) {
     const heatmapPoints = useMemo(() => {
        return filteredPoints.map(point => ({
          x: (point.lng - (120.19 - 0.05)) / 0.1 * 100,
          y: (point.lat - (30.26 - 0.05)) / 0.1 * 100,
          weight: 1
        })).filter(p => p.x >= 0 && p.x <= 100 && p.y >= 0 && p.y <= 100);
     }, [filteredPoints]);

     return (
        <div className="absolute inset-0 w-full h-full bg-[#0a1628] z-0 overflow-hidden flex flex-col items-center justify-center pointer-events-auto relative">
           
           <InteractiveMapBoard
               x={viewState.x}
               y={viewState.y}
               scale={viewState.scale}
               onViewChange={setViewState}
           >
               {/* Static Map Background Atom */}
               <StaticMapBackground />
               
               {/* Heatmap Layer */}
               {isHeatmapActive && (
                  <div className="absolute inset-0 w-full h-full z-10">
                    <HeatmapLayer points={heatmapPoints} radius={45} />
                  </div>
               )}

               {/* Simulated Markers - Hide when Heatmap is active to reduce clutter, or keep them? 
                   User said "display accident distribution heatmap", usually implies switching modes or overlay.
                   Let's keep them hidden for clarity when heatmap is on, or make them very subtle.
                   For now, I'll hide them as it looks cleaner.
               */}
               <div className={`absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-500 ${isHeatmapActive ? 'opacity-0' : 'opacity-100'}`}>
                  {filteredPoints.map((point, index) => {
                     // Simple Projection: Map bounds to percentage
                     // Center: 120.19, 30.26. Range +/- 0.04
                     const x = (point.lng - (120.19 - 0.05)) / 0.1 * 100;
                     const y = (point.lat - (30.26 - 0.05)) / 0.1 * 100;
                     
                     // Skip out of bounds
                     if (x < 0 || x > 100 || y < 0 || y > 100) return null;

                     const color = point.level === 'high' ? '#ef4444' : point.level === 'medium' ? '#f97316' : '#eab308';
                     const size = filter ? 20 : 12;
                     
                     // Scale markers inversely to map scale to keep them readable? 
                     // Or let them scale with map? Real maps usually scale icons somewhat or keep them fixed size.
                     // For now, let them scale with the map (simplest physics), but maybe we want them fixed size?
                     // If we want fixed size, we need to apply scale(1/mapScale) to markers.
                     // Let's keep them scaling with map for "immersive" feel, or applying a counter-scale.
                     // The user said "Zoom", usually map features zoom, but icons might stay fixed.
                     // In the previous code, they were just divs.
                     // Let's add a counter-scale transform to the marker container?
                     // actually, let's just let them zoom. It's easier to see.

                     return (
                       <div 
                          key={index}
                          className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer pointer-events-auto group transition-colors"
                          style={{ left: `${x}%`, top: `${100 - y}%` }} // Invert Y
                          onClick={(e) => {
                            e.stopPropagation(); // Prevent drag start when clicking marker
                            onMarkerClick && onMarkerClick(point);
                          }}
                          onMouseDown={(e) => e.stopPropagation()} // Prevent map drag when clicking marker
                       >
                          {/* Marker Content with counter-scale if desired, but here we just let it scale */}
                          <div className="relative flex items-center justify-center" style={{ transform: `scale(${1/viewState.scale})` }}> 
                             {/* ^ Added counter-scale so markers stay consistent size while map zooms! Optional but nice polish. */}
                             
                             <div className={`absolute w-[300%] h-[300%] rounded-full opacity-50 animate-ping`} style={{ backgroundColor: color }} />
                             <div className="relative rounded-full border-2 border-white shadow-[0_0_10px_currentColor]" 
                                  style={{ width: size, height: size, backgroundColor: color, color: color }} />
                             
                             {/* Tooltip on hover */}
                             <div className="absolute bottom-full mb-2 bg-slate-900/90 text-xs px-2 py-1 rounded border border-slate-700 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                                {point.type} - {point.road}
                             </div>
                          </div>
                       </div>
                     );
                  })}
               </div>

               {/* Metro Map Layer */}
               <MetroMapLayer 
                 lines={metroLines} 
                 stations={metroStations} 
                 onSelectStation={setSelectedStation}
                 visible={isMetroActive}
               />
           </InteractiveMapBoard>

           {/* Warning Banner (Optional, keep it subtle) */}
           {!USE_REAL_MAP && (
             <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-yellow-500/10 border border-yellow-500/20 px-3 py-1 rounded-full text-[10px] text-yellow-500 font-mono pointer-events-none">
               SIMULATED MAP MODE
             </div>
           )}

            <div className="fixed bottom-[280px] right-[340px] lg:right-[380px] z-50 pointer-events-auto">
                <MapControls 
                  onZoomIn={() => setViewState(s => ({ ...s, scale: Math.min(s.scale + 0.2, 4) }))}
                  onZoomOut={() => setViewState(s => ({ ...s, scale: Math.max(s.scale - 0.2, 0.5) }))}
                  onToggleHeatmap={() => setIsHeatmapActive(!isHeatmapActive)}
                  onToggleMetro={() => setIsMetroActive(!isMetroActive)}
                  isHeatmapActive={isHeatmapActive}
                  isMetroActive={isMetroActive}
                />
            </div>
            
            <div className="fixed bottom-[280px] left-[320px] lg:left-[360px] z-50 pointer-events-auto">
                <MapLegend />
            </div>

            {/* Metro Info Panel */}
            {selectedStation && (
              <MetroInfoPanel station={selectedStation} onClose={() => setSelectedStation(null)} />
            )}
        </div>
     );
  }

  return (
    <div className="absolute inset-0 w-full h-full bg-[#0a1628] z-0 overflow-hidden pointer-events-auto">
      <div ref={mapRef} className="w-full h-full" />
      <style>{`
        @keyframes ping {
          75%, 100% { transform: scale(2); opacity: 0; }
        }
      `}</style>
      <div className="fixed bottom-[280px] right-[340px] lg:right-[380px] z-50 pointer-events-auto">
        <MapControls 
          onToggleHeatmap={() => setIsHeatmapActive(!isHeatmapActive)}
          isHeatmapActive={isHeatmapActive}
        />
      </div>
      <div className="fixed bottom-[280px] left-[320px] lg:left-[360px] z-50 pointer-events-auto">
        <MapLegend />
      </div>
    </div>
  );
};