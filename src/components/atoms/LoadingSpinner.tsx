import React from 'react';
import { cn } from '../ui/utils';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeConfig = {
  sm: 'w-4 h-4 border-2',
  md: 'w-8 h-8 border-2',
  lg: 'w-12 h-12 border-3'
};

export const LoadingSpinner = ({ size = 'md', className }: LoadingSpinnerProps) => {
  return (
    <div className={cn(
      "rounded-full border-cyan-500/30 border-t-cyan-400 animate-spin",
      sizeConfig[size],
      className
    )} />
  );
};
