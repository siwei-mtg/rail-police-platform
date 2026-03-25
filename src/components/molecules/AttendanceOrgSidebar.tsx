import React, { useState } from 'react';
import { SharedOrgSidebar } from '../organisms/SharedOrgSidebar';
import { Settings } from 'lucide-react';

export const AttendanceOrgSidebar = () => {
    const [selectedId, setSelectedId] = useState('bureau');

    const handleSelect = (id: string, type: string, name: string) => {
        setSelectedId(id);
        // In a real app, this would filter the attendance list
        console.log(`Selected: ${name} (${type})`);
    };

    return (
        <SharedOrgSidebar 
            selectedId={selectedId}
            onSelect={handleSelect}
            className="w-64"
            footerContent={
                <>
                    <button className="flex items-center gap-2 text-xs text-slate-400 hover:text-cyan-400 transition-colors w-full px-2 py-2 rounded hover:bg-slate-800/50">
                        <Settings size={14} />
                        <span>考勤规则设置</span>
                    </button>
                    <div className="mt-2 text-[10px] text-slate-600 px-2 space-y-1">
                        <div className="flex justify-between">
                            <span>签到范围</span>
                            <span className="text-slate-500">50m</span>
                        </div>
                        <div className="flex justify-between">
                            <span>打卡窗口</span>
                            <span className="text-slate-500">&plusmn;15min</span>
                        </div>
                    </div>
                </>
            }
        />
    );
};
