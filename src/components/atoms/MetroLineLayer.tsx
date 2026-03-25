// Atom: Metro Line Layer - 渲染单条地铁线路
import React from 'react';

export interface MetroLineFeature {
  type: 'Feature';
  properties: {
    id: number;
    name: string;
    ref: string;
    railway: string;
  };
  geometry: {
    type: 'LineString';
    coordinates: number[][];
  };
}

interface MetroLineLayerProps {
  feature: MetroLineFeature;
  color?: string;
  width?: number;
  opacity?: number;
}

// 简化坐标点 - 每N个点取一个，减少渲染负担
const simplifyCoordinates = (coords: number[][], interval: number = 3): number[][] => {
  if (coords.length <= 2) return coords;
  const simplified = [coords[0]]; // 保留起点
  for (let i = interval; i < coords.length - 1; i += interval) {
    simplified.push(coords[i]);
  }
  simplified.push(coords[coords.length - 1]); // 保留终点
  return simplified;
};

export const MetroLineLayer: React.FC<MetroLineLayerProps> = React.memo(({
  feature,
  color = '#06b6d4',
  width = 2,
  opacity = 0.8,
}) => {
  // 简单投影函数：将经纬度映射到百分比坐标
  const projectCoord = (lng: number, lat: number) => {
    // 绍兴地铁覆盖范围大致: lng 120.32-120.66, lat 29.92-30.18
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

  // 简化坐标以提升性能
  const simplifiedCoords = simplifyCoordinates(feature.geometry.coordinates, 5);

  // 生成SVG路径
  const pathData = simplifiedCoords
    .map((coord, index) => {
      const { x, y } = projectCoord(coord[0], coord[1]);
      return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');

  return (
    <path
      d={pathData}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeOpacity={opacity}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="transition-all duration-300"
      style={{
        filter: `drop-shadow(0 0 ${width * 2}px ${color})`,
      }}
    />
  );
});