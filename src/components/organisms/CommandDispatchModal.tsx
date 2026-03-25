import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, X, Clock, MapPin, FileText, Shield, User, MessageSquare } from 'lucide-react';
import { cn } from '../ui/utils';
import { PoliceUnit } from '../molecules/PoliceUnitCard';
import { Anomaly } from '../molecules/AnomalyListItem';

interface CommandDispatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  unit: PoliceUnit | null;
  incident: Anomaly | null;
  onConfirm?: () => void;
}

export const CommandDispatchModal = ({ 
  isOpen, 
  onClose, 
  unit, 
  incident,
  onConfirm 
}: CommandDispatchModalProps) => {
  if (!unit || !incident) return null;

  const handleSend = () => {
    if (onConfirm) onConfirm();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md bg-[#020617] border border-cyan-500/30 rounded-xl shadow-2xl overflow-hidden pointer-events-auto"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-cyan-900/40 to-blue-900/40 p-4 border-b border-cyan-500/30 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-cyan-500/20 rounded border border-cyan-500/30">
                  <Send className="text-cyan-400" size={18} />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm tracking-wider uppercase">指令发布确认</h3>
                  <p className="text-[10px] text-cyan-300/70 font-mono">COMMAND DISPATCH TERMINAL</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-1 hover:bg-white/10 rounded text-slate-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="p-5 space-y-6">
              {/* Target Unit */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-slate-400 uppercase tracking-widest font-bold">
                  <User size={12} className="text-cyan-400" />
                  <span>执行力量</span>
                </div>
                <div className="bg-cyan-950/20 border border-cyan-500/20 p-3 rounded flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full border border-cyan-500/30 overflow-hidden bg-slate-800">
                      {unit.leaderAvatar ? (
                        <img src={unit.leaderAvatar} alt={unit.leaderName} className="w-full h-full object-cover" />
                      ) : (
                        <Shield className="text-cyan-400" size={20} />
                      )}
                    </div>
                    <div>
                      <div className="text-white font-bold">{unit.leaderName || unit.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono uppercase">
                        {unit.leaderType ? (unit.leaderType === 'officer' ? '民警' : unit.leaderType === 'assistant' ? '辅警' : '保安') : unit.type} | {unit.name}
                      </div>
                    </div>
                  </div>
                  <div className="px-2 py-0.5 bg-green-500/20 border border-green-500/30 rounded text-[10px] text-green-400 font-bold uppercase">
                    就绪
                  </div>
                </div>
              </div>

              {/* Incident Details */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-slate-400 uppercase tracking-widest font-bold">
                  <FileText size={12} className="text-cyan-400" />
                  <span>警情简报</span>
                </div>
                
                <div className="space-y-3 bg-black/40 border border-white/5 p-4 rounded-lg">
                  {/* ID & Time */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <div className="text-[10px] text-slate-500 uppercase flex items-center gap-1">
                        <Shield size={10} /> 警情编号
                      </div>
                      <div className="text-xs text-cyan-200 font-mono font-bold tracking-tight">{incident.id}</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-[10px] text-slate-500 uppercase flex items-center gap-1">
                        <Clock size={10} /> 发生时间
                      </div>
                      <div className="text-xs text-white font-mono">{incident.time} (当前)</div>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="space-y-1 pt-2 border-t border-white/5">
                    <div className="text-[10px] text-slate-500 uppercase flex items-center gap-1">
                      <MapPin size={10} /> 案发位置
                    </div>
                    <div className="text-xs text-white font-medium">绍兴轨道交通 1号线 - 城市广场站</div>
                    <div className="text-[10px] text-slate-500 font-mono">坐标: {incident.location[0].toFixed(4)}, {incident.location[1].toFixed(4)}</div>
                  </div>

                  {/* Description */}
                  <div className="space-y-1 pt-2 border-t border-white/5">
                    <div className="text-[10px] text-slate-500 uppercase flex items-center gap-1">
                      <MessageSquare size={10} /> 任务详情
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed italic">
                      {incident.description || "具体案情见附件，请立即前往现场支援并反馈进度。"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="pt-2">
                <button 
                  onClick={handleSend}
                  className="w-full group relative flex items-center justify-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 rounded-lg transition-all shadow-lg shadow-cyan-900/20 active:scale-[0.98]"
                >
                  <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  <span>立即下发数字化指令</span>
                  
                  {/* Decorative corner */}
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-white rotate-45" />
                </button>
                <p className="text-center mt-3 text-[10px] text-slate-500 font-mono">
                  指令一旦下发，执行人员终端将立即强制提醒
                </p>
              </div>
            </div>

            {/* Corner Decorations */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-cyan-500/50 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-cyan-500/50 pointer-events-none" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
