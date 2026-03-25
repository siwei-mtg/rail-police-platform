import React from 'react';
import { PassengerHeader } from '../organisms/passenger/PassengerHeader';
import { PassengerIdentityCard } from '../organisms/passenger/PassengerIdentityCard';
import { PassengerTrajectoryPanel } from '../organisms/passenger/PassengerTrajectoryPanel';
import { PassengerRelationPanel } from '../organisms/passenger/PassengerRelationPanel';

export const PassengerProfilePage = () => {
  return (
    <div className="flex flex-col w-full h-full bg-[#020617] overflow-hidden animate-in fade-in duration-300">
      
      {/* 1. Header (Top Bar) */}
      <PassengerHeader />

      {/* 2. Main Layout (3 Columns) */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        
        {/* Left: Static Identity */}
        <PassengerIdentityCard />

        {/* Center: Dynamic Trajectory */}
        <PassengerTrajectoryPanel />

        {/* Right: Relationship */}
        <PassengerRelationPanel />

      </div>
    </div>
  );
};
