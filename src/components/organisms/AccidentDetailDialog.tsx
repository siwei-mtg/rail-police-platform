import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { InfoRow } from '../molecules/InfoRow';
import { AccidentPoint } from '../organisms/TrafficMapGL';
import { AlertTriangle, MapPin, Activity } from 'lucide-react';

interface AccidentDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  accident: AccidentPoint | null;
}

export const AccidentDetailDialog = ({ open, onOpenChange, accident }: AccidentDetailDialogProps) => {
  if (!accident) return null;

  const getLevelText = (level: string) => {
    switch(level) {
      case 'high': return '重大事故';
      case 'medium': return '一般事故';
      default: return '轻微事故';
    }
  };

  const getLevelColor = (level: string) => {
    switch(level) {
      case 'high': return 'text-red-400 bg-red-500/10 border-red-500/20';
      case 'medium': return 'text-orange-400 bg-orange-500/10 border-orange-500/20';
      default: return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#0f172a]/95 backdrop-blur-xl border border-slate-700/50 text-slate-200 max-w-sm sm:max-w-md shadow-2xl shadow-cyan-900/20">
        <DialogHeader className="border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
             <div className={`p-2 rounded-lg border ${getLevelColor(accident.level).replace('text-', '').split(' ')[1]} ${getLevelColor(accident.level).split(' ')[0]}`}>
                <AlertTriangle className="w-5 h-5" />
             </div>
             <div>
                <DialogTitle className="text-lg font-bold tracking-wide text-white">事故详情档案</DialogTitle>
                <DialogDescription className="text-slate-400 text-xs mt-1">
                  编号: {Math.random().toString(36).substr(2, 9).toUpperCase()}
                </DialogDescription>
             </div>
          </div>
        </DialogHeader>
        
        <div className="space-y-4 py-2">
            {/* Main Info */}
            <div className="grid grid-cols-2 gap-3">
                 <div className={`p-3 rounded-md border flex flex-col items-center justify-center gap-1 ${getLevelColor(accident.level)}`}>
                    <span className="text-xs opacity-80">事故等级</span>
                    <span className="font-bold">{getLevelText(accident.level)}</span>
                 </div>
                 <div className="bg-slate-900/50 p-3 rounded-md border border-slate-800/50 flex flex-col items-center justify-center gap-1">
                    <span className="text-slate-500 text-xs">事故形态</span>
                    <span className="text-cyan-400 font-bold">{accident.shape}</span>
                 </div>
            </div>

            <div className="space-y-1 bg-slate-900/30 p-4 rounded-lg border border-slate-800/30">
               <div className="flex items-center gap-2 mb-2 text-cyan-500 font-medium text-sm">
                  <MapPin className="w-4 h-4" /> <span>位置信息</span>
               </div>
               <InfoRow label="路段名称" value={accident.road || '未知路段'} />
               <InfoRow label="经纬度" value={`${accident.lng?.toFixed(4) ?? '-'}, ${accident.lat?.toFixed(4) ?? '-'}`} />
            </div>

            <div className="space-y-1 bg-slate-900/30 p-4 rounded-lg border border-slate-800/30">
               <div className="flex items-center gap-2 mb-2 text-cyan-500 font-medium text-sm">
                  <Activity className="w-4 h-4" /> <span>环境与车辆</span>
               </div>
               <InfoRow label="天气状况" value={accident.weather} />
               <InfoRow label="车辆类型" value={accident.vehicle} />
               <InfoRow label="违法行为" value={accident.violation} />
               <InfoRow label="防护设施" value={accident.facility} />
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
