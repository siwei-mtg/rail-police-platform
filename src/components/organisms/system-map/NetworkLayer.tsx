import React from 'react';
import { NetworkRegion } from '../../molecules/system-map/NetworkRegion';
import { RAIL_TIERS } from '../../../data/system-map-topology';

interface NetworkLayerProps {
  className?: string;
}

export const NetworkLayer: React.FC<NetworkLayerProps> = ({ className }) => {
  return (
    <div className={`absolute inset-0 grid grid-cols-12 gap-3 p-3 pointer-events-none ${className}`}
      style={{ gridTemplateRows: '1fr 1fr 0.5fr' }}
    >
      
      {/* Public Security Network - Left Top (Biggest) */}
      <NetworkRegion 
        title="公安网" 
        color="blue"
        className="col-span-10 row-span-2 border-dashed"
      >
        {/* 6-tier horizontal bands */}
        <div className="absolute inset-0 flex flex-col pt-8">
          {RAIL_TIERS.map((tier, idx) => (
            <div
              key={tier.id}
              className="flex-1 relative border-b border-blue-500/10 last:border-b-0"
            >
              {/* Tier label on the left edge */}
              <div className="absolute left-2 top-1/2 -translate-y-1/2 z-10 flex items-center gap-1.5">
                <div className="w-1.5 h-5 rounded-full bg-blue-400/60" />
                <span className="text-xs text-blue-300 tracking-wider whitespace-nowrap">
                  {tier.label}
                </span>
              </div>
              {/* Subtle alternating band background */}
              {idx % 2 === 1 && (
                <div className="absolute inset-0 bg-blue-500/[0.02]" />
              )}
            </div>
          ))}
        </div>
        {/* Watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5">
          <div className="text-9xl font-bold text-blue-500">PSN</div>
        </div>
      </NetworkRegion>

      {/* Rail Transit Network - Right Top */}
      <NetworkRegion 
        title="轨交专网" 
        color="purple"
        className="col-span-2 row-span-2"
      >
        {/* 4-tier horizontal bands (no text labels) */}
        <div className="absolute inset-0 flex flex-col pt-8">
          {RAIL_TIERS.map((tier, idx) => (
            <div
              key={tier.id}
              className="flex-1 relative border-b border-purple-500/10 last:border-b-0"
            >
              {idx % 2 === 1 && (
                <div className="absolute inset-0 bg-purple-500/[0.02]" />
              )}
            </div>
          ))}
        </div>
        {/* Watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5">
           <div className="text-9xl font-bold text-purple-500">RTN</div>
        </div>
      </NetworkRegion>

      {/* Video Network - Bottom (Full Width) */}
      <NetworkRegion 
        title="视频专网" 
        color="cyan"
        className="col-span-12 row-span-1 border-dashed"
      >
        <div className="absolute inset-0 flex items-center justify-center opacity-5">
           <div className="text-9xl font-bold text-cyan-500">VN</div>
        </div>
      </NetworkRegion>

    </div>
  );
};