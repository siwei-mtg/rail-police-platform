import React from 'react';
import { Home, Globe, Crosshair, FolderOpen, Bot } from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from '../ui/utils';
import { FUIHeader } from './FUIHeader';
import { DateTimeWeather } from '../atoms/DateTimeWeather';
import { TabId } from './PortalSidebar';
import { WorkbenchDropdown } from '../molecules/WorkbenchDropdown';

interface DashboardHeaderProps {
  currentTab: TabId;
  onTabChange: (tab: TabId) => void;
}

export const DashboardHeader = ({ currentTab, onTabChange }: DashboardHeaderProps) => {
  return (
    <FUIHeader
      className="sticky top-0 z-50 bg-[#020617]/95 backdrop-blur-md"
      title="绍兴轨交多智能体数据融合实战平台"
      leftContent={
        <div className="flex items-center gap-6 pl-2">
          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-[#081E3F]/50 p-1 rounded-md border border-cyan-500/20">
            <NavButton 
              active={currentTab === 'home'} 
              onClick={() => onTabChange('home')}
              icon={<Home size={16} />}
            >
              主页
            </NavButton>
            <NavButton 
              active={currentTab === 'strategic'} 
              onClick={() => onTabChange('strategic')}
              icon={<Globe size={16} />}
            >
              战略视窗
            </NavButton>
            <NavButton 
              active={currentTab === 'tactical'} 
              onClick={() => onTabChange('tactical')}
              icon={<Crosshair size={16} />}
            >
              战术视窗
            </NavButton>
            <WorkbenchDropdown currentTab={currentTab} onTabChange={onTabChange} />
            <NavButton 
              active={currentTab === 'store'} 
              onClick={() => onTabChange('store')}
              icon={<Bot size={16} />}
            >
              智能体矩阵
            </NavButton>
          </nav>
        </div>
      }
      rightContent={
        <div className="pr-2">
           <DateTimeWeather />
        </div>
      }
    />
  );
};

const NavButton = ({ active, children, onClick, icon }: { active: boolean; children: React.ReactNode; onClick: () => void; icon: React.ReactNode }) => (
  <Button
    variant="ghost"
    size="sm"
    onClick={onClick}
    className={cn(
      "gap-2 text-muted-foreground hover:text-cyan-100 hover:bg-white/5 transition-all relative overflow-hidden group",
      active && "text-cyan-400 font-bold bg-cyan-950/40 border border-cyan-500/30 shadow-[inset_0_0_10px_rgba(6,182,212,0.2)]"
    )}
  >
    {/* Hover glow effect */}
    <div className="absolute inset-0 bg-cyan-400/0 group-hover:bg-cyan-400/5 transition-colors" />
    
    {icon}
    {children}
  </Button>
);
