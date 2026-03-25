import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Send, Clock, MapPin, FileText, Shield, User, Loader2 } from 'lucide-react';
import { cn } from '../ui/utils';
import { PoliceUnit } from './PoliceUnitCard';
import { Anomaly } from './AnomalyListItem';

interface AgentDispatchCardProps {
  unit: PoliceUnit;
  incident: Anomaly;
  onConfirm: () => void;
  className?: string;
  isDisabled?: boolean;
}

export const AgentDispatchCard = ({ 
  unit, 
  incident,
  onConfirm,
  className,
  isDisabled
}: AgentDispatchCardProps) => {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // If it's already disabled (e.g. mounting from history as confirmed), show immediately
    if (isDisabled) {
        setIsReady(true);
        return;
    }

    const timer = setTimeout(() => setIsReady(true), 2000);
    return () => clearTimeout(timer);
  }, [isDisabled]);

  if (!isReady) {
    return (
      <div className={cn("relative w-full h-48 bg-[#020617] border border-cyan-500/30 rounded-xl mt-4 overflow-hidden flex flex-col items-center justify-center", className)}>
         {/* Grid Background */}
         <div className="absolute inset-0 bg-[linear-gradient(to_right,#083344_1px,transparent_1px),linear-gradient(to_bottom,#083344_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20" />
         
         {/* Scanning Line */}
         <motion.div 
            className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent shadow-[0_0_15px_rgba(6,182,212,0.8)]"
            animate={{ top: ["0%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
         />

         <div className="relative z-10 flex flex-col items-center gap-3">
             <div className="relative">
                <div className="absolute inset-0 bg-cyan-500/20 blur-xl rounded-full" />
                <Loader2 className="animate-spin text-cyan-400 relative z-10" size={32} />
             </div>
             <div className="flex flex-col items-center gap-1">
                <motion.span 
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-cyan-400 font-bold text-xs tracking-[0.2em] uppercase"
                >
                    指令正在生成
                </motion.span>
                <span className="text-cyan-600/70 text-[10px] font-mono">COMPILING DISPATCH DATA...</span>
             </div>
         </div>
         
         {/* Corner Decorations */}
         <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-cyan-500/50" />
         <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-cyan-500/50" />
         <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-cyan-500/50" />
         <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-cyan-500/50" />
      </div>
    );
  }

  return (
    <div className={cn(
      "w-full bg-[#020617] border border-cyan-500/30 rounded-xl shadow-2xl overflow-hidden mt-4 transition-all duration-500 animate-in fade-in slide-in-from-bottom-4",
      isDisabled && "opacity-80",
      className
    )}>
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-900/40 to-blue-900/40 p-3 border-b border-cyan-500/30 flex items-center gap-3">
        <div className="p-1.5 bg-cyan-500/20 rounded border border-cyan-500/30">
          <Send className="text-cyan-400" size={14} />
        </div>
        <div>
          <h3 className="text-white font-bold text-xs tracking-wider uppercase">指令发布确认</h3>
          <p className="text-[9px] text-cyan-300/70 font-mono">COMMAND DISPATCH TERMINAL</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Target Unit */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[10px] text-slate-400 uppercase tracking-widest font-bold">
            <User size={10} className="text-cyan-400" />
            <span>执行力量</span>
          </div>
          <div className="bg-cyan-950/20 border border-cyan-500/20 p-2.5 rounded flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full border border-cyan-500/30 overflow-hidden bg-slate-800">
                {unit.leaderAvatar ? (
                  <img src={unit.leaderAvatar} alt={unit.leaderName} className="w-full h-full object-cover" />
                ) : (
                  <Shield className="text-cyan-400" size={16} />
                )}
              </div>
              <div>
                <div className="text-white font-bold text-xs">{unit.leaderName || unit.name}</div>
                <div className="text-[9px] text-slate-400 font-mono uppercase">
                  {unit.leaderType ? (unit.leaderType === 'officer' ? '民警' : unit.leaderType === 'assistant' ? '辅警' : '保安') : unit.type} | {unit.name}
                </div>
              </div>
            </div>
            <div className="px-1.5 py-0.5 bg-green-500/20 border border-green-500/30 rounded text-[9px] text-green-400 font-bold uppercase">
              就绪
            </div>
          </div>
        </div>

        {/* Incident Details */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[10px] text-slate-400 uppercase tracking-widest font-bold">
            <FileText size={10} className="text-cyan-400" />
            <span>警情简报</span>
          </div>
          
          <div className="space-y-2 bg-black/40 border border-white/5 p-3 rounded-lg">
            {/* ID & Time */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <div className="text-[9px] text-slate-500 uppercase flex items-center gap-1">
                  <Shield size={9} /> 警情编号
                </div>
                <div className="text-[10px] text-cyan-200 font-mono font-bold tracking-tight">{incident.id}</div>
              </div>
              <div className="space-y-1">
                <div className="text-[9px] text-slate-500 uppercase flex items-center gap-1">
                  <Clock size={9} /> 发生时间
                </div>
                <div className="text-[10px] text-white font-mono">{incident.time}</div>
              </div>
            </div>

            {/* Location */}
            <div className="space-y-1 pt-2 border-t border-white/5">
              <div className="text-[9px] text-slate-500 uppercase flex items-center gap-1">
                <MapPin size={9} /> 案发位置
              </div>
              <div className="text-[10px] text-white font-medium">绍兴轨道交通 1号线 - 城市广场站</div>
            </div>
          </div>
        </div>

        {/* Action */}
        <div className="pt-1">
          <button 
            onClick={onConfirm}
            disabled={isDisabled}
            className={cn(
              "w-full group relative flex items-center justify-center gap-2 font-bold py-2.5 rounded-lg transition-all shadow-lg active:scale-[0.98]",
              isDisabled 
                ? "bg-slate-800 text-slate-500 cursor-not-allowed shadow-none"
                : "bg-cyan-600 hover:bg-cyan-500 text-white shadow-cyan-900/20"
            )}
          >
            {isDisabled ? (
               <>
                  <Send size={14} className="opacity-50" />
                  <span className="text-xs">指令已下发</span>
               </>
            ) : (
               <>
                  <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  <span className="text-xs">立即下发数字化指令</span>
               </>
            )}
            
            {/* Decorative corner */}
            {!isDisabled && <div className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-white rotate-45" />}
          </button>
        </div>
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t-2 border-l-2 border-cyan-500/50 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b-2 border-r-2 border-cyan-500/50 pointer-events-none" />
    </div>
  );
};
