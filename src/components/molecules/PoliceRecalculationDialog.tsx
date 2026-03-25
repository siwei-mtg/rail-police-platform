import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, AlertTriangle, X, CheckCircle2, Radar } from 'lucide-react';

interface PoliceRecalculationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const PoliceRecalculationDialog: React.FC<PoliceRecalculationDialogProps> = ({
  isOpen,
  onClose,
  onConfirm
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="relative w-full max-w-md bg-[#0f172a] border border-cyan-500/30 rounded-lg shadow-2xl shadow-cyan-900/40 overflow-hidden"
          >
            {/* Header */}
            <div className="relative p-4 border-b border-cyan-500/30 bg-gradient-to-r from-cyan-950/80 to-slate-900/50 flex items-center gap-3">
              <div className="p-2 bg-cyan-500/20 rounded-lg border border-cyan-500/30 animate-pulse">
                <Radar className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-cyan-100 tracking-wide">警力态势重构</h3>
                <p className="text-[10px] text-cyan-400/70 font-mono uppercase">TACTICAL RESOURCE RE-EVALUATION</p>
              </div>
              <button 
                onClick={onClose}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-4">
              <div className="flex items-start gap-4 p-4 bg-cyan-950/30 border border-cyan-500/20 rounded-md">
                <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-sm text-cyan-100 font-medium">确认基于当前新点位计算？</p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    系统检测到目标位置变更。是否以“凤林站 (二次确认点)”为中心，重新计算周边最近警力分布？这将刷新左侧警力列表排序。
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={onClose}
                  className="px-4 py-2.5 rounded border border-slate-700 hover:bg-slate-800 text-slate-300 text-sm font-medium transition-colors"
                >
                  保持原状
                </button>
                <button
                  onClick={onConfirm}
                  className="px-4 py-2.5 rounded bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-bold shadow-lg shadow-cyan-500/20 transition-all flex items-center justify-center gap-2 group"
                >
                  <Radar className="w-4 h-4 group-hover:rotate-45 transition-transform" />
                  立即重算
                </button>
              </div>
            </div>

            {/* Decorative Corner */}
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-cyan-500/10 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-cyan-500/10 to-transparent pointer-events-none" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
