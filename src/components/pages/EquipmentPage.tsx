import React, { useState } from 'react';
import { EquipmentMetricsBar } from '../organisms/equipment/EquipmentMetricsBar';
import { EquipmentCategorySidebar } from '../organisms/equipment/EquipmentCategorySidebar';
import { EquipmentLiveList } from '../organisms/equipment/EquipmentLiveList';
import { EquipmentAnalysisDashboard } from '../organisms/equipment/EquipmentAnalysisDashboard';

export const EquipmentPage = () => {
    // In a real app, these states would drive data fetching
    const [selectedCategory, setSelectedCategory] = useState<string>('1');

    return (
        <div className="flex flex-col h-full w-full bg-[#020617] overflow-hidden">
            
            {/* Top: Metrics (Fixed Height) */}
            <div className="shrink-0">
                <EquipmentMetricsBar />
            </div>

            {/* Middle: Split Pane (Flexible Height) */}
            <div className="flex-1 flex min-h-0 border-b border-slate-800">
                {/* Left: Category Tree (260px) */}
                <div className="w-[260px] shrink-0 border-r border-slate-800 h-full overflow-hidden">
                    <EquipmentCategorySidebar onSelectCategory={setSelectedCategory} />
                </div>

                {/* Right: Live List */}
                <div className="flex-1 h-full overflow-hidden">
                    <EquipmentLiveList />
                </div>
            </div>

            {/* Bottom: Analysis Dashboard (Fixed Height - e.g. 240px) */}
            <div className="h-[240px] shrink-0 p-4 bg-[#050B19]">
                <EquipmentAnalysisDashboard />
            </div>
            
        </div>
    );
};
