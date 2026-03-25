import React, { useState, useRef, useEffect } from 'react';

interface InteractiveMapBoardProps {
  children?: React.ReactNode;
  className?: string;
  x: number;
  y: number;
  scale: number;
  onViewChange: (newView: { x: number, y: number, scale: number }) => void;
}

export const InteractiveMapBoard = ({ 
  children, 
  className = "", 
  x,
  y,
  scale,
  onViewChange
}: InteractiveMapBoardProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ mouseX: 0, mouseY: 0, viewX: 0, viewY: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      
      const dx = e.clientX - dragStartRef.current.mouseX;
      const dy = e.clientY - dragStartRef.current.mouseY;
      
      onViewChange({
        x: dragStartRef.current.viewX + dx,
        y: dragStartRef.current.viewY + dy,
        scale
      });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, onViewChange, scale]);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
    dragStartRef.current = { 
      mouseX: e.clientX, 
      mouseY: e.clientY,
      viewX: x,
      viewY: y
    };
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.stopPropagation();
    // e.deltaY > 0 means scroll down (zoom out), < 0 means scroll up (zoom in)
    const zoomFactor = -e.deltaY * 0.001;
    const newScale = Math.min(Math.max(0.5, scale + zoomFactor), 4);
    
    onViewChange({
      x,
      y,
      scale: newScale
    });
  };

  return (
    <div 
      className={`relative w-full h-full overflow-hidden bg-[#0a1628] ${className}`}
      ref={containerRef}
      onWheel={handleWheel}
    >
      <div 
        className={`w-full h-full origin-center transition-transform duration-75 ease-out will-change-transform ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        style={{ 
          transform: `translate(${x}px, ${y}px) scale(${scale})`,
        }}
        onMouseDown={handleMouseDown}
      >
        {children}
      </div>

      {/* Helper Text */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 pointer-events-none opacity-50 text-[10px] text-cyan-500 font-mono tracking-widest uppercase">
        Drag to Move • Scroll to Zoom
      </div>
    </div>
  );
};
