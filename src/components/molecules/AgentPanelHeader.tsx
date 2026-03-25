import React from 'react';
import { Sparkles, X } from 'lucide-react';
import { StatusBadge } from '../atoms/StatusBadge';

interface AgentPanelHeaderProps {
  isThinking: boolean;
  onClose?: () => void;
}

export const AgentPanelHeader = ({ isThinking, onClose }: AgentPanelHeaderProps) => (
  <div className="p-4 border-b border-white/5 flex items-center justify-between bg-gradient-to-r from-cyan-500/10 to-transparent">
    <div className="flex items-center gap-3">
      <div className="p-2 bg-cyan-500/20 rounded-lg">
        <Sparkles className="w-5 h-5 text-cyan-400" />
      </div>
      <div>
        <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
          智能体交互
        </h3>
        <p className="text-xs text-slate-500 font-mono">SHAOXING METRO AI AGENT v4.0</p>
      </div>
    </div>

    <div className="flex items-center gap-1">
      <StatusBadge status={isThinking ? 'thinking' : 'idle'} />
      <button
        onClick={onClose}
        className="p-1.5 hover:bg-white/5 rounded-md text-slate-500 hover:text-slate-300 transition-colors"
      >
        <X size={18} />
      </button>
    </div>
  </div>
);
