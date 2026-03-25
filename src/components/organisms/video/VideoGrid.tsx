import React from 'react';
import { Camera } from 'lucide-react';
import { cn } from '../../ui/utils';
import { VideoFeedCard } from '../../molecules/VideoFeedCard';

interface VideoGridProps {
    displayedFeeds: any[];
    gridSize: number;
    selectedDetailId: string | null;
    onSelectFeed: (id: string) => void;
}

export const VideoGrid = ({
    displayedFeeds,
    gridSize,
    selectedDetailId,
    onSelectFeed
}: VideoGridProps) => {

    const getGridClass = (size: number) => {
        switch (size) {
            case 1: return "grid-cols-1 grid-rows-1";
            case 4: return "grid-cols-2 grid-rows-2";
            case 9: return "grid-cols-3 grid-rows-3";
            case 16: return "grid-cols-4 grid-rows-4";
            case 25: return "grid-cols-5 grid-rows-5";
            default: return "grid-cols-3 grid-rows-3";
        }
    };

    return (
        <div className="flex-1 bg-black/80 p-3 flex flex-col gap-4 relative min-w-0 h-full overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(30,41,59,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(30,41,59,0.1)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

            <div className={cn("grid flex-1 gap-2 relative z-10 min-h-0", getGridClass(gridSize))}>
                {displayedFeeds.length > 0 ? (
                    displayedFeeds.slice(0, gridSize).map((feed, i) => (
                        <VideoFeedCard
                            key={feed.id}
                            data={feed}
                            index={i}
                            onClick={() => onSelectFeed(feed.id)}
                            isSelected={selectedDetailId === feed.id}
                        />
                    ))
                ) : (
                    <div className="col-span-full flex flex-col items-center justify-center text-slate-500 gap-4">
                        <div className="w-16 h-16 rounded-full bg-slate-900 flex items-center justify-center border border-slate-800">
                            <Camera className="w-8 h-8 opacity-20" />
                        </div>
                        <span className="text-sm">该区域暂无视频信号</span>
                    </div>
                )}
            </div>
        </div>
    );
};
