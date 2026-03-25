import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';

interface TechPictorialBarProps {
  data: Array<{ name: string; value: number }>;
  color?: string;
  symbol?: 'rect' | 'roundRect' | 'circle';
  onElementClick?: (name: string, value: number) => void;
}

export const TechPictorialBar = ({ 
  data,
  color = '#0ea5e9', // Sky 500
  symbol = 'rect',
  onElementClick
}: TechPictorialBarProps) => {
  
  const option = useMemo(() => {
    // Sort data for better visualization
    const sortedData = [...data].sort((a, b) => a.value - b.value);
    const categories = sortedData.map(d => d.name);
    const values = sortedData.map(d => d.value);
    const maxVal = Math.max(...values);

    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow'
        },
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        borderColor: color,
        textStyle: { color: '#fff' }
      },
      grid: {
        top: 10,
        bottom: 10,
        left: 10,
        right: 40, // Space for labels on right
        containLabel: true
      },
      xAxis: {
        show: false,
        type: 'value',
        max: maxVal * 1.1 // Give some headroom
      },
      yAxis: {
        type: 'category',
        data: categories,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: {
          color: '#94a3b8',
          fontSize: 11,
          align: 'right',
          padding: [0, 10, 0, 0]
        }
      },
      series: [
        // 1. Background "Track" (Empty slots)
        {
          name: 'Total',
          type: 'pictorialBar',
          silent: true,
          itemStyle: {
            color: 'rgba(255, 255, 255, 0.05)'
          },
          symbol: symbol,
          symbolRepeat: 'fixed',
          symbolMargin: 2,
          symbolClip: false,
          symbolSize: [4, 12], // Width, Height of each block
          data: categories.map(() => maxVal * 1.1),
          z: 0,
          animation: false
        },
        // 2. Active Values (Filled slots)
        {
          name: '数量',
          type: 'pictorialBar',
          itemStyle: {
            color: {
              type: 'linear',
              x: 0, y: 0, x2: 1, y2: 0,
              colorStops: [
                { offset: 0, color: 'transparent' }, // Start transparent
                { offset: 1, color: color } // End solid
              ]
            },
            shadowBlur: 5,
            shadowColor: color
          },
          symbol: symbol,
          symbolRepeat: 'fixed',
          symbolMargin: 2,
          symbolClip: true,
          symbolSize: [4, 12],
          data: values,
          z: 1,
          // Right-side value label
          label: {
            show: true,
            position: 'right',
            offset: [10, 0],
            color: '#fff',
            fontSize: 12,
            fontFamily: 'monospace',
            formatter: '{c}'
          }
        }
      ]
    };
  }, [data, color, symbol]);

  const onEvents = useMemo(() => {
    if (!onElementClick) return {};
    return {
      'click': (params: any) => {
        onElementClick(params.name, params.value);
      }
    };
  }, [onElementClick]);

  return (
    <div className="w-full h-full">
      <ReactECharts 
        option={option} 
        style={{ height: '100%', width: '100%' }}
        onEvents={onEvents}
      />
    </div>
  );
};
