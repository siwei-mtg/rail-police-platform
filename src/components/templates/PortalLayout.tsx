import React from 'react';
import { TabId } from '../../types';

interface PortalLayoutProps {
  children: React.ReactNode;
  currentTab: TabId;
  onTabChange: (tab: TabId) => void;
}

export const PortalLayout = ({ children }: PortalLayoutProps) => {
  return (
    <div className="w-full h-full bg-[#020617] overflow-hidden">
      {children}
    </div>
  );
};
