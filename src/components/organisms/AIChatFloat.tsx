import React, { useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { cn } from '../ui/utils';
import { AgentInteractionPanel } from './AgentInteractionPanel';

export const AIChatFloat = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
      
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-[420px] h-[600px] bg-[#0f172a] rounded-xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 fade-in duration-300 pointer-events-auto border border-slate-700">
           <AgentInteractionPanel 
              onClose={() => setIsOpen(false)}
              className="w-full h-full border-none shadow-none bg-transparent"
              initialQuery={null} 
           />
        </div>
      )}

      {/* Toggle Button */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className={cn(
            "w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-105 border pointer-events-auto",
            "bg-gradient-to-r from-cyan-600 to-blue-600 text-white border-cyan-400 shadow-cyan-900/50"
          )}
        >
          <Sparkles size={24} />
        </button>
      )}
    </div>
  );
};