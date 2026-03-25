import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { AlertCircle, TrendingUp, MapPin, Clock } from 'lucide-react';
import { cn } from '../../ui/utils';

interface DrillDownResultProps {
  data?: any[];
}

const MOCK_DATA = [
  { name: '奥体中心', value: 45, color: '#f87171' }, // Red for high contribution
  { name: '鲁迅故里', value: 25, color: '#fbbf24' },
  { name: '城市广场', value: 15, color: '#34d399' },
  { name: '梅山广场', value: 10, color: '#60a5fa' },
  { name: '其他站点', value: 5, color: '#94a3b8' },
];

export const DrillDownResult = ({ data = MOCK_DATA }: DrillDownResultProps) => {
  return (
    <div className="w-full max-w-3xl bg-slate-900/50 border border-slate-800 rounded-lg p-6 space-y-6 backdrop-blur-sm">
      
      {/* 1. Insight Summary Card */}
      <div className="flex gap-4 p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-md">
         <div className="shrink-0 mt-1">
            <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center">
                <TrendingUp size={18} className="text-indigo-400" />
            </div>
         </div>
         <div>
             <h3 className="text-lg font-bold text-indigo-100 mb-1">
                 指标解读：晚高峰时段奥体中心站警情同比上升量最高
             </h3>
             <p className="text-slate-300 text-sm leading-relaxed">
                 经多维度下钻分析，一号线警情上升的主要驱动因子为 <span className="text-indigo-300 font-semibold">奥体中心站</span> 在 <span className="text-indigo-300 font-semibold">17:00-19:00</span> 时段的纠纷类警情激增。该因子对整体涨幅的贡献度高达 <span className="text-red-400 font-bold">45%</span>。
             </p>
         </div>
      </div>

      {/* 2. Key Contributors Grid */}
      <div className="grid grid-cols-3 gap-4">
          <div className="bg-slate-800/50 p-3 rounded border border-slate-700/50 flex flex-col gap-1">
              <span className="text-xs text-slate-400 flex items-center gap-1">
                  <MapPin size={12} /> 核心站点
              </span>
              <span className="text-lg font-bold text-slate-200">奥体中心站</span>
              <span className="text-xs text-red-400">+120% 同比增长</span>
          </div>
          <div className="bg-slate-800/50 p-3 rounded border border-slate-700/50 flex flex-col gap-1">
              <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Clock size={12} /> 关键时段
              </span>
              <span className="text-lg font-bold text-slate-200">17:00 - 19:00</span>
              <span className="text-xs text-orange-400">晚高峰拥堵</span>
          </div>
          <div className="bg-slate-800/50 p-3 rounded border border-slate-700/50 flex flex-col gap-1">
              <span className="text-xs text-slate-400 flex items-center gap-1">
                  <AlertCircle size={12} /> 主要类型
              </span>
              <span className="text-lg font-bold text-slate-200">纠纷类</span>
              <span className="text-xs text-slate-400">占警情总数 68%</span>
          </div>
      </div>

      {/* 3. Contribution Chart */}
      <div className="h-[300px] w-full mt-2">
         <h4 className="text-sm font-bold text-slate-400 mb-4 pl-1 border-l-2 border-indigo-500">警情增量贡献度分析 (按站点)</h4>
         <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                <XAxis type="number" stroke="#94a3b8" tickFormatter={(val) => `${val}%`} />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" width={80} />
                <Tooltip 
                    cursor={{ fill: '#334155', opacity: 0.2 }}
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#f1f5f9' }}
                    itemStyle={{ color: '#f1f5f9' }}
                    formatter={(value: number) => [`${value}%`, '贡献度']}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                </Bar>
            </BarChart>
         </ResponsiveContainer>
      </div>
    </div>
  );
};