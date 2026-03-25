import React from 'react';
import { X, Save, Edit2, MapPin, Clock, Shield, AlertCircle } from 'lucide-react';
import { Button } from '../../ui/button';
import { Textarea } from '../../ui/textarea';
import { Label } from '../../ui/label';
import { ScrollArea } from '../../ui/scroll-area';
import { PatrolPlanProps } from '../../molecules/patrol/PatrolPlanCard';

interface PatrolDetailDrawerProps {
    plan: PatrolPlanProps | null;
    onClose: () => void;
    onSave: () => void;
    onEditRoute: () => void;
}

export const PatrolDetailDrawer = ({ plan, onClose, onSave, onEditRoute }: PatrolDetailDrawerProps) => {
    if (!plan) return null;

    return (
        <div className="w-[360px] border-l border-slate-800 bg-[#020617] flex flex-col h-full animate-in slide-in-from-right-10 duration-300 shrink-0 shadow-2xl z-10">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-800/50">
                <div>
                    <h2 className="text-base font-semibold text-slate-200">{plan.name}</h2>
                    <div className="flex items-center gap-2 mt-1.5">
                        <span className={`w-1.5 h-1.5 rounded-full ${
                             plan.status === 'active' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 
                             plan.status === 'warning' ? 'bg-orange-500' : 'bg-slate-500'
                        }`} />
                        <span className="text-xs text-slate-400">
                            {plan.status === 'active' ? '正在执行' : plan.status === 'warning' ? '异常状态' : plan.status === 'completed' ? '已完成' : '待执行'}
                        </span>
                    </div>
                </div>
                <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8 text-slate-500 hover:text-slate-300">
                    <X size={18} />
                </Button>
            </div>

            <ScrollArea className="flex-1">
                <div className="p-4 space-y-6">
                    {/* Basic Info */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">基础信息</h3>
                        
                        <div className="grid grid-cols-2 gap-3">
                            <div className="bg-slate-900/40 p-2.5 rounded border border-slate-800/60">
                                <span className="text-[10px] text-slate-500 block mb-1">所属站点</span>
                                <div className="flex items-center gap-1.5 text-sm text-slate-200">
                                    <MapPin size={14} className="text-cyan-500/80" />
                                    {plan.stationName || '未指定'}
                                </div>
                            </div>
                            
                            <div className="bg-slate-900/40 p-2.5 rounded border border-slate-800/60">
                                <span className="text-[10px] text-slate-500 block mb-1">执行班次</span>
                                <div className="flex items-center gap-1.5 text-sm text-slate-200">
                                    <Clock size={14} className="text-indigo-500/80" />
                                    {plan.shift === 'morning' ? '早班' : 
                                     plan.shift === 'afternoon' ? '中班' : 
                                     plan.shift === 'evening' ? '晚班' : 
                                     plan.shift === 'night' ? '夜班' : '临时'}
                                </div>
                            </div>

                            <div className="col-span-2 bg-slate-900/40 p-2.5 rounded border border-slate-800/60">
                                <span className="text-[10px] text-slate-500 block mb-1">责任小组</span>
                                <div className="flex items-center gap-1.5 text-sm text-slate-200">
                                    <Shield size={14} className="text-emerald-500/80" />
                                    {plan.teamName}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Requirements */}
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">巡逻要求</h3>
                            <span className="text-[10px] text-slate-600 bg-slate-800 px-1.5 py-0.5 rounded">只读</span>
                        </div>
                        <Textarea 
                            className="min-h-[160px] bg-[#0B1221] border-slate-800 text-slate-300 text-sm focus:border-cyan-500/50 resize-none leading-relaxed"
                            placeholder="请输入具体的巡逻要求..."
                            defaultValue={`1. 重点检查消防设施是否完好，确保灭火器气压正常。
2. 留意可疑人员徘徊情况，对长时间逗留人员进行询问。
3. 确保所有应急通道畅通无阻，无杂物堆积。
4. 检查自动售票机区域是否存在异常广告张贴。
5. 遇到突发情况立即上报指挥中心 (Tel: 8000)。`}
                        />
                    </div>
                </div>
            </ScrollArea>

            {/* Footer Actions */}
            <div className="p-4 border-t border-slate-800/50 bg-[#020617] flex gap-3 shadow-[0_-5px_20px_rgba(0,0,0,0.2)]">
                <Button variant="outline" className="flex-1 bg-transparent border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white hover:border-slate-600" onClick={onEditRoute}>
                    <Edit2 size={14} className="mr-2" />
                    编辑路线
                </Button>
                <Button className="flex-1 bg-cyan-600 hover:bg-cyan-500 text-white shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all" onClick={onSave}>
                    <Save size={14} className="mr-2" />
                    保存
                </Button>
            </div>
        </div>
    );
};
