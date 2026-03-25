// Molecule: Metro Map Layer - 组合线路和站点的完整地铁图层
import React from 'react';
import { MetroLineLayer, MetroLineFeature } from '../atoms/MetroLineLayer';
import { MetroStationMarker, MetroStationFeature } from '../atoms/MetroStationMarker';

interface MetroMapLayerProps {
  lines: MetroLineFeature[];
  stations: MetroStationFeature[];
  lineColor?: string;
  stationColor?: string;
  showStationLabels?: boolean;
  onSelectStation?: (station: MetroStationFeature) => void;
  visible?: boolean;
}

export const MetroMapLayer: React.FC<MetroMapLayerProps> = React.memo(({
  lines,
  stations,
  lineColor = '#06b6d4',
  stationColor = '#06b6d4',
  showStationLabels = true,
  onSelectStation,
  visible = true,
}) => {
  if (!visible) return null;

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{ zIndex: 5 }}
    >
      {/* 地铁线路图层 */}
      <g className="metro-lines">
        {lines.map((line) => (
          <MetroLineLayer
            key={line.properties.id}
            feature={line}
            color={lineColor}
            width={0.3}
            opacity={0.9}
          />
        ))}
      </g>

      {/* 地铁站点图层 */}
      <g className="metro-stations pointer-events-auto">
        {stations.map((station) => (
          <MetroStationMarker
            key={station.properties.id}
            feature={station}
            color={stationColor}
            size={0.8}
            showLabel={showStationLabels}
            onClick={() => onSelectStation?.(station)}
          />
        ))}
      </g>
    </svg>
  );
});