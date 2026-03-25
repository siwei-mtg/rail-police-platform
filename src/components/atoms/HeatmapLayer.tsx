import React, { useEffect, useRef } from 'react';

interface HeatmapPoint {
  x: number; // Percentage 0-100
  y: number; // Percentage 0-100
  weight?: number; // 0-1
}

interface HeatmapLayerProps {
  points: HeatmapPoint[];
  className?: string;
  radius?: number;
  opacity?: number;
}

export const HeatmapLayer = ({ 
  points, 
  className = "", 
  radius = 40,
  opacity = 0.8
}: HeatmapLayerProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    // Handle High DPI
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    
    // Set canvas size to match display size * dpr
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    
    // Use raw pixel coordinates for pixel manipulation
    ctx.setTransform(1, 0, 0, 1, 0, 0); 
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (points.length === 0) return;

    // 1. Draw Density Map (Accumulate Alpha)
    // We use shadows/gradients to create "hills" of alpha
    points.forEach(p => {
      const cx = (p.x / 100) * canvas.width;
      const cy = ((100 - p.y) / 100) * canvas.height;
      const r = radius * dpr;

      // Create a radial gradient for intensity
      const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      // Center is opaque-ish, edge is transparent
      // We use a low alpha value so they add up
      gradient.addColorStop(0, 'rgba(0,0,0,0.3)'); 
      gradient.addColorStop(1, 'rgba(0,0,0,0)');

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });

    // 2. Colorize based on Alpha
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;

    // Create the gradient palette (0-255)
    // Red-Green Theme: Green (Low) -> Yellow -> Red (High)
    const gradientCanvas = document.createElement('canvas');
    gradientCanvas.width = 256;
    gradientCanvas.height = 1;
    const gCtx = gradientCanvas.getContext('2d');
    if (!gCtx) return;

    const palette = gCtx.createLinearGradient(0, 0, 256, 0);
    palette.addColorStop(0.0, 'rgba(0, 255, 0, 0)');     // Transparent base
    palette.addColorStop(0.1, 'rgba(34, 197, 94, 0.3)');  // Green-500 start
    palette.addColorStop(0.4, 'rgba(34, 197, 94, 0.8)');  // Green-500 opaque
    palette.addColorStop(0.6, 'rgba(234, 179, 8, 0.9)');  // Yellow-500
    palette.addColorStop(1.0, 'rgba(239, 68, 68, 1)');    // Red-500

    gCtx.fillStyle = palette;
    gCtx.fillRect(0, 0, 256, 1);
    
    const paletteData = gCtx.getImageData(0, 0, 256, 1).data;

    // Map each pixel's alpha to the palette color
    for (let i = 0; i < data.length; i += 4) {
      const alpha = data[i + 3]; 
      
      // If pixel has density
      if (alpha > 0) {
        const offset = alpha * 4;
        
        data[i] = paletteData[offset];     // R
        data[i + 1] = paletteData[offset + 1]; // G
        data[i + 2] = paletteData[offset + 2]; // B
        data[i + 3] = paletteData[offset + 3]; // A
      }
    }

    ctx.putImageData(imageData, 0, 0);

  }, [points, radius]);

  return (
    <canvas 
      ref={canvasRef}
      className={`w-full h-full pointer-events-none ${className}`}
      style={{ opacity }}
    />
  );
};
