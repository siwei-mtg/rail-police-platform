import React from 'react';
import { Button } from '../ui/button';
import { cn } from '../ui/utils';

interface NavButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  icon?: React.ReactNode;
  variant?: "ghost" | "default" | "outline" | "secondary" | "link";
  size?: "default" | "sm" | "xs" | "lg" | "icon";
  color?: "cyan" | "purple" | "amber" | "red" | "blue";
}

export const NavButton = React.forwardRef<HTMLButtonElement, NavButtonProps>(({
  active = false,
  children,
  icon,
  className,
  variant = "ghost",
  size = "sm",
  color = "cyan",
  ...rest
}, ref) => {
  const theme = {
    cyan: {
      text: "text-cyan-400",
      textHover: "group-hover:text-cyan-100",
      textActive: "text-cyan-300 [text-shadow:0_0_10px_rgba(34,211,238,0.8)]",
      border: "border-cyan-500/30",
      borderHover: "group-hover:border-cyan-500/50",
      bg: "bg-cyan-500/10",
      bgHover: "group-hover:bg-cyan-500/20",
      glow: "bg-cyan-400/10",
      activeGlow: "[filter:drop-shadow(0_0_10px_rgba(34,211,238,0.9))]"
    },
    purple: {
      text: "text-purple-400",
      textHover: "group-hover:text-purple-100",
      textActive: "text-purple-300 [text-shadow:0_0_10px_rgba(192,132,252,0.8)]",
      border: "border-purple-500/30",
      borderHover: "group-hover:border-purple-500/50",
      bg: "bg-purple-500/10",
      bgHover: "group-hover:bg-purple-500/20",
      glow: "bg-purple-400/10",
      activeGlow: "[filter:drop-shadow(0_0_10px_rgba(192,132,252,0.9))]"
    },
    amber: {
      text: "text-amber-400",
      textHover: "group-hover:text-amber-100",
      textActive: "text-amber-300 [text-shadow:0_0_10px_rgba(251,191,36,0.8)]",
      border: "border-amber-500/30",
      borderHover: "group-hover:border-amber-500/50",
      bg: "bg-amber-500/10",
      bgHover: "group-hover:bg-amber-500/20",
      glow: "group-hover:bg-amber-400/10",
      activeGlow: "[filter:drop-shadow(0_0_10px_rgba(251,191,36,0.9))]"
    },
    red: {
      text: "text-red-400",
      textHover: "group-hover:text-red-100",
      textActive: "text-red-300 [text-shadow:0_0_10px_rgba(239,68,68,0.8)]",
      border: "border-red-500/30",
      borderHover: "group-hover:border-red-500/50",
      bg: "bg-red-500/10",
      bgHover: "group-hover:bg-red-500/20",
      glow: "group-hover:bg-red-400/10",
      activeGlow: "[filter:drop-shadow(0_0_10px_rgba(239,68,68,0.9))]"
    },
    blue: {
      text: "text-blue-400",
      textHover: "group-hover:text-blue-100",
      textActive: "text-blue-300 [text-shadow:0_0_10px_rgba(96,165,250,0.8)]",
      border: "border-blue-500/30",
      borderHover: "group-hover:border-blue-500/50",
      bg: "bg-blue-500/10",
      bgHover: "group-hover:bg-blue-500/20",
      glow: "group-hover:bg-blue-400/10",
      activeGlow: "[filter:drop-shadow(0_0_10px_rgba(96,165,250,0.9))]"
    }
  }[color];

  return (
    <Button
      ref={ref}
      variant="ghost"
      size={size}
      {...rest}
      className={cn(
        "gap-2 transition-all relative overflow-hidden group border focus:ring-0",
        theme.border,
        theme.borderHover,
        theme.bg,
        active && theme.activeGlow,
        active && "!bg-white/10",
        className
      )}
    >
      <div className={cn("absolute inset-0 bg-transparent transition-colors opacity-0 group-hover:opacity-100", theme.glow)} />

      <div className="relative z-10 flex items-center gap-2">
        {icon && React.isValidElement(icon)
          ? React.cloneElement(icon as React.ReactElement, {
            className: cn((icon as React.ReactElement).props.className, "transition-all", active ? theme.textActive : cn(theme.text, theme.textHover, "opacity-90 group-hover:opacity-100"))
          } as any)
          : icon
        }
        <span className={cn(
          "transition-all flex items-center gap-1",
          active ? theme.textActive : cn(theme.text, theme.textHover),
          active && "font-bold tracking-wide"
        )}>
          {children}
        </span>
      </div>
    </Button>
  );
});

NavButton.displayName = "NavButton";
