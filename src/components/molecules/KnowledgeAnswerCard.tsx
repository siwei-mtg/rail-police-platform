import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, ChevronRight } from 'lucide-react';
import { cn } from '../ui/utils';

export interface KnowledgeStep {
  id: string;
  title: string;
  description: string;
}

interface KnowledgeAnswerCardProps {
  title: string;
  summary: string;
  steps: KnowledgeStep[];
  source?: string;
  className?: string;
}

/**
 * KnowledgeAnswerCard — Molecule
 * Displays a structured knowledge-base answer with numbered procedure steps,
 * styled in dark FUI theme with cyan accents.
 */
export const KnowledgeAnswerCard: React.FC<KnowledgeAnswerCardProps> = ({
  title,
  summary,
  steps,
  source,
  className,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn(
        'w-full max-w-3xl bg-slate-900/50 border border-slate-800 rounded-lg p-6 space-y-5 backdrop-blur-sm',
        className
      )}
    >
      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-lg bg-cyan-500/15 border border-cyan-500/25 flex items-center justify-center shrink-0 mt-0.5">
          <BookOpen size={18} className="text-cyan-400" />
        </div>
        <div className="space-y-1">
          <h3 className="text-lg text-cyan-100">{title}</h3>
          <p className="text-sm text-slate-400 leading-relaxed">{summary}</p>
        </div>
      </div>

      {/* Procedure Steps */}
      <div className="space-y-0">
        {steps.map((step, index) => (
          <div key={step.id} className="flex gap-3 group">
            {/* Timeline track */}
            <div className="flex flex-col items-center shrink-0 pt-0.5">
              <div className="w-6 h-6 rounded-full bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-[11px] text-cyan-400 z-10">
                {index + 1}
              </div>
              {index < steps.length - 1 && (
                <div className="w-px flex-1 bg-gradient-to-b from-cyan-500/25 to-transparent" />
              )}
            </div>

            {/* Content */}
            <div className={cn('pb-4', index === steps.length - 1 && 'pb-0')}>
              <div className="flex items-center gap-1.5 mb-0.5">
                <ChevronRight size={12} className="text-cyan-500/60" />
                <span className="text-sm text-slate-200">{step.title}</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed pl-[18px]">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Source */}
      {source && (
        <div className="flex items-center gap-2 pt-2 border-t border-slate-800/60">
          <span className="text-[11px] text-slate-600 tracking-wide">知识来源</span>
          <span className="text-[11px] text-cyan-600">{source}</span>
        </div>
      )}
    </motion.div>
  );
};

export default KnowledgeAnswerCard;
