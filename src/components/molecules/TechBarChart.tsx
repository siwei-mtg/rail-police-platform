import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';

interface TechBarChartProps {
  data: Array<{ name: string; value: number }>;
  color?: string; // Main color (hex)
}

export const TechBarChart = ({ 
  data, 
  color = '#0ea5e9' 
}: TechBarChartProps) => {

  const option = useMemo(() => {
    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow', // 'shadow' as default; can also be 'line' or 'cross'
          shadowStyle: {
            color: 'rgba(255, 255, 255, 0.05)'
          }
        },
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        borderColor: color,
        textStyle: { color: '#fff' }
      },
      grid: {
        top: 30, // Reduced from 35 to give more space
        right: 10,
        bottom: 0,
        left: 10,
        containLabel: true
      },
      xAxis: {
        type: 'category',
        data: data.map(d => d.name),
        axisLine: { 
          show: true,
          lineStyle: {
            color: 'rgba(255, 255, 255, 0.1)' 
          }
        },
        axisTick: { show: false },
        axisLabel: {
          color: '#94a3b8',
          fontSize: 10,
          margin: 8, // Reduced margin
          interval: 'auto' 
        },
      },
      yAxis: {
        type: 'value',
        axisLine: { show: false },
        axisTick: { show: false },
        splitLine: {
          show: true,
          lineStyle: {
            color: 'rgba(255, 255, 255, 0.05)',
            type: 'dashed'
          }
        },
        axisLabel: {
          color: '#94a3b8',
          fontSize: 10
        }
      },
      series: [
        {
          name: 'Count',
          type: 'bar',
          barWidth: '60%',
          itemStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: color }, // Top color
                { offset: 1, color: `${color}33` } // Bottom color (transparent-ish)
              ]
            },
            borderRadius: [2, 2, 0, 0]
          },
          data: data.map(d => d.value),
          animationDelay: (idx: number) => idx * 10,
        }
      ]
    };
  }, [data, color]);

  return (
    <div className="w-full h-full">
      <ReactECharts 
        option={option} 
        style={{ height: '100%', width: '100%' }}
      />
    </div>
  );
};
