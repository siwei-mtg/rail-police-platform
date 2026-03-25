import React from 'react';
import { ChevronRight, LucideIcon } from 'lucide-react';
import { TechCard } from '../molecules/TechCard';
import { cn } from '../ui/utils';

export interface HomePageCardStat {
  icon: LucideIcon;
  label: string;
}

interface HomePageCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  stats: HomePageCardStat[];
  onClick: () => void;
  variant?: 'primary' | 'warning';
  backgroundImage?: string;
  enableFlashing?: boolean;
  className?: string;
}

export const HomePageCard = ({
  title,
  description,
  icon: Icon,
  stats,
  onClick,
  variant = 'primary',
  backgroundImage,
  enableFlashing = false,
  className,
}: HomePageCardProps) => {
  // Define color classes based on variant
  const colorClasses = {
    primary: {
      border: "border-l-[hsl(var(--primary))]",
      shadow: "hover:shadow-[0_0_30px_hsl(var(--primary)/0.2)]",
      iconBg: "bg-[hsl(var(--primary))/0.1]",
      iconText: "text-[hsl(var(--primary))]",
      iconBorder: "border-[hsl(var(--primary))/0.2]",
      titleHover: "group-hover:text-[hsl(var(--primary))]",
    },
    warning: {
      border: "border-l-[hsl(var(--warning))]",
      shadow: "hover:shadow-[0_0_30px_hsl(var(--warning)/0.2)]",
      iconBg: "bg-[hsl(var(--warning))/0.1]",
      iconText: "text-[hsl(var(--warning))]",
      iconBorder: "border-[hsl(var(--warning))/0.2]",
      titleHover: "group-hover:text-[hsl(var(--warning))]",
    },
  };

  const colors = colorClasses[variant];

  return (
    <div 
      onClick={onClick}
      className={cn(
        "group cursor-pointer transform transition-all duration-300 hover:-translate-y-2",
        className
      )}
    >
      <TechCard 
        className={cn(
          "h-64 border-l-4 bg-black/40 hover:bg-black/60 transition-all",
          colors.border,
          colors.shadow
        )}
        backgroundImage={backgroundImage}
        backgroundOpacity={0.6}
        enableFlashing={enableFlashing}
      >
        <div className="h-full flex flex-col justify-between p-4">
          <div className="flex justify-between items-start">
            <div className={cn(
              "p-3 rounded border",
              colors.iconBg,
              colors.iconText,
              colors.iconBorder
            )}>
              <Icon size={32} />
            </div>
            <ChevronRight className={cn(
              "opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1",
              colors.iconText
            )} />
          </div>
          
          <div>
            <h2 className={cn(
              "text-2xl font-bold text-white mb-2 transition-colors",
              colors.titleHover
            )}>
              {title}
            </h2>
            <p className="text-muted-foreground text-sm">
              {description}
            </p>
          </div>

          <div className="flex gap-4 mt-4 text-xs text-gray-400 font-mono">
            {stats.map((stat, index) => (
              <span key={index} className="flex items-center gap-1">
                <stat.icon size={12} /> {stat.label}
              </span>
            ))}
          </div>
        </div>
      </TechCard>
    </div>
  );
};
