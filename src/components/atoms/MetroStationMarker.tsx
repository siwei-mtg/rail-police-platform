// Atom: Metro Station Marker - 渲染单个地铁站点
import React from 'react';

export interface MetroStationFeature {
  type: 'Feature';
  properties: {
    id: number;
    name: string;
    name_en: string;
    line: string;
    operator: string;
  };
  geometry: {
    type: 'Point';
    coordinates: number[];
  };
}

interface MetroStationMarkerProps {
  feature: MetroStationFeature;
  color?: string;
  size?: number;
  showLabel?: boolean;
  onClick?: () => void;
}

export const MetroStationMarker: React.FC<MetroStationMarkerProps> = React.memo(({
  feature,
  color = '#06b6d4',
  size = 8,
  showLabel = true,
  onClick,
}) => {
  // 简单投影函数：将经纬度映射到百分比坐标
  const projectCoord = (lng: number, lat: number) => {
    const bounds = {
      minLng: 120.30,
      maxLng: 120.68,
      minLat: 29.90,
      maxLat: 30.20,
    };
    
    const x = ((lng - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * 100;
    const y = ((lat - bounds.minLat) / (bounds.maxLat - bounds.minLat)) * 100;
    
    return { x, y: 100 - y }; // 翻转Y轴
  };

  const [lng, lat] = feature.geometry.coordinates;
  const { x, y } = projectCoord(lng, lat);

  // 过滤出界的站点
  if (x < 0 || x > 100 || y < 0 || y > 100) {
    return null;
  }

  return (
    <g
      className={`metro-station ${onClick ? 'cursor-pointer' : ''} group`}
      onClick={onClick}
    >
      {/* 外圈光晕 */}
      <circle
        cx={x}
        cy={y}
        r={size * 1.5}
        fill={color}
        opacity={0.2}
        className="animate-pulse"
      />
      
      {/* 中圈 */}
      <circle
        cx={x}
        cy={y}
        r={size}
        fill={color}
        opacity={0.6}
      />
      
      {/* 内圈 */}
      <circle
        cx={x}
        cy={y}
        r={size * 0.5}
        fill="white"
        className="transition-all group-hover:r-6"
      />

      {/* 站点标签 */}
      {showLabel && (
        <text
          x={x}
          y={y - size - 4}
          textAnchor="middle"
          fill="white"
          fontSize="10"
          fontWeight="500"
          className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            textShadow: '0 0 4px rgba(0,0,0,0.8), 0 0 8px rgba(6,182,212,0.6)',
          }}
        >
          {feature.properties.name}
        </text>
      )}
    </g>
  );
});