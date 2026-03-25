import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';

interface TechRoseChartProps {
  data: Array<{ name: string; value: number }>;
  colors?: string[];
  onElementClick?: (name: string, value: number) => void;
  showLabelDetails?: boolean;
  legendPosition?: 'bottom' | 'right';
}

export const TechRoseChart = ({ 
  data,
  colors = ['#0ea5e9', '#3b82f6', '#8b5cf6', '#d946ef'], // Sky -> Blue -> Violet -> Fuchsia
  onElementClick,
  showLabelDetails = false,
  legendPosition = 'bottom'
}: TechRoseChartProps) => {
  
  const option = useMemo(() => {
    // Layout configurations based on legend position
    const isRightLegend = legendPosition === 'right';
    
    const legendConfig = isRightLegend ? {
      right: '0%',
      top: 'middle',
      orient: 'vertical',
      align: 'left'
    } : {
      bottom: '0%',
      left: 'center',
      orient: 'horizontal'
    };

    // If legend is on right, move chart left to prevent overlap
    const chartCenter = isRightLegend ? ['40%', '50%'] : ['50%', '45%'];

    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        borderColor: '#3b82f6',
        textStyle: {
          color: '#fff'
        },
        formatter: '{b} : {c} ({d}%)'
      },
      legend: {
        ...legendConfig,
        itemWidth: 10,
        itemHeight: 10,
        textStyle: {
          color: '#94a3b8',
          fontSize: 10
        },
        icon: 'circle'
      },
      series: [
        // Background Grid (Radar-like circles) for decoration
        {
          type: 'gauge',
          startAngle: 90,
          endAngle: -270,
          pointer: { show: false },
          progress: { show: false },
          detail: { show: false },
          axisLine: {
            lineStyle: {
              width: 1,
              color: [[1, 'rgba(255,255,255,0.05)']]
            }
          },
          axisTick: { show: false },
          splitLine: { show: false },
          axisLabel: { show: false },
          radius: '70%',
          center: chartCenter,
          z: 0
        },
        // Main Rose Chart
        {
          name: '分布',
          type: 'pie',
          radius: ['15%', '75%'], // Donut Rose
          center: chartCenter,
          roseType: 'radius',
          itemStyle: {
            borderRadius: 4,
            borderWidth: 0
          },
          label: {
            show: true,
            color: '#e2e8f0',
            fontSize: 11,
            // Updated formatter logic
            formatter: showLabelDetails ? '{b}\n{c} ({d}%)' : '{b}',
            lineHeight: 15
          },
          labelLine: {
            length: 6,
            length2: 8,
            smooth: true,
            lineStyle: {
              width: 1,
              type: 'solid',
              opacity: 0.5
            }
          },
          data: data.map((item, index) => ({
            value: item.value,
            name: item.name,
            itemStyle: {
              color: colors[index % colors.length],
              shadowBlur: 10,
              shadowColor: colors[index % colors.length]
            }
          }))
        },
        // Center decorative ring
        {
          type: 'pie',
          radius: ['0%', '10%'],
          center: chartCenter,
          silent: true,
          label: { show: false },
          itemStyle: {
            color: 'rgba(255,255,255,0.05)'
          },
          data: [{ value: 1 }]
        }
      ]
    };
  }, [data, colors, showLabelDetails, legendPosition]);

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
