import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface TypingTextProps {
  text: string;
  speed?: number; // ms per char
  onComplete?: () => void;
  className?: string;
}

export const TypingText = ({ text, speed = 30, onComplete, className }: TypingTextProps) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    setDisplayedText('');
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayedText((prev) => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(timer);
        if (onComplete) onComplete();
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  return (
    <div className={className}>
      {displayedText}
      <motion.span
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 0.8 }}
        className="inline-block w-1.5 h-4 ml-1 align-middle bg-cyan-500"
      />
    </div>
  );
};
