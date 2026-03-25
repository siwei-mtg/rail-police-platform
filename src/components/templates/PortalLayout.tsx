import React from 'react';
import { PortalSidebar, TabId } from '../organisms/PortalSidebar';

interface PortalLayoutProps {
  children: React.ReactNode;
  currentTab: TabId;
  onTabChange: (tab: TabId) => void;
  onNewChat?: () => void;
}

export const PortalLayout = ({ children, currentTab, onTabChange, onNewChat }: PortalLayoutProps) => {
  return (
    <div className="flex w-full h-full bg-[#020617] overflow-hidden">
      <PortalSidebar 
        currentTab={currentTab} 
        onTabChange={onTabChange} 
        onNewChat={onNewChat}
      />
      <div className="flex-1 h-full overflow-hidden relative">
        {children}
      </div>
    </div>
  );
};
