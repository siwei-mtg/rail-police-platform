import React from 'react';

export const MapGridBackground = () => {
  return (
    <div className="absolute inset-0" 
         style={{ 
           backgroundImage: 'linear-gradient(rgba(0, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 255, 0.05) 1px, transparent 1px)', 
           backgroundSize: '40px 40px' 
         }}>
    </div>
  );
};
