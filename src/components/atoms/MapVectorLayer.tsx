import React from 'react';

export const MapVectorLayer = () => {
  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 opacity-30 blur-[1px]">
        <svg viewBox="0 0 100 100" className="w-full h-full stroke-[hsl(var(--primary))] fill-none stroke-[0.5]">
            <path d="M10,10 Q30,50 50,50 T90,90" />
            <path d="M10,90 Q40,40 50,50 T90,10" />
            <path d="M50,10 V90" />
            <path d="M10,50 H90" />
            <circle cx="50" cy="50" r="30" className="stroke-[hsl(var(--primary))/0.5]" />
        </svg>
    </div>
  );
};
