import React from 'react';
import { cn } from '../ui/utils';

interface GlowingOrbProps {
  size?: number;
  color?: string;
  className?: string;
}

export const GlowingOrb = ({ size = 100, color = "#28fcae", className }: GlowingOrbProps) => {
  return (
    <div 
      className={cn("relative rounded-full flex items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      {/* Core */}
      <div 
        className="absolute inset-0 rounded-full bg-white blur-md opacity-80 z-20"
        style={{ boxShadow: `0 0 ${size/4}px ${color}` }}
      />
      
      {/* Inner Glow */}
      <div 
        className="absolute inset-[-10%] rounded-full opacity-60 z-10 blur-xl"
        style={{ backgroundColor: color }}
      />
      
      {/* Outer Halo */}
      <div 
        className="absolute inset-[-50%] rounded-full opacity-30 z-0 blur-3xl"
        style={{ backgroundColor: color }}
      />
    </div>
  );
};
