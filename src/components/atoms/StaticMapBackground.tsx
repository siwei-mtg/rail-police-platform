import React from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface StaticMapBackgroundProps {
  className?: string;
  imageSrc?: string;
}

export const StaticMapBackground = ({ 
  className = "", 
  imageSrc = "https://images.unsplash.com/photo-1572271781078-caa4bfbfdbb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwYmx1ZSUyMG5pZ2h0JTIwY2l0eSUyMG1hcCUyMHRvcCUyMHZpZXclMjBhYnN0cmFjdCUyMGN5YmVyfGVufDF8fHx8MTc2NTk2NDQ3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
}: StaticMapBackgroundProps) => {
  return (
    <div className={`relative w-full h-full ${className}`}>
      {/* Dark overlay base */}
      <div className="absolute inset-0 bg-[#0a1628]" />
      
      {/* Map Image */}
      <ImageWithFallback
        src={imageSrc}
        alt="Static Map Background"
        className="w-full h-full object-cover grayscale mix-blend-overlay opacity-60 pointer-events-none select-none"
      />
      
      {/* Cyberpunk Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none" 
           style={{ 
               backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)',
               backgroundSize: '40px 40px',
               opacity: 0.3
           }} 
      />
      
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#020617_100%)] opacity-60 pointer-events-none" />
    </div>
  );
};
