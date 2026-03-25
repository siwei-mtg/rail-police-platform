import React from 'react';
import { FileWarning, ShieldAlert, Fingerprint, Calendar, MapPin, ExternalLink, Paperclip, Camera, Lock, Scale, AlertOctagon } from 'lucide-react';
import { cn } from '../ui/utils';
import suspectImage from 'figma:asset/f2292114259e8cdf8ba45020c0e599f50ae3e8b4.png';

interface CaseDossierProps {
  caseId: string;
  className?: string;
}

export const CaseDossier = ({ caseId, className }: CaseDossierProps) => {
  return (
    <div className={cn("relative w-full overflow-hidden bg-[#0a0f1c] border border-slate-800 rounded-sm p-1", className)}>
      
      {/* Decorative Top Secret Stamp */}
      <div className="absolute top-6 right-20 z-0 pointer-events-none opacity-15 rotate-[-12deg] border-4 border-red-900 text-red-900 px-6 py-2 text-5xl font-black uppercase tracking-widest mix-blend-overlay">
        绝密 ★ TOP SECRET
      </div>

      {/* Main Folder Content */}
      <div className="relative z-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-slate-900/50 p-6 border-l-4 border-red-600 shadow-2xl">
        
        {/* Header Section */}
        <div className="flex justify-between items-start mb-6 border-b border-slate-700 pb-4">
          <div>
            <div className="flex items-center gap-2 text-red-500 mb-1">
              <ShieldAlert size={18} />
              <span className="text-xs font-bold uppercase tracking-[0.2em]">一级警务响应 · Priority Level 1</span>
            </div>
            <h1 className="text-3xl font-black text-slate-100 tracking-tighter flex items-end gap-3">
              案件档案 <span className="text-slate-500 font-mono text-xl mb-1">{caseId || "CASE-330602-X92"}</span>
            </h1>
            <p className="text-sm text-slate-400 mt-2 flex items-center gap-2">
              <span className="font-semibold text-slate-300">案件性质：</span> 
              <span className="px-2 py-0.5 bg-red-950/30 border border-red-900/50 text-red-400 text-xs rounded">系列盗窃案 (Serial Theft)</span>
              <span className="px-2 py-0.5 bg-slate-800 border border-slate-700 text-slate-400 text-xs rounded">团伙犯罪</span>
            </p>
          </div>
          <div className="text-right flex flex-col items-end">
             <div className="flex items-center gap-2 px-3 py-1.5 bg-red-600 text-white text-sm font-bold rounded shadow-lg shadow-red-900/20 animate-pulse">
                <AlertOctagon size={16} />
                状态：在逃 (WANTED)
             </div>
             <div className="text-[10px] text-slate-500 font-mono mt-2 flex items-center gap-2">
                <Calendar size={12} />
                建档日期: 2023-11-20
             </div>
          </div>
        </div>

        {/* 3-Column Layout for "Glanceable" View */}
        <div className="grid grid-cols-12 gap-6">
          
          {/* Column 1: Suspect Profile (3/12) */}
          <div className="col-span-3 space-y-4 border-r border-slate-800/50 pr-4">
            <div className="relative aspect-[3/4] w-full bg-slate-800 rounded overflow-hidden border-2 border-slate-700 group shadow-lg">
              <img 
                src={suspectImage}
                alt="Suspect" 
                className="w-full h-full object-cover opacity-90 transition-all grayscale contrast-125 hover:grayscale-0"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent p-3 pt-6">
                <div className="text-xl font-bold text-white">张某</div>
                <div className="text-xs text-red-400 font-mono font-bold">A级通缉令 #9921</div>
              </div>
            </div>

            <div className="space-y-2 bg-slate-900/50 p-3 rounded border border-slate-800">
               <DossierField label="代号" value="老K (Lao K)" />
               <DossierField label="性别" value="男" />
               <DossierField label="出生日期" value="1990-11-20 (33岁)" />
               <DossierField label="籍贯" value="浙江省绍兴市" />
               <DossierField label="身份证号" value="33060219901120****" />
            </div>
          </div>

          {/* Column 2: Case Detail & Summary (5/12) */}
          <div className="col-span-5 space-y-6 px-2">
            
            {/* Summary */}
            <div className="space-y-2">
                <div className="flex items-center gap-2 text-slate-400 border-b border-slate-800 pb-2">
                    <FileWarning size={16} />
                    <span className="text-sm font-bold uppercase text-slate-200">案情摘要 (Briefing)</span>
                </div>
                <div className="bg-slate-800/20 p-4 border-l-2 border-slate-600 rounded-r text-sm text-slate-300 leading-relaxed text-justify">
                    嫌疑人系“11·20”特大流窜盗窃团伙骨干成员（财务负责人）。该团伙长期盘踞东南亚，针对地铁乘客及沿线商铺实施连环盗窃，涉案金额高达 5000 余万元人民币。
                    <br/><br/>
                    最新情报显示，嫌疑人已于昨日潜回绍兴，企图通过地铁网络转移分散藏匿的销赃。其具有较强反侦察能力，建议抓捕时注意隐蔽。
                </div>
            </div>

            {/* Timeline */}
            <div className="space-y-2">
                 <div className="flex items-center gap-2 text-slate-400 border-b border-slate-800 pb-2">
                    <MapPin size={16} />
                    <span className="text-sm font-bold uppercase text-slate-200">近期活动轨迹 (Trace)</span>
                </div>
                <div className="space-y-0 pl-2 border-l-2 border-slate-800 ml-1">
                    <TimelineItem date="2023-11-20 14:30" content="杭州东站出站，人脸识别预警 (相似度88%)" />
                    <TimelineItem date="2023-12-15 09:12" content="绍兴柯桥万达广场ATM取款记录 (3万元)" />
                    <TimelineItem date="2024-01-04 23:15" content="入住柯桥区某快捷酒店 (使用假身份)" />
                    <TimelineItem date="今日 09:12" content="湖西站进站口摄像头捕捉到目标，正尝试进站" active />
                </div>
            </div>

          </div>

          {/* Column 3: Evidence & Actions (4/12) */}
          <div className="col-span-4 space-y-6 border-l border-slate-800/50 pl-4">
            
            {/* Evidence Grid */}
            <div className="space-y-3">
                 <div className="flex items-center gap-2 text-slate-400 border-b border-slate-800 pb-2">
                    <Paperclip size={16} />
                    <span className="text-sm font-bold uppercase text-slate-200">关键证据 (Evidence)</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <EvidenceItem type="doc" label="银行流水清单" count="52页" />
                    <EvidenceItem type="img" label="监控截图" count="12张" />
                    <EvidenceItem type="audio" label="通话录音" count="3段" />
                    <EvidenceItem type="fingerprint" label="指纹比对" count="匹配" />
                </div>
            </div>

            {/* Risk Assessment */}
            <div className="space-y-3">
                 <div className="flex items-center gap-2 text-slate-400 border-b border-slate-800 pb-2">
                    <Scale size={16} />
                    <span className="text-sm font-bold uppercase text-slate-200">风险评估 (Risk)</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                    <RiskMetric label="逃逸风险" value="高" color="text-red-500" />
                    <RiskMetric label="暴力倾向" value="中" color="text-orange-400" />
                    <RiskMetric label="携带武器" value="未知" color="text-slate-400" />
                    <RiskMetric label="团伙接应" value="可能" color="text-yellow-400" />
                </div>
            </div>

             {/* Footer Actions */}
            <div className="mt-8 pt-4 border-t border-slate-800 space-y-3">
                 <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono">
                    <span className="flex items-center gap-1"><Lock size={10} /> AES-256 加密</span>
                    <span className="flex items-center gap-1"><Fingerprint size={10} /> 仅限内部访问</span>
                 </div>
                 <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-cyan-950 hover:bg-cyan-900 text-cyan-400 border border-cyan-800 hover:border-cyan-600 text-sm font-bold uppercase rounded transition-all shadow-[0_0_15px_rgba(8,145,178,0.2)]">
                    <ExternalLink size={16} />
                    调阅完整卷宗数据库
                 </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

// Atoms/Molecules for Dossier
const DossierField = ({ label, value }: { label: string; value: string }) => (
    <div className="flex justify-between items-center border-b border-slate-700/50 pb-1.5 pt-0.5">
        <span className="text-xs text-slate-500 font-mono">{label}</span>
        <span className="text-xs text-slate-200 font-medium font-sans">{value}</span>
    </div>
);

const TimelineItem = ({ date, content, active }: { date: string; content: string; active?: boolean }) => (
    <div className="relative pl-6 pb-4 group last:pb-0">
        <div className={cn(
            "absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full border-2 z-10",
            active ? "border-red-500 bg-red-600 shadow-[0_0_10px_rgba(239,68,68,0.6)]" : "border-slate-600 bg-[#0a0f1c]"
        )} />
        {/* Line connector */}
        <div className="absolute left-[calc(-1px)] top-3 bottom-[-10px] w-0.5 bg-slate-800 group-last:hidden" />
        
        <div className="text-[10px] font-mono text-slate-500 mb-0.5">{date}</div>
        <div className={cn("text-xs leading-snug", active ? "text-red-300 font-semibold" : "text-slate-400")}>{content}</div>
    </div>
);

const EvidenceItem = ({ type, label, count }: { type: 'doc' | 'img' | 'audio' | 'fingerprint'; label: string; count: string }) => (
    <div className="bg-slate-900 border border-slate-800 p-2.5 rounded flex items-center gap-3 hover:border-slate-600 hover:bg-slate-800 cursor-pointer transition-all group">
        <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center text-slate-500 group-hover:text-cyan-400 group-hover:bg-slate-900/50 border border-transparent group-hover:border-cyan-900/50 transition-colors">
            {type === 'doc' && <FileWarning size={16} />}
            {type === 'img' && <Camera size={16} />}
            {type === 'audio' && <Paperclip size={16} />}
            {type === 'fingerprint' && <Fingerprint size={16} />}
        </div>
        <div className="flex flex-col">
            <span className="text-xs text-slate-300 font-bold group-hover:text-slate-200">{label}</span>
            <span className="text-[10px] text-slate-500 font-mono group-hover:text-cyan-600">{count}</span>
        </div>
    </div>
);

const RiskMetric = ({ label, value, color }: { label: string; value: string; color: string }) => (
    <div className="flex justify-between items-center bg-slate-900/30 border border-slate-800 p-2 rounded">
        <span className="text-[10px] text-slate-500 uppercase">{label}</span>
        <span className={cn("text-xs font-bold", color)}>{value}</span>
    </div>
);
