import React from 'react';
import { cn } from '../ui/utils';
import { DataCollectionProgress, CollectionStep } from '../molecules/DataCollectionProgress';
import { Database, Wifi, Brain, Camera } from 'lucide-react';

interface DataCollectionModalProps {
  open: boolean;
  eventTitle?: string;
  steps: CollectionStep[];
  currentStep: number;
  className?: string;
}

export const DataCollectionModal = ({ 
  open, 
  eventTitle = "事件信息",
  steps,
  currentStep,
  className 
}: DataCollectionModalProps) => {
  if (!open) return null;

  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-auto">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-in fade-in duration-300" />

      {/* Modal Content */}
      <div className={cn(
        "relative bg-[#020617]/95 backdrop-blur-md border-2 border-cyan-500/50 rounded-lg shadow-2xl shadow-cyan-500/30",
        "w-full max-w-md p-6",
        "animate-in zoom-in-95 fade-in duration-300",
        className
      )}>
        {/* Animated Glow */}
        <div className="absolute inset-0 -z-10 bg-cyan-500/20 blur-2xl rounded-lg animate-pulse" />

        {/* Header */}
        <div className="mb-6 text-center">
          <div className="text-xs uppercase tracking-widest text-cyan-400 font-mono mb-2 flex items-center justify-center gap-2">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-ping" />
            <span>数据融合分析中</span>
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-ping" />
          </div>
          <h3 className="text-xl font-bold text-white">
            {eventTitle} 搜集中
          </h3>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
            <span>处理进度</span>
            <span className="text-cyan-400 font-bold">{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-slate-900/50 rounded-full overflow-hidden border border-slate-700/50">
            <div 
              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            >
              <div className="h-full w-full bg-white/20 animate-pulse" />
            </div>
          </div>
        </div>

        {/* Steps */}
        <DataCollectionProgress 
          steps={steps}
          currentStep={currentStep}
        />

        {/* Footer Info */}
        <div className="mt-6 pt-4 border-t border-slate-700/50">
          <div className="text-xs text-slate-500 font-mono text-center">
            正在从多个数据源聚合信息...
          </div>
        </div>

        {/* Corner Decorations */}
        <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyan-500" />
        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-cyan-500" />
        <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-cyan-500" />
        <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-cyan-500" />
      </div>
    </div>
  );
};

// Default steps configuration
export const DEFAULT_COLLECTION_STEPS: CollectionStep[] = [
  {
    id: 'cameras',
    label: '调取周边监控画面',
    icon: Camera,
    status: 'pending'
  },
  {
    id: 'database',
    label: '检索历史案事件库',
    icon: Database,
    status: 'pending'
  },
  {
    id: 'network',
    label: '联网公安信息平台',
    icon: Wifi,
    status: 'pending'
  },
  {
    id: 'ai',
    label: 'AI智能分析研判',
    icon: Brain,
    status: 'pending'
  }
];
