import React from 'react';
import { TechCard } from '../molecules/TechCard';
import { cn } from '../ui/utils';

interface AlertItem {
  id: number;
  location: string;
  time: string;
  level: 'high' | 'medium' | 'low';
}

const mockAlerts: AlertItem[] = [
  { id: 1, location: '中山路与建国路口', time: '10:11 AM', level: 'high' },
  { id: 2, location: '环城西路高架入口', time: '10:12 AM', level: 'medium' },
  { id: 3, location: '人民广场东侧', time: '10:13 AM', level: 'medium' },
  { id: 4, location: '火车站北广场', time: '10:14 AM', level: 'low' },
  { id: 5, location: '长江大桥主桥面', time: '10:15 AM', level: 'low' },
];

interface LiveAlertFeedProps {
  className?: string;
}

export const LiveAlertFeed = ({ className }: LiveAlertFeedProps) => {
  return (
    <TechCard title="实时警情播报" className={cn("h-full", className)}>
      <div className="flex flex-col gap-2 overflow-y-auto h-full pr-2 custom-scrollbar">
        {mockAlerts.map((alert) => (
          <div key={alert.id} className="flex items-center justify-between p-2 bg-white/5 border border-[hsl(var(--border))] hover:bg-white/10 transition-colors rounded text-sm group cursor-pointer">
            <div className="flex items-center gap-2">
              <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                alert.level === 'high' ? 'bg-[hsl(var(--destructive))]' : 
                alert.level === 'medium' ? 'bg-orange-400' : 'bg-yellow-400'
              }`}></div>
              <span className="text-gray-300 group-hover:text-white transition-colors">{alert.location}</span>
            </div>
            <span className="text-xs text-[hsl(var(--muted-foreground))] font-mono">{alert.time}</span>
          </div>
        ))}
      </div>
    </TechCard>
  );
};
