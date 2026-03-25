import React from 'react';
import { Siren, Activity, History } from 'lucide-react';
import { ScrollArea } from '../../ui/scroll-area';
import { AnomalyCard, AnomalyCardProps } from '../../molecules/patrol/AnomalyCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { SidebarShell } from '../../molecules/SidebarShell';

interface AnomalySidebarProps {
    anomalies: AnomalyCardProps[];
}

export const AnomalySidebar = ({ anomalies }: AnomalySidebarProps) => {
    return (
        <SidebarShell
            glass
            width="w-[300px]"
            side="right"
header={
                <div className="p-4">
                    <h2 className="text-base font-semibold text-slate-200 flex items-center gap-2">
                        <Siren className="text-red-500" size={16} />
                        异常与动态
                    </h2>
                </div>
            }
        >
            <Tabs defaultValue="anomalies" className="flex-1 flex flex-col h-full">
                <div className="px-4 pt-3 pb-1">
                    <TabsList className="w-full grid grid-cols-2 bg-slate-900/50">
                        <TabsTrigger value="anomalies" className="text-xs">
                            <Activity size={12} className="mr-1.5" />
                            异常上报
                        </TabsTrigger>
                        <TabsTrigger value="history" className="text-xs">
                            <History size={12} className="mr-1.5" />
                            打卡记录
                        </TabsTrigger>
                    </TabsList>
                </div>

                <TabsContent value="anomalies" className="flex-1 flex flex-col mt-0 overflow-hidden">
                     <ScrollArea className="flex-1 p-3">
                        <div className="flex flex-col gap-3">
                            {anomalies.map(anomaly => (
                                <AnomalyCard key={anomaly.id} {...anomaly} />
                            ))}
                            {anomalies.length === 0 && (
                                <div className="text-center py-10 text-slate-500 text-sm">
                                    暂无异常上报
                                </div>
                            )}
                        </div>
                    </ScrollArea>
                </TabsContent>

                <TabsContent value="history" className="flex-1 flex flex-col mt-0">
                    <ScrollArea className="flex-1 p-4">
                        <div className="space-y-6 relative">
                            <div className="absolute left-1.5 top-2 bottom-0 w-px bg-slate-800" />

                            {[1, 2, 3, 4, 5].map((i) => (
                                <div key={i} className="relative pl-6">
                                    <div className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-cyan-900 border border-cyan-500/50 box-content z-10" />
                                    <div className="flex flex-col">
                                        <span className="text-xs text-cyan-400 font-mono mb-0.5">10:3{i} AM</span>
                                        <span className="text-sm text-slate-300">到达必巡点：A-{i}区入口</span>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 rounded">张三</span>
                                            <span className="text-[10px] text-emerald-500 flex items-center gap-0.5">
                                                ✓ 正常打卡
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </ScrollArea>
                </TabsContent>
            </Tabs>
        </SidebarShell>
    );
};
