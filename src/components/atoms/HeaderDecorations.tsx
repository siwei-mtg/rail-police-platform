import React from 'react';
import { headerSvgPaths } from './HeaderPaths';

export const HeaderDecorationLine = ({ className, flipped = false }: { className?: string, flipped?: boolean }) => (
  <svg 
    className={className} 
    viewBox="0 0 507 10" 
    fill="none" 
    preserveAspectRatio="none"
    style={flipped ? { transform: 'scaleX(-1)' } : undefined}
  >
    <path d={headerSvgPaths.leftLine} stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
  </svg>
);

export const HeaderChevron = ({ className, flipped = false }: { className?: string, flipped?: boolean }) => (
  <svg 
    className={className} 
    viewBox="0 0 12 20" 
    fill="currentColor"
    style={flipped ? { transform: 'scaleX(-1)' } : undefined}
  >
    <path d={headerSvgPaths.chevron} />
  </svg>
);

export const HeaderSideBlock = ({ className, flipped = false }: { className?: string, flipped?: boolean }) => (
  <svg 
    className={className} 
    viewBox="0 0 13 49" 
    fill="none"
    style={flipped ? { transform: 'scaleX(-1)' } : undefined}
  >
    <path d={headerSvgPaths.decoRect} stroke="currentColor" strokeWidth="1" />
  </svg>
);
