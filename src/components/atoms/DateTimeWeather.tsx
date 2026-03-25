import React, { useState, useEffect } from 'react';
import { CloudRain, Thermometer, Wind, Droplets } from 'lucide-react';
import { cn } from '../ui/utils';

export const DateTimeWeather = ({ className }: { className?: string }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      weekday: 'long'
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('zh-CN', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className={cn("flex items-center gap-6 text-sm font-mono", className)}>
      {/* Weather Section */}
      <div className="flex items-center gap-4 text-cyan-300/80 bg-cyan-950/20 px-3 py-1 rounded border border-cyan-500/20">
        <div className="flex items-center gap-2">
            <CloudRain size={16} className="text-cyan-400" />
            <span>中雨</span>
        </div>
        <div className="h-3 w-[1px] bg-cyan-500/30"></div>
        <div className="flex items-center gap-1">
            <Thermometer size={14} />
            <span>24°C</span>
        </div>
        <div className="hidden xl:flex items-center gap-3">
             <span className="flex items-center gap-1"><Wind size={12}/> 东南风 3级</span>
             <span className="flex items-center gap-1"><Droplets size={12}/> 82%</span>
        </div>
      </div>

      {/* Date Time Section */}
      <div className="flex flex-col items-end leading-none">
        <div className="text-lg font-bold text-white tracking-widest tabular-nums" style={{ textShadow: '0 0 10px rgba(6,182,212,0.5)' }}>
          {formatTime(time)}
        </div>
        <div className="text-[10px] text-cyan-400/70 mt-1 uppercase tracking-wider">
          {formatDate(time)}
        </div>
      </div>
    </div>
  );
};
