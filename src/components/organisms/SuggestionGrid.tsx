import React from 'react';
import { MonitorPlay, BarChart3, MessageSquare, Search, MoreHorizontal, FileSearch, Image } from 'lucide-react';
import { Button } from '../ui/button';

interface SuggestionGridProps {
  onSuggestionClick?: (label: string) => void;
}

export const SuggestionGrid = ({ onSuggestionClick }: SuggestionGridProps) => {
  return (
    <div className="w-full flex flex-wrap items-center justify-center gap-3">
      <SuggestionChip icon={<MonitorPlay size={14} />} label="视频搜索" onClick={() => onSuggestionClick?.("视频搜索")} />
      <SuggestionChip icon={<BarChart3 size={14} />} label="指标问数" onClick={() => onSuggestionClick?.("指标问数")} />
      <SuggestionChip icon={<MessageSquare size={14} />} label="知识问答" onClick={() => onSuggestionClick?.("知识问答")} />
      <SuggestionChip icon={<Search size={14} />} label="智能下钻" onClick={() => onSuggestionClick?.("智能下钻")} />
      <SuggestionChip icon={<FileSearch size={14} />} label="以文搜图" onClick={() => onSuggestionClick?.("以文搜图")} />
      <SuggestionChip icon={<Image size={14} />} label="以图搜图" onClick={() => onSuggestionClick?.("以图搜图")} />
    </div>
  );
};

const SuggestionChip = ({ icon, label, onClick }: { icon: React.ReactNode, label: string, onClick?: () => void }) => (
  <button 
    onClick={onClick}
    className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-all text-sm font-medium shadow-sm hover:shadow-md active:scale-95 duration-200"
  >
     <span className="text-slate-500">{icon}</span>
     <span>{label}</span>
  </button>
);
