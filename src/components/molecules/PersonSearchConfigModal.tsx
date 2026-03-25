import React, { useState } from 'react';
import { cn } from '../ui/utils';
import { Search, X, Clock, Map, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PersonSearchConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (config: SearchConfig) => void;
}

export interface SearchConfig {
  timeRange: string;
  lines: string[];
}

export const PersonSearchConfigModal = ({ isOpen, onClose, onConfirm }: PersonSearchConfigModalProps) => {
  const [timeRange, setTimeRange] = useState('2h');
  const [lines, setLines] = useState(['Line 1']);

  const timeOptions = [
    { label: '最近 1 小时', value: '1h' },
    { label: '最近 2 小时', value: '2h' },
    { label: '最近 12 小时', value: '12h' },
    { label: '最近 24 小时', value: '24h' },
  ];

  const lineOptions = [
    { label: '1号线', value: 'Line 1' },
    { label: '2号线', value: 'Line 2' },
  ];

  const toggleLine = (line: string) => {
    setLines(prev => 
      prev.includes(line) ? prev.filter(l => l !== line) : [...prev, line]
    );
  };

  const handleConfirm = () => {
    onConfirm({ timeRange, lines });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-[#0f172a] border border-cyan-500/30 rounded-lg shadow-[0_0_50px_rgba(34,211,238,0.15)] overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-cyan-500/10 to-transparent">
              <div className="flex items-center gap-2">
                <Search className="text-cyan-400" size={18} />
                <h3 className="text-white font-bold tracking-wider">以图搜图配置</h3>
              </div>
              <button 
                onClick={onClose}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Time Range */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-cyan-500/80 uppercase tracking-widest">
                  <Clock size={12} />
                  <span>检索时间范围</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {timeOptions.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => setTimeRange(opt.value)}
                      className={cn(
                        "px-4 py-2 rounded border text-sm font-medium transition-all text-left flex items-center justify-between",
                        timeRange === opt.value 
                          ? "bg-cyan-500/20 border-cyan-500 text-cyan-400" 
                          : "bg-white/5 border-white/10 text-slate-400 hover:border-white/20"
                      )}
                    >
                      {opt.label}
                      {timeRange === opt.value && <Check size={14} />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Search Scope */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-cyan-500/80 uppercase tracking-widest">
                  <Map size={12} />
                  <span>检索区域范围</span>
                </div>
                <div className="flex gap-4">
                  {lineOptions.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => toggleLine(opt.value)}
                      className="flex items-center gap-3 group cursor-pointer"
                    >
                      <div className={cn(
                        "w-5 h-5 rounded border flex items-center justify-center transition-all",
                        lines.includes(opt.value)
                          ? "bg-cyan-500 border-cyan-500 text-slate-950"
                          : "bg-white/5 border-white/10 text-transparent group-hover:border-cyan-500/50"
                      )}>
                        <Check size={14} weight="bold" />
                      </div>
                      <span className={cn(
                        "text-sm font-medium transition-colors",
                        lines.includes(opt.value) ? "text-white" : "text-slate-400"
                      )}>
                        {opt.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="p-6 bg-black/40 border-t border-white/5 flex gap-3">
              <button 
                onClick={onClose}
                className="flex-1 px-4 py-2.5 rounded border border-white/10 text-slate-300 font-bold text-sm hover:bg-white/5 transition-colors"
              >
                取消
              </button>
              <button 
                onClick={handleConfirm}
                className="flex-1 px-4 py-2.5 rounded bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-sm transition-all shadow-[0_0_15px_rgba(8,145,178,0.3)] flex items-center justify-center gap-2"
              >
                <Search size={16} />
                搜索
              </button>
            </div>

            {/* FUI Corner accents */}
            <div className="absolute bottom-0 right-0 w-8 h-8 pointer-events-none overflow-hidden opacity-20">
               <div className="absolute bottom-[-10px] right-[-10px] w-12 h-12 border-2 border-cyan-500 rotate-45" />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
