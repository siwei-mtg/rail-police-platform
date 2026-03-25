import React, { useEffect, useRef, useState, useMemo } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  X,
  Settings,
  Maximize,
  Calendar,
} from "lucide-react";
import { cn } from "../ui/utils";

interface TrajectoryTimelinePanelProps {
  isOpen: boolean;
  onClose: () => void;
  onPlay: () => void;
  onPause: () => void;
  isPlaying: boolean;
  progress: number; // 0 to 100
  onProgressChange?: (progress: number) => void;
  currentStepIndex: number;
  totalSteps: number;
  steps: Array<{ name: string; time: string }>;
  className?: string;
}

export const TrajectoryTimelinePanel: React.FC<
  TrajectoryTimelinePanelProps
> = ({
  isOpen,
  onClose,
  onPlay,
  onPause,
  isPlaying,
  progress,
  onProgressChange,
  currentStepIndex,
  steps,
  className,
}) => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const { startTime, duration, parsedSteps } = useMemo(() => {
    const parse = (t: string) => {
        if (!t) return 0;
        const [h, m] = t.split(':').map(Number);
        return h * 60 + m;
    };

    if (!steps || steps.length === 0) {
        return { startTime: 0, duration: 1, parsedSteps: [] };
    }

    const start = parse(steps[0].time);
    const end = parse(steps[steps.length - 1].time);
    const dur = Math.max(1, end - start);

    const parsed = steps.map(s => ({
        ...s,
        minutes: parse(s.time),
        percent: ((parse(s.time) - start) / dur) * 100
    }));

    return { startTime: start, duration: dur, parsedSteps: parsed };
  }, [steps]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    updateProgress(e);
  };

  const updateProgress = (e: MouseEvent | React.MouseEvent) => {
    if (!timelineRef.current || !onProgressChange) return;
    const rect = timelineRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const newProgress = Math.max(
      0,
      Math.min(100, (x / rect.width) * 100),
    );
    onProgressChange(newProgress);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        updateProgress(e);
      }
    };
    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  const formatTime = (mins: number) => {
      const h = Math.floor(mins / 60);
      const m = Math.floor(mins % 60);
      return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
  };

  if (!isOpen) return null;

  return (
    <div className={cn(
      "absolute bottom-0 left-0 right-0 h-48 bg-[#0f172a] border-t border-[#2a3b4c] shadow-[0_-10px_40px_rgba(0,0,0,0.5)] z-50 flex flex-col animate-in slide-in-from-bottom-full duration-300 transition-all",
      className
    )}>
      {/* Header / Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#1e293b] border-b border-[#2a3b4c]">
        <div className="flex items-center gap-4">
          <span className="text-sm font-bold text-slate-200">
            时间轴
          </span>

          <div className="flex items-center gap-1 bg-black/30 rounded px-2 py-1 border border-slate-700">
            <Calendar size={12} className="text-slate-500" />
            <span className="text-xs text-slate-400 font-mono">
              2024-01-05
            </span>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-1 ml-4">
            <button className="p-1 hover:bg-slate-700 rounded text-slate-400">
              <SkipBack size={16} />
            </button>
            <button
              onClick={isPlaying ? onPause : onPlay}
              className={cn(
                "flex items-center gap-2 px-3 py-1 rounded text-xs font-bold transition-all",
                isPlaying
                  ? "bg-red-500/20 text-red-400 border border-red-500/50"
                  : "bg-cyan-500/20 text-cyan-400 border border-cyan-500/50",
              )}
            >
              {isPlaying ? (
                <Pause size={14} fill="currentColor" />
              ) : (
                <Play size={14} fill="currentColor" />
              )}
              {isPlaying ? "暂停" : "播放"}
            </button>
            <button className="p-1 hover:bg-slate-700 rounded text-slate-400">
              <SkipForward size={16} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="p-1 hover:bg-slate-700 rounded text-slate-400">
            <Maximize size={16} />
          </button>
          <button className="p-1 hover:bg-slate-700 rounded text-slate-400">
            <Settings size={16} />
          </button>
          <div className="w-px h-4 bg-slate-700 mx-2"></div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-red-900/50 hover:text-red-400 rounded text-slate-400 transition-colors"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Timeline Content */}
      <div className="flex-1 flex relative bg-[#0b1015] overflow-hidden select-none">
        {/* Left Sidebar (Labels) */}
        <div className="w-32 bg-[#0b1015] border-r border-slate-700/50 z-20 flex flex-col pt-8 gap-4 px-2 shrink-0">
          <div className="h-8 flex items-center justify-end text-xs text-cyan-400 font-mono">
            视频数据
          </div>
          <div className="h-8 flex items-center justify-end text-xs text-red-400 font-mono">
            系统报警
          </div>
        </div>

        {/* Right Track Area (Interactive) */}
        <div
          ref={timelineRef}
          className="flex-1 relative cursor-crosshair"
          onMouseDown={handleMouseDown}
        >
          {/* Grid Background */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(to right, #334155 1px, transparent 1px)",
              backgroundSize: "10% 100%",
            }}
          />

          {/* Time Ruler (Top) */}
          <div className="absolute top-0 left-0 right-0 h-8 border-b border-slate-700 flex justify-between px-2 text-[10px] text-slate-500 items-center font-mono select-none">
            {/* Generate 5 labels */}
            {[0, 0.25, 0.5, 0.75, 1].map((ratio) => (
                <span key={ratio}>{formatTime(startTime + duration * ratio)}</span>
            ))}
          </div>

          {/* Tracks Data */}
          <div className="absolute inset-0 top-8 flex flex-col gap-4">
            {/* Track 1: Camera Feed */}
            <div className="h-8 px-2 flex items-center w-full">
              <div className="w-full h-6 bg-slate-800/50 rounded relative overflow-hidden border border-slate-700/50">
                {parsedSteps.map((step, idx) => (
                    <div 
                        key={idx}
                        className="absolute top-1 bottom-1 w-1 bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)] rounded-full hover:bg-white transition-colors cursor-pointer group z-10"
                        style={{ left: `${step.percent}%`, transform: 'translateX(-50%)' }}
                    >
                        {/* Tooltip on hover */}
                        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 hidden group-hover:block bg-slate-900/90 text-cyan-200 text-[10px] px-2 py-1 rounded border border-cyan-500/30 whitespace-nowrap z-50">
                            <div className="font-bold">{step.time}</div>
                            <div>{step.name}</div>
                        </div>
                    </div>
                ))}
              </div>
            </div>

            {/* Track 2: Signal Data (Empty for now) */}
            <div className="h-8 px-2 flex items-center w-full">
              <div className="w-full h-6 bg-slate-800/50 rounded relative overflow-hidden border border-slate-700/50">
                {/* Placeholder empty track */}
              </div>
            </div>
          </div>

          {/* Playhead */}
          <div
            className="absolute top-0 bottom-0 w-px bg-white z-30 shadow-[0_0_10px_rgba(255,255,255,0.8)] pointer-events-none transition-none"
            style={{ left: `${progress}%` }}
          >
            <div className="absolute -top-0 -left-[4px] w-0 h-0 border-l-[4px] border-r-[4px] border-t-[6px] border-l-transparent border-r-transparent border-t-white"></div>

            {/* Tooltip on Playhead */}
            <div className="absolute top-10 left-2 bg-slate-900/90 backdrop-blur border border-slate-600 px-2 py-1 rounded text-[10px] text-white whitespace-nowrap z-40 shadow-lg">
              {formatTime(startTime + duration * (progress / 100))}
              <div className="text-cyan-400 font-bold">
                {steps[currentStepIndex]?.name || "Playback"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
