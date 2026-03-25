import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';

interface TechAreaChartProps {
  data: Array<{ name: string; value: number }>;
  color?: string; // Main color (hex)
}

export const TechAreaChart = ({ 
  data, 
  color = '#0ea5e9' 
}: TechAreaChartProps) => {

  const option = useMemo(() => {
    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'line',
          lineStyle: {
            color: color,
            width: 1,
            type: 'dashed'
          }
        },
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        borderColor: color,
        textStyle: { color: '#fff' }
      },
      grid: {
        top: 10,
        right: 10,
        bottom: 0,
        left: 0,
        containLabel: true
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: data.map(d => d.name),
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: {
          color: '#94a3b8',
          fontSize: 11,
          margin: 10
        },
        splitLine: {
          show: true,
          lineStyle: {
            color: 'rgba(255, 255, 255, 0.05)',
            type: 'dashed'
          }
        }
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
          fontSize: 11
        }
      },
      series: [
        {
          name: 'Trend',
          type: 'line',
          smooth: true,
          symbol: 'circle',
          symbolSize: 6,
          showSymbol: false,
          lineStyle: {
            width: 3,
            color: color,
            shadowColor: color,
            shadowBlur: 10
          },
          itemStyle: {
            color: color,
            borderColor: '#fff',
            borderWidth: 2
          },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0, y: 0, x2: 0, y2: 1,
              colorStops: [
                { offset: 0, color: color }, // Start color
                { offset: 1, color: 'transparent' } // End color
              ],
            },
            opacity: 0.3
          },
          data: data.map(d => d.value)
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
