import React, { useState, useEffect } from 'react';
import { cn } from '../ui/utils';
import { AgentAvatar } from '../atoms/AgentAvatar';
import { AgentThoughtStep, ThoughtStep } from './AgentThoughtStep';
import { AgentTodoList, TodoItem } from './AgentTodoList';
import { AgentReasoningBlock } from './AgentReasoningBlock';
import { AgentDispatchCard } from './AgentDispatchCard';
import { AgentUpdateCard } from './AgentUpdateCard';
import { AgentVerificationCard } from './AgentVerificationCard';
import { AgentSearchResultCard } from './AgentSearchResultCard';
import { PoliceUnit } from './PoliceUnitCard';
import { Anomaly } from './AnomalyListItem';

export interface Message {
  id: string;
  role: 'agent' | 'user';
  content: string;
  timestamp: string;
  thoughts?: ThoughtStep[];
  mode?: 'standard' | 'case-processing';
  planningText?: string;
  isPlanningCollapsed?: boolean;
  todoList?: TodoItem[];
  dispatchCardData?: {
    unit: PoliceUnit;
    incident: Anomaly;
    onConfirm: () => void;
    isConfirmed?: boolean;
  };
  updateCardData?: {
    unit: PoliceUnit;
    onConfirm: () => void;
    isConfirmed?: boolean;
  };
  verificationCardData?: {
    images: string[];
    officerName: string;
    onConfirm: () => void;
    isConfirmed?: boolean;
  };
  searchResultCardData?: {
    images: string[];
    title: string;
  };
}

interface AgentChatBubbleProps {
  message: Message;
  className?: string;
}

export const AgentChatBubble = ({ message, className }: AgentChatBubbleProps) => {
  const isAgent = message.role === 'agent';
  const isThinkingPhase = message.planningText && !message.isPlanningCollapsed;

  return (
    <div className={cn(
      "flex gap-3 mb-6 animate-in fade-in slide-in-from-bottom-2 duration-300",
      !isAgent && "flex-row-reverse",
      className
    )}>
      <AgentAvatar 
        type={message.role} 
        size="md" 
        status={isAgent && (message.thoughts?.some(t => t.status === 'running') || isThinkingPhase) ? 'thinking' : undefined}
      />
      
      <div className={cn(
        "flex flex-col max-w-[85%]",
        !isAgent && "items-end"
      )}>
        {/* Thoughts / Planning Section */}
        {isAgent && (
          (message.thoughts && message.thoughts.length > 0) || 
          message.planningText || 
          (message.todoList && message.todoList.length > 0)
        ) && (
          <div className="mb-2 w-full transition-all duration-500">
            {/* Standard Thoughts (Legacy / Standard Mode) */}
            {message.thoughts && message.thoughts.length > 0 && (
              <div className="mb-2 p-3 bg-slate-900/50 border border-slate-800 rounded-lg">
                 <div className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
                  <span className="w-1 h-1 bg-cyan-500 rounded-full animate-pulse" />
                  Agent Processing
                </div>
                <div className="space-y-1">
                  {message.thoughts.map(step => (
                    <AgentThoughtStep key={step.id} step={step} />
                  ))}
                </div>
              </div>
            )}

            {/* Case Processing Mode: Reasoning Block */}
            {message.planningText && (
              <AgentReasoningBlock 
                content={message.planningText}
                isFinished={!!message.isPlanningCollapsed}
              />
            )}

            {/* ToDo List */}
            {message.todoList && message.todoList.length > 0 && (
              <div className="mt-2 p-3 bg-slate-900/50 border border-slate-800 rounded-lg">
                 <div className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
                  <span className="w-1 h-1 bg-cyan-500 rounded-full" />
                  Execution Plan
                </div>
                 <AgentTodoList items={message.todoList} />
              </div>
            )}
          </div>
        )}

        {/* Content Section */}
        <div className={cn(
          "px-4 py-3 rounded-2xl text-base leading-relaxed shadow-lg",
          isAgent 
            ? "bg-slate-800/80 border border-slate-700/50 text-slate-100 rounded-tl-none" 
            : "bg-cyan-600 border border-cyan-500 text-white rounded-tr-none"
        )}>
          {message.content}
        </div>

        {isAgent && message.dispatchCardData && (
          <AgentDispatchCard 
            unit={message.dispatchCardData.unit}
            incident={message.dispatchCardData.incident}
            onConfirm={message.dispatchCardData.onConfirm}
            isDisabled={message.dispatchCardData.isConfirmed}
          />
        )}

        {isAgent && message.updateCardData && (
          <AgentUpdateCard 
             unit={message.updateCardData.unit}
             onConfirm={message.updateCardData.onConfirm}
             isConfirmed={message.updateCardData.isConfirmed}
          />
        )}

        {isAgent && message.verificationCardData && (
          <AgentVerificationCard
            images={message.verificationCardData.images}
            officerName={message.verificationCardData.officerName}
            onConfirm={message.verificationCardData.onConfirm}
            isConfirmed={message.verificationCardData.isConfirmed}
          />
        )}

        {isAgent && message.searchResultCardData && (
          <AgentSearchResultCard
            images={message.searchResultCardData.images}
            title={message.searchResultCardData.title}
          />
        )}
        
        <span className="mt-1.5 text-xs text-slate-500 font-mono">
          {message.timestamp}
        </span>
      </div>
    </div>
  );
};
