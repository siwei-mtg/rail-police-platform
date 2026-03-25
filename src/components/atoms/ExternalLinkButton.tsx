import React from 'react';
import { ExternalLink } from 'lucide-react';
import { cn } from '../ui/utils';

interface ExternalLinkButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  label: string;
}

export const ExternalLinkButton = ({ href, label, className, ...props }: ExternalLinkButtonProps) => {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className={cn(
        "flex items-center gap-2 px-3 py-1 bg-cyan-950/30 border border-cyan-500/30 text-cyan-400 text-xs font-medium",
        "hover:bg-cyan-900/50 hover:text-cyan-300 transition-all rounded-sm",
        "shadow-[0_0_10px_rgba(6,182,212,0.1)] hover:shadow-[0_0_15px_rgba(6,182,212,0.2)]",
        "group cursor-pointer no-underline select-none",
        className
      )}
      {...props}
    >
      <span>{label}</span>
      <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
    </a>
  );
}
