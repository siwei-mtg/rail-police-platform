import React from 'react';
import { Info, Server, Camera } from 'lucide-react';
import { Badge } from '../../ui/badge';
import { cn } from '../../ui/utils';

interface CameraDetailPanelProps {
    cameraDetails: any | null;
}

export const CameraDetailPanel = ({ cameraDetails }: CameraDetailPanelProps) => {
    return (
        <div className="w-[320px] border-l border-cyan-900/30 bg-[#020617]/50 flex flex-col backdrop-blur-sm h-full">
            <div className="p-3 border-b border-cyan-900/30 bg-[#0f172a]/20">
                <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                    <Info className="w-3.5 h-3.5" />
                    设备详情
                </h3>
            </div>

            <div className="p-4 space-y-6 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800 flex-1">
                {cameraDetails ? (
                    <>
                        <div className="space-y-4">
                            <div className="aspect-video bg-black rounded border border-slate-800 overflow-hidden relative">
                                <img
                                    src={cameraDetails.url}
                                    className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-500"
                                    alt="Preview"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
                                <div className="absolute bottom-2 left-2 text-white font-mono text-xs">LIVE PREVIEW</div>
                            </div>
                            <div>
                                <h4 className="text-base font-bold text-cyan-100">{cameraDetails.name}</h4>
                                <div className="flex items-center gap-2 mt-2">
                                    <Badge variant="outline" className={cn("h-5 text-[10px] px-1.5 border-0 bg-opacity-20", cameraDetails.status === 'online' ? "bg-emerald-900 text-emerald-400" : "bg-red-900 text-red-400")}>
                                        {cameraDetails.status === 'online' ? '在线运行' : '离线/故障'}
                                    </Badge>
                                    <span className="text-[10px] font-mono text-slate-500">ID: {cameraDetails.id}</span>
                                </div>
                            </div>
                        </div>
                        <div className="space-y-0.5 border border-slate-800 rounded bg-[#0f172a]/30 p-2">
                            <div className="flex justify-between text-sm"><span className="text-slate-500">设备类型</span><span className="text-slate-300">{cameraDetails.type}</span></div>
                            <div className="flex justify-between text-sm"><span className="text-slate-500">IP地址</span><span className="text-slate-300">{cameraDetails.ip}</span></div>
                            <div className="flex justify-between text-sm"><span className="text-slate-500">分辨率</span><span className="text-slate-300">{cameraDetails.resolution}</span></div>
                            {cameraDetails.tags && (
                                <div className="flex justify-between text-sm pt-2 mt-2 border-t border-slate-800">
                                    <span className="text-slate-500">标签</span>
                                    <div className="flex gap-1">
                                        {cameraDetails.tags.map((t: string) => (
                                            <span key={t} className="text-[10px] bg-slate-800 text-slate-400 px-1 rounded">{t}</span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="p-3 bg-cyan-950/20 border border-cyan-900/30 rounded text-xs text-cyan-200/70 leading-relaxed">
                            <div className="flex items-center gap-2 mb-2 font-bold text-cyan-400">
                                <Server className="w-3 h-3" /> 智能分析
                            </div>
                            当前画面未检测到异常行为。人流密度正常，无滞留人员。
                        </div>
                    </>
                ) : (
                    <div className="h-[300px] flex flex-col items-center justify-center text-slate-600 text-sm gap-3 opacity-60">
                        <Camera className="w-8 h-8 opacity-50" />
                        <span className="text-center px-4">请点击网格中的画面或左侧摄像机节点<br /><span className="text-xs text-slate-700">查看设备详细信息</span></span>
                    </div>
                )}
            </div>
        </div>
    );
};
