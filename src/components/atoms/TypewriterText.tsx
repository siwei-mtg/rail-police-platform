import React, { useState, useEffect } from 'react';
import { cn } from '../ui/utils';

interface TypewriterTextProps {
  text: string;
  speed?: number;
  className?: string;
  onComplete?: () => void;
  startDelay?: number;
}

export const TypewriterText = ({ 
  text, 
  speed = 30, 
  className, 
  onComplete,
  startDelay = 0 
}: TypewriterTextProps) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isStarted, setIsStarted] = useState(false);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    
    if (!isStarted) {
      timeoutId = setTimeout(() => setIsStarted(true), startDelay);
      return () => clearTimeout(timeoutId);
    }

    if (displayedText.length < text.length) {
      timeoutId = setTimeout(() => {
        setDisplayedText(text.slice(0, displayedText.length + 1));
      }, speed);
    } else {
      if (onComplete) {
        onComplete();
      }
    }

    return () => clearTimeout(timeoutId);
  }, [displayedText, isStarted, text, speed, onComplete, startDelay]);

  return (
    <div className={cn("font-mono text-sm leading-relaxed", className)}>
      {displayedText}
      {displayedText.length < text.length && (
        <span className="inline-block w-1.5 h-3 ml-1 bg-cyan-500 animate-pulse" />
      )}
    </div>
  );
};
