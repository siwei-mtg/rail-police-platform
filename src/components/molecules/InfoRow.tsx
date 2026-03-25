import React from 'react';

interface InfoRowProps {
  label: string;
  value: string;
  className?: string;
}

export const InfoRow = ({ label, value, className = '' }: InfoRowProps) => {
  return (
    <div className={`flex justify-between items-center py-2 border-b border-slate-800/50 last:border-0 ${className}`}>
      <span className="text-slate-400 text-sm">{label}</span>
      <span className="text-slate-200 text-sm font-medium text-right">{value}</span>
    </div>
  );
};
