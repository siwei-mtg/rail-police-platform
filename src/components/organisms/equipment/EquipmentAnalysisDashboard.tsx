import React from 'react';
import { ResponsiveContainer, Tooltip, LineChart, Line, XAxis, YAxis, CartesianGrid, BarChart, Bar } from 'recharts';
import { TechRoseChart } from '../../molecules/TechRoseChart';

// Data
const DISTRIBUTION_DATA = [
    { name: '交警大队', value: 400 },
    { name: '特警支队', value: 300 },
    { name: '派出所', value: 300 },
    { name: '指挥中心', value: 200 },
];
const DISTRIBUTION_COLORS = ['#0891b2', '#2563eb', '#8b5cf6', '#f59e0b'];

const TREND_DATA = [
    { name: '1月', loss: 2 },
    { name: '2月', loss: 5 },
    { name: '3月', loss: 3 },
    { name: '4月', loss: 8 },
    { name: '5月', loss: 4 },
    { name: '6月', loss: 6 },
];

const INVENTORY_DATA = [
    { name: '执法仪', stock: 120 },
    { name: '对讲机', stock: 80 },
    { name: '盾牌', stock: 50 },
    { name: '头盔', stock: 200 },
    { name: '手电', stock: 300 },
];

const ChartContainer = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <div className="flex flex-col h-full bg-slate-900/20 border border-slate-800 rounded-lg p-4">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 shrink-0">{title}</h3>
        <div className="flex-1 w-full min-h-0 relative">
            <div className="absolute inset-0" style={{ minWidth: 0, minHeight: 0 }}>
                {children}
            </div>
        </div>
    </div>
);

export const EquipmentAnalysisDashboard = () => {
    return (
        <div className="grid grid-cols-3 gap-4 h-full">
            {/* Distribution - Switched to TechRoseChart */}
            <ChartContainer title="各单位装备持有分布">
                <TechRoseChart 
                    data={DISTRIBUTION_DATA} 
                    colors={DISTRIBUTION_COLORS}
                    showLabelDetails={true}
                    legendPosition="right"
                />
            </ChartContainer>

            {/* Loss Trend */}
            <ChartContainer title="装备损耗走势 (近半年)">
                <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0} debounce={100}>
                    <LineChart data={TREND_DATA}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                        <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
                        <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                        <Tooltip 
                            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', fontSize: '12px' }}
                            itemStyle={{ color: '#e2e8f0' }}
                        />
                        <Line type="monotone" dataKey="loss" stroke="#f43f5e" strokeWidth={2} dot={{ fill: '#f43f5e', r: 3 }} activeDot={{ r: 5 }} />
                    </LineChart>
                </ResponsiveContainer>
            </ChartContainer>

            {/* Inventory Level */}
            <ChartContainer title="库房库存水位">
                <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0} debounce={100}>
                    <BarChart data={INVENTORY_DATA}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                        <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
                        <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                        <Tooltip 
                            cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', fontSize: '12px' }}
                            itemStyle={{ color: '#e2e8f0' }}
                        />
                        <Bar dataKey="stock" fill="#0891b2" radius={[4, 4, 0, 0]} barSize={20} />
                    </BarChart>
                </ResponsiveContainer>
            </ChartContainer>
        </div>
    );
};
