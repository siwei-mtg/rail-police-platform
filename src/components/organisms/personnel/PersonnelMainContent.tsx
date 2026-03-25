import React, { useState } from 'react';
import { Search, Filter, SlidersHorizontal, User, Smartphone, MoreHorizontal, ShieldAlert, Award, CalendarClock, MessageSquare, MapPin } from 'lucide-react';
import { Button } from '../../ui/button';
import { Input } from '../../ui/input';
import { Badge } from '../../ui/badge';
import { cn } from '../../ui/utils';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "../../ui/dropdown-menu";

// --- Mock Data ---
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

const MOCK_PERSONNEL: Personnel[] = [
    { 
        id: 'p1', 
        name: '张伟', 
        gender: '男',
        policeNumber: '052341',
        rank: '二级警督', 
        jobTitle: '中队长',
        role: '特警', 
        unit: '绍兴市公安局轨道交通分局',
        dept: '特警一队', 
        status: 'online', 
        taskStatus: 'on-task', 
        phone: '13812345678', 
        shortNumber: '665678',
        officePhone: '0575-88888881',
        officeAddress: '轨道分局大楼 301 室',
        education: '本科',
        joinDate: '2015-09-01',
        tags: ['狙击手', '谈判专家'] 
    },
    { 
        id: 'p2', 
        name: '李强', 
        gender: '男',
        policeNumber: '052342',
        rank: '一级警司', 
        jobTitle: '民警',
        role: '治安', 
        unit: '绍兴市公安局轨道交通分局',
        dept: '奥体中心站派出所', 
        status: 'busy', 
        taskStatus: 'on-task', 
        phone: '13987654321', 
        shortNumber: '664321',
        officePhone: '0575-88888882',
        officeAddress: '奥体中心站警务室',
        education: '本科',
        joinDate: '2018-07-15',
        tags: ['应急处突'] 
    },
    { 
        id: 'p3', 
        name: '王芳', 
        gender: '女',
        policeNumber: '052343',
        rank: '三级警督', 
        jobTitle: '指挥长',
        role: '指挥', 
        unit: '绍兴市公安局轨道交通分局',
        dept: '指挥中心', 
        status: 'online', 
        taskStatus: 'idle', 
        phone: '13700001111', 
        shortNumber: '661111',
        officePhone: '0575-88888883',
        officeAddress: '轨道分局大楼 110 指挥大厅',
        education: '硕士',
        joinDate: '2012-06-01',
        tags: ['调度'] 
    },
    { 
        id: 'p4', 
        name: '赵敏', 
        gender: '女',
        policeNumber: 'FJ0123',
        rank: '辅警', 
        jobTitle: '队员',
        role: '巡逻', 
        unit: '绍兴市公安局轨道交通分局',
        dept: '巡逻中队', 
        status: 'offline', 
        taskStatus: 'leave', 
        phone: '13566668888', 
        shortNumber: '668888',
        officePhone: '0575-88888884',
        officeAddress: '巡逻中队备勤室',
        education: '大专',
        joinDate: '2020-03-01',
        tags: [] 
    },
    { 
        id: 'p5', 
        name: '孙志强', 
        gender: '男',
        policeNumber: '052345',
        rank: '一级警员', 
        jobTitle: '队员',
        role: '特警', 
        unit: '绍兴市公安局轨道交通分局',
        dept: '特警二队', 
        status: 'online', 
        taskStatus: 'idle', 
        phone: '13344445555', 
        shortNumber: '665555',
        officePhone: '0575-88888885',
        officeAddress: '轨道分局大楼 305 室',
        education: '本科',
        joinDate: '2021-09-01',
        tags: ['格斗'] 
    },
    { 
        id: 'p6', 
        name: '朱伟', 
        gender: '男',
        policeNumber: 'FJ0125',
        rank: '辅警', 
        jobTitle: '队员',
        role: '巡逻', 
        unit: '绍兴市公安局轨道交通分局',
        dept: '巡逻中队', 
        status: 'online', 
        taskStatus: 'idle', 
        phone: '13211112222', 
        shortNumber: '662222',
        officePhone: '0575-88888886',
        officeAddress: '巡逻中队备勤室',
        education: '大专',
        joinDate: '2020-05-01',
        tags: [] 
    },
    { 
        id: 'p7', 
        name: '沙建国', 
        gender: '男',
        policeNumber: '052347',
        rank: '三级警司', 
        jobTitle: '民警',
        role: '治安', 
        unit: '绍兴市公安局轨道交通分局',
        dept: '梅山广场派出所', 
        status: 'busy', 
        taskStatus: 'on-task', 
        phone: '13199998888', 
        shortNumber: '668888',
        officePhone: '0575-88888887',
        officeAddress: '梅山广场警务室',
        education: '本科',
        joinDate: '2019-11-01',
        tags: ['水警'] 
    },
];

interface PersonnelMainContentProps {
    selectedDeptId: string;
    onPersonSelect: (person: Personnel) => void;
}

export const PersonnelMainContent = ({ selectedDeptId, onPersonSelect }: PersonnelMainContentProps) => {
    // Basic filter states (mock implementation)
    const [filterType, setFilterType] = useState<string>('all');
    
    // Stats
    const totalCount = MOCK_PERSONNEL.length;
    const auxiliaryCount = MOCK_PERSONNEL.filter(p => p.rank === '辅警').length;
    const policeCount = totalCount - auxiliaryCount;

    return (
        <div className="flex flex-col h-full bg-[#020617] relative">
            {/* Top: Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 pb-2">
                <StatCard 
                    title="部门总人数" 
                    value={totalCount} 
                    unit="人" 
                    icon={<UsersIcon />}
                    trend="+2" 
                    trendUp={true}
                    color="blue"
                />
                <StatCard 
                    title="民警人数" 
                    value={policeCount} 
                    unit="人" 
                    icon={<ShieldCheckIcon />}
                    subtext={`占比 ${Math.round((policeCount/totalCount)*100)}%`}
                    color="indigo"
                />
                <StatCard 
                    title="辅警人数" 
                    value={auxiliaryCount} 
                    unit="人" 
                    icon={<UserIcon />}
                    subtext={`占比 ${Math.round((auxiliaryCount/totalCount)*100)}%`}
                    color="slate"
                />
            </div>

            {/* Middle: Filter Toolbar */}
            <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/50 sticky top-0 bg-[#020617]/95 z-10 backdrop-blur">
                <div className="flex items-center gap-4 flex-1">
                    <div className="relative w-64">
                         <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                         <Input 
                            placeholder="搜索姓名、警号、手机号..." 
                            className="pl-9 bg-slate-900 border-slate-700 focus:border-cyan-500/50 h-10"
                         />
                    </div>
                    
                    <div className="h-6 w-px bg-slate-800 mx-2" />

                    <div className="flex items-center gap-2">
                         <FilterButton label="全��" active={filterType === 'all'} onClick={() => setFilterType('all')} />
                         <FilterButton label="民警" active={filterType === 'police'} onClick={() => setFilterType('police')} />
                         <FilterButton label="辅警" active={filterType === 'auxiliary'} onClick={() => setFilterType('auxiliary')} />
                    </div>
                </div>

                <div className="flex items-center gap-2">
                     <Button variant="outline" size="sm" className="gap-2 border-slate-700 hover:bg-slate-800 hover:text-cyan-400">
                         <SlidersHorizontal size={14} />
                         高级筛选
                     </Button>
                     <Button variant="outline" size="sm" className="gap-2 border-slate-700 hover:bg-slate-800 hover:text-cyan-400">
                         导出名单
                     </Button>
                </div>
            </div>

            {/* Bottom: List Content */}
            <div className="flex-1 overflow-y-auto p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                    {MOCK_PERSONNEL
                        .filter(p => {
                            if (filterType === 'police') return p.rank !== '辅警';
                            if (filterType === 'auxiliary') return p.rank === '辅警';
                            return true;
                        })
                        .map(person => (
                        <PersonnelCard key={person.id} person={person} onClick={() => onPersonSelect(person)} />
                    ))}
                </div>
            </div>
        </div>
    );
};

// --- Sub Components ---

const StatCard = ({ title, value, unit, icon, trend, trendUp, subtext, color, highlight }: any) => {
    const colorStyles = {
        blue: "text-blue-400 bg-blue-500/10 border-blue-500/20",
        emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
        orange: "text-orange-400 bg-orange-500/10 border-orange-500/20",
        indigo: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
        slate: "text-slate-400 bg-slate-500/10 border-slate-500/20",
    };
    const activeColor = colorStyles[color as keyof typeof colorStyles] || colorStyles.blue;

    return (
        <div className={cn("p-5 rounded-xl border bg-slate-900/40 relative overflow-hidden group hover:border-slate-700 transition-colors", activeColor.split(' ')[2])}>
            <div className="flex justify-between items-start mb-2">
                <span className="text-slate-400 text-sm font-medium">{title}</span>
                <div className={cn("p-2 rounded-lg", activeColor)}>{icon}</div>
            </div>
            <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-white font-display tracking-tight">{value}</span>
                <span className="text-xs text-slate-500">{unit}</span>
            </div>
            {(trend || subtext) && (
                <div className="mt-2 flex items-center gap-2 text-xs">
                    {trend && (
                        <span className={trendUp ? "text-emerald-400" : "text-rose-400"}>
                            {trend} 较昨日
                        </span>
                    )}
                    {subtext && <span className="text-slate-500">{subtext}</span>}
                </div>
            )}
            {/* Ambient Glow */}
            {highlight && <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-orange-500/20 blur-[40px] rounded-full pointer-events-none" />}
        </div>
    );
};

const FilterButton = ({ label, active, onClick }: { label: string, active: boolean, onClick: () => void }) => (
    <button 
        onClick={onClick}
        className={cn(
            "px-3 py-1.5 rounded-full text-xs font-medium transition-all border",
            active 
             ? "bg-cyan-950/50 text-cyan-400 border-cyan-500/50 shadow-[0_0_10px_rgba(6,182,212,0.1)]"
             : "bg-transparent text-slate-400 border-transparent hover:bg-slate-800 hover:text-slate-200"
        )}
    >
        {label}
    </button>
);

const PersonnelCard = ({ person, onClick }: { person: Personnel, onClick: () => void }) => {
    return (
        <div 
            onClick={onClick}
            className="group relative bg-slate-900/30 border border-slate-800 rounded-lg p-4 hover:bg-slate-800/40 hover:border-cyan-500/30 transition-all cursor-pointer"
        >
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 relative overflow-hidden ring-2 ring-slate-800 group-hover:ring-cyan-500/20 transition-all">
                        {person.avatar ? <img src={person.avatar} className="w-full h-full object-cover" /> : <User size={24} />}
                        {/* Status Dot */}
                        <div className={cn(
                            "absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#020617]",
                            person.status === 'online' ? "bg-emerald-500" : person.status === 'busy' ? "bg-orange-500" : "bg-slate-500"
                        )} />
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <h3 className="text-base font-bold text-slate-200 group-hover:text-white">{person.name}</h3>
                            <Badge variant="outline" className="text-[10px] px-1 py-0 h-5 border-slate-700 text-slate-400">
                                {person.rank}
                            </Badge>
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5">
                            <span className="text-cyan-600/80">{person.dept}</span>
                            <span className="w-0.5 h-2.5 bg-slate-800" />
                            <span>{person.role}</span>
                        </div>
                    </div>
                </div>
                
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-white" onClick={e => e.stopPropagation()}>
                            <MoreHorizontal size={16} />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-slate-900 border-slate-800">
                        <DropdownMenuItem>查看详情</DropdownMenuItem>
                        <DropdownMenuItem>发起通话</DropdownMenuItem>
                        <DropdownMenuItem className="text-rose-500">移出部门</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            <div className="mb-3">
                <div className="bg-slate-950/50 rounded px-2 py-1.5 flex items-center gap-2 w-full">
                    <Smartphone size={12} className="text-slate-500" />
                    <span className="text-xs text-slate-300 font-mono">{person.phone}</span>
                </div>
            </div>

            {/* Footer Info: Education & Seniority */}
            <div className="grid grid-cols-2 gap-2">
                <div className="bg-slate-950/30 border border-slate-800/50 rounded px-2 py-1.5 flex flex-col justify-center">
                    <span className="text-[10px] text-slate-500 leading-none mb-1">学历</span>
                    <span className="text-xs text-slate-300 font-medium leading-none">{person.education || '-'}</span>
                </div>
                <div className="bg-slate-950/30 border border-slate-800/50 rounded px-2 py-1.5 flex flex-col justify-center">
                    <span className="text-[10px] text-slate-500 leading-none mb-1">工龄</span>
                    <span className="text-xs text-slate-300 font-medium leading-none">{getSeniority(person.joinDate)}</span>
                </div>
            </div>
        </div>
    );
};

// Helpers
const getSeniority = (joinDate?: string) => {
    if (!joinDate) return '-';
    const start = new Date(joinDate);
    const now = new Date();
    let years = now.getFullYear() - start.getFullYear();
    const m = now.getMonth() - start.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < start.getDate())) {
        years--;
    }
    return years < 1 ? '<1年' : `${years}年`;
};

// Icons (Simple components for clarity)
const UsersIcon = () => <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
const ShieldCheckIcon = () => <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>;
const UserIcon = () => <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>;
const ZapIcon = () => <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>;
