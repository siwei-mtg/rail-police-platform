import React from 'react';
import { X, User, Phone, Mail, MapPin, Clock, Badge, GraduationCap, Calendar, Building2, Briefcase, Hash } from 'lucide-react';
import { ScrollArea } from '../../ui/scroll-area';
import { cn } from '../../ui/utils';

// Reusing types from MainContent for simplicity, in real app should be shared
interface Personnel {
    id: string;
    name: string;
    gender: '男' | '女';
    policeNumber: string;
    avatar?: string;
    rank: string; // 警衔
    jobTitle: string; // 职务
    role: string; // 警种
    unit: string; // 单位
    dept: string; // 部门
    status: 'online' | 'busy' | 'offline';
    taskStatus: 'idle' | 'on-task' | 'leave';
    phone: string;
    shortNumber?: string;
    officePhone?: string;
    officeAddress?: string;
    education?: string;
    joinDate?: string;
    battery?: number;
    tags: string[];
}

interface PersonnelDetailPanelProps {
    person: Personnel | null;
    onClose: () => void;
    isOpen: boolean;
}

export const PersonnelDetailPanel = ({ person, onClose, isOpen }: PersonnelDetailPanelProps) => {
    // If not open or no person selected, we can either return null or a "select person" placeholder state.
    // Given the request for "Fixed Right Sidebar", it's better to animate it in/out by width, or just hide it.
    // Returning null is simplest for "conditional 3rd column".
    if (!isOpen || !person) return null;

    return (
        <div 
            className="w-[360px] h-full bg-[#0B1221] border-l border-slate-800 flex flex-col shrink-0 animate-in slide-in-from-right-10 duration-300"
        >
            {/* Header */}
            <div className="h-14 flex items-center justify-between px-6 border-b border-slate-800 bg-[#0F172A]/50 backdrop-blur-sm shrink-0">
                <span className="font-semibold text-slate-200">人员详情</span>
                <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
                    <X size={20} />
                </button>
            </div>

            <ScrollArea className="flex-1">
                {/* Profile Hero */}
                <div className="p-6 pb-8 bg-gradient-to-b from-slate-900 to-[#0B1221] border-b border-slate-800">
                    <div className="flex flex-col items-center">
                        <div className="w-24 h-24 rounded-full bg-slate-800 ring-4 ring-slate-800/50 mb-4 relative flex items-center justify-center overflow-hidden">
                             {person.avatar ? <img src={person.avatar} className="w-full h-full object-cover" /> : <User size={40} className="text-slate-600" />}
                             <div className={cn(
                                "absolute bottom-1 right-1 w-5 h-5 rounded-full border-4 border-[#0B1221]",
                                person.status === 'online' ? "bg-emerald-500" : person.status === 'busy' ? "bg-orange-500" : "bg-slate-500"
                             )} />
                        </div>
                        <h2 className="text-xl font-bold text-white mb-1">{person.name}</h2>
                        <div className="flex items-center gap-2 text-sm text-slate-400 mb-4">
                            <span className="bg-slate-800 px-2 py-0.5 rounded text-cyan-400 border border-cyan-900/30">{person.rank}</span>
                            <span>•</span>
                            <span>{person.dept}</span>
                        </div>
                        
                        {/* Action buttons removed as requested */}
                    </div>
                </div>

                {/* Info List */}
                <div className="p-6 space-y-8">
                    {/* Basic Info */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">基础信息</h3>
                        
                        <div className="grid grid-cols-2 gap-4">
                            <InfoRow icon={<User size={16} />} label="姓名" value={person.name} />
                            <InfoRow icon={<User size={16} />} label="性别" value={person.gender} />
                        </div>
                        <InfoRow icon={<Badge size={16} />} label="警号" value={person.policeNumber} />
                        <div className="grid grid-cols-2 gap-4">
                            <InfoRow icon={<Phone size={16} />} label="手机号" value={person.phone} />
                            <InfoRow icon={<Phone size={16} />} label="短号" value={person.shortNumber || '-'} />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <InfoRow icon={<GraduationCap size={16} />} label="学历" value={person.education || '-'} />
                            <InfoRow icon={<Calendar size={16} />} label="入职时间" value={person.joinDate || '-'} />
                        </div>
                    </div>

                    {/* Job Info */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">任职信息</h3>
                        <InfoRow icon={<Building2 size={16} />} label="单位" value={person.unit} />
                    </div>

                    {/* Directory Info */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">条线通讯录</h3>
                        
                        <div className="grid grid-cols-2 gap-4">
                            <InfoRow icon={<Building2 size={16} />} label="部门" value={person.dept} />
                            <InfoRow icon={<Briefcase size={16} />} label="职务" value={person.jobTitle} />
                        </div>
                        <InfoRow icon={<Phone size={16} />} label="办公电话" value={person.officePhone || '-'} />
                        <InfoRow icon={<MapPin size={16} />} label="办公地址" value={person.officeAddress || '-'} />
                    </div>

                    {/* Trajectory Preview removed as requested */}
                </div>
            </ScrollArea>
        </div>
    );
};

// --- Helpers ---

const InfoRow = ({ icon, label, value }: { icon: any, label: string, value: string }) => (
    <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded bg-slate-800/50 flex items-center justify-center text-slate-500 shrink-0">
            {icon}
        </div>
        <div className="flex-1">
             <div className="text-xs text-slate-500">{label}</div>
             <div className="text-sm text-slate-300 font-medium font-mono">{value}</div>
        </div>
    </div>
);
