import React from 'react';
import { MapPin, Bell, Download } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { AttendanceStatusBadge, type AttendanceStatus } from '../../atoms/AttendanceStatusBadge';

interface AttendanceRecord {
    id: string;
    name: string;
    avatar?: string;
    shift: string;
    checkInTime: string;
    location: string;
    status: AttendanceStatus;
    distance?: string;
}

const MOCK_DATA: AttendanceRecord[] = [
    { id: '1', name: '张三', shift: '08:00 巡逻岗', checkInTime: '07:55', location: '奥体中心站A口', status: 'normal', distance: '5m' },
    { id: '2', name: '李四', shift: '08:00 值守岗', checkInTime: '08:15', location: '奥体中心站警务室', status: 'late', distance: '12m' },
    { id: '3', name: '王五', shift: '09:00 指挥岗', checkInTime: '--:--', location: '--', status: 'absent' },
    { id: '4', name: '赵六', shift: '08:00 巡逻岗', checkInTime: '07:58', location: '奥体中心站C口', status: 'normal', distance: '8m' },
    { id: '5', name: '孙七', shift: '08:00 备勤', checkInTime: '--:--', location: '--', status: 'leave' },
    { id: '6', name: '周八', shift: '08:00 巡逻岗', checkInTime: '08:01', location: '奥体中心站站厅', status: 'normal', distance: '2m' },
    { id: '7', name: '吴九', shift: '08:00 巡逻岗', checkInTime: '08:05', location: '奥体中心站站台', status: 'normal', distance: '15m' },
    { id: '8', name: '郑十', shift: '08:00 巡逻岗', checkInTime: '07:50', location: '奥体中心站B口', status: 'normal', distance: '3m' },
];

export const AttendanceList = () => {
    const handleRemind = (name: string) => {
        toast.success(`已向 ${name} 发送签到提醒`);
    };

    const handleViewMap = (name: string, location: string) => {
        toast.info(`正在查看 ${name} 的位置: ${location}`);
    };

    return (
        <div className="flex-1 flex flex-col bg-slate-900/50 rounded-xl border border-slate-800 overflow-hidden">
            {/* Toolbar */}
            <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
                <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-slate-200">一中队考勤明细</h3>
                    <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 text-xs border border-slate-700">
                        共 15 人
                    </span>
                </div>
                <div className="flex gap-2">
                     <button className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded text-xs text-slate-300 transition-colors">
                        <Download size={14} /> 导出报表
                     </button>
                </div>
            </div>

            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 px-6 py-3 border-b border-slate-800 bg-slate-950/30 text-xs font-medium text-slate-500 uppercase tracking-wider">
                <div className="col-span-2">姓名</div>
                <div className="col-span-3">所属班次</div>
                <div className="col-span-2">签到时间</div>
                <div className="col-span-2">状态</div>
                <div className="col-span-3 text-right">操作</div>
            </div>

            {/* Table Body */}
            <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800">
                {MOCK_DATA.map((record) => (
                    <div 
                        key={record.id}
                        className="grid grid-cols-12 gap-4 px-6 py-3 border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors items-center text-sm group"
                    >
                        <div className="col-span-2 font-medium text-slate-200 flex items-center gap-2">
                             <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs text-slate-400 font-bold">
                                {record.name.charAt(0)}
                             </div>
                             {record.name}
                        </div>
                        <div className="col-span-3 text-slate-400 text-xs font-mono">
                            {record.shift}
                        </div>
                        <div className={`col-span-2 font-mono ${record.checkInTime === '--:--' ? "text-slate-600" : "text-slate-300"}`}>
                            {record.checkInTime}
                        </div>
                        <div className="col-span-2">
                            <AttendanceStatusBadge status={record.status} />
                        </div>
                        <div className="col-span-3 flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            {record.status === 'absent' ? (
                                <button 
                                    onClick={() => handleRemind(record.name)}
                                    className="flex items-center gap-1 px-2 py-1 rounded border border-red-500/30 text-red-400 hover:bg-red-500/10 text-xs"
                                >
                                    <Bell size={12} /> 一键催办
                                </button>
                            ) : record.status !== 'leave' && (
                                <button 
                                    onClick={() => handleViewMap(record.name, record.location)}
                                    className="flex items-center gap-1 px-2 py-1 rounded border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 text-xs"
                                >
                                    <MapPin size={12} /> 位置校验
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
