import React from 'react';
import { 
    Clock, Phone, User, MapPin, Smartphone, Tag, 
    FileText, Shield, AlertCircle, CheckCircle2, 
    Mic, Play, Pause, ChevronRight 
} from 'lucide-react';
import { cn } from '../ui/utils';

// --- Atomic Components ---

const SectionHeader = ({ title, icon, color = "text-cyan-400" }: { title: string, icon: React.ReactNode, color?: string }) => (
    <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-800/50">
        <div className={cn("p-1.5 rounded bg-slate-800/50", color)}>
            {React.cloneElement(icon as React.ReactElement, { size: 18 })}
        </div>
        <h3 className="text-base font-bold text-slate-200 uppercase tracking-wider">{title}</h3>
    </div>
);

const InfoField = ({ label, value, fullWidth = false, isLongText = false }: { label: string, value: React.ReactNode, fullWidth?: boolean, isLongText?: boolean }) => (
    <div className={cn("flex flex-col gap-1", fullWidth ? "col-span-2" : "col-span-1")}>
        <span className="text-xs text-slate-500 font-medium uppercase tracking-wide truncate">{label}</span>
        <div className={cn(
            "text-sm text-slate-300 font-mono bg-slate-900/30 rounded border border-slate-800/50 px-3 py-2 min-h-[32px] flex items-center overflow-hidden",
            isLongText && "min-h-[60px] items-start whitespace-pre-wrap leading-relaxed overflow-y-auto"
        )}>
            <div className="truncate w-full">{value || <span className="text-slate-600">-</span>}</div>
        </div>
    </div>
);

const LongTextField = ({ label, value }: { label: string, value: React.ReactNode }) => (
    <div className="flex flex-col gap-1 col-span-2">
         <span className="text-xs text-slate-500 font-medium uppercase tracking-wide truncate">{label}</span>
         <div className="text-sm text-slate-300 bg-slate-900/30 rounded border border-slate-800/50 px-3 py-3 min-h-[70px] max-h-[120px] overflow-y-auto leading-relaxed scrollbar-thin scrollbar-thumb-slate-800">
            {value || <span className="text-slate-600">-</span>}
         </div>
    </div>
);

const AudioPlayer = () => (
    <div className="flex items-center gap-3 bg-slate-900/50 border border-slate-800 rounded px-3 py-2 w-full">
        <button className="w-8 h-8 rounded-full bg-cyan-500 text-white flex items-center justify-center hover:bg-cyan-400 transition-colors shrink-0">
            <Play size={14} fill="currentColor" />
        </button>
        <div className="flex-1 h-1 bg-slate-700 rounded-full overflow-hidden min-w-0">
            <div className="w-1/3 h-full bg-cyan-500 rounded-full" />
        </div>
        <span className="text-xs text-slate-400 font-mono shrink-0">00:45 / 03:20</span>
    </div>
);

// --- Organism ---

export const IncidentWikiDetail = () => {
    return (
        <div className="flex-1 h-full bg-[#020617] relative flex flex-col overflow-hidden">
            
            {/* Header */}
            <div className="p-4 border-b border-slate-800/50 bg-[#020617]/50 backdrop-blur-sm z-10 shrink-0">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                         <div className="w-12 h-12 bg-red-500/10 border border-red-500/20 rounded flex items-center justify-center text-red-500 font-bold text-lg">
                            纠纷
                         </div>
                         <div>
                             <h1 className="text-xl font-bold text-white tracking-tight">奥体中心站人员争执事件</h1>
                             <div className="flex items-center gap-2 text-sm text-slate-400">
                                 <span className="font-mono">INC-20260202-001</span>
                                 <span className="w-1 h-1 rounded-full bg-slate-600" />
                                 <span>奥体中心站 · 站厅层</span>
                             </div>
                         </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="px-3 py-1.5 bg-emerald-950/30 text-emerald-400 border border-emerald-500/30 rounded text-sm font-medium flex items-center gap-1.5">
                            <CheckCircle2 size={14} /> 已办结
                        </span>
                    </div>
                </div>
            </div>

            {/* Content Area (Split View) */}
            <div className="flex-1 flex min-h-0 overflow-hidden p-4 gap-4">
                
                {/* Left Column: System & Reception Info */}
                <div className="flex-1 flex flex-col gap-4 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800 pr-2">
                    
                    {/* Zone A: System Info */}
                    <section className="bg-[#0B1221] border border-slate-800 rounded-lg p-5 shadow-sm shrink-0">
                        <SectionHeader title="系统信息" icon={<Smartphone />} />
                        <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                            <InfoField label="报警时间" value="2026-02-04 08:45:00" />
                            <InfoField label="接警时长" value="125s" />
                            <InfoField label="报警电话" value="139****5678" />
                            <InfoField label="登记用户" value="王某某" />
                            <InfoField label="被叫号码" value="110" />
                            <InfoField label="报警方式" value="电话报警" />
                            <InfoField label="报警类型" value="本人报警" />
                            <InfoField label="登记地址" value="浙江省绍兴市越城区解放大道88号" fullWidth />
                        </div>
                    </section>

                    {/* Zone B: Reception Info */}
                    <section className="bg-[#0B1221] border border-slate-800 rounded-lg p-5 shadow-sm flex-1 min-h-0 flex flex-col">
                        <SectionHeader title="接警信息" icon={<FileText />} color="text-blue-400" />
                        <div className="grid grid-cols-2 gap-x-6 gap-y-4 flex-1 overflow-y-auto pr-1">
                            <InfoField label="报警人" value="王某某" />
                            <InfoField label="性别" value="男" />
                            <InfoField label="联系电话" value="139****5678" />
                            <InfoField label="管辖范围" value="轨道分局" />
                            
                            <InfoField label="警情类别" value="纠纷" />
                            <InfoField label="警情类型" value="治安纠纷" />
                            <InfoField label="处理类型" value="派单" />
                            <InfoField label="处警单位" value="奥体中心站派出所" />

                            <InfoField label="联系地址" value="浙江省绍兴市越城区解放大道88号" fullWidth />
                            <InfoField label="警情地址" value="奥体中心站站厅层东侧安检口" fullWidth />

                            <LongTextField 
                                label="报警内容" 
                                value="报警人称在地铁站因安检问题与工作人员发生争吵，安检员态度恶劣，请求民警到场处理。" 
                            />
                            <LongTextField 
                                label="指令意见" 
                                value="请立即前往处置，注意现场秩序，防止矛盾激化。" 
                            />
                        </div>
                    </section>
                </div>

                {/* Right Column: Handling Info */}
                <div className="flex-1 flex flex-col h-full overflow-hidden">
                    {/* Zone C: Handling Info */}
                    <section className="bg-[#0B1221] border border-slate-800 rounded-lg p-5 shadow-sm h-full flex flex-col">
                        <SectionHeader title="处警信息" icon={<Shield />} color="text-emerald-400" />
                        <div className="grid grid-cols-2 gap-x-6 gap-y-4 flex-1 overflow-y-auto pr-1">
                            <InfoField label="处警单位" value="奥体中心站派出所" />
                            <InfoField label="状态" value={<span className="text-emerald-400">已办结</span>} />
                            <InfoField label="反馈人" value="张三" />
                            <InfoField label="处警力量" value="张三 (025811), 李四 (辅警)" />

                            <InfoField label="指令时间" value="08:46:10" />
                            <InfoField label="派警时间" value="08:46:15" />
                            <InfoField label="处警时间" value="08:48:20" />
                            <InfoField label="到达时间" value="08:48:20" />
                            <InfoField label="完成时间" value="09:15:00" />
                            
                            <InfoField label="警情类别" value="治安案件" />
                            <InfoField label="警情大类" value="扰乱公共秩序" />
                            <div className="col-span-2">
                                <span className="text-xs text-slate-500 font-medium uppercase tracking-wide truncate mb-1 block">现场录音</span>
                                <AudioPlayer />
                            </div>

                            <LongTextField 
                                label="反馈内容" 
                                value="经现场调解，系乘客王某某因携带发胶（超量）被阻拦后产生不满。民警对王某某进行了批评教育，王某某表示接受并愿意配合安检。现场秩序已恢复正常。" 
                            />
                        </div>
                    </section>
                </div>

            </div>
        </div>
    );
};
