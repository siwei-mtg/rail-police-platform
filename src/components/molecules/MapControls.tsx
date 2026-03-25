import React from 'react';
import { ZoomIn, ZoomOut, Flame, Map } from 'lucide-react';

interface MapControlsProps {
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  onToggleHeatmap?: () => void;
  onToggleMetro?: () => void;
  isHeatmapActive?: boolean;
  isMetroActive?: boolean;
}

export const MapControls: React.FC<MapControlsProps> = ({
  onZoomIn,
  onZoomOut,
  onToggleHeatmap,
  onToggleMetro,
  isHeatmapActive = false,
  isMetroActive = true,
}) => {
  return (
    <div className="flex flex-col gap-2">
      {/* Zoom Controls */}
      {onZoomIn && (
        <button
          onClick={onZoomIn}
          className="w-10 h-10 bg-slate-900/80 backdrop-blur-md border border-cyan-500/30 rounded-lg flex items-center justify-center text-cyan-400 hover:bg-cyan-500/20 hover:border-cyan-500/50 transition-all shadow-[0_0_15px_rgba(6,182,212,0.1)]"
          title="放大"
        >
          <ZoomIn className="w-5 h-5" />
        </button>
      )}
      
      {onZoomOut && (
        <button
          onClick={onZoomOut}
          className="w-10 h-10 bg-slate-900/80 backdrop-blur-md border border-cyan-500/30 rounded-lg flex items-center justify-center text-cyan-400 hover:bg-cyan-500/20 hover:border-cyan-500/50 transition-all shadow-[0_0_15px_rgba(6,182,212,0.1)]"
          title="缩小"
        >
          <ZoomOut className="w-5 h-5" />
        </button>
      )}

      {/* Heatmap Toggle */}
      {onToggleHeatmap && (
        <button
          onClick={onToggleHeatmap}
          className={`w-10 h-10 backdrop-blur-md border rounded-lg flex items-center justify-center transition-all shadow-[0_0_15px_rgba(6,182,212,0.1)] ${
            isHeatmapActive
              ? 'bg-cyan-500/30 border-cyan-500/70 text-cyan-300'
              : 'bg-slate-900/80 border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 hover:border-cyan-500/50'
          }`}
          title={isHeatmapActive ? '关闭热力图' : '开启热力图'}
        >
          <Flame className="w-5 h-5" />
        </button>
      )}

      {/* Metro Layer Toggle */}
      {onToggleMetro && (
        <button
          onClick={onToggleMetro}
          className={`w-10 h-10 backdrop-blur-md border rounded-lg flex items-center justify-center transition-all shadow-[0_0_15px_rgba(6,182,212,0.1)] ${
            isMetroActive
              ? 'bg-cyan-500/30 border-cyan-500/70 text-cyan-300'
              : 'bg-slate-900/80 border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 hover:border-cyan-500/50'
          }`}
          title={isMetroActive ? '隐藏地铁图层' : '显示地铁图层'}
        >
          <Map className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};