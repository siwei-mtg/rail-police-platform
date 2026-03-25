import React from 'react';
import { cn } from '../ui/utils';
import { Badge } from '../ui/badge';

interface AssetItem {
    id: string;
    title: string;
    tag: string;
    tagColor?: 'blue' | 'amber' | 'cyan';
    subValue?: string; // e.g. "数据量: 107.3M"
    subValueColor?: string; // Text color class
    description?: string;
    date: string;
    active?: boolean;
}

interface AssetListPanelProps {
    title: string;
    count?: number;
    items: AssetItem[];
    type: 'theme' | 'subtheme' | 'topic';
    onSelect?: (id: string) => void;
    className?: string;
}

export const AssetListPanel = ({ title, count, items, type, onSelect, className }: AssetListPanelProps) => {
    return (
        <div className={cn("flex flex-col h-full", className)}>
            {/* Header */}
            <div className="flex items-center gap-2 mb-3 shrink-0 px-1">
                <h3 className="text-white font-bold text-lg tracking-wide">{title}</h3>
                {count !== undefined && <span className="text-slate-500 text-sm font-mono">({count})</span>}
                {type === 'theme' && (
                    <div className="flex gap-4 ml-4 text-xs">
                        <span className="flex items-center gap-1 text-teal-400"><span className="w-1.5 h-1.5 rounded-full bg-teal-400"/>已建设 2</span>
                        <span className="flex items-center gap-1 text-slate-500"><span className="w-1.5 h-1.5 rounded-full bg-slate-600"/>未建设 0</span>
                    </div>
                )}
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto pr-2 space-y-3 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
                {items.map((item) => (
                    <div 
                        key={item.id}
                        onClick={() => onSelect?.(item.id)}
                        className={cn(
                            "group relative p-4 rounded-lg border transition-all duration-200 cursor-pointer",
                            // Active/Hover styles based on type
                            item.active 
                                ? "bg-slate-800/80 border-cyan-500/50" 
                                : "bg-[#131b3a]/60 border-slate-800 hover:border-slate-600 hover:bg-[#131b3a]/80"
                        )}
                    >
                        {/* Active Indicator */}
                        {item.active && (
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-cyan-500 rounded-l-lg" />
                        )}

                        <div className="flex flex-col gap-2">
                            {/* Row 1: Title & Tag */}
                            <div className="flex justify-between items-start">
                                <span className={cn(
                                    "font-bold text-base",
                                    item.active ? "text-cyan-400" : "text-white"
                                )}>
                                    {item.title}
                                </span>
                                <Badge 
                                    variant="outline" 
                                    className={cn(
                                        "rounded-sm px-2 py-0.5 text-xs font-normal border-opacity-50",
                                        type === 'theme' && "border-blue-500 text-blue-400 bg-blue-500/10",
                                        type === 'subtheme' && "border-amber-500 text-amber-400 bg-amber-500/10",
                                        type === 'topic' && "border-cyan-500 text-cyan-400 bg-cyan-500/10"
                                    )}
                                >
                                    {item.tag}
                                </Badge>
                            </div>

                            {/* Description (Topic only) */}
                            {type === 'topic' && item.description && (
                                <p className="text-xs text-cyan-600/80 line-clamp-1">{item.description}</p>
                            )}

                            {/* Row 2: Data & Date */}
                            <div className="flex justify-between items-center text-xs mt-1">
                                <span className={cn(
                                    "font-mono",
                                    type === 'subtheme' ? "text-amber-400/90" : 
                                    type === 'topic' ? "text-cyan-500" : "text-slate-400"
                                )}>
                                    {item.subValue}
                                </span>
                                <span className="text-slate-500 font-mono scale-90 origin-right">
                                    {type !== 'theme' && "• "}{item.date}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
