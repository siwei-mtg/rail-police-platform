import React, { useState } from 'react';
import { Sparkles, Video, X } from 'lucide-react';
import { TechCard } from '../molecules/TechCard';
import { NavButton } from '../atoms/NavButton';
import { SurveillanceWall } from './SurveillanceWall';
import { SmartSearchModal } from './SmartSearchModal';

interface KeyAreaMonitorProps {
  surveillanceData: any[];
  onNavigateToVideo: () => void;
}

export const KeyAreaMonitor = ({ surveillanceData, onNavigateToVideo }: KeyAreaMonitorProps) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeSearchQuery, setActiveSearchQuery] = useState('');
  const [filteredSurveillance, setFilteredSurveillance] = useState<any[] | null>(null);

  const handleSmartSearch = (query: string) => {
    const count = Math.floor(Math.random() * 3) + 1;
    const shuffled = [...surveillanceData].sort(() => 0.5 - Math.random());
    setFilteredSurveillance(shuffled.slice(0, count));
    setActiveSearchQuery(query);
  };

  const clearSmartSearch = () => {
    setFilteredSurveillance(null);
    setActiveSearchQuery('');
  };

  return (
    <>
      <TechCard
        title="重点区域监控"
        className="h-full backdrop-blur-md bg-[hsl(var(--card))/95]"
        action={
          <div className="flex items-center gap-2">
            {activeSearchQuery ? (
              <NavButton
                onClick={clearSmartSearch}
                size="xs"
                color="red"
                icon={<Sparkles className="w-2.5 h-2.5" />}
              >
                <span className="max-w-[60px] truncate">{activeSearchQuery}</span>
                <X className="w-2.5 h-2.5 ml-1 opacity-50 group-hover:opacity-100" />
              </NavButton>
            ) : (
              <NavButton
                onClick={() => setIsSearchOpen(true)}
                size="xs"
                color="purple"
                icon={<Sparkles className="w-2.5 h-2.5" />}
              >
                智能体检索
              </NavButton>
            )}
            <NavButton
              onClick={onNavigateToVideo}
              size="xs"
              color="cyan"
              icon={<Video className="w-2.5 h-2.5" />}
            >
              全部监控
            </NavButton>
          </div>
        }
      >
        <SurveillanceWall data={(filteredSurveillance || surveillanceData) as any} />
      </TechCard>

      <SmartSearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} onSearch={handleSmartSearch} />
    </>
  );
};
