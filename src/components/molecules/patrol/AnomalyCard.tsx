import React from 'react';
import { AlertTriangle, MapPin, Camera, ArrowRightCircle } from 'lucide-react';
import { Button } from '../../ui/button';
import { cn } from '../../ui/utils';

export interface AnomalyCardProps {
    id: string;
    type: string;
    description: string;
    reporter: string;
    time: string;
    location: string;
    hasImage?: boolean;
    onViewLocation?: () => void;
    onConvertToTask?: () => void;
}

export const AnomalyCard = ({
    type,
    description,
    reporter,
    time,
    location,
    hasImage,
    onViewLocation,
    onConvertToTask
}: AnomalyCardProps) => {
    return (
        <div className="p-3 bg-[#0F172A]/80 border border-red-500/20 rounded-lg animate-in slide-in-from-right-2 duration-300 hover:border-red-500/40 transition-colors group">
            <div className="flex items-start gap-3 mb-2">
                <div className="w-8 h-8 rounded bg-red-950/50 flex items-center justify-center shrink-0 border border-red-500/30 text-red-500">
                    <AlertTriangle size={16} />
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                        <h4 className="text-red-400 font-medium text-sm truncate">{type}</h4>
                        <span className="text-[10px] text-slate-500 font-mono">{time}</span>
                    </div>
                    <p className="text-xs text-slate-300 mt-0.5 line-clamp-2">{description}</p>
                </div>
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-500 mb-3 px-1">
                <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
                    <span>{reporter}</span>
                </div>
                <div className="flex items-center gap-1 truncate max-w-[120px]">
                    <MapPin size={10} />
                    <span className="truncate">{location}</span>
                </div>
            </div>

            <div className="flex gap-2">
                {hasImage && (
                    <Button variant="outline" size="xs" className="flex-1 h-7 border-slate-700 text-slate-400 hover:text-slate-200 hover:bg-slate-800">
                        <Camera size={12} className="mr-1.5" />
                        现场照片
                    </Button>
                )}
                <Button 
                    variant="outline" 
                    size="xs" 
                    onClick={onViewLocation}
                    className="flex-1 h-7 border-slate-700 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-950/20"
                >
                    <MapPin size={12} className="mr-1.5" />
                    查看位置
                </Button>
                <Button 
                    size="xs" 
                    onClick={onConvertToTask}
                    className="flex-1 h-7 bg-red-900/40 hover:bg-red-900/60 text-red-300 border border-red-700/50"
                >
                    <ArrowRightCircle size={12} className="mr-1.5" />
                    转任务
                </Button>
            </div>
        </div>
    );
};
