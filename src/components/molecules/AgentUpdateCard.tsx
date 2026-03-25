import React from 'react';
import { RefreshCcw, Shield, CheckCircle2 } from 'lucide-react';
import { cn } from '../ui/utils';
import { PoliceUnit } from './PoliceUnitCard';

interface AgentUpdateCardProps {
  unit: PoliceUnit;
  onConfirm: () => void;
  isConfirmed?: boolean;
}

export const AgentUpdateCard = ({ unit, onConfirm, isConfirmed }: AgentUpdateCardProps) => {
  return (
    <div className="w-full bg-blue-950/20 border border-blue-500/30 rounded-lg p-4 mt-2 animate-in fade-in slide-in-from-bottom-2">
      <div className="flex items-center gap-2 mb-2 text-blue-300">
        <Shield size={16} />
        <span className="text-xs font-bold uppercase">现场处置反馈</span>
      </div>
      
      <p className="text-xs text-slate-300 mb-3 leading-relaxed">
        前方民警 <span className="text-blue-400 font-medium">{unit.leaderName || unit.name}</span> 已到达现场并与报警人汇合。现场已补充更详细的失踪者特征描述，是否立即同步至指挥中心警情看板？
      </p>
      
      <button 
        onClick={onConfirm}
        disabled={isConfirmed}
        className={cn(
            "w-full flex items-center justify-center gap-2 py-2 rounded text-xs font-bold transition-all",
            isConfirmed 
              ? "bg-green-500/20 text-green-400 border border-green-500/30 cursor-default" 
              : "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20 active:scale-[0.98]"
        )}
      >
        {isConfirmed ? (
            <>
                <CheckCircle2 size={14} />
                <span>详情已同步</span>
            </>
        ) : (
            <>
                <RefreshCcw size={14} />
                <span>确认同步详情</span>
            </>
        )}
      </button>
    </div>
  );
};