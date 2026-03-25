import React from 'react';
import { motion } from 'motion/react';

export const AmbientGlow = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-[5] overflow-hidden mix-blend-screen">
      <motion.div
        className="absolute w-[800px] h-[800px] rounded-full bg-cyan-500/40 blur-[150px]"
        initial={{ 
          left: '-20%', 
          bottom: '-20%',
          opacity: 0.4 
        }}
        animate={{ 
          left: ['-20%', '100%'],
          bottom: ['-20%', '100%'],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{ 
          duration: 20, 
          ease: "linear", 
          repeat: Infinity,
          repeatType: "reverse" 
        }}
      />
      
      {/* Secondary glow for balance */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full bg-blue-600/40 blur-[150px]"
        initial={{ 
          right: '-10%', 
          top: '-10%',
          opacity: 0.3 
        }}
        animate={{ 
          right: ['-10%', '100%'],
          top: ['-10%', '100%'],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ 
          duration: 25, 
          ease: "linear", 
          repeat: Infinity,
          repeatType: "reverse",
          delay: 2
        }}
      />
    </div>
  );
};
