import React from "react";
import { FolderOpen, CalendarRange, Send, Map, ClipboardList, Users, Shield, Siren, Video, Sliders, Wrench, ChevronDown, Contact, Database, Network } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "../ui/dropdown-menu";
import { Button } from "../ui/button";
import { cn } from "../ui/utils";
import { TabId } from "../organisms/PortalSidebar";

// Define module data based on OperationalDashboard
const WORKBENCH_MODULES = [
  // Scheduling Category
  {
    id: "scheduling",
    title: "勤务排班",
    icon: <CalendarRange />,
    category: "核心功能"
  },
  {
    id: "dispatch", 
    title: "任务派发",
    icon: <Send />,
    category: "核心功能"
  },
  {
    id: "patrol",
    title: "巡逻管理",
    icon: <Map />,
    category: "核心功能"
  },
  {
    id: "attendance",
    title: "考勤管理",
    icon: <ClipboardList />,
    category: "核心功能"
  },
  // Basic Resource
  {
    id: "personnel",
    title: "人员管理",
    icon: <Users />,
    category: "支撑功能"
  },
  {
    id: "passenger",
    title: "乘客档案",
    icon: <Contact />,
    category: "支撑功能"
  },
  {
    id: "station-archive",
    title: "站点档案",
    icon: <Map />,
    category: "支撑功能"
  },
  {
    id: "equipment",
    title: "装备管理",
    icon: <Shield />,
    category: "支撑功能"
  },
  {
    id: "video",
    title: "视频管理",
    icon: <Video />,
    category: "支撑功能"
  },
  {
    id: "alarm",
    title: "警情档案",
    icon: <Siren />,
    category: "支撑功能"
  },
  // System
  {
    id: "system-settings",
    title: "系统设置",
    icon: <Sliders />,
    category: "系统管理"
  },
  {
    id: "system-maintenance",
    title: "系统维护",
    icon: <Wrench />,
    category: "系统管理"
  },
  {
    id: "data-assets",
    title: "数据资产",
    icon: <Database />,
    category: "系统管理"
  },
  {
    id: "system-map",
    title: "系统地图",
    icon: <Network />,
    category: "系统管理"
  },
];

interface WorkbenchDropdownProps {
  currentTab: TabId;
  onTabChange: (tab: TabId) => void;
}

export const WorkbenchDropdown = ({ currentTab, onTabChange }: WorkbenchDropdownProps) => {
  // Determine if we are in one of the workbench sub-modules
  const isWorkbenchActive = currentTab === 'operational' || currentTab === 'scheduling' || currentTab === 'dispatch' || currentTab === 'personnel' || currentTab === 'equipment' || currentTab === 'video' || currentTab === 'alarm' || currentTab === 'patrol' || currentTab === 'attendance' || currentTab === 'data-assets' || currentTab === 'passenger' || currentTab === 'system-map' || currentTab === 'station-archive';
  
  // Calculate selected value for RadioGroup
  const selectedValue = currentTab === 'operational' ? 'overview' : currentTab;

  const handleValueChange = (value: string) => {
    if (value === 'overview') {
      onTabChange('operational');
    } else if (['scheduling', 'dispatch', 'personnel', 'equipment', 'video', 'alarm', 'patrol', 'attendance', 'data-assets', 'passenger', 'system-map', 'station-archive'].includes(value)) {
      onTabChange(value as TabId);
    } else {
      // For unimplemented modules, we default to operational overview for now
      onTabChange('operational');
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
            variant="ghost"
            size="sm"
            className={cn(
            "gap-2 text-muted-foreground hover:text-cyan-100 hover:bg-white/5 transition-all relative overflow-hidden group data-[state=open]:text-cyan-100 data-[state=open]:bg-white/5 outline-none",
            isWorkbenchActive && "text-cyan-400 font-bold bg-cyan-950/40 border border-cyan-500/30 shadow-[inset_0_0_10px_rgba(6,182,212,0.2)]"
            )}
        >
            {/* Hover glow effect */}
            <div className="absolute inset-0 bg-cyan-400/0 group-hover:bg-cyan-400/5 transition-colors" />
            
            <FolderOpen size={16} />
            警务工作台
            <ChevronDown size={14} className="opacity-50 transition-transform duration-200 group-data-[state=open]:rotate-180" />
        </Button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent 
        className="w-64 bg-[#081E3F]/95 border-cyan-500/20 backdrop-blur-xl text-slate-200 shadow-2xl shadow-black/50" 
        align="start"
        sideOffset={8}
      >
        <DropdownMenuLabel className="text-[10px] text-cyan-500/70 uppercase tracking-widest font-bold px-2 py-2">
            功能导航
        </DropdownMenuLabel>
        
        <DropdownMenuSeparator className="bg-cyan-500/20" />
        
        <DropdownMenuRadioGroup value={selectedValue} onValueChange={handleValueChange}>
            <DropdownMenuRadioItem 
                value="overview" 
                className="cursor-pointer focus:bg-cyan-500/20 focus:text-cyan-100 data-[state=checked]:text-cyan-400 data-[state=checked]:bg-cyan-950/30"
            >
                <FolderOpen className="mr-3 h-4 w-4 opacity-70" />
                <span>工作台概览</span>
            </DropdownMenuRadioItem>
            
            <DropdownMenuSeparator className="bg-cyan-500/20" />
            
            {/* Group: 勤务部署 */}
            <div className="px-2 py-1.5 text-[10px] font-semibold text-slate-500">核心功能</div>
             {WORKBENCH_MODULES.filter(m => m.category === '核心功能').map(module => (
                 <DropdownMenuRadioItem 
                    key={module.id} 
                    value={module.id} 
                    className="cursor-pointer focus:bg-cyan-500/20 focus:text-cyan-100 data-[state=checked]:text-cyan-400 data-[state=checked]:bg-cyan-950/30"
                    disabled={module.id !== 'scheduling' && module.id !== 'dispatch' && module.id !== 'patrol' && module.id !== 'attendance'}
                 >
                    <span className="mr-3 opacity-70 flex items-center justify-center w-4">
                        {React.cloneElement(module.icon as React.ReactElement, { size: 16 })}
                    </span>
                    <span>{module.title}</span>
                 </DropdownMenuRadioItem>
             ))}

             <DropdownMenuSeparator className="bg-cyan-500/20" />
             
             {/* Group: 基础档案 */}
             <div className="px-2 py-1.5 text-[10px] font-semibold text-slate-500">支撑功能</div>
             {WORKBENCH_MODULES.filter(m => m.category === '支撑功能').map(module => (
                 <DropdownMenuRadioItem 
                    key={module.id} 
                    value={module.id} 
                    className="cursor-pointer focus:bg-cyan-500/20 focus:text-cyan-100 data-[state=checked]:text-cyan-400 data-[state=checked]:bg-cyan-950/30"
                    disabled={module.id !== 'personnel' && module.id !== 'equipment' && module.id !== 'video' && module.id !== 'alarm' && module.id !== 'passenger' && module.id !== 'station-archive'}
                 >
                    <span className="mr-3 opacity-70 flex items-center justify-center w-4">
                        {React.cloneElement(module.icon as React.ReactElement, { size: 16 })}
                    </span>
                    <span>{module.title}</span>
                 </DropdownMenuRadioItem>
             ))}
             
             {/* Group: 系统管理 */}
             <DropdownMenuSeparator className="bg-cyan-500/20" />
             <div className="px-2 py-1.5 text-[10px] font-semibold text-slate-500">系统管理</div>
             {WORKBENCH_MODULES.filter(m => m.category === '系统管理').map(module => (
                 <DropdownMenuRadioItem 
                    key={module.id} 
                    value={module.id} 
                    className="cursor-pointer focus:bg-cyan-500/20 focus:text-cyan-100 data-[state=checked]:text-cyan-400 data-[state=checked]:bg-cyan-950/30"
                    disabled={module.id !== 'data-assets' && module.id !== 'system-map'}
                 >
                    <span className="mr-3 opacity-70 flex items-center justify-center w-4">
                        {React.cloneElement(module.icon as React.ReactElement, { size: 16 })}
                    </span>
                    <span>{module.title}</span>
                 </DropdownMenuRadioItem>
             ))}

        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};