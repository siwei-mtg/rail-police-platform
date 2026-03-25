import React from 'react';
import { Construction } from 'lucide-react';

export const MapConstructionState = ({ stationName }: { stationName?: string }) => {
    return (
        <div className="flex flex-col items-center justify-center w-full h-full bg-slate-950 text-slate-500">
            <div className="p-4 rounded-full bg-slate-900/50 mb-4 border border-slate-800">
                <Construction size={48} className="text-slate-600" />
            </div>
            <h3 className="text-lg font-medium text-slate-300 mb-2">
                {stationName ? `${stationName} 地图建设中` : '地图建设中'}
            </h3>
            <p className="text-sm text-slate-500 max-w-xs text-center">
                该站点的 CAD 图纸尚未录入或正在进行数字化处理。
            </p>
        </div>
    );
};
