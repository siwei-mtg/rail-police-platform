import React from 'react';
import { CheckCircle2, Clock, XCircle, AlertCircle } from 'lucide-react';

export type AttendanceStatus = 'normal' | 'late' | 'absent' | 'leave';

const STATUS_CONFIG: Record<AttendanceStatus, { label: string; icon: React.ReactNode; className: string }> = {
    normal: {
        label: '正常',
        icon: <CheckCircle2 size={12} />,
        className: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    },
    late: {
        label: '迟到',
        icon: <Clock size={12} />,
        className: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    },
    absent: {
        label: '未签到',
        icon: <XCircle size={12} />,
        className: 'bg-red-500/10 text-red-400 border-red-500/20',
    },
    leave: {
        label: '请假',
        icon: <AlertCircle size={12} />,
        className: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    },
};

interface AttendanceStatusBadgeProps {
    status: AttendanceStatus;
}

export const AttendanceStatusBadge = ({ status }: AttendanceStatusBadgeProps) => {
    const config = STATUS_CONFIG[status];
    return (
        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium border ${config.className}`}>
            {config.icon} {config.label}
        </span>
    );
};
