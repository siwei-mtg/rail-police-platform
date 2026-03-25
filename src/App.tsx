import React, { useState } from 'react';
import { PortalPage } from './components/pages/PortalPage';
import { TacticWindow } from './components/pages/TacticWindow'; // This is the Tactical View
import { StrategicWindow } from './components/pages/StrategicWindow'; // This is the Strategic View
import { Workbench } from './components/pages/Workbench'; // This is Workbench
import { SchedulingPage } from './components/pages/SchedulingPage'; // New Full Screen Scheduling Page
import { PatrolManagementPage } from './components/pages/PatrolManagementPage'; // New Patrol Page
import { TaskDispatchPage } from './components/pages/TaskDispatchPage'; // New Task Dispatch Page
import { PersonnelProfilePage } from './components/pages/PersonnelProfilePage'; // New Personnel Page
import { EquipmentPage } from './components/pages/EquipmentPage'; // New Equipment Page
import { VideoProfilePage } from './components/pages/VideoProfilePage'; // New Video Page
import { CasesProfilePage } from './components/pages/CasesProfilePage'; // New Incident Wiki Page
import { AttendancePage } from './components/pages/AttendancePage'; // New Attendance Page
import { DataAssetsPage } from './components/pages/DataAssetsPage'; // New Data Assets Dashboard
import { PassengerProfilePage } from './components/pages/PassengerProfilePage'; // New Passenger Profile Page
import { SystemMapPage } from './components/pages/SystemMapPage'; // New System Map Page
import { StationProfilePage } from './components/pages/StationProfilePage'; // New Station Archive Page
import { AgentStore } from './components/pages/AgentStore'; // This is Agent Store
import { PortalLayout } from './components/templates/PortalLayout';
import { FixedResolutionLayout } from './components/templates/FixedResolutionLayout';
import { TabId } from './components/organisms/PortalSidebar';
import { DashboardHeader } from './components/organisms/DashboardHeader';
import { Toaster } from 'sonner@2.0.3';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

function App() {
  const [currentTab, setCurrentTab] = useState<TabId>('home');
  const [chatSessionId, setChatSessionId] = useState(0);

  // Logic: Strategic, Tactical, Scheduling, Dispatch, Personnel and Agent Store are "Full Screen Windows" (No Sidebar)
  // Home, Operational (Workbench) are "Portal Views" (Yes Sidebar, No Header/Custom Header)
  const isFullScreenWindow = currentTab === 'strategic' || currentTab === 'tactical' || currentTab === 'scheduling' || currentTab === 'dispatch' || currentTab === 'personnel' || currentTab === 'equipment' || currentTab === 'video' || currentTab === 'alarm' || currentTab === 'patrol' || currentTab === 'attendance' || currentTab === 'data-assets' || currentTab === 'passenger' || currentTab === 'system-map' || currentTab === 'station-archive';

  const handleNewChat = () => {
    setChatSessionId(prev => prev + 1);
    if (currentTab !== 'home') {
      setCurrentTab('home');
    }
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <FixedResolutionLayout>
        <Toaster position="top-center" theme="dark" richColors expand={true} />

        {isFullScreenWindow ? (
          <div className="flex flex-col w-full h-full bg-[#020617] overflow-hidden animate-in fade-in duration-300">
            <DashboardHeader currentTab={currentTab} onTabChange={setCurrentTab} />
            <main className="flex-1 relative overflow-hidden flex flex-col">
              {currentTab === 'strategic' && <StrategicWindow />}
              {currentTab === 'tactical' && <TacticWindow />}
              {currentTab === 'scheduling' && <SchedulingPage />}
              {currentTab === 'dispatch' && <TaskDispatchPage />}
              {currentTab === 'patrol' && <PatrolManagementPage />}
              {currentTab === 'personnel' && <PersonnelProfilePage />}
              {currentTab === 'equipment' && <EquipmentPage />}
              {currentTab === 'video' && <VideoProfilePage />}
              {currentTab === 'alarm' && <CasesProfilePage />}
              {currentTab === 'attendance' && <AttendancePage />}
              {currentTab === 'data-assets' && <DataAssetsPage onBack={() => setCurrentTab('operational')} />}
              {currentTab === 'passenger' && <PassengerProfilePage />}
              {currentTab === 'system-map' && <SystemMapPage />}
              {currentTab === 'station-archive' && <StationProfilePage />}
            </main>
          </div>
        ) : (
          <PortalLayout
            currentTab={currentTab}
            onTabChange={setCurrentTab}
            onNewChat={handleNewChat}
          >
            {currentTab === 'home' && <PortalPage key={chatSessionId} />}
            {currentTab === 'operational' && <Workbench onNavigate={setCurrentTab} />}
            {currentTab === 'store' && <AgentStore />}
          </PortalLayout>
        )}
      </FixedResolutionLayout>
    </DndProvider>
  );
}

export default App;