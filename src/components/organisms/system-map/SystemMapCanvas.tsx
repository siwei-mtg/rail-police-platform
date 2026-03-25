import React, { useRef, useState, useEffect } from 'react';
import { NetworkLayer } from './NetworkLayer';
import { ApplicationLayer } from './ApplicationLayer';
import { ZoomIn, ZoomOut, RefreshCw } from 'lucide-react';

export const SystemMapCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [scale, setScale] = useState(1);

  // Resize Observer to handle responsive SVG lines
  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setDimensions({
          width: entry.contentRect.width,
          height: entry.contentRect.height
        });
      }
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const handleZoomIn = () => setScale(prev => Math.min(prev + 0.1, 2));
  const handleZoomOut = () => setScale(prev => Math.max(prev - 0.1, 0.5));
  const handleReset = () => setScale(1);

  return (
    <div className="relative w-full h-full bg-[#020617] overflow-hidden flex flex-col">
      {/* Ambient light sources for glassmorphism effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute w-[600px] h-[600px] -top-40 left-[15%] rounded-full bg-blue-600/8 blur-[120px]" />
        <div className="absolute w-[400px] h-[400px] top-[20%] right-[5%] rounded-full bg-purple-600/8 blur-[100px]" />
        <div className="absolute w-[500px] h-[300px] bottom-0 left-[30%] rounded-full bg-cyan-600/6 blur-[100px]" />
      </div>

      {/* Controls */}
      <div className="absolute top-6 right-6 z-50 flex flex-col gap-2 bg-slate-900/80 p-2 rounded-lg border border-slate-700 backdrop-blur-md">
        <button onClick={handleZoomIn} className="p-2 hover:bg-slate-800 rounded text-slate-300 hover:text-white transition-colors">
          <ZoomIn size={20} />
        </button>
        <button onClick={handleZoomOut} className="p-2 hover:bg-slate-800 rounded text-slate-300 hover:text-white transition-colors">
          <ZoomOut size={20} />
        </button>
        <button onClick={handleReset} className="p-2 hover:bg-slate-800 rounded text-slate-300 hover:text-white transition-colors">
          <RefreshCw size={20} />
        </button>
      </div>

      {/* Main Canvas Area */}
      <div className="flex-1 relative overflow-hidden">
        <div 
          ref={containerRef}
          className="relative w-full h-full transition-transform duration-300 ease-out origin-center"
          style={{ transform: `scale(${scale})` }}
        >
          {/* Layer 1: Network Background */}
          <NetworkLayer />

          {/* Layer 2: Application Nodes & Connections */}
          {/* Only render if we have dimensions to avoid 0,0 coordinates */}
          {dimensions.width > 0 && (
            <ApplicationLayer width={dimensions.width} height={dimensions.height} />
          )}
        </div>
      </div>
    </div>
  );
};