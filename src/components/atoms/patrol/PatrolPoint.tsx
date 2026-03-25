import React from 'react';
import { cn } from '../../ui/utils';

interface PatrolPointProps {
    x: number;
    y: number;
    index: number;
    isEditing?: boolean;
    mapMetrics: { x: number; y: number; width: number; height: number };
}

export const PatrolPoint = ({ x, y, index, isEditing, mapMetrics }: PatrolPointProps) => {
    // Calculate absolute position based on map metrics
    const left = mapMetrics.x + x * mapMetrics.width;
    const top = mapMetrics.y + y * mapMetrics.height;

    return (
        <div
            className="absolute -translate-x-1/2 -translate-y-1/2 group"
            style={{ left, top }}
        >
            {/* Breathing Effect Ring (Only when not editing) */}
            {!isEditing && (
                <>
                    <div className="absolute inset-0 bg-cyan-500/30 rounded-full animate-ping opacity-75" />
                    <div className="absolute -inset-1 bg-cyan-400/20 rounded-full animate-pulse" />
                </>
            )}

            {/* Core Point */}
            <div className={cn(
                "relative flex items-center justify-center w-3 h-3 rounded-full shadow-lg transition-transform hover:scale-125 z-10",
                isEditing ? "bg-rose-500" : "bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)]"
            )}>
            </div>
        </div>
    );
};
