import React, { useState, useRef, useEffect, useCallback } from 'react';
import { cn } from '../ui/utils';
import { GlowingOrb } from '../atoms/GlowingOrb';
import { PortalTopBar } from '../organisms/PortalTopBar';
import { ChatInputBar } from '../organisms/ChatInputBar';
import { SuggestionGrid } from '../organisms/SuggestionGrid';
import { HorizontalSurveillanceWall } from '../organisms/HorizontalSurveillanceWall';
import { SurveillanceQuadGrid } from '../organisms/SurveillanceQuadGrid';
import { CommonQuestionList } from '../organisms/CommonQuestionList';
import { MessageBubble } from '../molecules/MessageBubble';
import { ResultGridMessage } from '../molecules/ResultGridMessage';
import { DrillDownResult } from '../molecules/DrillDownResult';
import { KnowledgeAnswerCard, KnowledgeStep } from '../molecules/KnowledgeAnswerCard';
import { ThinkingIndicator } from '../atoms/ThinkingIndicator';
import { ThinkingProcess, ThinkingStepTemplate } from '../molecules/ThinkingProcess';
import { getMockData } from '../utils/mockData';
import { SurveillanceFeedProps } from '../molecules/SurveillanceFeedItem';
import { AnimatePresence, motion, LayoutGroup } from 'motion/react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  type?: 'text' | 'process' | 'result-grid' | 'drill-down' | 'knowledge-answer';
  reasoning?: string;
  processSteps?: ThinkingStepTemplate[];
  gridData?: SurveillanceFeedProps[];
  knowledgeData?: {
    title: string;
    summary: string;
    steps: KnowledgeStep[];
    source?: string;
  };
}

interface ThinkingContext {
  mode: 'VIDEO_SEARCH' | 'METRIC_QUERY' | 'DRILL_DOWN' | 'KNOWLEDGE_QA' | 'GENERAL';
  query?: string;
}

// Mock data for 2x2 grid specific to "Subway" search
const SUBWAY_GRID_DATA: SurveillanceFeedProps[] = [
    {
      id: "subway-1",
      location: "鲁迅故里站 A口闸机",
      url: "https://images.unsplash.com/photo-1767556246716-d72df36302ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdWJ3YXklMjBzdXJ2ZWlsbGFuY2UlMjBjY3R2JTIwc2VjdXJpdHklMjBjYW1lcmElMjBmb290YWdlfGVufDF8fHx8MTc3MDAzMDYzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      status: "normal"
    },
    {
      id: "subway-2",
      location: "奥体中心站 站台层",
      url: "https://images.unsplash.com/photo-1678031267205-5362f547f3cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRybyUyMHN0YXRpb24lMjBzZWN1cml0eSUyMGNhbWVyYSUyMHZpZXd8ZW58MXx8fHwxNzcwMDMwNjQyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      status: "warning"
    },
    {
      id: "subway-3",
      location: "城市广场站 换乘通道",
      url: "https://images.unsplash.com/photo-1760537823003-9cf95421f4a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFpbiUyMHN0YXRpb24lMjBwbGF0Zm9ybSUyMG92ZXJoZWFkJTIwdmlld3xlbnwxfHx8fDE3NzAwMzA2NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      status: "normal"
    },
    {
      id: "subway-4",
      location: "梅山广场站 候车区",
      url: "https://images.unsplash.com/photo-1611765871030-fb2fdc660d2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXN5JTIwc3Vid2F5JTIwdGVybWluYWwlMjBzZWN1cml0eSUyMGZvb3RhZ2V8ZW58MXx8fHwxNzcwMDMwNjUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      status: "ai-match",
      matchText: "人员聚集预警",
      matchType: "semantic"
    }
  ];

export const PortalPage = () => {
  const [activeMode, setActiveMode] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  
  const thinkingContextRef = useRef<ThinkingContext>({ mode: 'GENERAL' });
  const videoData = React.useMemo(() => getMockData('month').surveillanceData, []);

  const metricQuestions = [
    "今日全网警情数量是多少？",
    "本月勤务响应达标率是多少？",
    "鲁迅故里站的见警率是多少？",
    "现在在岗警力是多少？",
    "本月损坏的设备有多少？"
  ];

  const knowledgeQuestions = [
    "轨交站点遇到大客流的预案流程是什么？",
    "警务人员执勤时的着装规范有哪些？",
    "地铁站内发生打架斗殴如何处置？",
    "安检机报警后的标准操作流程是什么？",
    "轨交突发停电的应急处置预案是什么？"
  ];

  const handleModeChange = (mode: string) => {
    setActiveMode(mode);
  };

  const handleProcessComplete = useCallback(() => {
     setIsThinking(false);
     const context = thinkingContextRef.current;
     
     if (context.mode === 'VIDEO_SEARCH') {
        const resultMsg: ChatMessage = {
            id: Date.now().toString(),
            role: 'assistant',
            content: "已调取相关视频，请查阅。",
            timestamp: Date.now(),
            type: 'text'
        };
        const gridMsg: ChatMessage = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: "",
            timestamp: Date.now(),
            type: 'result-grid',
            gridData: SUBWAY_GRID_DATA
        };
        setChatHistory(prev => [...prev, resultMsg, gridMsg]);

     } else if (context.mode === 'METRIC_QUERY') {
        const text = context.query || "";
        let responseContent = "我已收到您的请求，正在处理中...";
          
        if (text.includes("警情数量")) responseContent = "今日全网警情数量为 12 起，同比下降 15%。其中刑事警情 2 起，治安警情 10 起。";
        else if (text.includes("达标率")) responseContent = "本月勤务响应达标率为 98.5%，处于优良水平。未达标时段主要集中在早高峰 7:30-8:30。";
        else if (text.includes("见警率")) responseContent = "鲁迅故里站今日见警率为 92%，早晚高峰全员在岗。平峰期巡逻间隔为 15 分钟。";
        else if (text.includes("在岗警力")) responseContent = "当前在岗警力 45 人，其中巡逻岗 12 人，站台岗 18 人，安检监督岗 15 人。";
        else if (text.includes("损坏的设备")) responseContent = "本月报修设备 3 台，其中闸机 2 台（已修复），安检机 1 台（等待备件）。";

        const aiMsg: ChatMessage = {
            id: Date.now().toString(),
            role: 'assistant',
            content: responseContent,
            timestamp: Date.now(),
            type: 'text'
        };
        setChatHistory(prev => [...prev, aiMsg]);

     } else if (context.mode === 'DRILL_DOWN') {
        const drillMsg: ChatMessage = {
            id: Date.now().toString(),
            role: 'assistant',
            content: '',
            timestamp: Date.now(),
            type: 'drill-down'
        };
        setChatHistory(prev => [...prev, drillMsg]);

     } else if (context.mode === 'KNOWLEDGE_QA') {
        const text = context.query || "";
        let knowledgeResult: { title: string; summary: string; steps: KnowledgeStep[]; source?: string };

        if (text.includes("大客流") || text.includes("预案流程")) {
          knowledgeResult = {
            title: "轨交站点大客流应急处置预案流程",
            summary: "根据《绍兴轨交大客流应急处置预案 v2.1》，当站点实时客流触发预警阈值时，应按以下六步流程进行处置：",
            steps: [
              { id: 'kp1', title: '预警启动', description: '当站点实时客流超过日常均值的 150% 或 AFC 闸机通行速率连续 10 分钟超过阈值时，系统自动发出大客流黄色预警，站点值班民警同步收到终端推送。' },
              { id: 'kp2', title: '信息上报', description: '站点值班民警在 5 分钟内向分局指挥中心报告现场态势，同步通知轨交运营站务中心启动客流疏导广播，明确当前客流等级（黄色/橙色/红色）。' },
              { id: 'kp3', title: '警力增援', description: '指挥中心根据客流等级调度周边派出所备勤警力支援，启动该站点"一站一方案"专项预案，橙色以上预警需在 15 分钟内完成增援部署。' },
              { id: 'kp4', title: '现场管控', description: '在站厅、站台、出入口设置分流引导点，安排警力定点疏导。客流达到红色预警时，实施"只出不进"限流措施，并封闭部分出入口。' },
              { id: 'kp5', title: '联动协同', description: '协调轨交运营公司加开列车、缩短发车间隔；同步通知公交系统做好地面接驳疏散；必要时联动交警部门对周边道路实施临时交通管制。' },
              { id: 'kp6', title: '恢复与复盘', description: '客流恢复正常水平后 30 分钟内撤除管控措施，恢复正常秩序。24 小时内由站点负责人提交《大客流处置总结报告》，纳入月度安全分析。' },
            ],
            source: "绍兴轨交大客流应急处置预案 v2.1 · 第三章第二节"
          };
        } else {
          knowledgeResult = {
            title: "知识库检索结果",
            summary: "根据相关知识库条目，以下是检索到的回答内容：",
            steps: [
              { id: 'kg1', title: '信息确认', description: '已在知识库中检索到与您问题相关的条目，正在整理回复内容。' },
              { id: 'kg2', title: '回复生成', description: '基于检索结果，系统已生成针对性回答。如需更详细的信息，请进一步描述您的问题。' },
            ],
            source: "警务知识库"
          };
        }

        const knowledgeMsg: ChatMessage = {
            id: Date.now().toString(),
            role: 'assistant',
            content: '',
            timestamp: Date.now(),
            type: 'knowledge-answer',
            knowledgeData: knowledgeResult
        };
        setChatHistory(prev => [...prev, knowledgeMsg]);

     } else {
        const aiMsg: ChatMessage = {
            id: Date.now().toString(),
            role: 'assistant',
            content: "我已收到您的请求，系统处理完成。",
            timestamp: Date.now(),
            type: 'text'
        };
        setChatHistory(prev => [...prev, aiMsg]);
     }

  }, []);

  const sendMessage = async (text: string) => {
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: Date.now(),
      type: 'text'
    };

    setChatHistory(prev => [...prev, userMsg]);
    setIsThinking(true);

    const processMsgId = (Date.now() + 1).toString();
    
    if (activeMode === '视频搜索') {
       thinkingContextRef.current = { mode: 'VIDEO_SEARCH', query: text };
       
       const reasoningText = "收到视频调取指令，正在启动视频智搜引擎...\n首先，系统将对您的自然语言指令进行语义解析，提取关键检索要素（时间、地点、目标特征）。\n随后，通过时空索引快速定位关联摄像头ID，并向视频云存储发起并发调阅请求。\n紧接着，利用视觉大模型（VLM）对检索到的视频流进行质量检测与画面增强。\n最后，将命中的关键视频片段整合为多路视图呈现。";

       const steps: ThinkingStepTemplate[] = [
         { 
           id: 'vs1', 
           text: '指令语义解析 & 要素提取', 
           detail: `正在分析输入文本: "${text}"。识别检索意图: [Video_Retrieval]. 提取关键要素: { Location: "相关站点", Target: "监控画面", Time: "Real-time" }.`
         },
         { 
           id: 'vs2', 
           text: '关联摄像头点位索引',
           detail: '正在查询 GIS 空间数据库... 已定位关联摄像头设备。筛选高频关注点位：[Camera_01_Gate], [Camera_02_Platform], [Camera_03_Concourse].'
         },
         { 
           id: 'vs3', 
           text: '视频流并发调阅',
           detail: '正在向视频云网关发起 RTSP 拉流请求... 通道建立成功 (Latency: 12ms). 正在缓冲视频切片...'
         },
         { id: 'vs4', text: '画面增强与结果渲染' }
       ];

       const processMsg: ChatMessage = {
         id: processMsgId,
         role: 'assistant',
         content: '',
         timestamp: Date.now(),
         type: 'process',
         reasoning: reasoningText,
         processSteps: steps
       };
       setChatHistory(prev => [...prev, processMsg]);

    } else if (activeMode === '智能下钻' || (text.includes('原因') && text.includes('上升'))) {
        thinkingContextRef.current = { mode: 'DRILL_DOWN', query: text };

       const reasoningText = "收到归因分析请求，正在启动多维智能下钻引擎...\n首先，系统将基于时间序列分解算法检测异常波动点。\n随后，在空间维度上对全网站点进行热力对比，定位核心影响源。\n进而，关联客流、设备、天气等多源数据进行因果推断。\n最后，计算各因子的贡献度并生成可视化报告。";

       const steps: ThinkingStepTemplate[] = [
         { 
           id: 'd1', 
           text: '异常波动检测 (时间维度)', 
           detail: '正在进行 STL 时间序列分解... 检测到 [17:00-19:00] 存在显著突增 (Z-Score > 3.0)。'
         },
         { 
           id: 'd2', 
           text: '热点定位 (空间维度)',
           detail: '正在扫描全网 25 个站点... 锁定 [奥体中心站] 为异常贡献首位 (Contribution: 45%).'
         },
         { 
           id: 'd3', 
           text: '多源数据关联分析',
           detail: '关联分析中... [客流数据]: 激增 200%; [设备状态]: 正常; [天气]: 正常。推断原因：客流过载引发纠纷。'
         },
         { id: 'd4', text: '生成指标解读报告' }
       ];
       
       const processMsg: ChatMessage = {
         id: processMsgId,
         role: 'assistant',
         content: '',
         timestamp: Date.now(),
         type: 'process',
         reasoning: reasoningText,
         processSteps: steps
       };
       setChatHistory(prev => [...prev, processMsg]);

    } else if (activeMode === '指标问数' || metricQuestions.some(q => text.includes(q.substring(0, 4)))) {
       thinkingContextRef.current = { mode: 'METRIC_QUERY', query: text };

       const reasoningText = "正在解析自然语言查询指令...\n系统将首先通过 NLP 模型识别核心统计指标与时间维度约束。\n随后，构建对应的 SQL/ElasticSearch 聚合查询语句。\n在执行查询前，校验用户的数据访问权限。\n最后，将查询结果转化为易读的自然语言回答。";

       const steps: ThinkingStepTemplate[] = [
         { 
             id: 'm1', 
             text: 'NLP语义分析: 识别核心指标',
             detail: `正在分析输入文本: "${text}"。意图分类: [Metric_Query]. 提取槽位: { metric: "${text.substring(0,4)}...", time_range: "today/current" }.`
         },
         { id: 'm2', text: '构建数据仓库查询语句...' },
         { id: 'm3', text: '跨域聚合多源异构数据' },
         { id: 'm4', text: '生成自然语言统计报告' }
       ];

       const processMsg: ChatMessage = {
         id: processMsgId,
         role: 'assistant',
         content: '',
         timestamp: Date.now(),
         type: 'process',
         reasoning: reasoningText,
         processSteps: steps
       };
       setChatHistory(prev => [...prev, processMsg]);

    } else if (activeMode === '知识问答') {
       thinkingContextRef.current = { mode: 'KNOWLEDGE_QA', query: text };

       const reasoningText = `收到知识问答请求，正在启动知识检索引擎...\n首先，系统将通过语义理解模型解析用户问题，识别意图类型与核心实体。\n随后，在警务知识库（预案库、规章制度库、操作手册库）中进行向量化语义检索，匹配最相关的知识条目。\n最后，基于检索到的知识片段，通过大语言模型生成结构化的问答回复。`;

       const steps: ThinkingStepTemplate[] = [
         {
           id: 'k1',
           text: '意图理解 & 实体识别',
           detail: `正在分析输入文本: "${text}"。意图分类: [Knowledge_QA]. 提取核心实体: { domain: "轨交安全", topic: "应急预案" }.`
         },
         {
           id: 'k2',
           text: '知识库语义检索',
           detail: '正在检索警务知识库... 命中知识条目 3 条 (Relevance > 0.85). 来源: [绍兴轨交大客流应急处置预案 v2.1], [站点安全管理规范], [客流疏导操作手册].'
         },
         { id: 'k3', text: '生成结构化问答报告' }
       ];

       const processMsg: ChatMessage = {
         id: processMsgId,
         role: 'assistant',
         content: '',
         timestamp: Date.now(),
         type: 'process',
         reasoning: reasoningText,
         processSteps: steps
       };
       setChatHistory(prev => [...prev, processMsg]);

    } else {
       thinkingContextRef.current = { mode: 'GENERAL', query: text };
       
       const processMsg: ChatMessage = {
         id: processMsgId,
         role: 'assistant',
         content: '',
         timestamp: Date.now(),
         type: 'process',
         reasoning: "正在处理通用请求...",
         processSteps: [
            { id: 'g1', text: '接收用户指令' },
            { id: 'g2', text: '分析请求上下文' },
            { id: 'g3', text: '生成回复内容' }
         ]
       };
       setChatHistory(prev => [...prev, processMsg]);
    }
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;
    const text = inputValue;
    setInputValue("");
    await sendMessage(text);
  };

  const handleQuestionSelect = (question: string) => {
    sendMessage(question);
  };

  const hasChatStarted = chatHistory.length > 0;

  return (
    <div className="w-full h-full flex flex-col relative overflow-hidden bg-[#020617] text-slate-200 font-sans selection:bg-cyan-500/30">
      
      {/* Background Ambient Effects */}
      <div className="absolute top-[-20%] left-[50%] -translate-x-1/2 w-[800px] h-[800px] bg-cyan-900/10 blur-[150px] rounded-full pointer-events-none mix-blend-screen" />
      
      {/* Top Bar */}
      <PortalTopBar />

      <LayoutGroup>
        <div className="flex-1 flex flex-col items-center relative z-10 w-full overflow-hidden">
          
          {/* Scrollable Content Area */}
          <div className="flex-1 w-full overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800 p-4 pb-32">
             <div className={cn(
                "w-full max-w-4xl mx-auto flex flex-col gap-8 min-h-full transition-all duration-500",
                hasChatStarted ? "justify-start pt-10" : "justify-center"
             )}>
               
               {/* Hero Section */}
               <AnimatePresence>
                 {!hasChatStarted && (
                   <motion.div 
                      key="hero"
                      exit={{ opacity: 0, y: -20, height: 0, overflow: 'hidden' }}
                      className="flex flex-col items-center text-center gap-6"
                   >
                        <div className="relative w-36 h-36 flex items-center justify-center">
                          <GlowingOrb size={140} color="#06b6d4" />
                          <div className="absolute inset-0 bg-cyan-500/20 blur-xl rounded-full animate-pulse" />
                        </div>
                        
                        <div className="space-y-3">
                          <h1 className="text-5xl md:text-6xl font-display font-semibold text-white tracking-tight">
                            有什么可以帮您？
                          </h1>
                          <h1 className="text-5xl md:text-6xl font-display font-semibold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent tracking-tight">
                            与智能助手开始对话
                          </h1>
                        </div>
                   </motion.div>
                 )}
               </AnimatePresence>

               {/* Chat History */}
               {hasChatStarted && (
                 <div className="flex flex-col gap-6 w-full pb-10">
                    {chatHistory.map((msg) => {
                      if (msg.type === 'process') {
                        return (
                          <div key={msg.id} className="mr-auto pl-2 w-full">
                            <ThinkingProcess 
                               reasoning={msg.reasoning || "正在思考..."}
                               steps={msg.processSteps || []} 
                               onComplete={handleProcessComplete}
                            />
                          </div>
                        );
                      }
                      
                      if (msg.type === 'result-grid') {
                        return (
                          <ResultGridMessage key={msg.id} data={msg.gridData || []} />
                        );
                      }

                      if (msg.type === 'drill-down') {
                        return (
                            <div key={msg.id} className="mr-auto pl-2 w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <DrillDownResult />
                            </div>
                        );
                      }

                      if (msg.type === 'knowledge-answer') {
                        const kd = msg.knowledgeData;
                        return (
                            <div key={msg.id} className="mr-auto pl-2 w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <KnowledgeAnswerCard
                                  title={kd?.title || ""}
                                  summary={kd?.summary || ""}
                                  steps={kd?.steps || []}
                                  source={kd?.source}
                                />
                            </div>
                        );
                      }

                      return (
                        <MessageBubble 
                          key={msg.id}
                          content={msg.content}
                          isUser={msg.role === 'user'}
                          showActions={msg.content !== "已调取相关视频，请查阅。"} 
                        />
                      );
                    })}
                    
                    {/* Fallback Thinking Indicator if needed */}
                    {isThinking && !chatHistory.some(m => m.type === 'process') && (
                       <ThinkingIndicator />
                    )}

                    {/* Suggestions Panel for Metric Questions */}
                    {activeMode === '指标问数' && !isThinking && chatHistory.length === 1 && chatHistory[0].role === 'user' && !chatHistory.some(m => m.type === 'result-grid') && (
                       <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                         <CommonQuestionList 
                            questions={metricQuestions} 
                            onSelect={handleQuestionSelect}
                         />
                       </motion.div>
                    )}

                    {/* Suggestions Panel for Knowledge Questions */}
                    {activeMode === '知识问答' && !isThinking && chatHistory.length === 1 && chatHistory[0].role === 'user' && !chatHistory.some(m => m.type === 'result-grid') && (
                       <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                         <CommonQuestionList 
                            questions={knowledgeQuestions} 
                            onSelect={handleQuestionSelect}
                         />
                       </motion.div>
                    )}
                 </div>
               )}

               {/* Initial Input Bar Location */}
               {!hasChatStarted && (
                 <div className="w-full z-20 px-4">
                   <ChatInputBar 
                     value={inputValue}
                     onChange={(e) => setInputValue(e.target.value)}
                     onSend={handleSend}
                     isLoading={isThinking}
                     activeTag={activeMode}
                     onClearTag={() => setActiveMode(null)}
                   />
                 </div>
               )}

               {/* Suggestions Grid */}
               <AnimatePresence>
                 {!hasChatStarted && (
                    <motion.div 
                        key="suggestions"
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="w-full"
                    >
                         {/* Dynamic Content Area for Initial State */}
                         <div className="w-full min-h-[100px]">
                           <AnimatePresence mode="wait">
                             {activeMode === '视频搜索' ? (
                                <motion.div 
                                    key="video-panel"
                                    initial={{ opacity: 0, y: 20, height: 0 }}
                                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                                    exit={{ opacity: 0, y: 10, height: 0 }}
                                    className="w-full"
                                >
                                    <HorizontalSurveillanceWall data={videoData} />
                                </motion.div>
                             ) : activeMode === '指标问数' ? (
                                <motion.div 
                                    key="metric-questions"
                                    initial={{ opacity: 0, y: 20, height: 0 }}
                                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                                    exit={{ opacity: 0, y: 10, height: 0 }}
                                    className="w-full"
                                >
                                    <CommonQuestionList 
                                        questions={metricQuestions} 
                                        onSelect={handleQuestionSelect}
                                    />
                                </motion.div>
                             ) : activeMode === '知识问答' ? (
                                <motion.div 
                                    key="knowledge-questions"
                                    initial={{ opacity: 0, y: 20, height: 0 }}
                                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                                    exit={{ opacity: 0, y: 10, height: 0 }}
                                    className="w-full"
                                >
                                    <CommonQuestionList 
                                        questions={knowledgeQuestions} 
                                        onSelect={handleQuestionSelect}
                                    />
                                </motion.div>
                             ) : (
                                <motion.div 
                                    key="suggestions-grid"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="w-full"
                                >
                                    <SuggestionGrid onSuggestionClick={handleModeChange} />
                                </motion.div>
                             )}
                           </AnimatePresence>
                         </div>
                    </motion.div>
                 )}
               </AnimatePresence>

             </div>
          </div>

          {/* Fixed Input Bar Location */}
          {hasChatStarted && (
            <div className="absolute bottom-0 w-full px-4 z-20 flex flex-col items-center pt-10 pb-6 bg-gradient-to-t from-[#020617] via-[#020617] to-transparent">
               <ChatInputBar 
                 value={inputValue}
                 onChange={(e) => setInputValue(e.target.value)}
                 onSend={handleSend}
                 isLoading={isThinking}
                 activeTag={activeMode}
                 onClearTag={() => setActiveMode(null)}
               />
            </div>
          )}

        </div>
      </LayoutGroup>

    </div>
  );
};