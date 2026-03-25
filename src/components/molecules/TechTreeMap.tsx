import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';

interface TechTreeMapProps {
  data: Array<{ name: string; value: number }>;
  color?: string;
  onElementClick?: (name: string, value: number) => void;
}

export const TechTreeMap = ({ 
  data,
  color = '#3b82f6', // Default blue-500
  onElementClick
}: TechTreeMapProps) => {
  
  const option = useMemo(() => {
    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        formatter: '{b}: {c}',
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        borderColor: color,
        textStyle: {
          color: '#fff'
        }
      },
      series: [
        {
          type: 'treemap',
          left: 'center',
          top: 'middle',
          width: '95%',
          height: '90%',
          roam: false, 
          nodeClick: false, 
          breadcrumb: { show: false },
          // Use the single base color uniformly
          itemStyle: {
            borderColor: '#020617', // Match dashboard background for clean separation
            borderWidth: 1,
            gapWidth: 1,
            borderRadius: 2,
            color: color // Force uniform color for all items
          },
          label: {
            show: true,
            formatter: '{b}\n{c}',
            color: '#fff',
            fontSize: 12,
            fontWeight: 'bold'
          },
          data: data,
          levels: [
            {
              itemStyle: {
                normal: {
                  borderColor: '#020617',
                  borderWidth: 1,
                  gapWidth: 1,
                  color: color // Ensure uniform color at this level too
                }
              }
            }
          ],
          // Remove colorAlpha to prevent transparency variation
          color: [color], 
        }
      ]
    };
  }, [data, color]);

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
