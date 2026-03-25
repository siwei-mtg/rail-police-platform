import React, { useState, useMemo } from 'react';
import { TechCard } from '../molecules/TechCard';
import { TrafficMapGL, TrafficMapFilter, AccidentPoint } from '../organisms/TrafficMapGL';
import { LeafletMetroMap } from '../organisms/LeafletMetroMap';
import { AmbientGlow } from '../atoms/AmbientGlow';
import { Activity, AlertTriangle, Sparkles, Video, RefreshCcw, X } from 'lucide-react';
import { TechKpiCard } from '../organisms/TechKpiCard';
import { TechRankList } from '../molecules/TechRankList';
import { TechRoseChart } from '../molecules/TechRoseChart';
import { TechPictorialBar } from '../molecules/TechPictorialBar';
import { TechBarChart } from '../molecules/TechBarChart';
import { SurveillanceWall } from '../organisms/SurveillanceWall';
import { TimePeriodSelector, TimePeriod } from '../molecules/TimePeriodSelector';
import { getMockData } from '../utils/mockData';
import { AccidentDetailDialog } from '../organisms/AccidentDetailDialog';
import { AllCamerasModal } from '../organisms/AllCamerasModal';
import { SmartSearchModal } from '../organisms/SmartSearchModal';

export const StrategicWindow = () => {
  // --- Tech Theme Colors ---
  const THEME = {
    primary: "#06b6d4", // Cyan 500
    secondary: "#3b82f6", // Blue 500
    accent: "#f59e0b", // Amber 500
    success: "#14b8a6", // Teal 500
    palette: ["#06b6d4", "#3b82f6", "#6366f1", "#a855f7", "#ec4899"],
  };

  const [timePeriod, setTimePeriod] = useState<TimePeriod>('month');
  const [mapFilter, setMapFilter] = useState<TrafficMapFilter | null>(null);
  const [selectedAccident, setSelectedAccident] = useState<AccidentPoint | null>(null);
  const [useLeaflet, setUseLeaflet] = useState(true); // 默认使用 Leaflet
  const [isAllCamerasOpen, setIsAllCamerasOpen] = useState(false);

  // Smart Search State
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeSearchQuery, setActiveSearchQuery] = useState<string>('');
  const [filteredSurveillance, setFilteredSurveillance] = useState<any[] | null>(null);

  const dashboardData = useMemo(() => getMockData(timePeriod), [timePeriod]);

  // Calculate total accidents from typeData to ensure consistency across charts
  const totalAccidents = useMemo(() => {
    return dashboardData.typeData.reduce((sum, item) => sum + item.value, 0);
  }, [dashboardData.typeData]);

  const kpiData = useMemo(() => {
    const totalPoliceCases = dashboardData.typeData.reduce((sum, item) => sum + item.value, 0);
    const totalAlerts = dashboardData.vehicleData.reduce((sum, item) => sum + item.value, 0) + 
                       dashboardData.roadData.reduce((sum, item) => sum + item.value, 0);

    switch (timePeriod) {
      case 'day':
        return {
          policeCases: { value: totalPoliceCases, trends: [{ label: '同比', value: -5.2 }, { label: '环比', value: 2.1 }] },
          alerts: { value: totalAlerts, trends: [{ label: '同比', value: 3.5 }, { label: '环比', value: -1.2 }] },
        };
      case 'week':
        return {
          policeCases: { value: totalPoliceCases, trends: [{ label: '同比', value: 12.5 }, { label: '环比', value: -8.3 }] },
          alerts: { value: totalAlerts, trends: [{ label: '同比', value: -4.2 }, { label: '环比', value: 5.1 }] },
        };
      case 'year':
        return {
          policeCases: { value: totalPoliceCases, trends: [{ label: '同比', value: -3.5 }, { label: '环比', value: -1.2 }] },
          alerts: { value: totalAlerts, trends: [{ label: '同比', value: 8.4 }, { label: '环比', value: 2.7 }] },
        };
      case 'month':
      default:
        return {
          policeCases: { value: totalPoliceCases, trends: [{ label: '同比', value: 2.1 }, { label: '环比', value: -1.5 }] },
          alerts: { value: totalAlerts, trends: [{ label: '同比', value: -2.8 }, { label: '环比', value: -4.3 }] },
        };
    }
  }, [timePeriod, dashboardData]);

  const handleSmartSearch = (query: string) => {
    // Randomly select 1-3 videos from the source data
    const sourceData = dashboardData.surveillanceData;
    const count = Math.floor(Math.random() * 3) + 1;
    const shuffled = [...sourceData].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, count);
    
    setFilteredSurveillance(selected);
    setActiveSearchQuery(query);
  };

  const clearSmartSearch = () => {
    setFilteredSurveillance(null);
    setActiveSearchQuery('');
  };

  return (
    <div className="relative w-full h-full bg-[#020617] overflow-hidden font-sans text-slate-200">
      
      {/* 1. Full Screen Map Background */}
      <div className="absolute inset-0 z-0">
        {useLeaflet ? (
          <LeafletMetroMap 
            filter={mapFilter} 
            onMarkerClick={setSelectedAccident}
          />
        ) : (
          <TrafficMapGL 
            filter={mapFilter} 
            onMarkerClick={setSelectedAccident}
          />
        )}
      </div>
      
      {/* Detail Dialog */}
      <AccidentDetailDialog 
        open={!!selectedAccident} 
        onOpenChange={(open) => !open && setSelectedAccident(null)} 
        accident={selectedAccident}
      />
      
      {/* 2. Ambient Glow & Overlays */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <AmbientGlow />
        {/* Darken edges for focus */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/80 via-transparent to-[#020617]/90" />
      </div>
      
      {/* 3. Floating Dashboard Layout (3-Column Flex) */}
      <div className="relative z-10 w-full h-full flex pointer-events-none p-3 gap-3">
        
        {/* Left Column: Charts (Vertical Stack) */}
        <div className="w-[280px] lg:w-[320px] h-full flex flex-col gap-3 shrink-0 pointer-events-auto overflow-hidden">
          {/* 警情类型分布 - 使用玫瑰图 */}
          <div className="flex-1 min-h-0">
            <TechCard title="警情类型分布" className="h-full backdrop-blur-md bg-[hsl(var(--card))/95]">
              <TechRoseChart 
                data={dashboardData.typeData} 
                colors={THEME.palette}
                onElementClick={(name) => setMapFilter({ type: 'type', value: name })}
              />
            </TechCard>
          </div>

          {/* 预警类型分布 */}
          <div className="flex-1 min-h-0">
            <TechCard title="预警类型分布" className="h-full backdrop-blur-md bg-[hsl(var(--card))/95]">
              <TechPictorialBar 
                data={dashboardData.vehicleData}
                color={THEME.primary}
                onElementClick={(name) => setMapFilter({ type: 'vehicle', value: name })}
              />
            </TechCard>
          </div>

          {/* TOP5 安检预警 */}
          <div className="flex-1 min-h-0">
            <TechCard title="TOP5 安检预警" className="h-full backdrop-blur-md bg-[hsl(var(--card))/95]">
              <TechRankList 
                data={dashboardData.roadData.map(item => ({ ...item, unit: '起' }))}
                limit={5}
              />
            </TechCard>
          </div>
        </div>

        {/* Center Column: Map Area with Top Stats & Bottom Trend */}
        <div className="flex-1 h-full flex flex-col gap-3 min-w-0">
          
          {/* Time Selector */}
          <div className="flex justify-center pointer-events-auto shrink-0 z-20 mt-2">
             <TimePeriodSelector value={timePeriod} onChange={setTimePeriod} />
          </div>

          {/* Top Stats Row */}
          <div className="h-[140px] shrink-0 pointer-events-none">
            <div className="flex justify-between h-full">
              {/* Left KPI: 警情数量 */}
              <div className="w-[45%] pointer-events-auto">
                <TechKpiCard 
                  title="警情数量" 
                  value={kpiData.policeCases.value} 
                  icon={<Activity className="w-5 h-5" />} 
                  accentColor={THEME.primary}
                  reverseTrend={true} // Rise is bad
                  trends={kpiData.policeCases.trends}
                  align="right"
                  className="h-full"
                />
              </div>

              {/* Right KPI: 预警数量 */}
              <div className="w-[45%] pointer-events-auto">
                <TechKpiCard 
                  title="预警数量" 
                  value={kpiData.alerts.value} 
                  icon={<AlertTriangle className="w-5 h-5" />} 
                  accentColor={THEME.accent}
                  reverseTrend={true} // Rise is bad
                  trends={kpiData.alerts.trends}
                  align="left"
                  className="h-full"
                />
              </div>
            </div>
          </div>

          {/* Filter Status Notification (Placed below KPIs) */}
          {mapFilter && (
            <div className="flex justify-center pointer-events-auto z-50 animate-in fade-in slide-in-from-top-2 duration-300">
               <button 
                  onClick={() => setMapFilter(null)}
                  className="px-4 py-1.5 bg-slate-900/80 backdrop-blur-md border border-cyan-500/30 text-slate-200 text-xs rounded-full hover:bg-slate-800 transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.15)] group"
                >
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"/>
                  <span>正在筛选: <span className="text-cyan-400 font-medium">{mapFilter.value}</span></span>
                  <span className="ml-2 text-slate-400 text-[10px] uppercase bg-slate-800 px-1.5 py-0.5 rounded group-hover:bg-slate-700 transition-colors">Clear</span>
                </button>
            </div>
          )}

          {/* Spacer for Map Visibility */}
          <div className="flex-1 min-h-0" />
             
          {/* Bottom Trend Widget */}
          <div className="h-[220px] pointer-events-auto shrink-0">
            <TechCard title="警情时间分布" className="h-full backdrop-blur-md bg-[hsl(var(--card))/95]">
              <TechBarChart 
                data={dashboardData.timeDistributionData}
                color={THEME.primary}
              />
            </TechCard>
          </div>
        </div>

        {/* Right Column: Analysis Charts */}
        <div className="w-[280px] lg:w-[320px] h-full flex flex-col gap-3 shrink-0 pointer-events-auto overflow-hidden">
          {/* 重点区域监控 */}
          <div className="flex-1 min-h-0">
            <TechCard 
              title="重点区域监控" 
              className="h-full backdrop-blur-md bg-[hsl(var(--card))/95]"
              action={
                <div className="flex items-center gap-2">
                   {activeSearchQuery ? (
                     <button
                        onClick={clearSmartSearch}
                        className="flex items-center gap-1.5 px-2 py-0.5 bg-cyan-950/80 border border-cyan-500/50 text-cyan-300 text-[10px] rounded hover:bg-red-950/50 hover:border-red-500/50 hover:text-red-400 transition-all group"
                        title="清除搜索结果"
                     >
                        <Sparkles className="w-3 h-3 text-cyan-400 group-hover:text-red-400" />
                        <span className="max-w-[60px] truncate">{activeSearchQuery}</span>
                        <X className="w-3 h-3 ml-1 opacity-50 group-hover:opacity-100" />
                     </button>
                   ) : (
                    <button 
                      onClick={() => setIsSearchOpen(true)}
                      className="flex items-center gap-1.5 px-2 py-0.5 bg-purple-950/30 border border-purple-500/30 text-purple-300 text-[10px] rounded hover:bg-purple-900/50 transition-colors"
                    >
                      <Sparkles className="w-3 h-3" />
                      智能体检索
                    </button>
                   )}
                   
                  <button 
                    onClick={() => setIsAllCamerasOpen(true)}
                    className="flex items-center gap-1.5 px-2 py-0.5 bg-cyan-950/50 border border-cyan-500/30 text-cyan-400 text-[10px] rounded hover:bg-cyan-900/50 transition-colors"
                  >
                    <Video className="w-3 h-3" />
                    全部监控
                  </button>
                </div>
              }
            >
              <SurveillanceWall 
                data={(filteredSurveillance || dashboardData.surveillanceData) as any} 
              />
            </TechCard>
          </div>
        </div>

      </div>
      
      {/* Global Modals */}
      <AllCamerasModal isOpen={isAllCamerasOpen} onClose={() => setIsAllCamerasOpen(false)} />
      <SmartSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} onSearch={handleSmartSearch} />
    </div>
  );
};
