import React from 'react';
import { cn } from '../ui/utils';
import { AgentChatBubble } from '../molecules/AgentChatBubble';
import { AgentPanelHeader } from '../molecules/AgentPanelHeader';
import { AgentChatInput } from '../molecules/AgentChatInput';
import { useAgentChat, UseAgentChatOptions } from '../utils/useAgentChat';
import { PoliceUnit } from '../molecules/PoliceUnitCard';
import { Anomaly } from '../molecules/AnomalyListItem';

interface AgentInteractionPanelProps extends UseAgentChatOptions {
  onClose?: () => void;
  className?: string;
}

export const AgentInteractionPanel = ({
  onClose,
  className,
  ...chatOptions
}: AgentInteractionPanelProps) => {
  const { messages, inputValue, setInputValue, isThinking, scrollRef, handleSend } =
    useAgentChat(chatOptions);

  return (
    <div
      className={cn(
        'w-[420px] h-full bg-[#0f172a]/95 backdrop-blur-xl border-l border-white/10 flex flex-col shadow-2xl overflow-hidden pointer-events-auto',
        className,
      )}
    >
      {/* Header */}
      <AgentPanelHeader isThinking={isThinking} onClose={onClose} />

      {/* Messages Area */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent"
      >
        <div className="space-y-4">
          {messages.map((msg) => (
            <AgentChatBubble key={msg.id} message={msg} />
          ))}
        </div>
      </div>

      {/* Input Area */}
      <AgentChatInput
        value={inputValue}
        onChange={setInputValue}
        onSend={() => handleSend()}
        disabled={isThinking}
      />
    </div>
  );
};
