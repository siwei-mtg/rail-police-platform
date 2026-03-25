import React, { useState } from 'react';
import { IncidentListSidebar } from '../organisms/IncidentListSidebar';
import { IncidentWikiDetail } from '../organisms/IncidentWikiDetail';
import { IncidentRelationGraph } from '../organisms/IncidentRelationGraph';
import { AgentInteractionPanel } from '../organisms/AgentInteractionPanel';

export const CasesProfilePage = () => {
  const [selectedIncidentId, setSelectedIncidentId] = useState('INC-20260202-001');

  return (
    <div className="flex w-full h-full overflow-hidden bg-[#020617]">
      
      {/* Left Column: List */}
      <IncidentListSidebar 
        selectedId={selectedIncidentId} 
        onSelect={setSelectedIncidentId} 
      />
      
      {/* Center Column: Wiki Detail */}
      <IncidentWikiDetail />
      
      {/* Right Column: Graph + Agent */}
      <div className="flex flex-col w-[420px] h-full border-l border-slate-800 bg-[#0f172a]/95 shrink-0 z-10">
        
        {/* Top: Relation Graph (60%) */}
        <div className="h-[60%] w-full border-b border-slate-800 overflow-hidden relative">
          <IncidentRelationGraph className="w-full h-full" />
        </div>
        
        {/* Bottom: Agent Interaction (40%) */}
        <div className="flex-1 w-full overflow-hidden relative bg-[#0f172a]">
          <AgentInteractionPanel 
            className="w-full h-full border-none shadow-none bg-transparent"
            initialQuery={null}
            initialMessageText="您好，我是智能调度助手。有什么我可以帮您的？"
          />
        </div>
      </div>
    </div>
  );
};