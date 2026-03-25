import React from 'react';
import { DashboardHeader } from '../organisms/DashboardHeader';
import { AssistantCard } from '../molecules/AssistantCard';
import { TabId } from '../organisms/PortalSidebar';
import {
  BarChart3,
  BookOpenCheck,
  ShieldAlert,
  Microscope,
  CalendarRange,
  Siren,
  ScanSearch
} from 'lucide-react';

interface AgentStoreProps {
  currentTab: TabId;
  onTabChange: (tab: TabId) => void;
}

export const AgentStore = ({ currentTab, onTabChange }: AgentStoreProps) => {
  return (
    <div className="w-full h-full flex flex-col bg-[#020617] relative overflow-hidden">
       {/* Background Ambient */}
       <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-900/10 blur-[120px] rounded-full pointer-events-none" />

       <DashboardHeader currentTab={currentTab} onTabChange={onTabChange} />

       <div className="flex-1 flex overflow-hidden w-full max-w-[1600px] mx-auto px-8 pt-8 pb-4">
          
          <div className="flex-1 flex flex-col h-full overflow-hidden">
             
             {/* Hero / Intro */}
             <div className="mb-8 shrink-0">
                <h2 className="text-3xl font-display font-bold text-white mb-2">智能体矩阵</h2>
                <p className="text-slate-400 text-lg max-w-2xl">
                   浏览、部署和配置您的 AI 智能体，赋能业务创新与效率提升。
                </p>
             </div>

             {/* Grid Area */}
             <div className="flex-1 overflow-y-auto pr-2 pb-10 scrollbar-thin scrollbar-thumb-slate-800">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                   
                   <AssistantCard 
                     title="指标问数" 
                     description="通过自然语言查询运营指标，支持多维数据分析与可视化图表生成。"
                     icon={<BarChart3 />}
                     colorTheme="blue"
                     showConfig={true}
                     tags={['多维分析', '可视化图表']}
                   />
                   
                   <AssistantCard 
                     title="知识问答" 
                     description="基于海量法规与预案库，提供精准的政策解读、流程指引与知识检索服务。"
                     icon={<BookOpenCheck />}
                     colorTheme="emerald"
                     showConfig={true}
                     tags={['法规检索', '流程指引']}
                   />

                   <AssistantCard 
                     title="智能查稽" 
                     description="辅助开展人员核查与车辆比对，自动关联风险信息并推送处置建议。"
                     icon={<ShieldAlert />}
                     colorTheme="orange"
                     showConfig={true}
                     tags={['人员核查', '风险关联']}
                   />

                   <AssistantCard 
                     title="智能下钻" 
                     description="全网信息深度挖掘与整合，生成专题研究报告辅助战略决策。"
                     icon={<Microscope />}
                     colorTheme="purple"
                     showConfig={true}
                     tags={['信息挖掘', '专题报告']}
                   />

                   <AssistantCard 
                     title="智能排班" 
                     description="智能生成排班计划，自动检测冲突并优化警力配置。"
                     icon={<CalendarRange />}
                     colorTheme="cyan"
                     showConfig={true}
                     tags={['排班优化', '冲突检测']}
                   />

                   <AssistantCard 
                     title="指挥辅助" 
                     description="实时汇聚警情信息，辅助指挥调度与应急处置决策。"
                     icon={<Siren />}
                     colorTheme="red"
                     showConfig={true}
                     tags={['指挥调度', '应急处置']}
                   />

                   <AssistantCard 
                     title="图文智搜" 
                     description="基于多模态大模型，支持以图搜图及自然语言混合检索。"
                     icon={<ScanSearch />}
                     colorTheme="indigo"
                     showConfig={true}
                     tags={['以图搜图', '多模态检索']}
                   />

                </div>

                {/* Footer */}
                <div className="mt-12 pt-8 border-t border-slate-800 flex justify-between text-xs text-slate-500">
                   <span>© 2026 Shaoxing Metro AI Platform. All rights reserved.</span>
                   <div className="flex gap-4">
                      <a href="#" className="hover:text-slate-300">技术支持</a>
                      <a href="#" className="hover:text-slate-300">开发文档</a>
                      <a href="#" className="hover:text-slate-300">服务条款</a>
                   </div>
                </div>
             </div>

          </div>
       </div>
    </div>
  );
};
