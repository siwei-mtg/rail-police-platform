import React from 'react';
import { motion } from 'motion/react';
import { Bot } from 'lucide-react';
import { SurveillanceQuadGrid } from '../organisms/SurveillanceQuadGrid';
import { SurveillanceFeedProps } from '../molecules/SurveillanceFeedItem';
import { MessageActionBar } from '../molecules/MessageActionBar';

interface ResultGridMessageProps {
  data: SurveillanceFeedProps[];
}

export const ResultGridMessage = ({ data }: ResultGridMessageProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex w-full gap-4 max-w-3xl mx-auto group"
    >
        {/* Avatar Placeholder for alignment */}
        <div className="w-8 h-8 rounded-full bg-cyan-950/50 border border-cyan-500/30 flex items-center justify-center shrink-0 mt-1 invisible">
          <Bot size={16} className="text-cyan-400" />
        </div>

        <div className="flex flex-col w-full max-w-[85%]">
             <div className="w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/40 p-1">
                 <SurveillanceQuadGrid data={data} />
             </div>
             
             {/* Action Bar for the Grid Result */}
             <MessageActionBar className="ml-1" />
        </div>
    </motion.div>
  );
};
