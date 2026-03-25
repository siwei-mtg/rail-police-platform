import React from 'react';
import { X, FileText, Database, Cctv, CheckCircle2, AlertTriangle, ExternalLink, Timer, Zap, Shield, Users } from 'lucide-react';
import { cn } from '../ui/utils';
import { Scheme } from '../molecules/SchemeCard';
import { DeploymentGantt } from '../molecules/DeploymentGantt';
import { CaseDossier } from './CaseDossier';

export type DetailContent = 
  | { type: 'plan'; title: string; steps: string[]; status: 'active' | 'pending' | 'completed' }
  | { type: 'intelligence'; title: string; source: string; confidence: number; details: string; relatedEntities: string[] }
  | { type: 'camera'; id: string; location: string; status: 'online' | 'offline'; feedUrl: string }
  | { type: 'scheme'; data: Scheme };

interface RightDetailPanelProps {
  content: DetailContent | null;
  onClose: () => void;
  className?: string;
  onApproveScheme?: (schemeId: string) => void;
}

export const RightDetailPanel = ({ content, onClose, className, onApproveScheme }: RightDetailPanelProps) => {
  if (!content) return null;

  const renderContent = () => {
    switch (content.type) {
      case 'plan':
        return (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
            <div className="flex items-center gap-3 text-cyan-400 mb-2">
              <FileText size={24} />
              <h2 className="text-lg font-bold uppercase tracking-widest">{content.title}</h2>
            </div>
            
            <div className="bg-[#0f172a]/50 border border-[#2a3b4c] p-4 rounded-lg">
                <div className="flex justify-between items-center mb-4">
                    <span className="text-xs text-slate-400 uppercase tracking-wider">执行状态</span>
                    <span className="px-2 py-1 bg-cyan-950/50 text-cyan-400 border border-cyan-800 rounded text-xs font-mono uppercase">
                        {content.status}
                    </span>
                </div>
                <div className="space-y-4">
                    {content.steps.map((step, idx) => (
                        <div key={idx} className="flex gap-3 group">
                             <div className="flex flex-col items-center">
                                <div className={cn(
                                    "w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border",
                                    idx === 0 ? "bg-cyan-500 text-black border-cyan-400" : "bg-slate-800 text-slate-400 border-slate-700"
                                )}>
                                    {idx + 1}
                                </div>
                                {idx < content.steps.length - 1 && <div className="w-px h-full bg-slate-800 my-1" />}
                             </div>
                             <div className="flex-1 pb-4">
                                <p className={cn("text-sm", idx === 0 ? "text-slate-200" : "text-slate-500")}>{step}</p>
                             </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <button className="p-3 bg-cyan-900/40 border border-cyan-500/30 hover:bg-cyan-800/50 text-cyan-100 rounded text-xs font-bold uppercase transition-colors">
                    导出预案 PDF
                </button>
                <button className="p-3 bg-slate-800/40 border border-slate-700 hover:bg-slate-700/50 text-slate-300 rounded text-xs font-bold uppercase transition-colors">
                    联系指挥中心
                </button>
            </div>
          </div>
        );

      case 'intelligence':
        // Special Handling: Render Full Case Dossier for Related Cases
        if (content.details.includes("关联案件") || content.details.includes("Case")) {
            return (
                <div className="animate-in slide-in-from-right-4 duration-300 w-[900px] max-w-[90vw]">
                    <div className="flex items-center gap-3 text-red-400 mb-2">
                        <Shield size={24} />
                        <h2 className="text-lg font-bold uppercase tracking-widest">机密档案调阅</h2>
                    </div>
                    <CaseDossier caseId={content.details.split('：')[1]?.split(' ')[0] || "330602..."} />
                </div>
            );
        }

        return (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
            <div className="flex items-center gap-3 text-purple-400 mb-2">
              <Database size={24} />
              <h2 className="text-lg font-bold uppercase tracking-widest">情报详情</h2>
            </div>
            
            <div className="bg-[#0f172a]/50 border border-[#2a3b4c] p-4 rounded-lg space-y-4">
                <div>
                    <h3 className="text-sm font-bold text-slate-200 mb-1">{content.title}</h3>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                        <span>来源: {content.source}</span>
                        <span className="w-1 h-1 bg-slate-600 rounded-full" />
                        <span>置信度: {(content.confidence * 100).toFixed(0)}%</span>
                    </div>
                    <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-purple-500" style={{ width: `${content.confidence * 100}%` }} />
                    </div>
                </div>
                
                <p className="text-sm text-slate-300 leading-relaxed border-t border-slate-800/50 pt-3">
                    {content.details}
                </p>

                <div className="pt-2">
                    <span className="text-xs text-slate-500 uppercase tracking-wider block mb-2">关联实体</span>
                    <div className="flex flex-wrap gap-2">
                        {content.relatedEntities.map((entity, idx) => (
                            <span key={idx} className="px-2 py-1 bg-purple-950/30 border border-purple-800/50 text-purple-300 text-xs rounded">
                                {entity}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
          </div>
        );

      case 'camera':
        return (
           <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
            <div className="flex items-center gap-3 text-emerald-400 mb-2">
              <Cctv size={24} />
              <h2 className="text-lg font-bold uppercase tracking-widest">{content.id}</h2>
            </div>

            <div className="aspect-video w-full bg-black rounded-lg border border-slate-700 overflow-hidden relative group">
                <img src={content.feedUrl} alt="Camera Feed" className="w-full h-full object-cover opacity-80" />
                
                {/* Overlay UI */}
                <div className="absolute top-2 left-2 flex items-center gap-2">
                    <span className="px-1.5 py-0.5 bg-red-600 text-white text-[10px] font-bold uppercase rounded animate-pulse">实时</span>
                    <span className="text-[10px] text-white font-mono shadow-black drop-shadow-md">{new Date().toLocaleTimeString()}</span>
                </div>
                
                <div className="absolute inset-0 border-[20px] border-transparent group-hover:border-emerald-500/10 transition-all pointer-events-none" />
                
                {/* Crosshair */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 border border-white/50 opacity-50" />
                <div className="absolute top-1/2 left-1/2 w-1 h-1 bg-red-500 rounded-full -translate-x-1/2 -translate-y-1/2" />
            </div>

            <div className="bg-[#0f172a]/50 border border-[#2a3b4c] p-4 rounded-lg grid grid-cols-2 gap-4">
                <div className="space-y-1">
                    <span className="text-xs text-slate-500 uppercase">位置</span>
                    <div className="text-sm text-slate-200">
                        {content.id === 'CAM-08' ? "梅山广场 会展中心方向站台 3号防护门上方" : content.location}
                    </div>
                </div>
                <div className="space-y-1">
                    <span className="text-xs text-slate-500 uppercase">状态</span>
                    <div className="text-sm text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 size={12} /> {content.status === 'online' ? '在线' : '离线'}
                    </div>
                </div>
            </div>

             <button className="w-full py-2 bg-emerald-900/30 border border-emerald-600/30 text-emerald-400 text-xs font-bold uppercase rounded hover:bg-emerald-800/40 flex items-center justify-center gap-2 transition-colors">
                <ExternalLink size={14} /> 查看全屏回放
             </button>
          </div>
        );
        
      case 'scheme':
        const { data } = content;
        return (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
             {/* Header */}
            <div className="flex items-center gap-3 text-cyan-400 mb-2">
              <Shield size={24} />
              <div className="flex-1">
                  <h2 className="text-lg font-bold uppercase tracking-widest">{data.title}</h2>
                  <div className="flex items-center gap-2 mt-1">
                      <span className={cn("text-[10px] px-1.5 py-0.5 rounded border uppercase font-bold", 
                        data.risk === 'high' ? "text-red-400 border-red-400/30 bg-red-950/20" : 
                        data.risk === 'medium' ? "text-yellow-400 border-yellow-400/30 bg-yellow-950/20" :
                        "text-emerald-400 border-emerald-400/30 bg-emerald-950/20"
                      )}>
                        {data.risk === 'high' ? "高风险" : data.risk === 'medium' ? "中风险" : "低风险"}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">AI-01 智能推荐</span>
                  </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2">
                <div className="bg-[#0f172a] border border-[#2a3b4c] p-2 rounded flex flex-col items-center">
                    <span className="text-[10px] text-slate-500 uppercase">预计耗时</span>
                    <span className="text-sm font-bold text-slate-200">{data.duration}</span>
                </div>
                <div className="bg-[#0f172a] border border-[#2a3b4c] p-2 rounded flex flex-col items-center">
                    <span className="text-[10px] text-slate-500 uppercase">成功率</span>
                    <span className="text-sm font-bold text-cyan-400">{data.successRate}%</span>
                </div>
                <div className="bg-[#0f172a] border border-[#2a3b4c] p-2 rounded flex flex-col items-center">
                    <span className="text-[10px] text-slate-500 uppercase">资源投入</span>
                    <span className="text-sm font-bold text-slate-200">4 组</span>
                </div>
            </div>

            {/* Description */}
            <div className="bg-[#0f172a]/50 border border-[#2a3b4c] p-3 rounded-lg text-xs text-slate-300 leading-relaxed">
                {data.description}
            </div>

            {/* Requirements */}
            <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                    <Users size={12} /> 资源需求
                </h3>
                <div className="space-y-2">
                    {['2x PTU 机动部队', '1x K9 警犬组 (待命)', '车站视频监控权限'].map((req, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-slate-300 p-2 bg-[#0f172a] border border-[#2a3b4c] rounded">
                             <CheckCircle2 size={12} className="text-emerald-500" />
                             {req}
                        </div>
                    ))}
                </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3 pt-2">
                <button 
                    onClick={() => onApproveScheme?.(data.id || 'SCHEME-001')}
                    className="p-3 bg-cyan-900/60 border border-cyan-500/30 hover:bg-cyan-800/80 text-cyan-100 rounded text-xs font-bold uppercase transition-colors shadow-[0_0_10px_rgba(6,182,212,0.2)]"
                >
                    批准执行
                </button>
                <button className="p-3 bg-red-900/40 border border-red-700/30 hover:bg-red-800/50 text-red-200 rounded text-xs font-bold uppercase transition-colors">
                    驳回方案
                </button>
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className={cn(
        "w-80 bg-[#020617]/95 backdrop-blur-xl border border-[#1e293b] flex flex-col pointer-events-auto shadow-2xl shadow-black/80",
        className
    )}>
       <div className="h-10 border-b border-[#1e293b] flex items-center justify-between px-4 bg-[#0f172a]/50 shrink-0">
            <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">
                详情视图
            </span>
            <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
                <X size={14} />
            </button>
       </div>
       <div className="flex-1 overflow-y-auto p-4 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
         {renderContent()}
       </div>
    </div>
  );
};
