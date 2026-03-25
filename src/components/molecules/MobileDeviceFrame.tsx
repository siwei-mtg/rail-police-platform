import React from 'react';
import { cn } from '../ui/utils';

interface MobileDeviceFrameProps {
  children: React.ReactNode;
  className?: string;
}

export const MobileDeviceFrame: React.FC<MobileDeviceFrameProps> = ({ children, className }) => {
  return (
    <div className={cn("relative mx-auto border-gray-800 dark:border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[800px] w-[375px] shadow-xl", className)}>
      <div className="w-[148px] h-[18px] bg-gray-800 top-0 rounded-b-[1rem] left-1/2 -translate-x-1/2 absolute z-20"></div>
      <div className="h-[32px] w-[3px] bg-gray-800 absolute -start-[17px] top-[72px] rounded-s-lg"></div>
      <div className="h-[46px] w-[3px] bg-gray-800 absolute -start-[17px] top-[124px] rounded-s-lg"></div>
      <div className="h-[46px] w-[3px] bg-gray-800 absolute -start-[17px] top-[178px] rounded-s-lg"></div>
      <div className="h-[64px] w-[3px] bg-gray-800 absolute -end-[17px] top-[142px] rounded-e-lg"></div>
      <div className={cn("rounded-[2rem] overflow-hidden w-full h-full bg-slate-950 relative text-white", className)}>
          {children}
      </div>
    </div>
  );
};
