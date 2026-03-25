import React, { useMemo, useState } from 'react';
import { Delaunay } from 'd3-delaunay';
import { polygonCentroid } from 'd3-polygon';
import { VoronoiCell } from '../atoms/VoronoiCell';
import { cn } from '../ui/utils';

export interface VoronoiItem {
    id: string;
    label: string;
    count: number;
    color: string;
    center: [number, number];
}

interface VoronoiMapProps {
    width: number;
    height: number;
    items: VoronoiItem[];
}

export const VoronoiMap: React.FC<VoronoiMapProps> = ({ width, height, items }) => {
    const [hoveredId, setHoveredId] = useState<string | null>(null);

    // Calculate Voronoi Diagram
    const { paths, centroids } = useMemo(() => {
        if (!width || !height || items.length === 0) return { paths: [], centroids: [] };
        
        const points = items.map(item => item.center);
        const delaunay = Delaunay.from(points);
        // Ensure the bounds match exactly the container size
        const voronoi = delaunay.voronoi([0, 0, width, height]);
        
        const paths = items.map((_, i) => voronoi.renderCell(i));
        
        // Calculate centroids for label placement
        const centroids = items.map((_, i) => {
            const polygon = voronoi.cellPolygon(i);
            if (!polygon) return items[i].center; // Fallback to seed point
            
            // Calculate polygon centroid
            // Polygon is an array of [x, y] arrays
            
            // Simple average of vertices is often robust enough for convex Voronoi cells
            // and less prone to weighting issues with very long thin triangles than area-weighted
            // But let's try a simple bounding box center or the actual centroid
            
            // Calculate area-weighted centroid
            let area = 0;
            let cx = 0;
            let cy = 0;
            
            for (let j = 0; j < polygon.length - 1; j++) {
                const [x0, y0] = polygon[j];
                const [x1, y1] = polygon[j + 1];
                const cross = x0 * y1 - x1 * y0;
                area += cross;
                cx += (x0 + x1) * cross;
                cy += (y0 + y1) * cross;
            }
            
            area /= 2;
            cx /= (6 * area);
            cy /= (6 * area);
            
            return [cx, cy] as [number, number];
        });

        return { paths, centroids };
    }, [width, height, items]);

    return (
        <svg 
            // SVG viewBox matches the calculated dimensions exactly
            viewBox={`0 0 ${width} ${height}`} 
            className="w-full h-full block relative z-10"
        >
            {items.map((item, index) => (
                <VoronoiCell
                    key={item.id}
                    id={item.id}
                    path={paths[index]}
                    center={item.center} // Keep original seed for gradient reference if needed, or we could use centroid
                    labelPosition={centroids[index]} // Use calculated centroid for text
                    color={item.color}
                    label={item.label}
                    count={item.count}
                    isActive={hoveredId === item.id}
                    onMouseEnter={() => setHoveredId(item.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className={cn(
                        hoveredId && hoveredId !== item.id ? "opacity-30" : "opacity-100",
                        "transition-opacity duration-300"
                    )}
                />
            ))}
        </svg>
    );
};
