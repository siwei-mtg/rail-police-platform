import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';

interface TechBubbleChartProps {
  data: Array<{ name: string; value: number }>;
  /**
   * Base color for the bubbles.
   */
  color?: string;
  /**
   * Scale factor for bubble sizes. 
   * Adjust this to fit the container better.
   * @default 1
   */
  scale?: number;
}

interface Node {
  id: string;
  name: string;
  value: number;
  symbolSize: number;
  x: number;
  y: number;
  itemStyle: any;
}

export const TechBubbleChart = ({ 
  data,
  color = '#3b82f6', // Default blue-500
  scale = 1
}: TechBubbleChartProps) => {
  
  const option = useMemo(() => {
    // 1. Sort data by value descending to place largest first
    const sortedData = [...data].sort((a, b) => b.value - a.value);
    
    // 2. Calculate symbol sizes
    const maxValue = sortedData[0].value;
    const minValue = sortedData[sortedData.length - 1].value;
    
    // Map values to a generic radius range (relative to 100x100 container)
    // We assume the container is roughly 100x100 units
    const minRadius = 12 * scale;
    const maxRadius = 25 * scale;

    const nodes: Node[] = [];

    // Helper: Check collision with existing nodes
    const checkCollision = (x: number, y: number, r: number) => {
      for (const node of nodes) {
        const dx = x - node.x;
        const dy = y - node.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        // Add a small padding (2) to avoid touching
        if (distance < (r + (node.symbolSize / 2) + 2)) {
          return true;
        }
      }
      return false;
    };

    // 3. Place nodes using a spiral algorithm
    sortedData.forEach((item, index) => {
      // Calculate radius
      let radius = minRadius;
      if (maxValue !== minValue) {
        radius = minRadius + ((item.value - minValue) / (maxValue - minValue)) * (maxRadius - minRadius);
      }
      // If single item, use max
      if (sortedData.length === 1) radius = maxRadius;

      // Spiral placement
      let angle = 0;
      let dist = 0;
      let placed = false;
      const center = { x: 50, y: 50 }; // Center of 100x100 space
      
      // Safety break to prevent infinite loops
      let attempts = 0;
      const maxAttempts = 1000;

      while (!placed && attempts < maxAttempts) {
        // Calculate candidate position
        const candidateX = center.x + Math.cos(angle) * dist;
        const candidateY = center.y + Math.sin(angle) * dist;

        // First item always goes to center
        if (index === 0) {
          nodes.push({
            id: index.toString(),
            name: item.name,
            value: item.value,
            symbolSize: radius * 2, // symbolSize is diameter
            x: candidateX,
            y: candidateY,
            itemStyle: {
              color: 'rgba(59, 130, 246, 0.15)',
              borderColor: color,
              borderWidth: 1,
              shadowBlur: 10,
              shadowColor: color
            }
          });
          placed = true;
        } else {
          // Check collision
          if (!checkCollision(candidateX, candidateY, radius)) {
            nodes.push({
              id: index.toString(),
              name: item.name,
              value: item.value,
              symbolSize: radius * 2,
              x: candidateX,
              y: candidateY,
              itemStyle: {
                color: 'rgba(59, 130, 246, 0.15)',
                borderColor: color,
                borderWidth: 1,
                shadowBlur: 10,
                shadowColor: color
              }
            });
            placed = true;
          } else {
            // Spiral out
            angle += 0.5; // Radian step
            dist += 0.5;  // Distance step
          }
        }
        attempts++;
      }
    });

    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        formatter: '{b}: {c}',
        backgroundColor: 'rgba(0,0,0,0.8)',
        borderColor: color,
        textStyle: {
          color: '#fff'
        }
      },
      // Hide axes
      xAxis: { show: false, min: 0, max: 100, type: 'value' },
      yAxis: { show: false, min: 0, max: 100, type: 'value' },
      series: [
        {
          type: 'graph',
          layout: 'none', // Critical: Use manual x/y coordinates
          coordinateSystem: 'cartesian2d', // Use the xy axes we defined (0-100)
          roam: false,
          draggable: false, // Static
          label: {
            show: true,
            position: 'inside',
            formatter: '{val|{c}}\n{name|{b}}',
            rich: {
              val: {
                fontSize: 14,
                fontWeight: 'bold',
                color: '#fff',
                lineHeight: 20,
                align: 'center',
                textShadowColor: 'rgba(0,0,0,0.5)',
                textShadowBlur: 2
              },
              name: {
                fontSize: 10,
                color: 'rgba(255,255,255,0.7)',
                align: 'center',
                padding: [2, 0, 0, 0]
              }
            }
          },
          data: nodes,
          // Ensure the graph fits the container
          left: 'center',
          top: 'middle',
          width: '100%',
          height: '100%'
        }
      ]
    };
  }, [data, color, scale]);

  return (
    <div className="w-full h-full">
      <ReactECharts 
        option={option} 
        style={{ height: '100%', width: '100%' }}
      />
    </div>
  );
};
