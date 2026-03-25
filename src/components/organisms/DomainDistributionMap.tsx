import React, { useMemo, useState, useRef, useEffect } from 'react';
import { VoronoiMap, VoronoiItem } from '../molecules/VoronoiMap';
import { cn } from '../ui/utils';

// Normalized coordinates (0.0 - 1.0)
const DOMAIN_DEFS = [
    // Center - Scheduling (勤务)
    { 
        id: 'scheduling', 
        label: '勤务', 
        count: 12, 
        color: '#0ea5e9', // Sky 500
        center: [0.5, 0.5] 
    },
    // Top - Task (任务)
    { 
        id: 'task', 
        label: '任务', 
        count: 8, 
        color: '#06b6d4', // Cyan 500
        center: [0.5, 0.15] 
    },
    // Top Right - Patrol (巡逻)
    { 
        id: 'patrol', 
        label: '巡逻', 
        count: 6, 
        color: '#3b82f6', // Blue 500
        center: [0.85, 0.25] 
    },
    // Inner Right - Attendance (考勤)
    { 
        id: 'attendance', 
        label: '考勤', 
        count: 5, 
        color: '#6366f1', // Indigo 500
        center: [0.75, 0.55] 
    },
    // Bottom Right - Personnel (人员)
    { 
        id: 'personnel', 
        label: '人员', 
        count: 15, 
        color: '#8b5cf6', // Violet 500
        center: [0.85, 0.85] 
    },
    // Bottom - Equipment (装备)
    { 
        id: 'equipment', 
        label: '装备', 
        count: 7, 
        color: '#d946ef', // Fuchsia 500
        center: [0.5, 0.85] 
    },
    // Bottom Left - Incident (警情)
    { 
        id: 'incident', 
        label: '警情', 
        count: 9, 
        color: '#f43f5e', // Rose 500
        center: [0.15, 0.8] 
    },
    // Left - Video (视频)
    { 
        id: 'video', 
        label: '视频', 
        count: 4, 
        color: '#f97316', // Orange 500
        center: [0.1, 0.5] 
    },
    // Top Left - Passenger (乘客)
    { 
        id: 'passenger', 
        label: '乘客', 
        count: 11, 
        color: '#eab308', // Yellow 500
        center: [0.2, 0.2] 
    },
    // Inner Top Left - Station (站点)
    { 
        id: 'station', 
        label: '站点', 
        count: 3, 
        color: '#10b981', // Emerald 500
        center: [0.35, 0.35] 
    }
];

export const DomainDistributionMap = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

    useEffect(() => {
        if (!containerRef.current) return;

        const observer = new ResizeObserver((entries) => {
            for (const entry of entries) {
                setDimensions({
                    width: entry.contentRect.width,
                    height: entry.contentRect.height
                });
            }
        });

        observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, []);

    const items: VoronoiItem[] = useMemo(() => {
        if (dimensions.width === 0 || dimensions.height === 0) return [];

        return DOMAIN_DEFS.map(def => ({
            id: def.id,
            label: def.label,
            count: def.count,
            color: def.color,
            center: [
                def.center[0] * dimensions.width,
                def.center[1] * dimensions.height
            ] as [number, number]
        }));
    }, [dimensions]);

    return (
        <div className="w-full h-full flex flex-col">
            {/* Panel Header */}
            <div className="flex justify-between items-center mb-2 px-2 shrink-0">
                <h3 className="text-white font-bold tracking-wider flex items-center gap-2 text-lg">
                    <div className="w-1 h-4 bg-cyan-500 rounded-full shadow-[0_0_8px_#06b6d4]" />
                    领域分布地图
                </h3>
                <div className="flex gap-2 items-center">
                    <div className="flex bg-slate-900/50 rounded-lg p-0.5 border border-white/10">
                        <button className="px-4 py-1 bg-cyan-500 text-white text-xs font-medium rounded shadow-lg shadow-cyan-500/20">表数量</button>
                        <button className="px-4 py-1 text-slate-400 text-xs font-medium rounded hover:text-white transition-colors">数据量</button>
                    </div>
                    <span className="text-xs text-cyan-500/80 ml-2 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>
                        点击晶体单元筛选领域
                    </span>
                </div>
            </div>
            
            {/* Map Container - The Yellow/Orange border box from screenshot */}
            <div 
                ref={containerRef}
                className="flex-1 relative w-full min-h-0 bg-[#050B1D]/80 rounded-lg overflow-hidden border border-amber-500/30"
            >
                {/* Grid Background Pattern */}
                <div 
                    className="absolute inset-0 opacity-20 pointer-events-none z-0" 
                    style={{
                        backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)',
                        backgroundSize: '30px 30px'
                    }}
                />
                
                {/* Vignette Overlay */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050B1D_90%)] pointer-events-none z-0" />

                {/* Voronoi Map */}
                {dimensions.width > 0 && dimensions.height > 0 && (
                    <VoronoiMap 
                        width={dimensions.width} 
                        height={dimensions.height} 
                        items={items} 
                    />
                )}
                
                {/* Decorative corner markers from screenshot */}
                <div className="absolute top-0 left-0 w-2 h-16 border-l border-amber-500/50" />
                <div className="absolute top-0 right-0 w-2 h-16 border-r border-amber-500/50" />
                <div className="absolute bottom-0 left-0 w-2 h-16 border-l border-amber-500/50" />
                <div className="absolute bottom-0 right-0 w-2 h-16 border-r border-amber-500/50" />
            </div>
        </div>
    );
};
