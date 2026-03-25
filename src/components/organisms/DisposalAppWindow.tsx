import React from 'react';
import { MobileDeviceFrame } from '../molecules/MobileDeviceFrame';
import { DisposalTaskDetail } from './DisposalTaskDetail';
import { cn } from '../ui/utils';

interface DisposalAppWindowProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DisposalAppWindow: React.FC<DisposalAppWindowProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 animate-in zoom-in-95 duration-500">
        <MobileDeviceFrame className="shadow-[0_0_100px_rgba(0,0,0,0.8)] border-[#1e293b]">
            <DisposalTaskDetail onAction={onClose} />
        </MobileDeviceFrame>
        
        {/* Close Button Outside */}
        <button 
            onClick={onClose}
            className="absolute -right-12 top-0 text-white/50 hover:text-white transition-colors"
        >
            <span className="sr-only">Close</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
    </div>
  );
};
