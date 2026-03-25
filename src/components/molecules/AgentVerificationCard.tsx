import React from 'react';
import { Send, Smartphone, CheckCircle2 } from 'lucide-react';
import { cn } from '../ui/utils';

interface AgentVerificationCardProps {
  images: string[];
  officerName: string;
  onConfirm: () => void;
  isConfirmed?: boolean;
}

export const AgentVerificationCard = ({ images, officerName, onConfirm, isConfirmed }: AgentVerificationCardProps) => {
  return (
    <div className="w-full bg-cyan-950/20 border border-cyan-500/30 rounded-lg p-4 mt-2 animate-in fade-in slide-in-from-bottom-2">
      <div className="flex items-center gap-2 mb-2 text-cyan-300">
        <Smartphone size={16} />
        <span className="text-xs font-bold uppercase">人机协同核验</span>
      </div>
      
      <p className="text-xs text-slate-300 mb-3 leading-relaxed">
        已生成包含 <span className="text-cyan-400 font-medium">{images.length} 张</span> 高置信度抓拍的核验任务包。
      </p>

      <div className="grid grid-cols-4 gap-2 mb-4">
        {images.map((img, idx) => (
            <div key={idx} className="aspect-square rounded-md overflow-hidden border border-white/10 relative group">
                <img src={img} alt={`Match ${idx}`} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
        ))}
      </div>
      
      <div className="text-xs text-slate-400 mb-3 flex items-center justify-between bg-slate-900/50 p-2 rounded">
        <span>接收终端:</span>
        <span className="text-cyan-200 font-mono">{officerName}</span>
      </div>
      
      <button 
        onClick={onConfirm}
        disabled={isConfirmed}
        className={cn(
            "w-full flex items-center justify-center gap-2 py-2 rounded text-xs font-bold transition-all",
            isConfirmed 
              ? "bg-green-500/20 text-green-400 border border-green-500/30 cursor-default" 
              : "bg-cyan-600 hover:bg-cyan-500 text-black shadow-lg shadow-cyan-900/20 active:scale-[0.98]"
        )}
      >
        {isConfirmed ? (
            <>
                <CheckCircle2 size={14} />
                <span>指令已下发</span>
            </>
        ) : (
            <>
                <Send size={14} />
                <span>一键推送至终端</span>
            </>
        )}
      </button>
    </div>
  );
};
