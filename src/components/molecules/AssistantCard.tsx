import React from 'react';
import { Settings, ChevronRight } from 'lucide-react';
import { cn } from '../ui/utils';

export interface AssistantCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  colorTheme?: "blue" | "red" | "cyan" | "indigo" | "orange" | "emerald" | "slate" | "gray";
  showConfig?: boolean;
  onClick?: () => void;
  tags?: string[];
}

const themeClasses: Record<string, { hoverBorder: string, iconText: string, titleHover: string, iconBgHover: string }> = {
  blue: { hoverBorder: "hover:border-blue-500/50", iconText: "text-blue-400", titleHover: "group-hover:text-blue-400", iconBgHover: "group-hover:bg-blue-500/10" },
  red: { hoverBorder: "hover:border-red-500/50", iconText: "text-red-400", titleHover: "group-hover:text-red-400", iconBgHover: "group-hover:bg-red-500/10" },
  cyan: { hoverBorder: "hover:border-cyan-500/50", iconText: "text-cyan-400", titleHover: "group-hover:text-cyan-400", iconBgHover: "group-hover:bg-cyan-500/10" },
  indigo: { hoverBorder: "hover:border-indigo-500/50", iconText: "text-indigo-400", titleHover: "group-hover:text-indigo-400", iconBgHover: "group-hover:bg-indigo-500/10" },
  orange: { hoverBorder: "hover:border-orange-500/50", iconText: "text-orange-400", titleHover: "group-hover:text-orange-400", iconBgHover: "group-hover:bg-orange-500/10" },
  emerald: { hoverBorder: "hover:border-emerald-500/50", iconText: "text-emerald-400", titleHover: "group-hover:text-emerald-400", iconBgHover: "group-hover:bg-emerald-500/10" },
  slate: { hoverBorder: "hover:border-slate-500/50", iconText: "text-slate-400", titleHover: "group-hover:text-slate-400", iconBgHover: "group-hover:bg-slate-500/10" },
  gray: { hoverBorder: "hover:border-gray-500/50", iconText: "text-gray-400", titleHover: "group-hover:text-gray-400", iconBgHover: "group-hover:bg-gray-500/10" },
};

export const AssistantCard = ({ 
  title, 
  description, 
  icon, 
  colorTheme = "cyan", 
  showConfig = false,
  onClick,
  tags = []
}: AssistantCardProps) => {
  const theme = themeClasses[colorTheme] || themeClasses.cyan;

  return (
    <div 
      onClick={onClick}
      className={cn(
        "group relative w-full bg-[#0F172A]/60 backdrop-blur-md border border-slate-800 rounded-2xl p-6 flex flex-col transition-all duration-300 cursor-pointer overflow-hidden",
        theme.hoverBorder,
        "hover:shadow-2xl hover:shadow-black/50 hover:-translate-y-1"
      )}
    >
      {/* Background Gradient Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Header Section */}
      <div className="flex justify-between items-start mb-6 relative z-10">
        {/* Icon Container */}
        <div className={cn(
          "w-14 h-14 rounded-xl border border-slate-700/50 bg-slate-800/50 flex items-center justify-center transition-all duration-300",
          theme.iconText,
          "group-hover:border-opacity-50", // Subtle border change
          theme.iconBgHover
        )}>
           {React.isValidElement(icon) ? React.cloneElement(icon as React.ReactElement, { size: 26 }) : icon}
        </div>

        {/* Hover Arrow */}
        <ChevronRight className={cn(
          "w-5 h-5 opacity-0 -translate-x-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0",
          theme.iconText
        )} />
      </div>

      {/* Content Section */}
      <div className="relative z-10 flex-1">
        <h3 className={cn(
          "text-xl font-bold text-slate-100 mb-3 transition-colors duration-300",
          theme.titleHover
        )}>
          {title}
        </h3>
        <p className="text-sm text-slate-400 leading-relaxed line-clamp-3">
          {description}
        </p>
      </div>

      {/* Footer Section */}
      <div className="relative z-10 mt-6 pt-4 border-t border-slate-800/50 flex items-center justify-between min-h-[32px]">
        {/* Tags (if any) or default decorative text */}
        <div className="flex items-center gap-3 text-[10px] text-slate-500 font-mono tracking-wider">
           {tags.length > 0 ? (
             tags.map((tag, i) => (
                <span key={i} className="flex items-center gap-1.5 uppercase">
                   <span className={cn("w-1 h-1 rounded-full bg-slate-600 transition-colors", theme.titleHover.replace('text-', 'bg-'))} />
                   {tag}
                </span>
             ))
           ) : (
             <span className="flex items-center gap-1.5 opacity-50">
                <span className="w-1 h-1 rounded-full bg-slate-600" />
                智能辅助模块
             </span>
           )}
        </div>

        {/* Config Button */}
        {showConfig && (
          <button 
            onClick={(e) => {
              e.stopPropagation();
              // Config action
            }}
            className="flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-white transition-colors hover:bg-slate-700/50 px-2 py-1.5 rounded-md -mr-2"
          >
             <Settings size={14} />
             <span>定制配置</span>
          </button>
        )}
      </div>

    </div>
  );
};
