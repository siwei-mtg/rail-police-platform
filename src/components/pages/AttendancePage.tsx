import React from 'react';
import { AttendanceStatsBar } from '../molecules/AttendanceStatsBar';
import { AttendanceOrgSidebar } from '../molecules/AttendanceOrgSidebar';
import { AttendanceList } from '../organisms/attendance/AttendanceList';
import { AttendanceFeed } from '../organisms/attendance/AttendanceFeed';

export const AttendancePage = () => {
    return (
        <div className="flex flex-col h-full w-full bg-[#020617] overflow-hidden">
            {/* Top: Stats Bar */}
            <div className="flex-shrink-0 border-b border-slate-800/50">
                <AttendanceStatsBar />
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex overflow-hidden">
                {/* Left: Org Tree */}
                <AttendanceOrgSidebar />

                {/* Center: List */}
                <div className="flex-1 p-4 flex flex-col min-w-0 bg-[#020617]">
                    <AttendanceList />
                </div>

                {/* Right: Feed */}
                <AttendanceFeed />
            </div>
        </div>
    );
};
