import React from 'react';
import { User, CreditCard, Smartphone, QrCode, AlertTriangle } from 'lucide-react';
import { cn } from '../../ui/utils';
import { ImageWithFallback } from '../../figma/ImageWithFallback';
import { PassengerTimeline } from '../../molecules/passenger/PassengerTimeline';

// Import assets using figma:asset
import faceCaptureImg from 'figma:asset/8ad9b3066930e1c97e81d41c3a7a3318f98617f7.png'; // Reusing existing asset
import faceDatabaseImg from 'figma:asset/0660979a96be9070c43173854ef9cba916851a16.png'; // Reusing existing asset

export const PassengerIdentityCard = () => {
  return (
    <div className="w-[320px] h-full bg-[#0f172a]/80 border-r border-slate-800 flex flex-col p-4 gap-6 overflow-hidden">
      
      {/* Top Section: Static Content */}
      <div className="shrink-0 flex flex-col gap-6">
        {/* 1. Avatar Comparison Zone */}
        <div className="flex gap-2 h-40">
          <div className="flex-1 flex flex-col gap-2">
              <div className="flex-1 relative rounded-lg overflow-hidden border border-slate-700 bg-slate-900 group">
                  <ImageWithFallback src={faceCaptureImg} alt="Capture" className="w-full h-full object-cover" />
                  <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-1 text-[10px] text-center text-slate-300">现场抓拍</div>
              </div>
          </div>
          
          {/* Similarity Score */}
          <div className="flex flex-col justify-center items-center gap-1">
              <div className="w-px h-full bg-gradient-to-b from-transparent via-slate-600 to-transparent" />
              <div className="bg-emerald-950 text-emerald-400 text-xs font-bold px-1.5 py-0.5 rounded border border-emerald-500/30">98%</div>
              <div className="w-px h-full bg-gradient-to-b from-transparent via-slate-600 to-transparent" />
          </div>

          <div className="flex-1 flex flex-col gap-2">
              <div className="flex-1 relative rounded-lg overflow-hidden border border-cyan-900/50 bg-slate-900 shadow-[0_0_10px_rgba(8,145,178,0.2)]">
                  <ImageWithFallback src={faceDatabaseImg} alt="Database" className="w-full h-full object-cover" />
                  <div className="absolute bottom-0 left-0 right-0 bg-cyan-950/80 p-1 text-[10px] text-center text-cyan-300 border-t border-cyan-800">底库照片</div>
              </div>
          </div>
        </div>

        {/* 2. Identity Details */}
        <div className="space-y-4">
          <div>
              <h2 className="text-2xl font-bold text-white tracking-tight flex items-center justify-between">
                  王*亮
                  <span className="text-sm font-normal text-slate-400 bg-slate-800 px-2 py-0.5 rounded">330621********4512</span>
              </h2>
              <p className="text-xs text-slate-500 mt-1 flex items-center gap-2">
                  <span className="flex items-center gap-1"><User size={12}/> 男 · 35岁</span>
                  <span className="w-1 h-1 bg-slate-700 rounded-full" />
                  <span>户籍地: 浙江绍兴</span>
              </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-900/50 border border-slate-800 p-2.5 rounded hover:border-slate-600 transition-colors cursor-pointer">
                  <div className="text-[10px] text-slate-500 uppercase flex items-center gap-1 mb-1">
                      <CreditCard size={10} /> 常用票卡
                  </div>
                  <div className="text-sm font-mono text-slate-200">6228 **** 9912</div>
              </div>
              <div className="bg-slate-900/50 border border-slate-800 p-2.5 rounded hover:border-slate-600 transition-colors cursor-pointer">
                  <div className="text-[10px] text-slate-500 uppercase flex items-center gap-1 mb-1">
                      <Smartphone size={10} /> 注册手机
                  </div>
                  <div className="text-sm font-mono text-slate-200">138 **** 5678</div>
              </div>
               <div className="bg-slate-900/50 border border-slate-800 p-2.5 rounded hover:border-slate-600 transition-colors cursor-pointer col-span-2">
                  <div className="text-[10px] text-slate-500 uppercase flex items-center gap-1 mb-1">
                      <QrCode size={10} /> 实名关联账户
                  </div>
                  <div className="flex items-center gap-3">
                       <span className="text-xs text-blue-400 bg-blue-950/30 px-2 py-0.5 rounded border border-blue-500/20">支付宝 (实名)</span>
                       <span className="text-xs text-green-400 bg-green-950/30 px-2 py-0.5 rounded border border-green-500/20">微信 (实名)</span>
                  </div>
              </div>
          </div>
        </div>

        {/* 3. Risk Tags */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <AlertTriangle size={12} className="text-amber-500"/> 风险标签
          </h3>
          <div className="flex flex-wrap gap-2">
              {['深夜出行', '一人多卡'].map((tag, i) => (
                  <span 
                      key={i}
                      className={cn(
                          "px-2.5 py-1 rounded text-xs font-medium border cursor-pointer transition-all hover:scale-105 select-none",
                          tag === '一人多卡' ? "bg-amber-950/40 border-amber-500/40 text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.2)]" :
                          "bg-slate-800 border-slate-700 text-slate-400"
                      )}
                  >
                      #{tag}
                  </span>
              ))}
          </div>
        </div>
      </div>

      {/* 4. Travel Trajectory Timeline (Moved from Center Panel) - Fills remaining space */}
      <PassengerTimeline />

    </div>
  );
};
