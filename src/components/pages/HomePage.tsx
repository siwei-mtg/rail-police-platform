import React from 'react';
import { CenterConsoleLayout } from '../templates/CenterConsoleLayout';
import { ConsoleCard } from '../molecules/ConsoleCard';
import { toast } from 'sonner@2.0.3';

interface HomePageProps {
  onNavigate: (page: 'home' | 'strategic' | 'tactical' | 'operational') => void;
}

const NAV_ITEMS = [
  {
    id: 'strategic',
    index: '01',
    title: '战略视窗',
    subtitle: '全网态势总览',
  },
  {
    id: 'tactical',
    index: '02',
    title: '战术视窗',
    subtitle: '重点区域监测',
  },
  {
    id: 'operational',
    index: '03',
    title: '处置视窗',
    subtitle: '单兵作业终端',
  }
];

export const HomePage = ({ onNavigate }: HomePageProps) => {
  
  const handleNavigate = (id: string) => {
    if (id === 'strategic') onNavigate('strategic');
    else if (id === 'tactical') onNavigate('tactical');
    else if (id === 'operational') onNavigate('operational');
    else {
      toast.info("功能开发中 | Coming Soon");
    }
  };

  const titleNode = (
    <div className="text-center z-10">
      <h1 className="text-[60px] font-bold tracking-[0.1em] leading-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)] font-['YouSheBiaoTiHei',sans-serif]">
        绍兴轨交多智能体<br/>数据融合实战平台
      </h1>
      <div className="mt-6 flex flex-col items-center gap-1">
         <p className="text-slate-400 text-[18px] tracking-[0.2em] font-sans">
           多维感知 · 智能融合 · 高效协同
         </p>
         <div className="flex gap-2 mt-2">
            <div className="w-4 h-1 bg-cyan-500/30 rounded-full" />
            <div className="w-12 h-1 bg-cyan-500/30 rounded-full" />
            <div className="w-4 h-1 bg-cyan-500/30 rounded-full" />
         </div>
      </div>
    </div>
  );

  const cardsNode = (
    <>
      {NAV_ITEMS.map((item) => (
        <ConsoleCard
          key={item.id}
          index={item.index}
          title={item.title}
          subtitle={item.subtitle}
          onClick={() => handleNavigate(item.id)}
        />
      ))}
    </>
  );

  return (
    <div className="w-full h-full flex items-center justify-center bg-[#04080e] overflow-hidden">
      <div className="scale-[0.9] origin-center"> {/* Scaling to fit if container is smaller than 1920 */}
        <CenterConsoleLayout 
          title={titleNode}
          cards={cardsNode}
        />
      </div>
    </div>
  );
};
