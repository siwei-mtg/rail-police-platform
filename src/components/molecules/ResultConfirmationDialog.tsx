import React from 'react';
import { CheckCircle, Archive, X } from 'lucide-react';

interface ResultConfirmationDialogProps {
  isOpen: boolean;
  time: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ResultConfirmationDialog: React.FC<ResultConfirmationDialogProps> = ({
  isOpen,
  time,
  onConfirm,
  onCancel
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-[400px] bg-[#0f172a] border border-green-500/30 rounded-lg shadow-[0_0_50px_rgba(34,197,94,0.2)] overflow-hidden animate-in zoom-in-95 duration-300">
        
        {/* Header Background */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-emerald-400"></div>
        
        <div className="p-6 flex flex-col items-center text-center gap-4">
          <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/50 mb-2">
            <CheckCircle className="w-8 h-8 text-green-400" />
          </div>
          
          <h2 className="text-xl font-bold text-white tracking-wide">走失人员已成功寻回</h2>
          
          <div className="flex flex-col gap-1 text-sm text-slate-400">
            <p>目标确认时间：<span className="text-green-400 font-mono font-bold text-base">{time}</span></p>
            <p>经现场民警确认，身份信息匹配无误。</p>
          </div>

          <div className="w-full h-px bg-slate-800 my-2"></div>
          
          <p className="text-white font-medium">警情处置已闭环，是否立即归档？</p>
          
          <div className="flex gap-3 w-full mt-2">
            <button 
              onClick={onCancel}
              className="flex-1 py-2 px-4 rounded border border-slate-600 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors text-sm"
            >
              稍后处理
            </button>
            <button 
              onClick={onConfirm}
              className="flex-1 py-2 px-4 rounded bg-green-600 hover:bg-green-500 text-white font-bold shadow-[0_0_15px_rgba(22,163,74,0.4)] transition-all flex items-center justify-center gap-2 text-sm"
            >
              <Archive className="w-4 h-4" />
              确认归档
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
