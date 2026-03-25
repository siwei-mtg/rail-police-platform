import React from 'react';
import { ObjectProfileHeader } from '../molecules/ObjectProfileHeader';
import { FUICollapsibleSection } from '../molecules/FUICollapsibleSection';
import { PersonnelList, Person } from '../molecules/PersonnelList';
import { cn } from '../ui/utils';
import { Cctv, Video } from 'lucide-react';

export interface ObjectProfileData {
  id: string;
  name: string;
  category: string;
  address: string;
  status: string;
  personnelStats: string;
  overviewImage: string;
  personnel: Person[];
  cameras: Array<{ id: string; location: string; status: 'online' | 'offline'; thumbnail: string }>;
}

interface ObjectProfilePanelProps {
  data: ObjectProfileData | null;
  onClose: () => void;
  className?: string;
}

export const ObjectProfilePanel = ({ data, onClose, className }: ObjectProfilePanelProps) => {
  if (!data) return null;

  return (
    <div className={cn(
        "w-[340px] bg-[#020617]/95 backdrop-blur-xl border border-[#1e293b] flex flex-col pointer-events-auto shadow-2xl shadow-black/80 font-sans",
        className
    )}>
      {/* Header */}
      <ObjectProfileHeader 
        title={data.name} 
        category={data.category} 
        onClose={onClose} 
      />

      {/* Content Scroll Area */}
      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
          
          {/* Metadata Grid */}
          <div className="p-4 grid grid-cols-[80px_1fr] gap-x-4 gap-y-3 text-xs border-b border-[#2a3b4c]">
            <div className="text-slate-500 font-bold uppercase tracking-wide">地址</div>
            <div className="text-slate-300 font-mono leading-relaxed">{data.address}</div>

            <div className="text-slate-500 font-bold uppercase tracking-wide">状态</div>
            <div>
                <span className="bg-emerald-950/50 text-emerald-400 border border-emerald-800/50 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
                    {data.status}
                </span>
            </div>

            <div className="text-slate-500 font-bold uppercase tracking-wide">人员统计</div>
            <div className="text-slate-300">{data.personnelStats}</div>
          </div>

          {/* Overview Image */}
          <div className="p-4 border-b border-[#2a3b4c]">
             <div className="text-xs text-slate-500 font-bold uppercase tracking-wide mb-2">现场总览</div>
             <div className="aspect-video w-full bg-slate-900 border border-slate-700 rounded overflow-hidden relative group">
                <img src={data.overviewImage} alt="Overview" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                
                {/* 3D Box Overlay Effect */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-60" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M20,80 L50,90 L80,80 L80,40 L50,50 L20,40 Z" fill="none" stroke="#22d3ee" strokeWidth="0.5" strokeDasharray="2,2" />
                    <path d="M20,40 L20,80" fill="none" stroke="#22d3ee" strokeWidth="0.5" />
                    <path d="M50,50 L50,90" fill="none" stroke="#22d3ee" strokeWidth="0.5" />
                    <path d="M80,40 L80,80" fill="none" stroke="#22d3ee" strokeWidth="0.5" />
                    <text x="50" y="45" textAnchor="middle" fill="#22d3ee" fontSize="3" fontFamily="monospace">BLDG A</text>
                </svg>
             </div>
          </div>

          {/* Personnel Section */}
          <FUICollapsibleSection title="人员详情" defaultOpen={true} className="border-t-0">
             <PersonnelList personnel={data.personnel} className="-m-3" />
          </FUICollapsibleSection>

          {/* CCTV Section */}
          <FUICollapsibleSection title="关联监控" defaultOpen={false}>
             <div className="grid grid-cols-2 gap-2 mt-1">
                {data.cameras.map(cam => (
                    <div key={cam.id} className="bg-slate-900 border border-slate-800 rounded overflow-hidden group cursor-pointer hover:border-cyan-500/50 transition-colors">
                        <div className="aspect-video relative">
                            <img src={cam.thumbnail} alt={cam.id} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" />
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                                <Video className="text-white drop-shadow-md" size={20} />
                            </div>
                            <div className={cn(
                                "absolute top-1 right-1 px-1 rounded text-[9px] text-white font-mono",
                                cam.status === 'online' ? "bg-emerald-500/80" : "bg-slate-500/80"
                            )}>
                                {cam.status === 'online' ? '在线' : '离线'}
                            </div>
                        </div>
                        <div className="p-2 flex items-center gap-2">
                             <Cctv size={12} className="text-slate-500" />
                             <span className="text-[10px] text-slate-300 font-mono truncate">{cam.id}</span>
                        </div>
                    </div>
                ))}
             </div>
          </FUICollapsibleSection>
      </div>
    </div>
  );
};
