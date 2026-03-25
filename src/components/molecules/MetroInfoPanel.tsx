// Molecule: Metro Info Panel - 显示地铁站点详细信息的面板
import React from 'react';
import { MetroStationFeature } from '../atoms/MetroStationMarker';
import { X, MapPin, Navigation } from 'lucide-react';

interface MetroInfoPanelProps {
  station: MetroStationFeature | null;
  onClose: () => void;
}

export const MetroInfoPanel: React.FC<MetroInfoPanelProps> = ({
  station,
  onClose,
}) => {
  if (!station) return null;

  const { name, name_en } = station.properties;
  const [lng, lat] = station.geometry.coordinates;

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 pointer-events-auto animate-in fade-in slide-in-from-top-2 duration-300">
      <div className="bg-slate-900/95 backdrop-blur-md border border-cyan-500/30 rounded-lg shadow-[0_0_20px_rgba(6,182,212,0.2)] p-4 min-w-[300px]">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-cyan-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">{name}</h3>
              <p className="text-xs text-slate-400">{name_en}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-1 rounded hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-slate-300">
            <Navigation className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-slate-400">坐标:</span>
            <span className="font-mono text-xs">
              {lng.toFixed(6)}, {lat.toFixed(6)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/50 to-transparent" />
            <span className="text-xs text-slate-500 uppercase">Line 1</span>
            <div className="flex-1 h-px bg-gradient-to-l from-cyan-500/50 to-transparent" />
          </div>
        </div>
      </div>
    </div>
  );
};
