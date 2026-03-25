import React, { useState, useEffect, useMemo } from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import { Scheme, SchemeCard } from '../molecules/SchemeCard';

interface SchemeEvaluationSectionProps {
  anomalyTitle: string;
  onSchemeSelect: (scheme: Scheme) => void;
}

export const SchemeEvaluationSection = ({ anomalyTitle, onSchemeSelect }: SchemeEvaluationSectionProps) => {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  // Dynamic Scheme Generation based on Anomaly Title
  const schemes = useMemo(() => {
    // 1. 重点人员预警 (Priority Personnel) - Existing
    if (anomalyTitle.includes("重点人员")) {
      return [
        {
          id: "SCHEME-A",
          title: "湖西站“外科手术式”拦截",
          description: "预测高概率在湖西站下车。在电梯口及换乘通道死角部署便衣，配合实时视觉流进行精准截流。",
          duration: "10 分钟",
          risk: "medium",
          successRate: 85,
          tags: ["外科手术式", "精准截流", "湖西站"]
        },
        {
          id: "SCHEME-B",
          title: "出站口“隐蔽围猎”",
          description: "借鉴时空图层技术，将目标困在地铁封闭容器内。在站厅进行常态化巡逻麻痹目标，待其通过闸机进入地面开阔地带后实施隐蔽抓捕。",
          duration: "30 分钟",
          risk: "low",
          successRate: 70,
          tags: ["隐蔽围猎", "站外抓捕", "低社会影响"]
        },
        {
          id: "SCHEME-C",
          title: "多站“动态滚动”封堵",
          description: "针对极高风险人员，采用 Nexus 协同闭环模式。在列车行进路线连续三站设卡（试探-拦截-封锁），并微调列车停靠时间，确保万无一失。",
          duration: "20 分钟",
          risk: "high",
          successRate: 98,
          tags: ["动态滚动", "Nexus协同", "三站设卡"]
        }
      ] as Scheme[];
    }

    // 2. 站台异常聚集 (Platform Anomaly)
    if (anomalyTitle.includes("站台异常")) {
      return [
        {
          id: "SCHEME-CROWD-A",
          title: "一级熔断限流",
          description: "立即关闭相关出入口进站闸机，广播引导站外乘客绕行。同时启动站厅至站台扶梯的关停措施，切断进站客流源头。",
          duration: "立即执行",
          risk: "low",
          successRate: 95,
          tags: ["熔断机制", "入口管控", "最高优先级"]
        },
        {
          id: "SCHEME-CROWD-B",
          title: "潮汐式单向放行",
          description: "将所有双向扶梯临时调整为出站方向。开启绿色通道闸机，通过人工引导加速站台乘客向站厅疏散。",
          duration: "5 分钟",
          risk: "medium",
          successRate: 88,
          tags: ["潮汐疏散", "设施接管", "快速疏散"]
        },
        {
          id: "SCHEME-CROWD-C",
          title: "网格化人墙分割",
          description: "调集驻站警力与安保人员组成人墙，将站台密集人群切割为若干独立网格，防止发生多米诺骨牌式拥挤踩踏。",
          duration: "15 分钟",
          risk: "high",
          successRate: 80,
          tags: ["人墙战术", "防踩踏", "物理隔离"]
        }
      ] as Scheme[];
    }

    // 3. 治安纠纷警情 (Security Dispute)
    if (anomalyTitle.includes("治安纠纷")) {
      return [
        {
          id: "SCHEME-DISPUTE-A",
          title: "柔性隔离调解",
          description: "将双方当事人引导至警务室不同房间进行物理隔离。由民警佩戴执法记录仪分别进行询问与安抚，避免矛盾激化。",
          duration: "20 分钟",
          risk: "low",
          successRate: 90,
          tags: ["柔性执法", "物理隔离", "矛盾化解"]
        },
        {
          id: "SCHEME-DISPUTE-B",
          title: "快速强制带离",
          description: "若当事人由于情绪失控导致影响车站正常运营秩序，PTU 小组立即实施强制带离措施，恢复现场秩序。",
          duration: "5 分钟",
          risk: "medium",
          successRate: 99,
          tags: ["强制措施", "恢复秩序", "果断处置"]
        },
        {
          id: "SCHEME-DISPUTE-C",
          title: "联动医疗支援",
          description: "考虑到当事人可能存在酗酒或精神异常情况，同步呼叫 120 急救中心待命，并进行简易现场医疗评估。",
          duration: "30 分钟",
          risk: "low",
          successRate: 75,
          tags: ["医疗联动", "风险评估", "人道主义"]
        }
      ] as Scheme[];
    }

    // 4. 消防传感异常 (Fire Sensor)
    if (anomalyTitle.includes("消防")) {
      return [
        {
          id: "SCHEME-FIRE-A",
          title: "现场双人复核",
          description: "指派最近的“维保+安保”双人小组携带手提式灭火器前往报警点位进行实地核查，确认是否为误报。",
          duration: "5 分钟",
          risk: "low",
          successRate: 95,
          tags: ["双人复核", "现场确认", "标准SOP"]
        },
        {
          id: "SCHEME-FIRE-B",
          title: "远程智能清洗复位",
          description: "通过 FAS 系统接口下发远程复位指令，结合 AI 历史数据分析该探头是否存在灰尘干扰特征，尝试软复位。",
          duration: "2 分钟",
          risk: "medium",
          successRate: 60,
          tags: ["远程操作", "AI诊断", "快速恢复"]
        },
        {
          id: "SCHEME-FIRE-C",
          title: "预案级疏散准备",
          description: "虽然尚未确认火情，但先行启动排烟风机预热，并通知站台工作人员做好疏散引导准备，保持高度戒备。",
          duration: "立即执行",
          risk: "low",
          successRate: 100,
          tags: ["底线思维", "疏散预备", "防御性措施"]
        }
      ] as Scheme[];
    }

    return [];
  }, [anomalyTitle]);

  useEffect(() => {
    // Reset loading when anomaly changes
    setLoading(true);
    setProgress(0);
    
    let interval: NodeJS.Timeout;
    interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setLoading(false);
            return 100;
          }
          return prev + 4; // Faster loading for demo (25 steps * 50ms = 1250ms)
        });
    }, 50);
    
    return () => clearInterval(interval);
  }, [anomalyTitle]);

  if (loading) {
    return (
      <div className="p-4 border border-dashed border-cyan-900/50 rounded bg-cyan-950/10 flex flex-col items-center justify-center space-y-3 min-h-[150px]">
        <div className="relative">
          <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-2 h-2 bg-cyan-200 rounded-full animate-pulse" />
          </div>
        </div>
        
        <div className="text-center space-y-1">
          <div className="text-sm font-bold text-cyan-300 tracking-wider animate-pulse">
            方案自动评估中...
          </div>
          <div className="text-xs text-cyan-600/80 font-mono">
            AI 正在分析态势数据
          </div>
        </div>

        <div className="w-32 h-1 bg-cyan-900/30 rounded-full overflow-hidden mt-2">
            <div 
                className="h-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)] transition-all duration-75 ease-linear" 
                style={{ width: `${progress}%` }} 
            />
        </div>
      </div>
    );
  }

  if (schemes.length === 0) {
      return (
          <div className="p-4 text-center text-slate-500 text-sm italic border border-slate-800 rounded bg-slate-900/50">
              暂无匹配的自动处置方案
          </div>
      );
  }

  return (
    <div className="space-y-3 animate-in fade-in duration-500">
      <div className="flex items-center gap-2 mb-1 px-1">
        <Sparkles size={12} className="text-cyan-400" />
        <span className="text-xs text-cyan-400 uppercase tracking-widest font-bold">
            AI 已生成 {schemes.length} 个应对方案
        </span>
      </div>
      
      <div className="space-y-2">
        {schemes.map((scheme, idx) => (
            <div 
                key={scheme.id}
                className="animate-in slide-in-from-bottom-2 duration-500"
                style={{ animationDelay: `${idx * 150}ms`, animationFillMode: 'backwards' }}
            >
                <SchemeCard 
                    scheme={scheme} 
                    onClick={() => onSchemeSelect(scheme)} 
                />
            </div>
        ))}
      </div>
    </div>
  );
};
