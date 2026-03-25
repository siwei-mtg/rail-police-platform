import React from 'react';
import { cn } from '../ui/utils';
import { HeaderTitle } from '../molecules/HeaderTitle';
import { HeaderDecorationLine, HeaderChevron, HeaderSideBlock } from '../atoms/HeaderDecorations';

interface FUIHeaderProps {
  title: string;
  leftContent?: React.ReactNode;
  rightContent?: React.ReactNode;
  className?: string;
}

export const FUIHeader = ({ title, leftContent, rightContent, className }: FUIHeaderProps) => {
  return (
    <header className={cn(
        "relative w-full h-20 bg-[#020617] flex items-center justify-between px-6 z-50 overflow-hidden",
        "border-b border-white/5",
        className
    )}>
      
      {/* --- Background / Decorations --- */}
      
      {/* Top Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

      {/* Center Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-full bg-cyan-500/5 blur-3xl pointer-events-none" />

      {/* Decorative Lines */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
          {/* Left Top Line */}
          <div className="absolute top-2 left-[5%] w-[400px] h-[10px] text-cyan-500/40 hidden xl:block">
               <HeaderDecorationLine className="w-full h-full" />
          </div>
          {/* Right Top Line (Mirrored) */}
          <div className="absolute top-2 right-[5%] w-[400px] h-[10px] text-cyan-500/40 hidden xl:block">
               <HeaderDecorationLine className="w-full h-full" flipped />
          </div>

          {/* Side Blocks */}
          <div className="absolute top-4 left-[2%] w-[12px] h-[40px] text-cyan-500/20 hidden 2xl:block">
              <HeaderSideBlock className="w-full h-full" />
          </div>
          <div className="absolute top-4 right-[2%] w-[12px] h-[40px] text-cyan-500/20 hidden 2xl:block">
              <HeaderSideBlock className="w-full h-full" flipped />
          </div>

          {/* Chevrons */}
          <div className="absolute top-1/2 -translate-y-1/2 left-[20%] flex gap-1 text-cyan-500/30 hidden 2xl:flex">
             <HeaderChevron className="w-3 h-5" />
             <HeaderChevron className="w-3 h-5 opacity-50" />
             <HeaderChevron className="w-3 h-5 opacity-25" />
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 right-[20%] flex gap-1 text-cyan-500/30 hidden 2xl:flex">
             <HeaderChevron className="w-3 h-5 opacity-25" flipped />
             <HeaderChevron className="w-3 h-5 opacity-50" flipped />
             <HeaderChevron className="w-3 h-5" flipped />
          </div>
      </div>

      {/* --- Content Layers --- */}
      
      {/* Left Area */}
      <div className="relative z-10 flex-1 flex items-center justify-start h-full">
         {leftContent}
      </div>

      {/* Center Title (Absolute centered) */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 h-full flex items-center justify-center z-10 w-full max-w-2xl pointer-events-none">
          <HeaderTitle title={title} />
      </div>

      {/* Right Area */}
      <div className="relative z-10 flex-1 flex items-center justify-end h-full">
         {rightContent}
      </div>

    </header>
  );
};
