import React, { useRef, useEffect, useState } from 'react';
import { ZoomIn, ZoomOut, Layers, Ruler, Edit, History, Save, X } from 'lucide-react';
import { Button } from '../../ui/button';
import { MapConstructionState } from '../../molecules/patrol/MapConstructionState';
import { PatrolPoint } from '../../atoms/patrol/PatrolPoint';
import { 
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '../../ui/alert-dialog';
import cadMap from "figma:asset/cd734502d7fc9a356f3cfdc6e2e3848e77f1cfd3.png";

export const PatrolMap = ({ 
    activeRouteId, 
    stationName, 
    isEditing = false,
    existingPoints = [],
    onSaveRoute,
    onCancelEdit
}: PatrolMapProps) => {
    // This is a visual mock of a map since we can't use a real mapping library
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [scale, setScale] = useState(1);
    const [bgImage, setBgImage] = useState<HTMLImageElement | null>(null);
    const [mapMetrics, setMapMetrics] = useState({ x: 0, y: 0, width: 0, height: 0 });
    
    // Editing State
    const [tempPoints, setTempPoints] = useState<Point[]>([]);
    const [showSaveDialog, setShowSaveDialog] = useState(false);
    
    // Geometry State (calculated on render for hit testing)
    // using ref to avoid re-renders causing loops
    const geometryRef = useRef({ imgX: 0, imgY: 0, imgW: 0, imgH: 0 });

    // Load CAD Background Image
    useEffect(() => {
        const img = new Image();
        img.src = cadMap;
        img.onload = () => setBgImage(img);
    }, []);

    // Initialize temp points when entering edit mode
    useEffect(() => {
        if (isEditing) {
            setTempPoints([...existingPoints]);
        }
    }, [isEditing]);

    // Window Resize Handler to keep canvas sharp
    useEffect(() => {
        const handleResize = () => {
            // Force re-render to update canvas dimensions
            setScale(prev => prev); 
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        if (stationName !== '钱清') return; 

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Resize canvas to parent
        const parent = canvas.parentElement;
        if (parent) {
            // Use Math.floor to align with pixels
            canvas.width = Math.floor(parent.clientWidth);
            canvas.height = Math.floor(parent.clientHeight);
        }

        // Draw Background
        ctx.fillStyle = '#020617'; 
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        let imgX = 0, imgY = 0, imgW = 0, imgH = 0;

        if (bgImage) {
            // Draw CAD Image (Contain mode)
            const hRatio = canvas.width / bgImage.width;
            const vRatio = canvas.height / bgImage.height;
            const ratio = Math.min(hRatio, vRatio) * 0.95 * scale; // Apply zoom scale
            
            imgW = bgImage.width * ratio;
            imgH = bgImage.height * ratio;
            imgX = (canvas.width - imgW) / 2;
            imgY = (canvas.height - imgH) / 2;

            // Store geometry for interaction
            geometryRef.current = { imgX, imgY, imgW, imgH };
            
            // Update state for rendering React components (Points)
            // Use functional update or check equality to avoid loop if possible
            // But since this effect depends on [scale, bgImage], setting state here is safe if state is not a dependency
            if (mapMetrics.x !== imgX || mapMetrics.y !== imgY || mapMetrics.width !== imgW || mapMetrics.height !== imgH) {
                 setMapMetrics({ x: imgX, y: imgY, width: imgW, height: imgH });
            }

            ctx.save();
            ctx.drawImage(bgImage, 0, 0, bgImage.width, bgImage.height, imgX, imgY, imgW, imgH);
            ctx.restore();
        } else {
             imgW = canvas.width;
             imgH = canvas.height;
             geometryRef.current = { imgX, imgY, imgW, imgH };
             if (mapMetrics.width !== imgW || mapMetrics.height !== imgH) {
                setMapMetrics({ x: imgX, y: imgY, width: imgW, height: imgH });
             }
        }

        // --- DRAWING ROUTES ---

        // Helper to draw a path (Lines Only)
        const drawPath = (points: Point[], color: string, isDashed = false) => {
            if (points.length === 0) return;

            // Denormalize points
            const screenPoints = points.map(p => ({
                x: imgX + p.x * imgW,
                y: imgY + p.y * imgH
            }));

            // Line
            ctx.beginPath();
            ctx.moveTo(screenPoints[0].x, screenPoints[0].y);
            for (let i = 1; i < screenPoints.length; i++) {
                ctx.lineTo(screenPoints[i].x, screenPoints[i].y);
            }
            ctx.strokeStyle = color;
            ctx.lineWidth = 2;
            if (isDashed) ctx.setLineDash([5, 5]);
            ctx.stroke();
            ctx.setLineDash([]); 
        };

        if (isEditing) {
            // Draw temporary route being edited
            drawPath(tempPoints, '#F43F5E'); // Rose-500 for editing
        } else if (existingPoints.length > 0) {
            // Draw saved route
            drawPath(existingPoints, '#06B6D4', true);
        }

    }, [activeRouteId, scale, bgImage, stationName, isEditing, tempPoints, existingPoints]);


    // Interaction Handlers
    const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
        const geometry = geometryRef.current;
        if (!isEditing || !canvasRef.current || geometry.imgW === 0) return;

        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();
        
        // Calculate scaling factor between CSS pixels and Canvas pixels
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;

        // Apply scale to mouse coordinates
        const x = (e.clientX - rect.left) * scaleX;
        const y = (e.clientY - rect.top) * scaleY;

        // Convert to normalized coordinates relative to image
        const nx = (x - geometry.imgX) / geometry.imgW;
        const ny = (y - geometry.imgY) / geometry.imgH;

        setTempPoints(prev => [...prev, { x: nx, y: ny }]);
    };

    const handleContextMenu = (e: React.MouseEvent<HTMLCanvasElement>) => {
        if (!isEditing) return;
        e.preventDefault();
        if (tempPoints.length > 1) {
            setShowSaveDialog(true);
        }
    };

    const handleConfirmSave = () => {
        setShowSaveDialog(false);
        if (onSaveRoute) onSaveRoute(tempPoints);
    };

    if (stationName !== '钱清') {
        return <MapConstructionState stationName={stationName} />;
    }

    return (
        <div 
            ref={containerRef}
            className="flex-1 relative bg-slate-950 overflow-hidden group select-none"
        >
            {/* Canvas Mock Map */}
            <canvas 
                ref={canvasRef} 
                className={`w-full h-full block ${isEditing ? 'cursor-crosshair' : 'cursor-default'}`} 
                onClick={handleCanvasClick}
                onContextMenu={handleContextMenu}
            />

            {/* Editing Instructions Overlay */}
            {isEditing && (
                <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-rose-500/90 text-white backdrop-blur px-4 py-2 rounded-full shadow-xl flex items-center gap-3 z-20 animate-in fade-in slide-in-from-top-4">
                    <span className="text-sm font-medium">编辑模式: 左键添加点位，右键完成绘制</span>
                    <button onClick={onCancelEdit} className="hover:bg-rose-600 rounded-full p-0.5">
                        <X size={14} />
                    </button>
                </div>
            )}

            {/* Overlay UI Controls (Hide when editing to reduce clutter? Or keep?) */}
            {!isEditing && mapMetrics.width > 0 && existingPoints.map((p, i) => (
                <PatrolPoint 
                    key={i} 
                    x={p.x} 
                    y={p.y} 
                    index={i} 
                    mapMetrics={mapMetrics} 
                />
            ))}

            {isEditing && mapMetrics.width > 0 && tempPoints.map((p, i) => (
                <PatrolPoint 
                    key={i} 
                    x={p.x} 
                    y={p.y} 
                    index={i} 
                    isEditing={true}
                    mapMetrics={mapMetrics} 
                />
            ))}

            {!isEditing && (
                <>
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-[#0F172A]/90 backdrop-blur border border-slate-700/50 rounded-lg p-1.5 flex gap-1 shadow-xl">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-cyan-400">
                            <Ruler size={16} />
                        </Button>
                        <div className="w-px bg-slate-700/50 my-1" />
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-cyan-400">
                            <History size={16} /> 
                        </Button>
                        <div className="w-px bg-slate-700/50 my-1" />
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-cyan-400">
                            <Edit size={16} />
                        </Button>
                    </div>

                    <div className="absolute bottom-6 right-6 flex flex-col gap-2">
                        <div className="bg-[#0F172A]/90 backdrop-blur border border-slate-700/50 rounded-lg flex flex-col p-1 shadow-xl">
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-white" onClick={() => setScale(s => s + 0.1)}>
                                <ZoomIn size={16} />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-white" onClick={() => setScale(s => Math.max(0.5, s - 0.1))}>
                                <ZoomOut size={16} />
                            </Button>
                        </div>
                    </div>
                </>
            )}

            {/* Save Confirmation Dialog */}
            <AlertDialog open={showSaveDialog} onOpenChange={setShowSaveDialog}>
                <AlertDialogContent className="bg-slate-900 border-slate-800 text-slate-200">
                    <AlertDialogHeader>
                        <AlertDialogTitle>确认保存路线？</AlertDialogTitle>
                        <AlertDialogDescription className="text-slate-400">
                            您已绘制了 {tempPoints.length} 个巡逻点位。保存后将覆盖原有路线设置。
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel className="bg-transparent border-slate-700 hover:bg-slate-800 text-slate-300">取消</AlertDialogCancel>
                        <AlertDialogAction onClick={handleConfirmSave} className="bg-cyan-600 hover:bg-cyan-500 text-white">确认保存</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
};
