import React from 'react';
import { Users, UserCheck, UserX, Clock } from 'lucide-react';
import { AttendanceStatCard } from '../atoms/AttendanceStatCard';

export const AttendanceStatsBar = () => {
    return (
        <div className="grid grid-cols-4 gap-4 p-4 pb-2">
            <AttendanceStatCard
                title="实到 / 应到"
                value={45}
                total={50}
                icon={<Users size={16} />}
                color="blue"
                trend="up"
                trendValue="+2"
            />
            <AttendanceStatCard
                title="正常在岗"
                value={42}
                icon={<UserCheck size={16} />}
                color="emerald"
                trend="up"
                trendValue="+5%"
            />
            <AttendanceStatCard
                title="异常缺勤"
                value={3}
                icon={<UserX size={16} />}
                color="rose"
                trend="down"
                trendValue="-1"
            />
            <AttendanceStatCard
                title="请假报备"
                value={2}
                icon={<Clock size={16} />}
                color="amber"
                trend="neutral"
                trendValue="持平"
            />
        </div>
    );
};
