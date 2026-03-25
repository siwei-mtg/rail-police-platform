/**
 * useAgentChat — Custom hook encapsulating all AgentInteractionPanel
 * state management, message streaming, and scenario orchestration logic.
 */
import { useState, useRef, useEffect, useCallback } from 'react';
import React from 'react';
import { BrainCircuit, Activity, Shield, Video, FileText, Smartphone, Search, MapPin } from 'lucide-react';
import { Message } from '../molecules/AgentChatBubble';
import { ThoughtStep } from '../molecules/AgentThoughtStep';
import { TodoItem } from '../molecules/AgentTodoList';
import { PoliceUnit } from '../molecules/PoliceUnitCard';
import { Anomaly } from '../molecules/AnomalyListItem';

// figma:asset imports for scenario images
import aiMatchImg from 'figma:asset/49e3783ec0acea5287d792546743c52c0d5df16f.png';
import personSearchImg3 from 'figma:asset/0660979a96be9070c43173854ef9cba916851a16.png';
import personSearchImg4 from 'figma:asset/8943c7f546e5ab868a398212871571e4313013ea.png';
import personSearchImg5 from 'figma:asset/8fff58432020363405388d273f3eb3177044fe1c.png';
import imgSearchRes1 from 'figma:asset/8ad9b3066930e1c97e81d41c3a7a3318f98617f7.png';
import imgSearchRes2 from 'figma:asset/3e3ab414207a9c23d31a8be878d2eecaa5ef951c.png';
import imgSearchRes3 from 'figma:asset/b1d71b61ae4a4c0f5d5c7535001ae396cee8eb12.png';

// --- Helpers ---

const now = () =>
  new Date().toLocaleTimeString('zh-CN', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });

const uid = (prefix = 'agent') =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

// --- Hook Props ---

export interface UseAgentChatOptions {
  initialMessageText?: string;
  initialQuery?: string | null;
  onStepChange?: (stepIndex: number) => void;
  onAutoDispatch?: () => void;
  dispatchCandidate?: PoliceUnit | null;
  incident?: Anomaly | null;
  onDispatchConfirm?: () => void;
  onUpdateConfirm?: () => void;
  onSyncDetails?: () => void;
  onSyncTags?: () => void;
  onAutoSearch?: (query: string) => void;
  onImageSearch?: () => void;
  onFocusStation?: (stationName: string) => void;
}

// --- Hook ---

export function useAgentChat(opts: UseAgentChatOptions) {
  const {
    initialMessageText,
    initialQuery,
    onStepChange,
    onAutoDispatch,
    dispatchCandidate,
    incident,
    onDispatchConfirm,
    onUpdateConfirm,
    onSyncDetails,
    onSyncTags,
    onAutoSearch,
    onImageSearch,
    onFocusStation,
  } = opts;

  const INITIAL_MESSAGES: Message[] = [
    {
      id: '1',
      role: 'agent',
      content: initialMessageText || '您好，我是智能调度助手。正在为您监控"凤林"站战术处置态势。有什么我可以帮您的？',
      timestamp: '16:40:02',
      thoughts: [
        { id: 't1', label: '加载多源感知数据', status: 'completed' },
        { id: 't2', label: '同步一线勤务状态', status: 'completed' },
      ],
    },
  ];

  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const lastProcessedQuery = useRef<string | null>(null);

  // Stable refs for callback props to avoid closure staleness
  const dispatchCandidateRef = useRef(dispatchCandidate);
  const incidentRef = useRef(incident);
  const onDispatchConfirmRef = useRef(onDispatchConfirm);
  const onAutoDispatchRef = useRef(onAutoDispatch);
  const onUpdateConfirmRef = useRef(onUpdateConfirm);
  const onSyncDetailsRef = useRef(onSyncDetails);
  const onSyncTagsRef = useRef(onSyncTags);
  const onAutoSearchRef = useRef(onAutoSearch);
  const onImageSearchRef = useRef(onImageSearch);
  const onFocusStationRef = useRef(onFocusStation);

  useEffect(() => {
    dispatchCandidateRef.current = dispatchCandidate;
    incidentRef.current = incident;
    onDispatchConfirmRef.current = onDispatchConfirm;
    onAutoDispatchRef.current = onAutoDispatch;
    onUpdateConfirmRef.current = onUpdateConfirm;
    onSyncDetailsRef.current = onSyncDetails;
    onSyncTagsRef.current = onSyncTags;
    onAutoSearchRef.current = onAutoSearch;
    onImageSearchRef.current = onImageSearch;
    onFocusStationRef.current = onFocusStation;
  }, [dispatchCandidate, incident, onDispatchConfirm, onAutoDispatch, onUpdateConfirm, onSyncDetails, onSyncTags, onAutoSearch, onImageSearch, onFocusStation]);

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // ============================================================
  // Message mutation helpers
  // ============================================================

  const updateMsg = (msgId: string, updater: (m: Message) => Message) => {
    setMessages(prev => {
      const idx = prev.findIndex(m => m.id === msgId);
      if (idx === -1) return prev;
      const arr = [...prev];
      arr[idx] = updater({ ...arr[idx] });
      return arr;
    });
  };

  const appendMsg = (msg: Message) => setMessages(prev => [...prev, msg]);

  const streamText = async (content: string, delayBefore = 0) => {
    if (delayBefore > 0) await new Promise(r => setTimeout(r, delayBefore));
    const msgId = uid('agent-stream');
    appendMsg({ id: msgId, role: 'agent', content: '', timestamp: now() });
    for (let i = 0; i < content.length; i++) {
      await new Promise(r => setTimeout(r, 30));
      setMessages(prev => prev.map(m => (m.id === msgId ? { ...m, content: content.slice(0, i + 1) } : m)));
    }
  };

  // Generic: advance a todoList on a message step-by-step
  const advanceTodoSteps = (
    msgId: string,
    totalSteps: number,
    delay: number,
    onStep?: (step: number) => void,
  ): Promise<void> =>
    new Promise(resolve => {
      let step = 0;
      const tick = () => {
        updateMsg(msgId, m => {
          if (!m.todoList) return m;
          return { ...m, todoList: m.todoList.map((item, i) => ({ ...item, status: (i < step ? 'completed' : i === step ? 'running' : 'pending') as TodoItem['status'] })) };
        });
        onStep?.(step);
        if (step < totalSteps) {
          step++;
          setTimeout(tick, delay);
        } else {
          setTimeout(() => {
            updateMsg(msgId, m => {
              if (!m.todoList) return m;
              return { ...m, todoList: m.todoList.map(item => ({ ...item, status: 'completed' as const })) };
            });
            resolve();
          }, 500);
        }
      };
      setTimeout(tick, 500);
    });

  // ============================================================
  // Scenario sub-flows
  // ============================================================

  /** Phase: after dispatch confirmed → stream feedback, then update card, tracking, verify, search, analysis */
  const runPostDispatchFlow = async (agentMsgId: string) => {
    // Disable the dispatch card
    updateMsg(agentMsgId, m => m.dispatchCardData ? { ...m, dispatchCardData: { ...m.dispatchCardData, isConfirmed: true } } : m);

    const unit = dispatchCandidateRef.current;
    if (!unit) return;

    const roleName = unit.leaderType === 'officer' ? '民警' : unit.leaderType === 'assistant' ? '辅警' : '保安';
    const unitName = unit.leaderName || unit.name;

    // Stream feedback texts
    await streamText(`数字化指令已同步下发至 ${roleName} ${unitName} 的单兵终端。已开启实时位置追踪与执法记录仪画面回传，正在等待前方响应...`);
    await streamText(`收到前方反馈：${unitName} 已确认接收指令，当前状态变更为"出警中"。已为您规划最优支援路线，预计 3 分钟内到达现场。`, 2000);

    // Update Card phase
    if (!onUpdateConfirmRef.current) return;
    await new Promise(r => setTimeout(r, 3000));

    const updateMsgId = uid('agent-update');
    const handleUpdateConfirm = () => {
      if (onUpdateConfirmRef.current) onUpdateConfirmRef.current();
      updateMsg(updateMsgId, m => m.updateCardData ? { ...m, updateCardData: { ...m.updateCardData, isConfirmed: true } } : m);
      runUpdateProcessFlow();
    };

    appendMsg({
      id: updateMsgId,
      role: 'agent',
      content: '现场反馈提醒',
      timestamp: now(),
      updateCardData: { unit, onConfirm: handleUpdateConfirm, isConfirmed: false },
    });
  };

  /** Phase: after update confirmed → think, process todo, then tracking flow */
  const runUpdateProcessFlow = () => {
    setIsThinking(true);
    const msgId = uid('agent-process');
    const planningText = "收到现场反馈，正在执行情报即时更新...\n解析语音转写文本，提取新增特征实体：[黄色卡通包]。\n校验数据一致性，准备覆写警情详情字段。\n正在同步至指挥中心大屏...";

    appendMsg({ id: msgId, role: 'agent', content: '...', timestamp: now(), mode: 'case-processing', planningText, isPlanningCollapsed: false });

    const typingDuration = planningText.length * 40 + 500;
    setTimeout(() => {
      updateMsg(msgId, m => ({
        ...m,
        isPlanningCollapsed: true,
        content: "已根据前方反馈完成数据清洗与融合。",
        todoList: [
          { id: 'u1', text: '事件详情同步', status: 'pending' as const, icon: React.createElement(FileText, { size: 14 }), processingText: "正在写入结构化案情数据库... 字段[Description]已更新。" },
          { id: 'u2', text: '事件标签更新', status: 'pending' as const, icon: React.createElement(BrainCircuit, { size: 14 }), processingText: "正在重新计算特征向量... 标签[Feature]已追加：黄色卡通包。" },
        ],
      }));
      setIsThinking(false);

      // Process todo
      let todoStep = 0;
      const advanceTodo = () => {
        updateMsg(msgId, m => {
          if (!m.todoList) return m;
          return { ...m, todoList: m.todoList.map((item, i) => ({ ...item, status: (i < todoStep ? 'completed' : i === todoStep ? 'running' : 'pending') as TodoItem['status'] })) };
        });
        if (todoStep === 0 && onSyncDetailsRef.current) onSyncDetailsRef.current();
        if (todoStep === 1 && onSyncTagsRef.current) onSyncTagsRef.current();
        if (todoStep < 2) { todoStep++; setTimeout(advanceTodo, 2000); }
        else {
          setTimeout(() => {
            updateMsg(msgId, m => ({ ...m, todoList: m.todoList?.map(item => ({ ...item, status: 'completed' as const })) }));
            setTimeout(() => runTrackingFlow(), 1000);
          }, 500);
        }
      };
      setTimeout(advanceTodo, 500);
    }, typingDuration);
  };

  /** Phase: video tracking flow */
  const runTrackingFlow = () => {
    setIsThinking(true);
    const msgId = uid('agent-tracking');
    const planningText = "基于标签信息进行视频追踪...";

    appendMsg({ id: msgId, role: 'agent', content: '...', timestamp: now(), mode: 'case-processing', planningText, isPlanningCollapsed: false });

    const typingDuration = planningText.length * 50 + 500;
    setTimeout(() => {
      updateMsg(msgId, m => ({
        ...m,
        isPlanningCollapsed: true,
        content: "已启动智能视觉追踪程序。",
        todoList: [
          { id: 'v1', text: '标签调取', status: 'pending' as const, icon: React.createElement(BrainCircuit, { size: 14 }), processingText: "正在提取最新标签：[黄色卡通包]..." },
          { id: 'v2', text: '以文搜图', status: 'pending' as const, icon: React.createElement(Video, { size: 14 }), processingText: "正在全网比对视频特征..." },
        ],
      }));
      setIsThinking(false);

      let step = 0;
      const processSteps = () => {
        updateMsg(msgId, m => {
          if (!m.todoList) return m;
          return { ...m, todoList: m.todoList.map((item, i) => ({ ...item, status: (i < step ? 'completed' : i === step ? 'running' : 'pending') as TodoItem['status'] })) };
        });
        if (step === 1 && onAutoSearchRef.current) onAutoSearchRef.current("黄色卡通包");
        if (step < 2) { step++; setTimeout(processSteps, 1500); }
        else {
          setTimeout(() => {
            updateMsg(msgId, m => ({ ...m, todoList: m.todoList?.map(item => ({ ...item, status: 'completed' as const })) }));
            setTimeout(() => runVerificationFlow(), 800);
          }, 500);
        }
      };
      setTimeout(processSteps, 500);
    }, typingDuration);
  };

  /** Phase: verification flow */
  const runVerificationFlow = () => {
    setIsThinking(true);
    const planMsgId = uid('agent-plan-verify');
    const verifyLine1 = "基于语义搜图结果，已识别 4 张高置信度抓拍（置信度>85%）。";
    const verifyLine2 = "为确保研判准确性，建议启动" + "\u201C" + "人机协同核验" + "\u201D" + "流程。";
    const verifyLine3 = "正在构建多媒体协查指令...";
    const planningText = verifyLine1 + "\n" + verifyLine2 + "\n" + verifyLine3;

    appendMsg({ id: planMsgId, role: 'agent', content: '...', timestamp: now(), mode: 'case-processing', planningText, isPlanningCollapsed: false });

    const typingDuration = planningText.length * 50 + 500;
    setTimeout(() => {
      updateMsg(planMsgId, m => ({
        ...m,
        isPlanningCollapsed: true,
        content: "已生成人机协同核验任务。",
        todoList: [
          { id: 'vp1', text: '构建图像核验任务包', status: 'pending' as const, icon: React.createElement(Video, { size: 14 }), processingText: "正在打包 4 张高置信度抓拍图片..." },
          { id: 'vp2', text: '定位最近关联警力', status: 'pending' as const, icon: React.createElement(Shield, { size: 14 }), processingText: "定位到最近警力：站区处突组-01 (张建国)，距离 50m。" },
          { id: 'vp3', text: '生成终端推送指令', status: 'pending' as const, icon: React.createElement(Smartphone, { size: 14 }), processingText: "指令生成完毕，等待确认下发。" },
        ],
      }));
      setIsThinking(false);

      let step = 0;
      const processVerifySteps = () => {
        updateMsg(planMsgId, m => {
          if (!m.todoList) return m;
          return { ...m, todoList: m.todoList.map((item, i) => ({ ...item, status: (i < step ? 'completed' : i === step ? 'running' : 'pending') as TodoItem['status'] })) };
        });
        if (step < 3) { step++; setTimeout(processVerifySteps, 1500); }
        else {
          setTimeout(() => {
            updateMsg(planMsgId, m => ({ ...m, todoList: m.todoList?.map(item => ({ ...item, status: 'completed' as const })) }));
            // Show verification card
            const verifyMsgId = uid('agent-verify-card');
            const handleVerificationConfirm = () => {
              updateMsg(verifyMsgId, m => m.verificationCardData ? { ...m, verificationCardData: { ...m.verificationCardData, isConfirmed: true } } : m);
              // Push success → officer feedback → image search
              setTimeout(async () => {
                appendMsg({ id: uid('agent-verify-done'), role: 'agent', content: '已成功将 4 张嫌疑目标抓拍推送至【站区处突组-01】（张建国）移动终端。\n\n警员正在向报警人展示核实，请等待反馈结果。', timestamp: now() });
                setTimeout(() => {
                  appendMsg({ id: uid('agent-officer-feedback'), role: 'agent', content: '【反馈】前方警员张建国回传：\n报警人已确认目标。确认依据为抓拍图片 #1 (16:36 汉中路)。', timestamp: now() });
                  setTimeout(() => runImageSearchFlow(), 1000);
                }, 5000);
              }, 1000);
            };
            appendMsg({
              id: verifyMsgId, role: 'agent', content: '建议进行人机协同二次核验', timestamp: now(),
              verificationCardData: { images: [aiMatchImg, personSearchImg3, personSearchImg4, personSearchImg5], officerName: "站区处突组-01 张建国", onConfirm: handleVerificationConfirm, isConfirmed: false },
            });
          }, 500);
        }
      };
      setTimeout(processVerifySteps, 500);
    }, typingDuration);
  };

  /** Phase: image search (ReID) flow */
  const runImageSearchFlow = () => {
    setIsThinking(true);
    const msgId = uid('agent-plan-search');
    const planningText = "收到确认反馈。目标身份特征已锁定（Image #1）。\n正在启动以图搜图 (ReID) 引擎，回溯目标全网轨迹...";

    appendMsg({ id: msgId, role: 'agent', content: '...', timestamp: now(), mode: 'case-processing', planningText, isPlanningCollapsed: false });

    const typingDuration = planningText.length * 40 + 500;
    setTimeout(() => {
      updateMsg(msgId, m => ({
        ...m,
        isPlanningCollapsed: true,
        content: "已启动全网以图搜图程序。",
        todoList: [
          { id: 'sp1', text: '提取目标特征向量', status: 'pending' as const, icon: React.createElement(BrainCircuit, { size: 14 }), processingText: "正在从确认图像提取 ReID 特征向量 (1024维)..." },
          { id: 'sp2', text: '全网摄像头比对', status: 'pending' as const, icon: React.createElement(Search, { size: 14 }), processingText: "正在比对 1号线/2号线 过去1小时内 1500路 监控视频流..." },
          { id: 'sp3', text: '轨迹聚类与生成', status: 'pending' as const, icon: React.createElement(Activity, { size: 14 }), processingText: "已聚合高相似度结果，正在按时序生成轨迹节点。" },
        ],
      }));
      setIsThinking(false);

      let searchStep = 0;
      const processSearchSteps = () => {
        updateMsg(msgId, m => {
          if (!m.todoList) return m;
          return { ...m, todoList: m.todoList.map((item, i) => ({ ...item, status: (i < searchStep ? 'completed' : i === searchStep ? 'running' : 'pending') as TodoItem['status'] })) };
        });
        if (searchStep < 3) { searchStep++; setTimeout(processSearchSteps, 1500); }
        else {
          setTimeout(() => {
            updateMsg(msgId, m => ({ ...m, todoList: m.todoList?.map(item => ({ ...item, status: 'completed' as const })) }));
            if (onImageSearchRef.current) onImageSearchRef.current();
            appendMsg({
              id: uid('agent-search-results'), role: 'agent', content: '已根据确认图像检索到 3 个高置信度时空节点。', timestamp: now(),
              searchResultCardData: { images: [imgSearchRes1, imgSearchRes2, imgSearchRes3], title: '以图搜图结果 (ReID)' },
            });
            setTimeout(() => runTrajectoryAnalysisFlow(), 1000);
          }, 500);
        }
      };
      setTimeout(processSearchSteps, 500);
    }, typingDuration);
  };

  /** Phase: trajectory analysis flow (final) */
  const runTrajectoryAnalysisFlow = () => {
    setIsThinking(true);
    const msgId = uid('agent-analysis');
    const analysisText = "正在对搜图结果进行时空关联分析...\n基于最新匹配节点(16:45 凤林站)，结合出站闸机数据进行逻辑校验。";

    appendMsg({ id: msgId, role: 'agent', content: '...', timestamp: now(), mode: 'case-processing', planningText: analysisText, isPlanningCollapsed: false });

    const typingDuration = analysisText.length * 40 + 500;
    setTimeout(() => {
      updateMsg(msgId, m => ({
        ...m,
        isPlanningCollapsed: true,
        content: "时空轨迹研判完成。",
        todoList: [
          { id: 'a1', text: '时空序列重构', status: 'pending' as const, icon: React.createElement(Activity, { size: 14 }), processingText: "轨迹链完整度 98%..." },
          { id: 'a2', text: '目标动向预测', status: 'pending' as const, icon: React.createElement(BrainCircuit, { size: 14 }), processingText: "判定目标大概率已出站。" },
          { id: 'a3', text: '切换重点部位监控', status: 'pending' as const, icon: React.createElement(MapPin, { size: 14 }), processingText: "正在调取凤林站实时画面..." },
        ],
      }));
      setIsThinking(false);

      let step = 0;
      const processAnalysisSteps = () => {
        updateMsg(msgId, m => {
          if (!m.todoList) return m;
          return { ...m, todoList: m.todoList.map((item, i) => ({ ...item, status: (i < step ? 'completed' : i === step ? 'running' : 'pending') as TodoItem['status'] })) };
        });
        if (step === 2 && onFocusStationRef.current) onFocusStationRef.current("凤林站");
        if (step < 3) { step++; setTimeout(processAnalysisSteps, 1500); }
        else {
          setTimeout(() => {
            updateMsg(msgId, m => ({ ...m, todoList: m.todoList?.map(item => ({ ...item, status: 'completed' as const })) }));
            appendMsg({ id: uid('agent-analysis-result'), role: 'agent', content: '经综合研判，目标最后出现于【凤林站】站厅层，时间为 16:45（最新）。\n\n判定目标已出站，监控画面已自动锁定凤林站重点部位。', timestamp: now() });
          }, 500);
        }
      };
      setTimeout(processAnalysisSteps, 500);
    }, typingDuration);
  };

  // ============================================================
  // handleSend — main entry point
  // ============================================================

  const handleSend = useCallback((queryOverride?: string) => {
    const textToSend = queryOverride || inputValue;
    if (!textToSend.trim()) return;

    const userMsg: Message = { id: uid('user'), role: 'user', content: textToSend, timestamp: now() };
    appendMsg(userMsg);
    setInputValue('');
    setIsThinking(true);

    const isCaseProcessingMode = textToSend.includes('启动案事件智能处理模式') || textToSend.includes('案事件') || textToSend.includes('启动');

    if (isCaseProcessingMode) {
      // --- Case Processing Mode ---
      const agentMsgId = uid();
      const planningText = "收到指令，正在启动案事件智能处理模式...\n首先，我将基于原始警情信息生成事件综述，并对关键要素进行结构化标签提取。\n随后，结合时空标签（Time & Location），实时关联当前站点客流密度及进站列车时刻表，输出态势研判情报。\n紧接着，自动调取警情发生地关联的闭路电视监控画面，构建完整证据链。\n最后，依据位置标签检索周边可用警力分布。";

      appendMsg({ id: agentMsgId, role: 'agent', content: '...', timestamp: now(), mode: 'case-processing', planningText, isPlanningCollapsed: false });

      const typingDuration = planningText.length * 50 + 1000;

      setTimeout(() => {
        // Collapse planning & show todo
        const todoItemsTemplate: TodoItem[] = [
          { id: 't0', text: '事件详情总结', status: 'pending', icon: React.createElement(FileText, { size: 14 }), processingText: "系统正在对原始警情文本进行深度语义分析。已识别关键要素：事发地点为\u201C城市广场站\u201DA口附近，报案人为一名老年女性乘客，称其6岁孙子走失（身穿蓝色外套）。大模型判定事件性质为\u201C求助-人员走失\u201D。正在生成结构化摘要报文..." },
          { id: 't1', text: '警情要素标签化', status: 'pending', icon: React.createElement(BrainCircuit, { size: 14 }), processingText: "正在提取实体标签... [地点: A口] [时间: 16:42] [类型: 走失] [特征: 蓝外套/6岁/男]。知识图谱关联分析中，已匹配历史相似案例 3 起。正在构建特征检索向量..." },
          { id: 't2', text: '时空情报研判 (客流/列车)', status: 'pending', icon: React.createElement(Activity, { size: 14 }), processingText: "实时获取客流接口数据：城市广场站当前客流密度 0.4人/m²（舒适）。A口附近最近一班列车（车号0305）已离站。正在计算儿童可能的移动轨迹与覆盖区域..." },
          { id: 't4', text: '关联监控调取', status: 'pending', icon: React.createElement(Video, { size: 14 }) },
          { id: 't3', text: '周边警力检索', status: 'pending', icon: React.createElement(Shield, { size: 14 }) },
        ];

        const todoItemsRefLocal = [
          { processingText: todoItemsTemplate[0].processingText },
          { processingText: todoItemsTemplate[1].processingText },
          { processingText: todoItemsTemplate[2].processingText },
          { processingText: null },
          { processingText: null },
        ];

        updateMsg(agentMsgId, m => ({ ...m, isPlanningCollapsed: true, todoList: [...todoItemsTemplate] }));

        // Process todo steps
        let currentStep = 0;
        const totalSteps = 5;

        const advanceTodoStep = () => {
          if (currentStep >= totalSteps) {
            // Stream final content
            const finalContent = "已启动按事件智能处理模式，所有关联数据已同步至看板。\n\n建议派出最近的警力（第一力量）前往处置。";
            let charIndex = 0;

            const streamFinalMessage = () => {
              updateMsg(agentMsgId, m => ({ ...m, content: finalContent.substring(0, charIndex + 1) }));
              charIndex++;
              if (charIndex < finalContent.length) {
                setTimeout(streamFinalMessage, 30);
              } else {
                setIsThinking(false);
                if (onAutoDispatchRef.current) onAutoDispatchRef.current();

                // Append Dispatch Card
                if (dispatchCandidateRef.current && incidentRef.current && onDispatchConfirmRef.current) {
                  const handleCardConfirm = async () => {
                    if (onDispatchConfirmRef.current) onDispatchConfirmRef.current();
                    await runPostDispatchFlow(agentMsgId);
                  };
                  updateMsg(agentMsgId, m => ({
                    ...m,
                    dispatchCardData: { unit: dispatchCandidateRef.current!, incident: incidentRef.current!, onConfirm: handleCardConfirm },
                  }));
                }
              }
            };
            streamFinalMessage();
            return;
          }

          // Advance current step
          updateMsg(agentMsgId, m => {
            if (!m.todoList) return m;
            return { ...m, todoList: m.todoList.map((item, idx) => ({
              ...item,
              status: (idx < currentStep ? 'completed' : idx === currentStep ? 'running' : 'pending') as TodoItem['status'],
            })) };
          });

          let stepDelay = 1000;
          const currentItem = todoItemsRefLocal[currentStep];
          if (currentItem && currentItem.processingText) {
            stepDelay = (currentItem.processingText.length * 20) + 1300;
          }

          if (onStepChange) onStepChange(currentStep);
          currentStep++;
          setTimeout(advanceTodoStep, stepDelay);
        };

        setTimeout(advanceTodoStep, 500);
      }, typingDuration);

    } else {
      // --- Standard Flow ---
      setTimeout(() => {
        const agentMsgId = uid();
        const agentThoughts: ThoughtStep[] = [
          { id: 'th1', label: '解析语义意图: ' + textToSend, status: 'running' },
          { id: 'th2', label: '检索关联视频流', status: 'pending' },
          { id: 'th3', label: '计算警力到达ETA', status: 'pending' },
        ];

        appendMsg({ id: agentMsgId, role: 'agent', content: '正在处理中...', timestamp: now(), thoughts: agentThoughts });

        let stepCounter = 0;
        const totalSteps = agentThoughts.length;

        const advanceStep = () => {
          updateMsg(agentMsgId, m => {
            if (!m.thoughts) return m;
            return { ...m, thoughts: m.thoughts.map((thought, idx) => ({
              ...thought,
              status: (idx < stepCounter ? 'completed' : idx === stepCounter ? 'running' : 'pending') as ThoughtStep['status'],
            })) };
          });

          if (stepCounter < totalSteps) {
            stepCounter++;
            setTimeout(advanceStep, 600);
          } else {
            setIsThinking(false);
            updateMsg(agentMsgId, m => ({
              ...m,
              content: '根据您的指令，我已经启动了"案事件智能处理模式"。已同步车站实时监控、周边警力状态及历史布控数据。目前已生成最优处置方案，请在右侧控制面板进行确认。',
            }));
          }
        };

        setTimeout(() => { stepCounter = 1; advanceStep(); }, 800);
      }, 400);
    }
  }, [inputValue]);

  // Auto-trigger initialQuery
  useEffect(() => {
    if (initialQuery && initialQuery !== lastProcessedQuery.current) {
      lastProcessedQuery.current = initialQuery;
      handleSend(initialQuery);
    }
  }, [initialQuery, handleSend]);

  return { messages, inputValue, setInputValue, isThinking, scrollRef, handleSend };
}