import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';

interface TechRingChartProps {
  data: Array<{ name: string; value: number }>;
  centerTitle?: string;
  totalValue?: number | string;
  colors?: string[];
  onElementClick?: (name: string, value: number) => void;
}

export const TechRingChart = ({ 
  data, 
  centerTitle = "总数", 
  totalValue,
  colors = [
    '#0ea5e9', '#f59e0b', '#ef4444', '#10b981', '#8b5cf6'
  ],
  onElementClick
}: TechRingChartProps) => {
  const total = useMemo(() => {
    if (totalValue !== undefined) return totalValue;
    return data.reduce((sum, item) => sum + item.value, 0);
  }, [data, totalValue]);

  const option = useMemo(() => {
    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(0,0,0,0.8)',
        borderColor: '#0ea5e9',
        textStyle: {
          color: '#fff'
        }
      },
      legend: {
        show: false
      },
      title: {
        text: `${centerTitle}\n${total}`,
        left: 'center',
        top: 'center',
        textStyle: {
          color: '#fff',
          fontSize: 16,
          fontWeight: 'bold',
          lineHeight: 24,
          textShadowColor: 'rgba(255,255,255,0.3)',
          textShadowBlur: 5
        }
      },
      series: [
        // Inner Glow Ring (Unified Glow)
        {
          name: 'Inner Glow',
          type: 'pie',
          radius: ['36%', '40%'],
          silent: true,
          label: { show: false },
          itemStyle: {
            color: 'rgba(14, 165, 233, 0.2)',
            shadowBlur: 20,
            shadowColor: '#0ea5e9'
          },
          data: [{ value: 1 }]
        },
        // Main Data Ring
        {
          name: centerTitle, // Use center title as series name for tooltip
          type: 'pie',
          radius: ['45%', '65%'],
          center: ['50%', '50%'],
          avoidLabelOverlap: true,
          padAngle: 5,
          itemStyle: {
            borderRadius: 6,
            borderColor: 'transparent',
            borderWidth: 2
          },
          label: {
            show: true,
            position: 'outside',
            formatter: '{b}\n{d}%',
            color: 'inherit',
            fontSize: 12,
            lineHeight: 18,
            alignTo: 'labelLine'
          },
          labelLayout: {
            hideOverlap: false
          },
          emphasis: {
            scale: true,
            scaleSize: 8,
            label: {
              show: true,
              fontSize: 14,
              fontWeight: 'bold'
            }
          },
          labelLine: {
            show: true,
            length: 10,
            length2: 10,
            lineStyle: {
              width: 1,
              type: 'solid'
            }
          },
          data: data,
          color: colors
        }
      ]
    };
  }, [data, total, centerTitle, colors]);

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
