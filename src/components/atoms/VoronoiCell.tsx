import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../ui/utils';

export interface VoronoiCellProps {
    id: string;
    path: string;
    color: string;
    label: string;
    count: number;
    center: [number, number];
    labelPosition?: [number, number];
    isActive?: boolean;
    onMouseEnter?: () => void;
    onMouseLeave?: () => void;
    className?: string;
}

export const VoronoiCell: React.FC<VoronoiCellProps> = ({
    id,
    path,
    color,
    label,
    count,
    center,
    labelPosition,
    isActive,
    onMouseEnter,
    onMouseLeave,
    className
}) => {
    const gradientId = `grad-${id}`;
    // Use labelPosition if provided, otherwise fallback to center (seed point)
    const [lx, ly] = labelPosition || center;
    
    return (
        <g
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            className={cn("cursor-pointer", className)}
            style={{ pointerEvents: 'all' }}
        >
            <defs>
                <radialGradient id={gradientId} cx="50%" cy="50%" r="65%" fx="50%" fy="50%">
                    <stop offset="0%" stopColor={color} stopOpacity={isActive ? 0.6 : 0.25} />
                    <stop offset="60%" stopColor={color} stopOpacity={isActive ? 0.2 : 0.05} />
                    <stop offset="100%" stopColor={color} stopOpacity="0" />
                </radialGradient>
            </defs>

            {/* Main Cell Shape */}
            <motion.path
                d={path}
                fill={`url(#${gradientId})`}
                stroke={color}
                strokeWidth={isActive ? 2 : 1}
                strokeOpacity={isActive ? 1 : 0.4}
                initial={false}
                animate={{
                    strokeWidth: isActive ? 2 : 1,
                    strokeOpacity: isActive ? 1 : 0.4
                }}
                transition={{ duration: 0.2 }}
                style={{ 
                    filter: isActive ? `drop-shadow(0 0 15px ${color})` : 'none'
                }}
            />

            {/* Label Content */}
            <foreignObject
                x={lx - 60} 
                y={ly - 40} 
                width="120"
                height="80"
                className="pointer-events-none overflow-visible"
            >
                <div className="flex flex-col items-center justify-center h-full text-center">
                    {/* Small Dot */}
                    <motion.div 
                        className="w-1.5 h-1.5 rounded-full mb-2 shadow-[0_0_8px_currentColor]" 
                        style={{ backgroundColor: color }}
                        animate={{ scale: isActive ? 1.5 : 1 }}
                    />
                    
                    {/* Label */}
                    <span 
                        className="text-base font-bold text-white mb-1 tracking-wider" 
                        style={{ 
                            textShadow: '0 2px 4px rgba(0,0,0,0.9)'
                        }}
                    >
                        {label}
                    </span>
                    
                    {/* Count */}
                    <span className="text-lg text-white font-mono font-bold drop-shadow-md">
                        {count}
                    </span>
                </div>
            </foreignObject>
        </g>
    );
};
