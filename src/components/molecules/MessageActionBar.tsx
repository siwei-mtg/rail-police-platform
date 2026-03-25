import React from 'react';
import { ThumbsUp, ThumbsDown, RotateCw, MoreVertical } from 'lucide-react';
import { cn } from '../ui/utils';

interface ActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ElementType;
}

// Atom: Small Icon Button for Message Actions
const ActionButton = ({ icon: Icon, className, ...props }: ActionButtonProps) => (
  <button 
    className={cn(
      "p-1.5 text-slate-500 hover:text-slate-200 hover:bg-slate-800/50 rounded-md transition-all duration-200",
      className
    )}
    {...props}
  >
    <Icon size={15} strokeWidth={2} />
  </button>
);

interface MessageActionBarProps {
  className?: string;
  onLike?: () => void;
  onDislike?: () => void;
  onRegenerate?: () => void;
  onMore?: () => void;
}

export const MessageActionBar = ({ 
  className,
  onLike,
  onDislike,
  onRegenerate,
  onMore
}: MessageActionBarProps) => {
  return (
    <div className={cn("flex items-center gap-1 mt-2", className)}>
      <ActionButton icon={ThumbsUp} onClick={onLike} />
      <ActionButton icon={ThumbsDown} onClick={onDislike} />
      <ActionButton icon={RotateCw} onClick={onRegenerate} />
      <ActionButton icon={MoreVertical} onClick={onMore} />
    </div>
  );
};
