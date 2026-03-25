import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AlertTriangle, 
  ShieldAlert, 
  Siren, 
  MapPin, 
  Clock, 
  Search, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Radio,
  User
} from 'lucide-react';
import { TechCard } from '../molecules/TechCard';
import { Button } from '../ui/button';

interface ScenarioOverlayProps {
  step: number;
  onNext: () => void;
  onCancel: () => void;
}

export const ScenarioOverlay: React.FC<ScenarioOverlayProps> = ({ step, onNext, onCancel }) => {
  const [analyzing, setAnalyzing] = useState(false);
  const [selectedUnit, setSelectedUnit] = useState<string | null>(null);

  // Mock Data
  const SUSPECT = {
    name: "张某某 (A级在逃)",
    id: "3306**********1234",
    location: "钱清站 - B口闸机",
    time: "14:32:45",
    riskLevel: "High",
    image: "https://images.unsplash.com/photo-1688584177352-a40d4ba17561?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXJ2ZWlsbGFuY2UlMjBjYW1lcmElMjBmYWNlJTIwYmx1cnJ5JTIwY2N0dnxlbnwxfHx8fDE3NjcwOTI2NjV8MA&ixlib=rb-4.1.0&q=80&w=1080"
  };

  const POLICE_UNITS = [
    { id: "PTU-01", type: "机动巡逻组", distance: "0.8km", eta: "2min", status: "Idle", score: 98 },
    { id: "PTU-03", type: "站前派出所", distance: "2.5km", eta: "8min", status: "Busy", score: 45 },
    { id: "SWAT-A", type: "特警支队", distance: "5.2km", eta: "15min", status: "Idle", score: 72 },
  ];

  // Auto-progress simulation for Step 3
  useEffect(() => {
    if (step === 3) {
      setAnalyzing(true);
      const timer = setTimeout(() => {
        setAnalyzing(false);
        setSelectedUnit("PTU-01");
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [step]);

  // Step 1: Subtle Warning Toast
  if (step === 1) {
    return (
      <div className="absolute top-24 right-8 z-50 animate-in slide-in-from-right fade-in duration-500">
        <div className="bg-red-950/90 border border-red-500/50 p-4 rounded-lg shadow-[0_0_30px_rgba(220,38,38,0.5)] flex items-center gap-4 backdrop-blur-md">
          <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center animate-pulse">
            <ShieldAlert className="w-6 h-6 text-red-500" />
          </div>
          <div>
            <h3 className="text-red-200 font-bold tracking-wider">异常人员预警</h3>
            <p className="text-red-300/70 text-sm">钱清站 - 进站闸机触发比对</p>
          </div>
        </div>
      </div>
    );
  }

  // Step 2: Full Alert Modal
  if (step === 2) {
    return (
      <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-full max-w-4xl bg-[#0a1628]/95 border-2 border-red-500 rounded-xl overflow-hidden shadow-[0_0_100px_rgba(220,38,38,0.3)] flex flex-col"
        >
          {/* Header */}
          <div className="h-14 bg-gradient-to-r from-red-900/80 to-transparent flex items-center px-6 border-b border-red-500/30 justify-between">
            <div className="flex items-center gap-3">
              <AlertTriangle className="text-red-500 w-6 h-6 animate-pulse" />
              <span className="text-xl font-bold text-red-100 tracking-widest uppercase">重点人员布控预警 - RED ALERT</span>
            </div>
            <div className="text-red-400 font-mono text-sm">{new Date().toLocaleTimeString()}</div>
          </div>

          <div className="p-8 grid grid-cols-12 gap-8">
            {/* Left: Image */}
            <div className="col-span-4 relative">
              <div className="aspect-[3/4] rounded-lg overflow-hidden border border-red-500/30 relative group">
                <img src={SUSPECT.image} alt="Suspect" className="w-full h-full object-cover grayscale contrast-125" />
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-30 mix-blend-overlay"></div>
                
                {/* Face Scanning Effect */}
                <div className="absolute top-1/4 left-1/4 w-1/2 h-1/4 border-2 border-red-500 rounded-lg shadow-[0_0_15px_rgba(220,38,38,0.8)]">
                  <div className="absolute -top-6 left-0 text-xs bg-red-600 text-white px-1">MATCH 98%</div>
                  <div className="absolute inset-0 bg-red-500/10 animate-pulse"></div>
                </div>
                <div className="absolute bottom-0 inset-x-0 h-1 bg-red-500 animate-scan"></div>
              </div>
            </div>

            {/* Right: Info */}
            <div className="col-span-8 flex flex-col gap-6">
              <div className="grid grid-cols-2 gap-4">
                 <div className="bg-red-950/30 p-4 rounded border border-red-500/20">
                    <div className="text-red-400 text-xs uppercase mb-1">Name / 姓名</div>
                    <div className="text-2xl font-bold text-white">{SUSPECT.name}</div>
                 </div>
                 <div className="bg-red-950/30 p-4 rounded border border-red-500/20">
                    <div className="text-red-400 text-xs uppercase mb-1">ID Number</div>
                    <div className="text-xl font-mono text-white tracking-widest">{SUSPECT.id}</div>
                 </div>
                 <div className="bg-red-950/30 p-4 rounded border border-red-500/20">
                    <div className="text-red-400 text-xs uppercase mb-1 flex items-center gap-2"><MapPin className="w-3 h-3"/> Location</div>
                    <div className="text-lg text-white">{SUSPECT.location}</div>
                 </div>
                 <div className="bg-red-950/30 p-4 rounded border border-red-500/20">
                    <div className="text-red-400 text-xs uppercase mb-1 flex items-center gap-2"><Clock className="w-3 h-3"/> Timestamp</div>
                    <div className="text-lg font-mono text-white">{SUSPECT.time}</div>
                 </div>
              </div>

              <div className="bg-red-900/20 border border-red-500/30 p-4 rounded-lg">
                <h4 className="text-red-300 font-bold mb-2 flex items-center gap-2"><ShieldAlert className="w-4 h-4"/> 警情摘要</h4>
                <p className="text-sm text-red-100/80 leading-relaxed">
                  系统通过人脸识别比对发现A级在逃人员。该人员涉及"2023.11.12"重大刑事案件。建议立即启动一级响应机制，对该站点进行封控。
                </p>
              </div>

              <div className="mt-auto flex justify-end gap-4">
                <Button variant="outline" className="border-red-500/50 text-red-400 hover:bg-red-950/50 hover:text-red-200" onClick={onCancel}>
                  忽略 (Ignore)
                </Button>
                <Button className="bg-red-600 hover:bg-red-500 text-white border-none shadow-[0_0_20px_rgba(220,38,38,0.4)] px-8" onClick={onNext}>
                  <Radio className="w-4 h-4 mr-2" />
                  启动智能研判 (Analyze Response)
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // Step 3: Resource Allocation
  if (step === 3) {
    return (
      <div className="absolute top-24 left-1/2 -translate-x-1/2 z-40 w-[600px]">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-[#0a1628]/95 border border-cyan-500/50 rounded-xl overflow-hidden backdrop-blur-md shadow-2xl"
        >
          <div className="h-12 bg-cyan-950/50 border-b border-cyan-500/30 flex items-center px-4 justify-between">
            <span className="font-bold text-cyan-100 flex items-center gap-2">
              <Siren className="w-4 h-4 text-cyan-400" />
              智能警力调度系统
            </span>
            {analyzing && <span className="text-xs text-cyan-400 animate-pulse">Computing optimal route...</span>}
          </div>

          <div className="p-4 flex flex-col gap-3">
            {POLICE_UNITS.map((unit, index) => (
              <div 
                key={unit.id}
                className={`relative p-3 rounded-lg border transition-all duration-500 overflow-hidden
                  ${analyzing 
                    ? 'border-slate-700 bg-slate-900/50 opacity-70' 
                    : selectedUnit === unit.id 
                      ? 'border-cyan-400 bg-cyan-950/50 shadow-[0_0_15px_rgba(6,182,212,0.3)]' 
                      : 'border-slate-800 bg-slate-900/30 opacity-50'
                  }`}
              >
                {/* Scanning Bar Effect */}
                {analyzing && (
                  <motion.div 
                    initial={{ left: '-100%' }}
                    animate={{ left: '200%' }}
                    transition={{ duration: 1.5, delay: index * 0.3, repeat: Infinity }}
                    className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent -skew-x-12"
                  />
                )}

                <div className="flex justify-between items-center relative z-10">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded flex items-center justify-center ${selectedUnit === unit.id ? 'bg-cyan-500 text-white' : 'bg-slate-800 text-slate-400'}`}>
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-200">{unit.id} <span className="text-xs font-normal text-slate-400">({unit.type})</span></div>
                      <div className="text-xs text-slate-400 flex gap-3">
                        <span>ETA: {unit.eta}</span>
                        <span>Distance: {unit.distance}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className={`text-xl font-mono font-bold ${selectedUnit === unit.id ? 'text-cyan-400' : 'text-slate-500'}`}>
                      {analyzing ? <span className="animate-pulse">---</span> : unit.score}
                    </div>
                    <div className="text-[10px] text-slate-500 uppercase">Match Score</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-cyan-500/20 bg-black/20 flex justify-end">
             <Button 
               disabled={analyzing || !selectedUnit} 
               onClick={onNext}
               className="bg-cyan-600 hover:bg-cyan-500 text-white w-full"
             >
               {analyzing ? '计算最优解中...' : '生成调度指令 (Generate Order)'}
               {!analyzing && <ArrowRight className="w-4 h-4 ml-2" />}
             </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Step 4: Decision Confirmation
  if (step === 4) {
    return (
      <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-[500px] bg-[#0a1628] border border-cyan-500/60 rounded-xl overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.3)]"
        >
          <div className="h-32 bg-cyan-900/20 flex flex-col items-center justify-center border-b border-cyan-500/30 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
            <div className="w-16 h-16 rounded-full bg-cyan-500/20 flex items-center justify-center mb-3 animate-bounce">
               <ShieldCheck className="w-8 h-8 text-cyan-400" />
            </div>
            <h2 className="text-2xl font-bold text-white tracking-widest">指令确认</h2>
            <p className="text-cyan-400/80 text-sm">CONFIRM DISPATCH ORDER</p>
          </div>
          
          <div className="p-6">
            <div className="space-y-4 mb-6">
               <div className="flex justify-between border-b border-white/10 pb-2">
                 <span className="text-slate-400">Target</span>
                 <span className="text-white font-medium">张某某 (Fugitive-A)</span>
               </div>
               <div className="flex justify-between border-b border-white/10 pb-2">
                 <span className="text-slate-400">Location</span>
                 <span className="text-white font-medium">钱清站 (Qianqing)</span>
               </div>
               <div className="flex justify-between border-b border-white/10 pb-2">
                 <span className="text-slate-400">Assigned Unit</span>
                 <span className="text-cyan-400 font-bold">PTU-01 (机动巡逻组)</span>
               </div>
               <div className="flex justify-between border-b border-white/10 pb-2">
                 <span className="text-slate-400">Action</span>
                 <span className="text-red-400 font-bold">INTERCEPT & ARREST</span>
               </div>
            </div>

            <Button onClick={onNext} className="w-full h-12 text-lg bg-cyan-600 hover:bg-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.4)]">
              确认下达指令 (EXECUTE)
            </Button>
            <Button variant="ghost" onClick={onCancel} className="w-full mt-2 text-slate-500 hover:text-white">
              取消 (Cancel)
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return null;
};