import React from 'react';
import { cn } from '../ui/utils';

interface SectionDividerProps {
    title: string;
    className?: string;
}

/**
 * SectionDivider — Molecule
 * A horizontal divider bar with a centered title label,
 * styled in FUI (Futuristic UI) dark theme with cyan accents.
 */
export const SectionDivider: React.FC<SectionDividerProps> = ({ title, className }) => {
    return (
        <div className={cn('flex items-center gap-4 w-full select-none py-2', className)}>
            {/* Left line */}
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-cyan-500/60" />

            {/* Left decorative dot */}
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 shadow-[0_0_6px_#06b6d4]" />

            {/* Title label */}
            <div className="flex items-center gap-2.5 px-5 py-2 border border-cyan-500/30 rounded bg-cyan-950/40 shadow-[0_0_12px_rgba(6,182,212,0.08)]">
                <div className="w-1 h-4.5 bg-cyan-500 rounded-full shadow-[0_0_6px_#06b6d4]" />
                <span className="text-cyan-300 tracking-[0.15em] text-lg whitespace-nowrap">
                    {title}
                </span>
            </div>

            {/* Right decorative dot */}
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 shadow-[0_0_6px_#06b6d4]" />

            {/* Right line */}
            <div className="flex-1 h-px bg-gradient-to-l from-transparent via-cyan-500/40 to-cyan-500/60" />
        </div>
    );
};

export default SectionDivider;