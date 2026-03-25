import React from 'react';
import { cn } from '../ui/utils';

type SidebarWidth = 'w-64' | 'w-[300px]' | 'w-[320px]' | 'w-72' | 'w-80';
type SidebarSide = 'left' | 'right';

interface SidebarShellProps {
  children: React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  width?: SidebarWidth;
  side?: SidebarSide;
  glass?: boolean;
  as?: 'div' | 'aside';
  className?: string;
  contentClassName?: string;
}

const DEFAULT_BG = 'bg-[#0f172a]/90 border-slate-800';
const DEFAULT_HEADER_BORDER = 'border-slate-800/50';
const DEFAULT_FOOTER_BORDER = 'border-slate-800/50 bg-slate-900/20';
const GLASS_OVERLAY = '!bg-[#0f172a]/60 backdrop-blur-md rounded-2xl !border !border-white/10 shadow-2xl transition-all duration-500 hover:!border-blue-400/50 hover:shadow-[0_0_40px_-10px_rgba(59,130,246,0.5)]';

export const SidebarShell = ({
  children,
  header,
  footer,
  width,
  side = 'left',
  glass,
  as: Tag = 'div',
  className,
  contentClassName,
}: SidebarShellProps) => {
  const borderDir = !glass ? (side === 'left' ? 'border-r' : 'border-l') : '';
  const headerBorder = glass ? 'border-white/5' : DEFAULT_HEADER_BORDER;
  const footerBorder = glass ? 'border-white/5' : DEFAULT_FOOTER_BORDER;

  return (
    <Tag
      className={cn(
        'flex flex-col h-full shrink-0',
        width,
        DEFAULT_BG,
        borderDir,
        glass && GLASS_OVERLAY,
        className,
      )}
    >
      {header && (
        <div className={cn('shrink-0 border-b p-4', headerBorder)}>
          {header}
        </div>
      )}

      <div className={cn('flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800', contentClassName)}>
        {children}
      </div>

      {footer && (
        <div className={cn('shrink-0 border-t', footerBorder)}>
          {footer}
        </div>
      )}
    </Tag>
  );
};
