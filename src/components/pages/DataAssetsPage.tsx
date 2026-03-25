import React, { useState } from 'react';
import DataMetricCard from '../molecules/DataMetricCard';
import { DomainDistributionMap } from '../organisms/DomainDistributionMap';
import { AssetListPanel } from '../organisms/AssetListPanel';
import { PageHeader } from '../molecules/PageHeader';
import { SectionDivider } from '../molecules/SectionDivider';

interface DataAssetsPageProps {
    onBack?: () => void;
}

export const DataAssetsPage = ({ onBack }: DataAssetsPageProps) => {
    const [selectedTheme, setSelectedTheme] = useState('theme1');
    const [selectedSubTheme, setSelectedSubTheme] = useState('sub1');

    return (
        <div className="flex flex-col w-full h-full bg-[#020617] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800 animate-in fade-in duration-500">
            <div className="p-6 flex flex-col gap-6">
                {/* Header - Using Atomic Molecule */}
                <PageHeader 
                    title="数据资产目录" 
                    onBack={onBack}
                    breadcrumbs={[
                        { label: '警务工作台', onClick: onBack }
                    ]}
                />

                {/* Top Metrics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 h-auto min-h-[160px]">
                    <DataMetricCard 
                        title="已接入数据库" 
                        value="9" 
                        trend={5} 
                        subStats={[
                            { label: 'MySQL', value: 4 },
                            { label: 'Oracle', value: 3 },
                            { label: 'PostgreSQL', value: 2 },
                        ]}
                    />
                    <DataMetricCard 
                        title="总表数量" 
                        value="31" 
                        trend={8.5}
                        subStats={[
                            { label: '主题表', value: '40张' },
                            { label: '专题表', value: '14张' },
                        ]}
                    />
                    <DataMetricCard 
                        title="总数据量" 
                        value="1826.83" 
                        unit="TB"
                        trend={12.3}
                        subStats={[
                            { label: '主题表', value: '1742.38TB' },
                            { label: '专题表', value: '422.95TB' },
                        ]}
                    />
                    <DataMetricCard 
                        title="每日汇聚数据量" 
                        value="200.95" 
                        unit="TB"
                        trend={10.2}
                        subStats={[
                            { label: '主题表', value: '191.66TB' },
                            { label: '专题表', value: '46.52TB' },
                        ]}
                    />
                    <DataMetricCard 
                        title="日增数据量" 
                        value="+36.54" 
                        unit="TB"
                        trend={15.8}
                        subStats={[
                            { label: '主题表', value: '+34.85TB' },
                            { label: '专题表', value: '+8.46TB' },
                        ]}
                    />
                    <DataMetricCard 
                        title="最新更新" 
                        value="" 
                        isUpdateCard
                        updateTime="2025-12-08 16:30"
                        trend={0}
                        subStats={[
                            { label: '主题表', value: '2025-12-08 16:25' },
                            { label: '专题表', value: '2025-12-08 16:30' },
                        ]}
                    />
                </div>

                {/* Middle: Domain Map */}
                <div className="w-full h-[500px] shrink-0">
                    <DomainDistributionMap />
                </div>

                {/* Section Divider: 数据目录 */}
                <SectionDivider title="数据目录" />

                {/* Bottom: Lists */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[400px] shrink-0 pb-6">
                    {/* Theme List */}
                    <div className="col-span-1 h-full">
                        <AssetListPanel 
                            title="主题" 
                            count={2} 
                            type="theme"
                            items={[
                                { id: 'theme1', title: '接处警业务', tag: '3表', subValue: '数据量: 107.3M', date: '2025-12-08 14:30', active: selectedTheme === 'theme1' },
                                { id: 'theme2', title: '勤务管理', tag: '2表', subValue: '数据量: 65.1M', date: '2025-12-08 15:20', active: selectedTheme === 'theme2' },
                            ]}
                            onSelect={setSelectedTheme}
                        />
                    </div>

                    {/* Sub Theme List */}
                    <div className="col-span-1 h-full">
                        <AssetListPanel 
                            title="子主题" 
                            type="subtheme"
                            items={[
                                { id: 'sub1', title: '接警流程', tag: '1表', badgeColor: 'amber', subValue: '数据量: 36.4M', date: '2025-12-08 14:30', active: selectedSubTheme === 'sub1' },
                                { id: 'sub2', title: '处警流程', tag: '1表', badgeColor: 'amber', subValue: '数据量: 35.3M', date: '2025-12-08 14:35', active: selectedSubTheme === 'sub2' },
                                { id: 'sub3', title: '反馈流程', tag: '1表', badgeColor: 'amber', subValue: '数据量: 35.6M', date: '2025-12-08 14:40', active: selectedSubTheme === 'sub3' },
                                { id: 'sub4', title: '警车巡逻', tag: '1表', badgeColor: 'amber', subValue: '数据量: 32.6M', date: '2025-12-08 15:20' },
                                { id: 'sub5', title: '警力巡逻', tag: '1表', badgeColor: 'amber', subValue: '数据量: 32.6M', date: '2025-12-08 15:25' },
                            ]}
                            onSelect={setSelectedSubTheme}
                        />
                    </div>

                    {/* Topic List */}
                    <div className="col-span-2 h-full">
                        <AssetListPanel 
                            title="专题" 
                            type="topic"
                            items={[
                                { id: 'topic1', title: '警情处置分析专题', tag: '4表', badgeColor: 'blue', subValue: '数据量: 122.6M', description: '整合接处警业务全流程分析', date: '2025-12-08 16:30' },
                                { id: 'topic2', title: '警力定位分析专题', tag: '2表', badgeColor: 'blue', subValue: '数据量: 65.2M', description: '警车和警力实时定位监控', date: '2025-12-08 15:30' },
                                { id: 'topic3', title: '重点人员预警专题', tag: '3表', badgeColor: 'blue', subValue: '数据量: 45.8M', description: '重点人员轨迹追踪与预警', date: '2025-12-08 14:15' },
                                { id: 'topic4', title: '巡逻覆盖率分析专题', tag: '2表', badgeColor: 'blue', subValue: '数据量: 28.4M', description: '辖区巡逻密度分析', date: '2025-12-08 13:50' },
                                { id: 'topic5', title: '设备故障关联分析', tag: '1表', badgeColor: 'blue', subValue: '数据量: 15.2M', description: '监控设备与警情关联', date: '2025-12-08 11:30' },
                            ]}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};