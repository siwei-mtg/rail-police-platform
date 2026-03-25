import React, { useState } from "react";
import {
  Home,
  Globe,
  Crosshair,
  FolderOpen,
  Bot,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronRight,
  Plus,
} from "lucide-react";
import { cn } from "../ui/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";

export type TabId =
  | "home"
  | "strategic"
  | "tactical"
  | "operational"
  | "store"
  | "scheduling"
  | "dispatch"
  | "patrol"
  | "personnel"
  | "equipment"
  | "alarm"
  | "attendance"
  | "video"
  | "data-assets"
  | "passenger"
  | "system-map"
  | "station-archive";

interface PortalSidebarProps {
  currentTab: TabId;
  onTabChange: (tab: TabId) => void;
  onNewChat?: () => void;
  className?: string;
}

// --- Atoms ---

const SectionLabel = ({
  label,
  expanded,
}: {
  label: string;
  expanded: boolean;
}) => {
  if (!expanded) return null;
  return (
    <div className="px-3 mb-2 mt-4 text-sm font-medium text-slate-500 uppercase tracking-wider animate-in fade-in duration-300">
      {label}
    </div>
  );
};

// --- Molecules ---

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  expanded: boolean;
  onClick: () => void;
  hasSubmenu?: boolean;
}

const NavItem = ({
  icon,
  label,
  active,
  expanded,
  onClick,
  hasSubmenu,
}: NavItemProps) => {
  const Content = (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 w-full p-2 rounded-lg transition-all duration-200 group relative",
        active
          ? "bg-slate-800/80 text-cyan-400 shadow-sm border border-slate-700/50"
          : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50",
        !expanded && "justify-center px-0",
      )}
    >
      <div
        className={cn(
          "relative flex items-center justify-center",
          !expanded && "w-12 h-12",
        )}
      >
        {active && !expanded && (
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-cyan-400 rounded-full -ml-3" />
        )}
        <div
          className={cn(
            "transition-colors",
            active
              ? "text-cyan-400"
              : "text-slate-400 group-hover:text-slate-200",
          )}
        >
          {icon}
        </div>
      </div>

      {expanded && (
        <>
          <span className="flex-1 text-base font-medium text-left truncate">
            {label}
          </span>
          {hasSubmenu && (
            <ChevronRight
              size={16}
              className="text-slate-600 group-hover:text-slate-400"
            />
          )}
        </>
      )}
    </button>
  );

  if (!expanded) {
    return (
      <TooltipProvider delayDuration={0}>
        <Tooltip>
          <TooltipTrigger asChild>{Content}</TooltipTrigger>
          <TooltipContent
            side="right"
            className="bg-slate-900 border-slate-700 text-white font-medium ml-2 text-sm"
          >
            {label}
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  return Content;
};

// --- Organisms ---

export const PortalSidebar = ({
  currentTab,
  onTabChange,
  onNewChat,
  className,
}: PortalSidebarProps) => {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div
      className={cn(
        "h-full bg-[#020617] border-r border-slate-800/60 flex flex-col transition-all duration-300 ease-in-out shrink-0 relative z-30",
        isExpanded
          ? "w-[280px] px-4 py-5"
          : "w-[80px] items-center py-5",
        className,
      )}
    >
      {/* Header */}
      <div
        className={cn(
          "flex items-center mb-8",
          isExpanded
            ? "justify-between px-2"
            : "justify-center w-full",
        )}
      >
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-600 to-blue-600 flex items-center justify-center shrink-0 shadow-lg shadow-cyan-900/20">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          {isExpanded && (
            <span className="font-display font-semibold text-xl text-white tracking-tight animate-in fade-in duration-300">
              绍兴轨交
            </span>
          )}
        </div>

        {isExpanded && (
          <button
            onClick={() => setIsExpanded(false)}
            className="text-slate-500 hover:text-white transition-colors"
          >
            <PanelLeftClose size={20} />
          </button>
        )}
      </div>

      {!isExpanded && (
        <button
          onClick={() => setIsExpanded(true)}
          className="mb-8 text-slate-500 hover:text-white transition-colors"
        >
          <PanelLeftOpen size={24} />
        </button>
      )}

      {/* New Chat Button */}
      <div className="mb-6 w-full">
        {isExpanded ? (
          <button 
            onClick={onNewChat}
            className="w-full h-12 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg flex items-center justify-center gap-2 text-base font-medium transition-all shadow-lg shadow-cyan-900/20 hover:shadow-cyan-600/30"
          >
            <Plus size={20} />
            <span>新对话</span>
          </button>
        ) : (
          <TooltipProvider delayDuration={0}>
            <Tooltip>
              <TooltipTrigger asChild>
                <button 
                  onClick={onNewChat}
                  className="w-12 h-12 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg flex items-center justify-center transition-all shadow-lg shadow-cyan-900/20"
                >
                  <Plus size={24} />
                </button>
              </TooltipTrigger>
              <TooltipContent
                side="right"
                className="bg-slate-900 border-slate-700 text-white text-sm"
              >
                新对话
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>

      {/* Navigation Scroll Area */}
      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800 w-full flex flex-col gap-1.5">
        <SectionLabel label="Menu" expanded={isExpanded} />

        <NavItem
          icon={<Home size={20} />}
          label="主页"
          active={currentTab === "home"}
          expanded={isExpanded}
          onClick={() => onTabChange("home")}
        />

        <NavItem
          icon={<FolderOpen size={20} />}
          label="警务工作台"
          active={currentTab === "operational"}
          expanded={isExpanded}
          onClick={() => onTabChange("operational")}
        />
        <NavItem
          icon={<Bot size={20} />}
          label="智能体矩阵"
          active={currentTab === "store"}
          expanded={isExpanded}
          onClick={() => onTabChange("store")}
        />
        <NavItem
          icon={<Globe size={20} />}
          label="战略视窗"
          active={currentTab === "strategic"}
          expanded={isExpanded}
          onClick={() => onTabChange("strategic")}
        />
        <NavItem
          icon={<Crosshair size={20} />}
          label="战术视窗"
          active={currentTab === "tactical"}
          expanded={isExpanded}
          onClick={() => onTabChange("tactical")}
        />

        {/* Recent Chats Section - Only visible when expanded */}
        {isExpanded && (
          <>
            <SectionLabel
              label="聊天记录"
              expanded={isExpanded}
            />
            <div className="flex flex-col gap-1 px-2">
              {[
                "奥体中心站监控调取",
                "今日全网警情指标统计",
                "反恐应急预案查询",
                "客流高峰期风险研判",
                "跨站协同处置方案生成",
              ].map((item, i) => (
                <button
                  key={i}
                  className="text-left text-base text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 py-2 px-2 rounded-md truncate transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};