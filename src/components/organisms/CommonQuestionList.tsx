import React from 'react';
import { CommonQuestionItem } from '../molecules/CommonQuestionItem';

interface CommonQuestionListProps {
  questions: string[];
  onSelect?: (question: string) => void;
}

export const CommonQuestionList = ({ questions, onSelect }: CommonQuestionListProps) => {
  return (
    <div className="w-full grid grid-cols-1 gap-3">
      {questions.map((question, index) => (
        <CommonQuestionItem 
          key={`${index}-${question}`}
          text={question}
          onClick={() => onSelect?.(question)}
          className={`animation-delay-${index * 100}`} // Optional: if using a tailored utility for stagger
        />
      ))}
    </div>
  );
};
