// Organism: Leaflet Metro Map - 使用 Leaflet 渲染地铁地图
import React, { useEffect, useRef, useState } from 'react';
import { MapControls } from '../molecules/MapControls';
import { MapLegend } from '../molecules/MapLegend';
import { MetroInfoPanel } from '../molecules/MetroInfoPanel';
import { MetroStationFeature } from '../atoms/MetroStationMarker';
import { metroLinesData } from '../../data/shaoxing_metro_lines';
import { metroStationsData } from '../../data/shaoxing_metro_stations';
import { Anomaly } from '../molecules/AnomalyListItem';
import { PoliceUnit } from '../molecules/PoliceUnitCard';

// Leaflet will be loaded dynamically
declare global {
  interface Window {
    L: any;
  }
}

export interface PlaybackPopupData {
  location: [number, number];
  title: string;
  image?: string;
  content?: string;
}

// Helper to create Popup HTML (Atomic Molecule Logic)
const createPopupHtml = (data: PlaybackPopupData) => {
  return `
    <div class="relative w-full h-full">
       <!-- Connecting Line -->
       <div class="absolute bottom-0 left-1/2 w-0.5 h-16 bg-cyan-500/50 origin-bottom -translate-x-1/2"></div>
       <div class="absolute bottom-0 left-1/2 w-1.5 h-1.5 bg-cyan-500 rounded-full -translate-x-1/2 translate-y-1/2 shadow-[0_0_5px_cyan]"></div>

       <!-- Window Box -->
       <div class="absolute bottom-16 left-1/2 -translate-x-1/2 w-64 bg-[#0f172a]/90 backdrop-blur border border-cyan-500/50 rounded-sm p-2 shadow-2xl flex flex-col gap-2 animate-in fade-in zoom-in-95 duration-200">
          ${data.image ? `
            <div class="relative w-full h-32 bg-black/50 rounded overflow-hidden border border-slate-700">
               <img src="${data.image}" class="w-full h-full object-cover" />
               <div class="absolute top-1 right-1 bg-black/60 px-1 rounded text-[8px] text-cyan-400 border border-cyan-900">CAM-REC</div>
            </div>
          ` : ''}
          <div class="flex items-center gap-2">
             <div class="w-1 h-3 bg-cyan-500 rounded-full"></div>
             <span class="text-xs font-bold text-cyan-100">${data.title}</span>
          </div>
          ${data.content ? `<div class="text-[10px] text-slate-400 leading-tight">${data.content}</div>` : ''}
       </div>
    </div>
  `;
};

interface LeafletMetroMapProps {
  filter?: any;
  onMarkerClick?: (point: any) => void;
  alertStationName?: string | null;
  policeUnits?: Array<PoliceUnit>;
  highlightedPoliceUnitId?: string | null;
  anomalies?: Anomaly[];
  selectedAnomalyId?: string | null;
  onAnomalyClick?: (id: string) => void;
  onStationSelect?: (station: MetroStationFeature | null) => void;
  policeStations?: Array<{ id: string; name: string; location: [number, number] }>; // Lat, Lng
  onPoliceStationSelect?: (station: any) => void;
  activeSchemeId?: string | null;
  dispatchUnitId?: string | null;
  dispatchProgress?: number; // 0 to 1
  onUnitArrived?: () => void;
  heatmapData?: Array<{ stationName: string; count: number }>;
  heatmapBounds?: [[number, number], [number, number]];
  playbackLocation?: [number, number] | null;
  playbackPopup?: PlaybackPopupData | null;
  secondaryConfirmationLocation?: [number, number] | null;
  onSecondaryMarkerClick?: () => void;
  dispatchDestination?: [number, number] | null;
  recenterTrigger?: number;
}

export const LeafletMetroMap: React.FC<LeafletMetroMapProps> = ({ 
  filter, 
  onMarkerClick,
  alertStationName,
  policeUnits,
  highlightedPoliceUnitId,
  anomalies = [],
  selectedAnomalyId,
  onAnomalyClick,
  onStationSelect,
  policeStations = [],
  onPoliceStationSelect,
  activeSchemeId,
  dispatchUnitId,
  dispatchProgress = 0,
  onUnitArrived,
  heatmapData,
  heatmapBounds,
  playbackLocation,
  playbackPopup,
  secondaryConfirmationLocation,
  onSecondaryMarkerClick,
  dispatchDestination,
  recenterTrigger = 0
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const [isMetroActive, setIsMetroActive] = useState(true);
  const [isMapReady, setIsMapReady] = useState(false);
  const [selectedStation, setSelectedStation] = useState<MetroStationFeature | null>(null);
  const metroLayerRef = useRef<any>(null);
  const alertLayerRef = useRef<any>(null);
  const policeLayerRef = useRef<any>(null);
  const policeStationLayerRef = useRef<any>(null);
  const anomalyLayerRef = useRef<any>(null);
  const heatmapLayerRef = useRef<any>(null);
  const deploymentLayerRef = useRef<any>(null);
  const playbackLayerRef = useRef<any>(null);
  const dispatchLayerRef = useRef<any>(null);
  const secondaryConfirmationLayerRef = useRef<any>(null);
  const lastSecondaryLocationRef = useRef<string | null>(null);

  useEffect(() => {
    // Dynamically load Leaflet
    const loadLeaflet = async () => {
      if (window.L) return; // Already loaded

      // Load Leaflet CSS
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);

      // Load Leaflet JS
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.async = true;
      
      await new Promise((resolve) => {
        script.onload = resolve;
        document.head.appendChild(script);
      });
    };

    const initMap = async () => {
      await loadLeaflet();
      
      if (!mapRef.current || mapInstanceRef.current) return;

      const L = window.L;

      // 计算绍兴地铁的中心点和边界
      const bounds = L.latLngBounds(
        [29.90, 120.30], // 西南角
        [30.20, 120.68]  // 东北角
      );

      // 创建地图实例
      const map = L.map(mapRef.current, {
        center: [30.05, 120.53], // 调整中心点以更好地展示两条线路交叉
        zoom: 13,                // 默认缩放等级调整为 13
        minZoom: 10,
        maxZoom: 16,
        zoomControl: false, // 使用自定义控件
        attributionControl: false,
      });

      mapInstanceRef.current = map;

      // 添加深色主题瓦片图层
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '',
        subdomains: 'abcd',
        maxZoom: 19
      }).addTo(map);

      // 创建地铁图层组
      const metroLayerGroup = L.layerGroup();
      metroLayerRef.current = metroLayerGroup;
      
      const alertLayerGroup = L.layerGroup();
      alertLayerRef.current = alertLayerGroup;
      alertLayerGroup.addTo(map);

      const policeLayerGroup = L.layerGroup();
      policeLayerRef.current = policeLayerGroup;
      policeLayerGroup.addTo(map);

      const policeStationLayerGroup = L.layerGroup();
      policeStationLayerRef.current = policeStationLayerGroup;
      
      // Initial visibility check
      if (map.getZoom() >= 14) {
        policeStationLayerGroup.addTo(map);
      }

      // Add zoom listener for Police Stations
      map.on('zoomend', () => {
        const zoom = map.getZoom();
        if (zoom >= 14) {
           if (!map.hasLayer(policeStationLayerGroup)) {
             map.addLayer(policeStationLayerGroup);
           }
        } else {
           if (map.hasLayer(policeStationLayerGroup)) {
             map.removeLayer(policeStationLayerGroup);
           }
        }
      });

      const anomalyLayerGroup = L.layerGroup();
      anomalyLayerRef.current = anomalyLayerGroup;
      anomalyLayerGroup.addTo(map);

      const heatmapLayerGroup = L.layerGroup();
      heatmapLayerRef.current = heatmapLayerGroup;
      heatmapLayerGroup.addTo(map);

      const deploymentLayerGroup = L.layerGroup();
      deploymentLayerRef.current = deploymentLayerGroup;
      deploymentLayerGroup.addTo(map);

      const playbackLayerGroup = L.layerGroup();
      playbackLayerRef.current = playbackLayerGroup;
      playbackLayerGroup.addTo(map);

      const dispatchLayerGroup = L.layerGroup();
      dispatchLayerRef.current = dispatchLayerGroup;
      dispatchLayerGroup.addTo(map);

      const secondaryConfirmationLayerGroup = L.layerGroup();
      secondaryConfirmationLayerRef.current = secondaryConfirmationLayerGroup;
      secondaryConfirmationLayerGroup.addTo(map);

      // 添加地铁线路
      const getLineColor = (lineName: string) => {
        if (lineName.includes('2号线')) {
          return '#3B82F6'; // 蓝色 for Line 2
        } else if (lineName.includes('1号线')) {
          return '#EF4444'; // 红色 for Line 1 (including 支线)
        } else if (lineName.includes('出入段线') || lineName.includes('牵入牵出线') || lineName.includes('试车线') || lineName.includes('旋轮线') || lineName.includes('调机越行线') || lineName.includes('临时停放线') || lineName.includes('清水洗车线') || lineName.includes('出入场线')) {
          return '#64748b'; // 灰色 for service lines
        }
        return '#64748b'; // 默认灰色
      };

      metroLinesData.features.forEach((feature: any) => {
        const lineName = feature.properties.name || '';
        const lineColor = getLineColor(lineName);
        
        const lineStyle = {
          color: lineColor,
          weight: lineName.includes('1号线') || lineName.includes('2号线') ? 3 : 2,
          opacity: lineName.includes('1号线') || lineName.includes('2号线') ? 0.8 : 0.5,
          className: 'metro-line',
        };

        L.geoJSON(feature, {
          style: lineStyle,
        }).addTo(metroLayerGroup);
      });

      // 添加地铁站点
      metroStationsData.features.forEach((feature: any) => {
        const [lng, lat] = feature.geometry.coordinates;
        
        const stationIcon = L.divIcon({
          className: 'metro-station-marker',
          html: `
            <div class="relative flex items-center justify-center">
              <div class="absolute w-6 h-6 bg-cyan-500/20 rounded-full animate-pulse"></div>
              <div class="relative w-3 h-3 bg-cyan-500 rounded-full border-2 border-white shadow-[0_0_10px_rgba(6,182,212,0.8)]"></div>
            </div>
          `,
          iconSize: [24, 24],
          iconAnchor: [12, 12],
        });

        const marker = L.marker([lat, lng], { icon: stationIcon })
          .bindTooltip(feature.properties.name, {
            permanent: false,
            direction: 'top',
            className: 'metro-tooltip',
            offset: [0, -12],
          });

        marker.on('click', () => {
          setSelectedStation(feature as MetroStationFeature);
          if (onStationSelect) {
            onStationSelect(feature as MetroStationFeature);
          }
        });

        marker.addTo(metroLayerGroup);
      });

      metroLayerGroup.addTo(map);
      
      setIsMapReady(true);
    };

    initMap();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // 控制地铁图层显示/隐藏
  useEffect(() => {
    if (!mapInstanceRef.current || !metroLayerRef.current) return;

    if (isMetroActive) {
      metroLayerRef.current.addTo(mapInstanceRef.current);
    } else {
      metroLayerRef.current.remove();
    }
  }, [isMetroActive]);

  // Handle Alert Station
  useEffect(() => {
    if (!mapInstanceRef.current || !alertLayerRef.current || !window.L) return;
    
    const L = window.L;
    alertLayerRef.current.clearLayers();

    if (alertStationName) {
      const station = metroStationsData.features.find((f: any) => f.properties.name === alertStationName);
      
      if (station) {
        const [lng, lat] = station.geometry.coordinates;
        
        const alertIcon = L.divIcon({
          className: 'alert-station-marker',
          html: `
            <div class="relative flex items-center justify-center">
               <div class="absolute w-[60px] h-[60px] bg-red-500/30 rounded-full animate-ping"></div>
               <div class="absolute w-[40px] h-[40px] bg-red-500/50 rounded-full animate-pulse"></div>
               <div class="relative w-[20px] h-[20px] bg-red-600 rounded-full border-2 border-white shadow-[0_0_20px_rgba(220,38,38,0.9)] flex items-center justify-center">
                 <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>
               </div>
            </div>
          `,
          iconSize: [60, 60],
          iconAnchor: [30, 30],
        });

        L.marker([lat, lng], { icon: alertIcon, zIndexOffset: 1000 }).addTo(alertLayerRef.current);

        mapInstanceRef.current.flyTo([lat, lng], 15, { duration: 1.5 });
      }
    }
  }, [alertStationName, isMapReady]);

  // Handle Police Units - Removed per requirements
  /*
  useEffect(() => {
    if (!mapInstanceRef.current || !policeLayerRef.current || !window.L) return;
    
    const L = window.L;
    policeLayerRef.current.clearLayers();
    // ... police unit rendering logic removed
  }, [policeUnits, highlightedPoliceUnitId, dispatchUnitId, dispatchProgress, anomalies, selectedAnomalyId, isMapReady, dispatchDestination]);
  */

  // Handle Police Stations (Static)
  useEffect(() => {
    if (!mapInstanceRef.current || !policeStationLayerRef.current || !window.L) return;
    
    const L = window.L;
    policeStationLayerRef.current.clearLayers();

    if (policeStations && policeStations.length > 0) {
      policeStations.forEach((station) => {
        const icon = L.divIcon({
          className: 'police-station-marker',
          html: `
            <div class="relative flex flex-col items-center justify-center group cursor-pointer hover:scale-110 transition-transform">
               <div class="w-10 h-10 bg-[#0f172a] border-2 border-blue-500 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.6)] relative overflow-hidden">
                 <div class="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                 </svg>
               </div>
               <div class="absolute -top-1 -right-1 w-4 h-4 bg-yellow-500 rounded-full border-2 border-[#0f172a] flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 24 24" fill="currentColor" stroke="none" class="text-[#0f172a]">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                  </svg>
               </div>
               <div class="absolute -top-8 bg-blue-950/90 text-blue-200 text-[10px] px-2 py-1 rounded border border-blue-500/30 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                 ${station.name}
               </div>
            </div>
          `,
          iconSize: [40, 40],
          iconAnchor: [20, 20],
        });

        const marker = L.marker(station.location, { icon, zIndexOffset: 950 });
        
        marker.on('click', () => {
          if (onPoliceStationSelect) onPoliceStationSelect(station);
        });

        marker.addTo(policeStationLayerRef.current);
      });
    }
  }, [policeStations, isMapReady]);

  // Handle Anomalies
  useEffect(() => {
    if (!mapInstanceRef.current || !anomalyLayerRef.current || !window.L) return;
    
    const L = window.L;
    anomalyLayerRef.current.clearLayers();

    if (anomalies && anomalies.length > 0) {
      anomalies.forEach((anomaly) => {
        // Color mapping
        const colors = {
          critical: 'rgb(239, 68, 68)', // Red 500
          high: 'rgb(249, 115, 22)',    // Orange 500
          medium: 'rgb(234, 179, 8)',   // Yellow 500
          low: 'rgb(59, 130, 246)'      // Blue 500
        };
        const color = colors[anomaly.level];
        const isSelected = selectedAnomalyId === anomaly.id;

        const html = `
          <div class="relative flex items-center justify-center transition-all duration-300 ${isSelected ? 'scale-125' : 'hover:scale-110'}">
             <div class="absolute w-[80px] h-[80px] rounded-full animate-ping opacity-20" style="background-color: ${color}"></div>
             <div class="absolute w-[50px] h-[50px] rounded-full opacity-30" style="background-color: ${color}; box-shadow: 0 0 20px ${color}"></div>
             <div class="relative w-[32px] h-[32px] rounded-full border-2 border-white flex items-center justify-center shadow-lg" style="background-color: ${color}">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 9v4"></path>
                  <path d="M12 17h.01"></path>
                </svg>
             </div>
             ${isSelected ? `
             <div class="absolute top-[40px] bg-black/80 backdrop-blur-md border border-white/20 px-3 py-1 rounded text-white text-xs font-bold whitespace-nowrap z-50">
                ${anomaly.title}
             </div>
             ` : ''}
          </div>
        `;

        const icon = L.divIcon({
          className: `anomaly-marker-${anomaly.id}`,
          html: html,
          iconSize: [80, 80],
          iconAnchor: [40, 40],
        });

        const marker = L.marker(anomaly.location, { icon, zIndexOffset: isSelected ? 1000 : 800 });
        
        marker.on('click', () => {
          if (onAnomalyClick) onAnomalyClick(anomaly.id);
        });

        marker.addTo(anomalyLayerRef.current);

        if (isSelected) {
            mapInstanceRef.current.flyTo(anomaly.location, 16, {
                animate: true,
                duration: 1.5
            });
        }
      });
    }
  }, [anomalies, selectedAnomalyId, isMapReady]);

  // Handle Heatmap Data
  useEffect(() => {
    if (!mapInstanceRef.current || !heatmapLayerRef.current || !window.L) return;
    
    const L = window.L;
    heatmapLayerRef.current.clearLayers();

    if (heatmapData && heatmapData.length > 0) {
      const bounds = heatmapBounds 
        ? L.latLngBounds(heatmapBounds[0], heatmapBounds[1])
        : L.latLngBounds(
          [29.90, 120.30], // 西南角
          [30.20, 120.68]  // 东北角
        );
      mapInstanceRef.current.flyToBounds(bounds, { padding: [50, 50], duration: 1.5 });

      heatmapData.forEach((item) => {
        const station = metroStationsData.features.find((f: any) => f.properties.name === item.stationName);
        if (station) {
            const [lng, lat] = station.geometry.coordinates;
            
            const size = Math.min(item.count * 5 + 20, 100); 
            const opacity = Math.min(0.2 + (item.count / 20), 0.8);
            
            const heatIcon = L.divIcon({
                className: 'heatmap-marker',
                html: `
                    <div class="relative flex items-center justify-center">
                        <div class="absolute rounded-full blur-md bg-orange-500/60" style="width: ${size}px; height: ${size}px; opacity: ${opacity}"></div>
                        <div class="absolute rounded-full blur-sm bg-red-500/80" style="width: ${size * 0.6}px; height: ${size * 0.6}px; opacity: ${opacity}"></div>
                        <div class="absolute rounded-full bg-white/80" style="width: 4px; height: 4px;"></div>
                        <div class="absolute -top-6 left-1/2 -translate-x-1/2 bg-black/70 text-orange-200 text-[10px] px-1 rounded whitespace-nowrap border border-orange-500/30">
                            ${item.count}次
                        </div>
                    </div>
                `,
                iconSize: [size, size],
                iconAnchor: [size/2, size/2],
            });

            L.marker([lat, lng], { icon: heatIcon, zIndexOffset: 2000, interactive: false }).addTo(heatmapLayerRef.current);
        }
      });
    }
  }, [heatmapData, isMapReady]);

  // Handle Playback Location & Popup
  useEffect(() => {
    if (!mapInstanceRef.current || !playbackLayerRef.current || !window.L) return;
    
    const L = window.L;
    playbackLayerRef.current.clearLayers();

    if (!playbackLocation) return;

    if (playbackPopup) {
       const popupIcon = L.divIcon({
           className: 'playback-popup',
           html: createPopupHtml(playbackPopup),
           iconSize: [300, 300], 
           iconAnchor: [150, 300] 
       });
       
       L.marker(playbackPopup.location, { icon: popupIcon, zIndexOffset: 3100 }).addTo(playbackLayerRef.current);
    }
    
    mapInstanceRef.current.panTo(playbackLocation, { 
        animate: true, 
        duration: 0.5,
        easeLinearity: 0.5
    });

  }, [playbackLocation, playbackPopup, isMapReady]);

  // Handle Secondary Confirmation Marker - Removed per request
  /* 
  useEffect(() => {
     // Logic removed
  }, []); 
  */

  // Handle Deployment Scheme Visualization
  useEffect(() => {
    if (!mapInstanceRef.current || !deploymentLayerRef.current || !window.L) return;
    
    const L = window.L;
    deploymentLayerRef.current.clearLayers();

    if (activeSchemeId === 'SCHEME-A') {
      const start = [30.1020, 120.5330]; 
      const end = [30.0811904, 120.5338048]; 

      const getBezierPoints = (p0: number[], p2: number[]) => {
        const mid = [(p0[0] + p2[0]) / 2, (p0[1] + p2[1]) / 2];
        const dist = Math.sqrt(Math.pow(p2[0] - p0[0], 2) + Math.pow(p2[1] - p0[1], 2));
        const offset = dist * 0.15; 
        const p1 = [mid[0], mid[1] - offset]; 

        const points = [];
        for (let t = 0; t <= 1; t += 0.02) {
          const lat = (1-t)*(1-t)*p0[0] + 2*(1-t)*t*p1[0] + t*t*p2[0];
          const lng = (1-t)*(1-t)*p0[1] + 2*(1-t)*t*p1[1] + t*t*p2[1];
          points.push([lat, lng]);
        }
        return points;
      };

      const pathPoints = getBezierPoints(start, end);

      L.polyline(pathPoints, {
        color: '#3b82f6', 
        weight: 30, 
        opacity: 0.3, 
        lineCap: 'butt',
        className: 'drop-shadow-[0_0_4px_rgba(59,130,246,0.3)]' 
      }).addTo(deploymentLayerRef.current);
      
      const arrowIcon = L.divIcon({
        className: '',
        html: `
           <div style="
             transform: rotate(170deg);
             width: 0; 
             height: 0; 
             border-left: 20px solid transparent; 
             border-right: 20px solid transparent; 
             border-bottom: 40px solid rgba(59,130,246,0.5);
             filter: drop-shadow(0 0 5px rgba(59,130,246,0.5));
           "></div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 20]
      });
      L.marker(end, { icon: arrowIcon }).addTo(deploymentLayerRef.current);

      const unitIcon = L.divIcon({
        className: 'deployment-unit',
        html: `
          <div class="relative flex flex-col items-center justify-center animate-bounce duration-[2000ms]">
             <div class="w-8 h-8 bg-blue-950/80 border border-blue-400 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.6)]">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l-4 9h8l-4-9z"/><path d="M12 11v11"/></svg>
             </div>
             <div class="mt-1 bg-black/80 text-[8px] text-blue-400 px-1.5 py-0.5 rounded border border-blue-500/30 whitespace-nowrap">特警一队</div>
          </div>
        `,
        iconSize: [32, 48],
        iconAnchor: [16, 48]
      });

      L.marker(start, { icon: unitIcon, zIndexOffset: 2000 }).addTo(deploymentLayerRef.current);
      
      const unit2Icon = L.divIcon({
         className: 'deployment-unit-2',
         html: `
           <div class="relative flex flex-col items-center justify-center animate-bounce duration-[2200ms]">
              <div class="w-8 h-8 bg-blue-950/80 border border-blue-400 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.6)]">
                 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l-4 9h8l-4-9z"/><path d="M12 11v11"/></svg>
              </div>
              <div class="mt-1 bg-black/80 text-[8px] text-blue-400 px-1.5 py-0.5 rounded border border-blue-500/30 whitespace-nowrap">特警二队</div>
           </div>
         `,
         iconSize: [32, 48],
         iconAnchor: [48, 48] 
       });
      L.marker(start, { icon: unit2Icon, zIndexOffset: 2000 }).addTo(deploymentLayerRef.current);

      const lineLength = 0.003;
      const angleRad = 45 * (Math.PI / 180);
      const dx = Math.cos(angleRad) * lineLength;
      const dy = Math.sin(angleRad) * lineLength;
      
      const lineStart = [end[0] + dx, end[1] - dy];
      const lineEnd = [end[0] - dx, end[1] + dy];

      L.polyline([lineStart, lineEnd], {
        color: '#ef4444', 
        weight: 6,
        opacity: 0.9,
        className: 'drop-shadow-[0_0_10px_rgba(239,68,68,0.9)] animate-pulse'
      }).addTo(deploymentLayerRef.current);

      const blockadeLabel = L.divIcon({
        className: 'blockade-label',
        html: `
          <div class="relative flex flex-col items-center justify-center">
             <div class="bg-red-950/90 text-red-400 border border-red-500/50 text-[10px] px-2 py-0.5 rounded whitespace-nowrap font-bold shadow-lg flex items-center gap-1">
               <span class="w-2 h-2 bg-red-500 rounded-full animate-ping"></span>
               阻击线
             </div>
          </div>
        `,
        iconSize: [60, 20],
        iconAnchor: [30, -10]
      });
      L.marker(end, { icon: blockadeLabel, zIndexOffset: 2100 }).addTo(deploymentLayerRef.current);

      const bounds = L.latLngBounds([start[0], start[1]], [end[0], end[1]]);
      mapInstanceRef.current.flyToBounds(bounds, { padding: [150, 150], duration: 1.5 });
    }

  }, [activeSchemeId, isMapReady]);

  // Handle Dispatch Trail
  useEffect(() => {
    if (!mapInstanceRef.current || !dispatchLayerRef.current || !window.L || !dispatchUnitId) {
      if (dispatchLayerRef.current) dispatchLayerRef.current.clearLayers();
      return;
    }

    const L = window.L;
    dispatchLayerRef.current.clearLayers();

    const unit = policeUnits?.find(u => u.id === dispatchUnitId);
    let end: [number, number] | undefined;

    if (dispatchDestination) {
      end = dispatchDestination;
    } else if (selectedAnomalyId) {
      const anomaly = anomalies.find(a => a.id === selectedAnomalyId);
      if (anomaly) end = anomaly.location;
    }

    if (unit && unit.lat && unit.lng && end) {
      const start: [number, number] = [unit.lat, unit.lng];
      const currentLat = start[0] + (end[0] - start[0]) * dispatchProgress;
      const currentLng = start[1] + (end[1] - start[1]) * dispatchProgress;
      const currentPos: [number, number] = [currentLat, currentLng];

      L.polyline([start, currentPos], {
        color: '#22d3ee',
        weight: 3,
        dashArray: '5, 10',
        opacity: 0.6,
      }).addTo(dispatchLayerRef.current);
    }
  }, [dispatchUnitId, dispatchProgress, selectedAnomalyId, policeUnits, anomalies, isMapReady, dispatchDestination]);

  useEffect(() => {
    if (!mapInstanceRef.current || !selectedAnomalyId || !anomalies) return;

    const selectedAnomaly = anomalies.find(a => a.id === selectedAnomalyId);
    if (selectedAnomaly) {
      mapInstanceRef.current.flyTo(selectedAnomaly.location, 16, {
        animate: true,
        duration: 1.5
      });
    }
  }, [selectedAnomalyId, anomalies]);

  const handleZoomIn = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.zoomIn();
    }
  };

  const handleZoomOut = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.zoomOut();
    }
  };

  return (
    <div className="absolute inset-0 w-full h-full bg-[#0a1628] z-0 overflow-hidden">
      {/* Leaflet Map Container */}
      <div ref={mapRef} className="w-full h-full" />

      {/* Custom Styles */}
      <style>{`
        .metro-station-marker {
          background: transparent !important;
          border: none !important;
        }

        .metro-tooltip {
          background: rgba(15, 23, 42, 0.95) !important;
          border: 1px solid rgba(6, 182, 212, 0.3) !important;
          color: white !important;
          font-size: 12px !important;
          padding: 4px 8px !important;
          border-radius: 4px !important;
          box-shadow: 0 0 15px rgba(6, 182, 212, 0.2) !important;
        }

        .metro-tooltip::before {
          border-top-color: rgba(6, 182, 212, 0.3) !important;
        }

        .metro-line {
          filter: drop-shadow(0 0 4px rgba(6, 182, 212, 0.6));
        }

        .leaflet-container {
          background: #0a1628 !important;
        }
      `}</style>

      {/* Map Controls (Top Right) */}
      <div className="absolute top-4 right-4 z-[1000] pointer-events-auto">
        <MapControls
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          onToggleMetro={() => setIsMetroActive(!isMetroActive)}
          isMetroActive={isMetroActive}
        />
      </div>

      {/* Legend (Bottom Left) */}
      <div className="absolute bottom-4 left-4 z-[1000] pointer-events-auto">
        <MapLegend />
      </div>

      {/* Mode Indicator */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full text-[10px] text-cyan-400 font-mono pointer-events-none">
        LEAFLET MAP MODE
      </div>
    </div>
  );
};
