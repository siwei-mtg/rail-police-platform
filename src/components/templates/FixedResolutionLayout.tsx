import React, { useEffect, useState, useRef } from 'react';

interface FixedResolutionLayoutProps {
  children: React.ReactNode;
  width?: number;
  height?: number;
}

export const FixedResolutionLayout = ({ 
  children, 
  width = 1920, 
  height = 1080 
}: FixedResolutionLayoutProps) => {
  const [scale, setScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      const sw = window.innerWidth;
      const sh = window.innerHeight;
      
      const scaleX = sw / width;
      const scaleY = sh / height;
      
      // Scale to fit (contain)
      const newScale = Math.min(scaleX, scaleY);
      setScale(newScale);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [width, height]);

  return (
    <div className="fixed inset-0 w-screen h-screen bg-black overflow-hidden flex items-center justify-center">
      <div 
        style={{
          width: width,
          height: height,
          transform: `scale(${scale})`,
          // transformOrigin: 'center center' is default
        }}
        className="relative shrink-0 overflow-hidden shadow-2xl bg-[#020617]"
      >
        {children}
      </div>
    </div>
  );
};
