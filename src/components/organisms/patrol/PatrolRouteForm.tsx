import React, { useState, useEffect } from 'react';
import { X, Save, MapPin, Clock, Shield, AlertCircle, Edit3 } from 'lucide-react';
import { Button } from '../../ui/button';
import { Input } from '../../ui/input';
import { Textarea } from '../../ui/textarea';
import { Label } from '../../ui/label';
import { ScrollArea } from '../../ui/scroll-area';
import { PatrolPlanProps } from '../../molecules/patrol/PatrolPlanCard';

interface PatrolRouteFormProps {
    initialData?: Partial<PatrolPlanProps>;
    isMapEditing: boolean;
    onStartMapEdit: () => void;
    onSave: (data: Partial<PatrolPlanProps>) => void;
    onCancel: () => void;
}

export const PatrolRouteForm = ({ 
    initialData, 
    isMapEditing, 
    onStartMapEdit, 
    onSave, 
    onCancel 
}: PatrolRouteFormProps) => {
    // Form State
    const [name, setName] = useState(initialData?.name || '');
    const [stationName, setStationName] = useState(initialData?.stationName || '钱清');
    const [shift, setShift] = useState(initialData?.shift || 'morning');
    const [teamName, setTeamName] = useState(initialData?.teamName || '');
    const [requirements, setRequirements] = useState(initialData?.requirements || '');

    // Update state if initialData changes (e.g. when switching between routes)
    useEffect(() => {
        if (initialData) {
            setName(initialData.name || '');
            setStationName(initialData.stationName || '钱清');
            setShift(initialData.shift || 'morning');
            setTeamName(initialData.teamName || '');
            setRequirements(initialData.requirements || '');
        }
    }, [initialData]);

    const handleSave = () => {
        onSave({
            name,
            stationName,
            shift: shift as any,
            teamName,
            requirements
        });
    };

    return (
        <div className="flex flex-col h-full bg-[#020617] border-l border-slate-800 shadow-2xl animate-in slide-in-from-right-10 duration-300 w-[360px]">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-800/50">
                <h2 className="text-base font-semibold text-slate-200">
                    {initialData?.id ? '编辑路线' : '新增路线'}
                </h2>
                <Button variant="ghost" size="icon" onClick={onCancel} className="h-8 w-8 text-slate-500 hover:text-slate-300">
                    <X size={18} />
                </Button>
            </div>

            <ScrollArea className="flex-1">
                <div className="p-4 space-y-6">
                    {/* Form Fields */}
                    <div className="space-y-4">
                        <div className="space-y-1.5">
                            <Label htmlFor="name" className="text-xs text-slate-500 font-medium">路线名称</Label>
                            <Input 
                                id="name" 
                                value={name} 
                                onChange={(e) => setName(e.target.value)}
                                className="bg-slate-900/50 border-slate-800 focus:border-cyan-500/50 text-slate-200 h-9"
                                placeholder="请输入路线名称"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="station" className="text-xs text-slate-500 font-medium">所属站点</Label>
                            <select
                                id="station"
                                value={stationName}
                                onChange={(e) => setStationName(e.target.value)}
                                className="flex h-9 w-full rounded-md border border-slate-800 bg-slate-900/50 px-3 py-1 text-sm text-slate-200 shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-500 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <option value="钱清">钱清</option>
                                <option value="绍兴北站">绍兴北站</option>
                                <option value="中国轻纺城">中国轻纺城</option>
                                <option value="奥体中心">奥体中心</option>
                            </select>
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="shift" className="text-xs text-slate-500 font-medium">执行班次</Label>
                            <select
                                id="shift"
                                value={shift}
                                onChange={(e) => setShift(e.target.value)}
                                className="flex h-9 w-full rounded-md border border-slate-800 bg-slate-900/50 px-3 py-1 text-sm text-slate-200 shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-500 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <option value="morning">早班 (08:00 - 16:00)</option>
                                <option value="afternoon">中班 (16:00 - 24:00)</option>
                                <option value="evening">晚班 (18:00 - 02:00)</option>
                                <option value="night">夜班 (00:00 - 08:00)</option>
                            </select>
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="team" className="text-xs text-slate-500 font-medium">责任小组</Label>
                            <Input 
                                id="team" 
                                value={teamName} 
                                onChange={(e) => setTeamName(e.target.value)}
                                className="bg-slate-900/50 border-slate-800 focus:border-cyan-500/50 text-slate-200 h-9"
                                placeholder="例如：钱清站 · A组"
                            />
                        </div>

                         <div className="space-y-1.5">
                            <Label className="text-xs text-slate-500 font-medium">路线绘制</Label>
                            <div className="bg-slate-900/30 border border-slate-800 rounded-md p-3 flex flex-col gap-2">
                                <div className="text-xs text-slate-400 leading-relaxed">
                                    {isMapEditing 
                                        ? "正在地图上绘制... 请在地图上点击添加点位，右键结束绘制。" 
                                        : "点击下方按钮开始在地图上绘制或修改巡逻路线点位。"}
                                </div>
                                <Button 
                                    type="button"
                                    variant={isMapEditing ? "destructive" : "secondary"}
                                    size="sm" 
                                    onClick={onStartMapEdit}
                                    className={`w-full mt-1 ${isMapEditing ? 'bg-rose-900/50 hover:bg-rose-900/80 text-rose-200 border border-rose-800' : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'}`}
                                >
                                    {isMapEditing ? (
                                        <>
                                            <X size={14} className="mr-2" /> 停止绘制
                                        </>
                                    ) : (
                                        <>
                                            <Edit3 size={14} className="mr-2" /> {initialData?.id ? '修改路线点位' : '绘制路线点位'}
                                        </>
                                    )}
                                </Button>
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="requirements" className="text-xs text-slate-500 font-medium">巡逻要求</Label>
                            <Textarea 
                                id="requirements"
                                value={requirements}
                                onChange={(e) => setRequirements(e.target.value)}
                                className="min-h-[120px] bg-slate-900/50 border-slate-800 text-slate-200 text-sm focus:border-cyan-500/50 resize-none leading-relaxed"
                                placeholder="请输入具体的巡逻要求..."
                            />
                        </div>
                    </div>
                </div>
            </ScrollArea>

            {/* Footer Actions */}
            <div className="p-4 border-t border-slate-800/50 bg-[#020617] flex gap-3 shadow-[0_-5px_20px_rgba(0,0,0,0.2)]">
                <Button variant="outline" className="flex-1 bg-transparent border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white" onClick={onCancel}>
                    取消
                </Button>
                <Button className="flex-1 bg-cyan-600 hover:bg-cyan-500 text-white shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all" onClick={handleSave}>
                    <Save size={14} className="mr-2" />
                    保存
                </Button>
            </div>
        </div>
    );
};
