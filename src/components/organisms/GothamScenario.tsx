import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AlertTriangle, 
  Clock, 
  MapPin, 
  User,
  ShieldCheck, 
  ChevronRight,
  Crosshair,
  Wifi,
  Database,
  Terminal,
  Activity
} from 'lucide-react';
import { cn } from '../ui/utils';

// --- ATOMS: Gotham UI Primitives ---

const GothamFrame = ({ children, className, title, active = false }: { children: React.ReactNode, className?: string, title?: React.ReactNode, active?: boolean }) => (
  <div className={cn("relative bg-[#0b1015]/95 border border-[#2a3b4c] text-slate-300 overflow-hidden backdrop-blur-sm", className)}>
    {/* Corner Brackets */}
    <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-cyan-500/50" />
    <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-cyan-500/50" />
    <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-cyan-500/50" />
    <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-cyan-500/50" />
    
    {/* Header Strip */}
    {title && (
      <div className={cn("h-8 flex items-center px-3 border-b border-[#2a3b4c] gap-2 uppercase tracking-wider text-xs font-bold", active ? "bg-[#1c2a38] text-cyan-400" : "bg-[#11161d] text-slate-500")}>
        {active && <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.8)]" />}
        {title}
      </div>
    )}
    
    <div className="p-1">
      {children}
    </div>
  </div>
);

const GothamMetric = ({ label, value, urgent = false, icon: Icon }: { label: string, value: string, urgent?: boolean, icon?: any }) => (
  <div className="flex flex-col border-l-2 border-[#2a3b4c] pl-3 py-1">
    <div className="text-[10px] uppercase tracking-widest text-slate-500 flex items-center gap-1">
      {Icon && <Icon className="w-3 h-3" />}
      {label}
    </div>
    <div className={cn("font-mono text-sm font-medium mt-0.5", urgent ? "text-amber-500" : "text-slate-200")}>
      {value}
    </div>
  </div>
);

const GothamButton = ({ children, onClick, variant = 'default', className }: { children: React.ReactNode, onClick?: () => void, variant?: 'default' | 'urgent' | 'ghost', className?: string }) => {
  const styles = {
    default: "bg-[#1c2a38] border-[#374b60] text-cyan-400 hover:bg-[#253646] hover:border-cyan-500/50",
    urgent: "bg-[#2a1212] border-[#5c2b2b] text-red-400 hover:bg-[#3d1818] hover:border-red-500/50",
    ghost: "bg-transparent border-transparent text-slate-500 hover:text-slate-300"
  };

  return (
    <button 
      onClick={onClick}
      className={cn(
        "px-4 py-2 text-xs font-bold uppercase tracking-widest border transition-all flex items-center justify-center gap-2 relative overflow-hidden group",
        styles[variant],
        className
      )}
    >
      <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
      {children}
    </button>
  );
};

// --- MOLECULES: Specific Panels ---

const SuspectDossier = ({ data, onNext, onCancel }: any) => {
  return (
    <GothamFrame title="Entity Profile // SUSPECT MATCH" active className="w-[800px] shadow-2xl shadow-black/80">
      <div className="flex gap-4 p-4">
        {/* Left: Mugshot & Biometrics */}
        <div className="w-[240px] shrink-0 flex flex-col gap-2">
          <div className="relative aspect-[3/4] bg-black border border-[#2a3b4c] overflow-hidden group">
            <img src={data.image} alt="Suspect" className="w-full h-full object-cover grayscale opacity-80 group-hover:opacity-100 transition-opacity contrast-125" />
            
            {/* Analysis Overlay */}
            <div className="absolute inset-0 pointer-events-none">
              <svg className="w-full h-full opacity-60" viewBox="0 0 100 133">
                <rect x="20" y="20" width="60" height="60" fill="none" stroke="#ef4444" strokeWidth="0.5" strokeDasharray="4 2" className="animate-pulse" />
                <line x1="50" y1="20" x2="50" y2="80" stroke="#ef4444" strokeWidth="0.2" />
                <line x1="20" y1="50" x2="80" y2="50" stroke="#ef4444" strokeWidth="0.2" />
                
                {/* Facial Markers */}
                {[...Array(8)].map((_, i) => (
                  <circle key={i} cx={30 + Math.random() * 40} cy={30 + Math.random() * 40} r="1" fill="#ef4444" className="animate-ping" style={{ animationDuration: `${1+Math.random()}s` }} />
                ))}
              </svg>
              
              <div className="absolute bottom-2 left-2 bg-red-900/80 text-red-400 text-[10px] px-1 font-mono">
                CONFIDENCE: 98.4%
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-[#11161d] p-2 border border-[#2a3b4c] text-center">
              <div className="text-[9px] text-slate-500 uppercase">Height</div>
              <div className="text-xs text-slate-300 font-mono">178cm</div>
            </div>
            <div className="bg-[#11161d] p-2 border border-[#2a3b4c] text-center">
              <div className="text-[9px] text-slate-500 uppercase">Gender</div>
              <div className="text-xs text-slate-300 font-mono">Male</div>
            </div>
          </div>
        </div>

        {/* Right: Data Properties */}
        <div className="flex-1 flex flex-col gap-4">
          <div className="flex items-start justify-between border-b border-[#2a3b4c] pb-4">
            <div>
              <h2 className="text-2xl text-white font-mono tracking-tighter uppercase">{data.name}</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="bg-red-900/40 text-red-500 border border-red-900/60 text-[10px] px-2 py-0.5 uppercase tracking-widest">Priority Target</span>
                <span className="text-slate-500 text-xs font-mono">{data.id}</span>
              </div>
            </div>
            <Activity className="text-red-500 w-8 h-8 opacity-50" />
          </div>

          <div className="grid grid-cols-2 gap-y-4 gap-x-8">
            <GothamMetric icon={MapPin} label="Last Known Location" value={data.location} urgent />
            <GothamMetric icon={Clock} label="Detection Time" value={data.time} />
            <GothamMetric icon={Database} label="Source Database" value="Ministry Public Security" />
            <GothamMetric icon={AlertTriangle} label="Risk Assessment" value="CLASS A FUGITIVE" urgent />
          </div>

          <div className="mt-auto bg-[#161b22] p-3 border border-[#2a3b4c]">
            <div className="text-[10px] text-slate-500 uppercase mb-2 flex items-center gap-2">
              <Terminal className="w-3 h-3" /> 
              Latest Intelligence
            </div>
            <p className="text-xs text-slate-400 font-mono leading-relaxed">
              &gt; SUBJECT FLAGGED IN SYSTEM.<br/>
              &gt; LINKED TO CASE #2023-X-992 (ARMED ROBBERY).<br/>
              &gt; RECOMMENDED ACTION: IMMEDIATE INTERCEPTION.
            </p>
          </div>

          <div className="flex justify-end gap-3 mt-2">
            <GothamButton variant="ghost" onClick={onCancel}>DISMISS</GothamButton>
            <GothamButton variant="urgent" onClick={onNext}>
              <Crosshair className="w-4 h-4" /> 
              INITIATE RESPONSE
            </GothamButton>
          </div>
        </div>
      </div>
    </GothamFrame>
  );
};

const ResourceAllocPanel = ({ units, analyzing, selectedUnit, onSelect }: any) => {
  return (
    <GothamFrame title="Tactical Resource Allocation" active className="w-[500px]">
      <div className="p-3">
        <div className="flex items-center justify-between mb-4">
           <div className="flex items-center gap-2 text-xs text-slate-400">
             <Wifi className={cn("w-3 h-3", analyzing ? "animate-pulse text-cyan-400" : "text-slate-600")} />
             {analyzing ? "SCANNING AVAILABLE UNITS..." : "OPTIMAL UNIT IDENTIFIED"}
           </div>
           {!analyzing && <span className="text-cyan-400 text-[10px] font-mono">[READY]</span>}
        </div>

        <div className="space-y-2">
          {units.map((unit: any, i: number) => (
            <div 
              key={unit.id}
              className={cn(
                "relative flex items-center justify-between p-3 border transition-all duration-300",
                selectedUnit === unit.id 
                  ? "bg-[#1c2a38] border-cyan-500/60" 
                  : "bg-[#11161d] border-[#2a3b4c] opacity-60"
              )}
            >
              {/* Animated Scan Line */}
              {analyzing && (
                 <div className="absolute inset-0 border-b-2 border-cyan-500/20 animate-scan-fast opacity-30" style={{ animationDelay: `${i * 0.2}s` }} />
              )}

              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-8 h-8 flex items-center justify-center border",
                  selectedUnit === unit.id ? "border-cyan-500 text-cyan-400" : "border-slate-700 text-slate-600"
                )}>
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <div className={cn("font-bold font-mono", selectedUnit === unit.id ? "text-cyan-100" : "text-slate-400")}>
                    {unit.id}
                  </div>
                  <div className="text-[10px] text-slate-500 uppercase">{unit.type}</div>
                </div>
              </div>

              <div className="text-right">
                <div className={cn("text-lg font-mono", selectedUnit === unit.id ? "text-cyan-400" : "text-slate-600")}>
                   {analyzing ? <span className="animate-pulse">---</span> : unit.score}
                </div>
                <div className="text-[9px] text-slate-600 uppercase">Match Score</div>
              </div>
              
              {selectedUnit === unit.id && !analyzing && (
                <div className="absolute -left-1 top-1/2 -translate-y-1/2 w-1 h-8 bg-cyan-500" />
              )}
            </div>
          ))}
        </div>
        
        {!analyzing && selectedUnit && (
           <motion.div 
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             className="mt-4 border-t border-[#2a3b4c] pt-3"
           >
              <GothamButton className="w-full" onClick={onSelect}>
                Generate Dispatch Order <ChevronRight className="w-4 h-4 ml-2" />
              </GothamButton>
           </motion.div>
        )}
      </div>
    </GothamFrame>
  );
};

const CommandTerminal = ({ onExecute, onCancel }: any) => {
  return (
    <GothamFrame title="Command Authority // CONFIRMATION" active className="w-[450px] shadow-2xl border-cyan-500/30">
      <div className="p-6 flex flex-col items-center text-center">
        <div className="w-16 h-16 border-2 border-cyan-500 rounded-full flex items-center justify-center mb-4 relative">
          <ShieldCheck className="w-8 h-8 text-cyan-400" />
          <div className="absolute inset-0 rounded-full border border-cyan-500/30 animate-ping" />
        </div>
        
        <h3 className="text-lg text-white font-bold uppercase tracking-[0.2em] mb-1">Authorization Required</h3>
        <p className="text-xs text-slate-400 mb-6 font-mono">
          PLEASE CONFIRM DISPATCH ORDER #D-2026-001
        </p>

        <div className="w-full bg-[#11161d] border border-[#2a3b4c] p-4 mb-6 text-left font-mono text-xs space-y-2">
           <div className="flex justify-between">
             <span className="text-slate-500">OP_TYPE:</span>
             <span className="text-red-400">ARREST_INTERCEPT</span>
           </div>
           <div className="flex justify-between">
             <span className="text-slate-500">TARGET:</span>
             <span className="text-slate-300">SUBJECT A (ID:3306..)</span>
           </div>
           <div className="flex justify-between">
             <span className="text-slate-500">UNIT:</span>
             <span className="text-cyan-400">PTU-01 (MOBILE)</span>
           </div>
           <div className="flex justify-between border-t border-[#2a3b4c] pt-2 mt-2">
             <span className="text-slate-500">EST_ARRIVAL:</span>
             <span className="text-white">2 MINS</span>
           </div>
        </div>

        <div className="w-full flex gap-3">
          <GothamButton variant="ghost" className="flex-1" onClick={onCancel}>Abort</GothamButton>
          <GothamButton className="flex-1 bg-cyan-900/40 border-cyan-500/50 hover:bg-cyan-800/40" onClick={onExecute}>
             Execute Order
          </GothamButton>
        </div>
      </div>
    </GothamFrame>
  );
};


// --- MAIN ORGANISM ---

interface GothamScenarioProps {
  step: number;
  onNext: () => void;
  onCancel: () => void;
}

export const GothamScenario: React.FC<GothamScenarioProps> = ({ step, onNext, onCancel }) => {
  const [analyzing, setAnalyzing] = useState(false);
  const [selectedUnit, setSelectedUnit] = useState<string | null>(null);

  // Mock Data
  const SUSPECT = {
    name: "Zhang Moumou",
    id: "3306**********1234",
    location: "Qianqing Stn - Gate B",
    time: "14:32:45",
    image: "https://images.unsplash.com/photo-1688584177352-a40d4ba17561?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXJ2ZWlsbGFuY2UlMjBjYW1lcmElMjBmYWNlJTIwYmx1cnJ5JTIwY2N0dnxlbnwxfHx8fDE3NjcwOTI2NjV8MA&ixlib=rb-4.1.0&q=80&w=1080"
  };

  const POLICE_UNITS = [
    { id: "PTU-01", type: "Mobile Patrol", distance: "0.8km", status: "Idle", score: 98 },
    { id: "PTU-03", type: "Station Guard", distance: "2.5km", status: "Busy", score: 45 },
    { id: "SWAT-A", type: "Special Ops", distance: "5.2km", status: "Idle", score: 72 },
  ];

  // Logic to simulate AI thinking
  useEffect(() => {
    if (step === 3) {
      setAnalyzing(true);
      const timer = setTimeout(() => {
        setAnalyzing(false);
        setSelectedUnit("PTU-01");
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <AnimatePresence>
      {/* Step 1: Subtle Notification */}
      {step === 1 && (
        <motion.div 
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 100, opacity: 0 }}
          className="absolute top-24 right-8 z-50"
        >
          <div className="bg-[#1c1212] border-l-4 border-red-500 p-4 shadow-xl flex items-center gap-4 w-[300px]">
             <div className="bg-red-500/10 p-2 rounded-full animate-pulse">
               <AlertTriangle className="text-red-500 w-5 h-5" />
             </div>
             <div>
               <div className="text-red-500 text-[10px] font-bold uppercase tracking-widest">System Alert</div>
               <div className="text-slate-300 font-mono text-xs">Biometric Match Found</div>
               <div className="text-slate-500 text-[10px] mt-1">Qianqing Station - 14:32</div>
             </div>
          </div>
        </motion.div>
      )}

      {/* Step 2: Suspect Dossier */}
      {step === 2 && (
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="absolute inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
        >
          <SuspectDossier data={SUSPECT} onNext={onNext} onCancel={onCancel} />
        </motion.div>
      )}

      {/* Step 3: Resource Alloc */}
      {step === 3 && (
        <motion.div 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -50, opacity: 0 }}
          className="absolute top-32 left-1/2 -translate-x-1/2 z-50"
        >
          <ResourceAllocPanel 
            units={POLICE_UNITS} 
            analyzing={analyzing} 
            selectedUnit={selectedUnit} 
            onSelect={onNext} 
          />
        </motion.div>
      )}

      {/* Step 4: Final Command */}
      {step === 4 && (
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
        >
          <CommandTerminal onExecute={onNext} onCancel={onCancel} />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
