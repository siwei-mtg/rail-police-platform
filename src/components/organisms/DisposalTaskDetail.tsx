import React from 'react';
import { Wifi, Signal, Battery, ChevronLeft, MapPin, Clock, Siren, ShieldAlert, Navigation, CheckCircle2, MoreHorizontal } from 'lucide-react';
import { cn } from '../ui/utils';
import { Button } from '../ui/button';
import suspectImage from 'figma:asset/f2292114259e8cdf8ba45020c0e599f50ae3e8b4.png';

// --- Atoms ---
const StatusBar = () => (
  <div className="flex justify-between items-center px-6 pt-3 pb-2 text-[12px] font-medium text-white/90 z-30 relative bg-[#020617]">
    <div className="flex items-center gap-1">
      <span>14:35</span>
    </div>
    <div className="flex items-center gap-1.5">
      <Signal className="w-3.5 h-3.5" />
      <Wifi className="w-3.5 h-3.5" />
      <Battery className="w-3.5 h-3.5" />
    </div>
  </div>
);

const NavBar = ({ title, onBack }: { title: string; onBack?: () => void }) => (
  <div className="flex items-center justify-between px-4 py-3 bg-[#0f172a]/80 backdrop-blur-md sticky top-0 z-20 border-b border-white/5">
    <button onClick={onBack} className="p-1 rounded-full hover:bg-white/10 transition-colors">
      <ChevronLeft className="w-6 h-6 text-white" />
    </button>
    <h1 className="text-[17px] font-semibold text-white tracking-wide">{title}</h1>
    <button className="p-1 rounded-full hover:bg-white/10 transition-colors">
      <MoreHorizontal className="w-6 h-6 text-white" />
    </button>
  </div>
);

// --- Molecules ---
const InfoRow = ({ icon: Icon, label, value, isLink }: { icon: any, label: string, value: string, isLink?: boolean }) => (
  <div className="flex items-start gap-3 py-2">
    <Icon className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
    <div className="flex-1">
      <div className="text-xs text-slate-400 mb-0.5">{label}</div>
      <div className={cn("text-sm font-medium", isLink ? "text-cyan-400 underline decoration-dashed underline-offset-4" : "text-slate-100")}>
        {value}
      </div>
    </div>
  </div>
);

const PlanStep = ({ index, title, desc, status }: { index: number, title: string, desc: string, status: 'done' | 'active' | 'pending' }) => (
  <div className="relative pl-6 pb-6 last:pb-0 border-l border-slate-700 ml-2">
    <div className={cn(
      "absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full ring-4 ring-[#020617]",
      status === 'done' ? "bg-emerald-500" : status === 'active' ? "bg-cyan-500 animate-pulse" : "bg-slate-700"
    )} />
    <div className="flex flex-col gap-1 -mt-1.5">
      <span className={cn("text-sm font-bold", status === 'active' ? "text-cyan-400" : "text-slate-300")}>
        {title}
      </span>
      <span className="text-xs text-slate-500 leading-relaxed">{desc}</span>
    </div>
  </div>
);

// --- Organisms ---
export const DisposalTaskDetail = ({ onAction }: { onAction?: () => void }) => {
  return (
    <div className="h-full flex flex-col bg-[#020617] relative font-sans">
      <StatusBar />
      <NavBar title="任务详情" />
      
      <div className="flex-1 overflow-y-auto bg-[#020617] pb-24 scrollbar-hide">
        <div className="flex flex-col gap-4 p-4">
            {/* Header Card */}
            <div className="bg-gradient-to-br from-red-950/40 to-slate-900 border border-red-500/20 rounded-xl p-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 opacity-10">
                    <Siren className="w-24 h-24 text-red-500" />
                </div>
                <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-0.5 bg-red-500/20 text-red-400 text-[10px] font-bold rounded border border-red-500/20 uppercase tracking-wider">
                            CRITICAL LEVEL 1
                        </span>
                        <span className="text-[10px] text-slate-400">指令编号: #CMD-240105-X7</span>
                    </div>
                    <h2 className="text-xl font-bold text-white mb-1 leading-tight">湖西站外科手术式拦截</h2>
                    <p className="text-xs text-red-300/80">来自: 战术指挥中心 (Tactical Command)</p>
                </div>
            </div>

            {/* Basic Info */}
            <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800">
                <InfoRow icon={Clock} label="下达时间" value="2026-01-07 14:32:05" />
                <InfoRow icon={MapPin} label="执行地点" value="1号线 湖西站 站台层 A端" isLink />
                <InfoRow icon={ShieldAlert} label="任务性质" value="重点人员布控抓捕" />
            </div>

            {/* Target Info */}
            <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800 flex gap-4">
                <div className="w-20 h-24 bg-slate-800 rounded-lg overflow-hidden shrink-0 border border-slate-700 relative">
                    <img src={suspectImage} alt="Suspect" className="w-full h-full object-cover" />
                    <div className="absolute bottom-0 inset-x-0 bg-red-600/80 text-white text-[9px] text-center py-0.5 font-bold">
                        相似度 92%
                    </div>
                </div>
                <div className="flex-1 flex flex-col justify-center gap-1.5">
                    <div>
                        <div className="text-xs text-slate-500">目标人员</div>
                        <div className="text-base font-bold text-white flex items-center gap-2">
                            张某 <span className="text-[10px] font-normal px-1.5 py-0.5 bg-slate-800 rounded text-slate-400">在逃人员</span>
                        </div>
                    </div>
                    <div>
                        <div className="text-xs text-slate-500">特征描述</div>
                        <div className="text-xs text-slate-300 line-clamp-2">
                            黑色夹克，灰色双肩包，身高约175cm，正在往进站闸机方向移动。
                        </div>
                    </div>
                </div>
            </div>

            {/* Action Plan */}
            <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800">
                <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                    <Navigation className="w-4 h-4 text-cyan-400" />
                    执行方案: 手术刀行动
                </h3>
                <div className="pl-1">
                    <PlanStep 
                        index={0} 
                        title="封控出入口" 
                        desc="通知站务关闭A、B出入口闸机，引导普通乘客绕行。"
                        status="done"
                    />
                    <PlanStep 
                        index={1} 
                        title="两翼包抄" 
                        desc="PTU-01小组从东侧楼梯下行，驻站民警从西侧电梯下行，形成合围。"
                        status="active"
                    />
                    <PlanStep 
                        index={2} 
                        title="实施抓捕" 
                        desc="在目标进入屏蔽门盲区时实施控制，注意避开密集人流。"
                        status="pending"
                    />
                    <PlanStep 
                        index={3} 
                        title="带离现场" 
                        desc="经由专用通道快速带离，避免引起群众围观恐慌。"
                        status="pending"
                    />
                </div>
            </div>
        </div>
      </div>
      
      {/* Bottom Action Bar */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-[#0f172a]/90 backdrop-blur-lg border-t border-white/5 flex gap-3 z-30 pb-8">
            <Button className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 h-11 rounded-lg font-medium">
                上报情况
            </Button>
            <Button 
                onClick={onAction}
                className="flex-[2] bg-cyan-600 hover:bg-cyan-500 text-white shadow-[0_0_15px_rgba(8,145,178,0.4)] h-11 rounded-lg font-bold tracking-wide flex items-center justify-center gap-2"
            >
                <CheckCircle2 className="w-5 h-5" />
                确认接收指令
            </Button>
            {/* Home Indicator */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/20 rounded-full" />
      </div>
    </div>
  );
};
