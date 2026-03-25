import React from 'react';
import { MapPin } from 'lucide-react';
import { MapLegend } from '../molecules/MapLegend';
import { MapControls } from '../molecules/MapControls';

export const TrafficMapBackground = () => {
  return (
    <div className="absolute inset-0 w-full h-full bg-[#0a1628] z-0 overflow-hidden pointer-events-auto">
      {/* Grid Lines Atom */}
      <div className="absolute inset-0" 
           style={{ 
             backgroundImage: 'linear-gradient(rgba(0, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 255, 0.05) 1px, transparent 1px)', 
             backgroundSize: '40px 40px' 
           }}>
      </div>
      
      {/* Vector Paths Molecule */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] opacity-30 blur-[1px]">
         <svg viewBox="0 0 100 100" className="w-full h-full stroke-[hsl(var(--primary))] fill-none stroke-[0.5]">
            <path d="M10,10 Q30,50 50,50 T90,90" />
            <path d="M10,90 Q40,40 50,50 T90,10" />
            <path d="M50,10 V90" />
            <path d="M10,50 H90" />
            <circle cx="50" cy="50" r="30" className="stroke-[hsl(var(--primary))/0.5]" />
            {/* Added more paths for full screen density */}
            <path d="M0,0 L100,100" opacity="0.2" />
            <path d="M100,0 L0,100" opacity="0.2" />
         </svg>
      </div>

      {/* Hotspots Atoms - Positioned relatively to screen */}
      <div className="absolute top-1/3 left-1/4 animate-pulse">
         <MapPin className="text-red-500 w-10 h-10 drop-shadow-[0_0_10px_rgba(239,68,68,0.8)]" fill="currentColor" />
      </div>
      <div className="absolute bottom-1/3 right-1/3 animate-pulse delay-700">
         <MapPin className="text-orange-500 w-8 h-8 drop-shadow-[0_0_10px_rgba(249,115,22,0.8)]" fill="currentColor" />
      </div>
      <div className="absolute top-1/2 right-1/4 animate-pulse delay-300">
         <MapPin className="text-yellow-500 w-8 h-8 drop-shadow-[0_0_10px_rgba(234,179,8,0.8)]" fill="currentColor" />
      </div>
      
      {/* Random extra pins for scale */}
      <div className="absolute top-1/4 left-1/2 animate-pulse delay-500">
         <MapPin className="text-red-500 w-6 h-6 drop-shadow-[0_0_10px_rgba(239,68,68,0.8)]" fill="currentColor" />
      </div>
      <div className="absolute bottom-1/4 left-10 animate-pulse delay-200">
         <MapPin className="text-yellow-500 w-6 h-6 drop-shadow-[0_0_10px_rgba(234,179,8,0.8)]" fill="currentColor" />
      </div>

      {/* Extracted Molecules */}
      <div className="absolute bottom-8 right-8 z-20">
        <MapControls />
      </div>
      
      <div className="absolute bottom-8 left-8 z-20">
         <MapLegend />
      </div>
    </div>
  );
};
