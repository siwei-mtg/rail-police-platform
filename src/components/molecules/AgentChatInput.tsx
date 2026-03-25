import React from 'react';
import { SendHorizonal } from 'lucide-react';
import { cn } from '../ui/utils';

interface AgentChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  disabled?: boolean;
}

export const AgentChatInput = ({ value, onChange, onSend, disabled }: AgentChatInputProps) => (
  <div className="p-4 bg-slate-900/40 border-t border-white/5">
    <div className="relative group">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            onSend();
          }
        }}
        placeholder="输入指令或咨询案情进展..."
        className="w-full bg-slate-950 border border-slate-700/50 rounded-xl p-3 pr-12 text-base text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 focus:border-cyan-500/50 min-h-[80px] max-h-[160px] resize-none transition-all"
      />
      <button
        onClick={onSend}
        disabled={!value.trim() || disabled}
        className={cn(
          "absolute bottom-3 right-3 p-2 rounded-lg transition-all",
          value.trim() && !disabled
            ? "bg-cyan-600 text-white shadow-lg shadow-cyan-600/30 hover:bg-cyan-500"
            : "bg-slate-800 text-slate-600 cursor-not-allowed"
        )}
      >
        <SendHorizonal size={18} />
      </button>
    </div>

    <div className="mt-2 flex items-center justify-end">
      <p className="text-[10px] text-slate-600 font-mono uppercase tracking-wider">Shift + Enter for new line</p>
    </div>
  </div>
);
