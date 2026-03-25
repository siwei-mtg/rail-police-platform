import React from 'react';
import { Search, Filter } from 'lucide-react';
import { Button } from '../../ui/button';
import { Input } from '../../ui/input';
import { ScrollArea } from '../../ui/scroll-area';

interface Equipment {
    id: string;
    name: string;
    type: string;
    dept: string;
    lastUpdate: string;
}

const MOCK_DATA: Equipment[] = [
    { id: '1', name: '执法记录仪-A01', type: '执法记录仪', dept: '交警大队', lastUpdate: '2023-10-24 14:20' },
    { id: '2', name: '对讲机-P8-102', type: '对讲机', dept: '特警支队', lastUpdate: '2023-10-24 14:18' },
    { id: '3', name: '车载记录仪-V05', type: '车载记录仪', dept: '奥体派出所', lastUpdate: '2023-10-24 14:10' },
    { id: '4', name: '执法记录仪-A02', type: '执法记录仪', dept: '交警大队', lastUpdate: '2023-10-24 14:05' },
    { id: '5', name: '执法记录仪-A03', type: '执法记录仪', dept: '交警大队', lastUpdate: '2023-10-24 14:05' },
    { id: '6', name: '对讲机-P8-105', type: '对讲机', dept: '特警支队', lastUpdate: '2023-10-24 14:02' },
    { id: '7', name: '防暴盾牌-S01', type: '防暴盾牌', dept: '特警支队', lastUpdate: '2023-10-24 13:55' },
    { id: '8', name: '数字对讲机-T99', type: '数字对讲机', dept: '指挥中心', lastUpdate: '2023-10-24 13:50' },
    { id: '9', name: '执法记录仪-A09', type: '执法记录仪', dept: '梅山派出所', lastUpdate: '2023-10-24 12:30' },
    { id: '10', name: '警用摩托-M01', type: '警务摩托', dept: '交警大队', lastUpdate: '2023-10-24 12:00' },
];

export const EquipmentLiveList = () => {
    return (
        <div className="flex flex-col h-full bg-[#020617]">
            {/* Toolbar */}
            <div className="p-4 border-b border-slate-800 flex justify-between items-center">
                <div className="text-sm font-semibold text-slate-200">装备明细列表</div>
                <div className="flex gap-2">
                    <div className="relative">
                        <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
                        <Input 
                            placeholder="搜索设备名称/编号..." 
                            className="h-8 pl-8 w-64 bg-slate-900/50 border-slate-800 focus:border-cyan-500/50 text-xs" 
                        />
                    </div>
                    <Button variant="outline" size="icon" className="h-8 w-8 border-slate-800 bg-slate-900/50">
                        <Filter size={14} className="text-slate-400" />
                    </Button>
                </div>
            </div>

            {/* Header */}
            <div className="grid grid-cols-12 gap-4 px-4 py-2 text-xs font-medium text-slate-500 border-b border-slate-800 bg-slate-900/30">
                <div className="col-span-4">设备名称</div>
                <div className="col-span-3">设备类型</div>
                <div className="col-span-3">所属部门</div>
                <div className="col-span-2 text-right">更新时间</div>
            </div>

            {/* List */}
            <ScrollArea className="flex-1">
                <div className="divide-y divide-slate-800/50">
                    {MOCK_DATA.map(item => (
                        <div key={item.id} className="grid grid-cols-12 gap-4 px-4 py-3 text-sm items-center hover:bg-slate-800/30 transition-colors group">
                            <div className="col-span-4 font-medium text-slate-200">{item.name}</div>
                            <div className="col-span-3 text-slate-400">{item.type}</div>
                            <div className="col-span-3 text-slate-400">{item.dept}</div>
                            <div className="col-span-2 text-slate-500 font-mono text-xs text-right">{item.lastUpdate}</div>
                        </div>
                    ))}
                </div>
            </ScrollArea>
        </div>
    );
};
