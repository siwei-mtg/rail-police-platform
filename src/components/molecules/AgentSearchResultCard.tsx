import React from 'react';
import { Search } from 'lucide-react';

interface AgentSearchResultCardProps {
  images: string[];
  title: string;
}

export const AgentSearchResultCard = ({ images, title }: AgentSearchResultCardProps) => {
  return (
    <div className="w-full bg-slate-900/40 border border-slate-700/50 rounded-lg p-4 mt-2 animate-in fade-in slide-in-from-bottom-2">
      <div className="flex items-center gap-2 mb-3 text-cyan-300">
        <Search size={16} />
        <span className="text-xs font-bold uppercase">{title}</span>
      </div>
      
      <div className="grid grid-cols-3 gap-2 mb-4">
        {images.map((img, idx) => (
            <div key={idx} className="aspect-video rounded-md overflow-hidden border border-white/10 relative group bg-black">
                <img src={img} alt={`Result ${idx}`} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-1 left-1 bg-black/60 px-1 rounded text-[9px] text-white backdrop-blur-sm">
                   {(idx + 1) * 98}% 匹配
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};
