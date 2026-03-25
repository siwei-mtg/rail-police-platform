import React, { useState, useMemo } from 'react';
import { LeafletMetroMap } from '../organisms/LeafletMetroMap';
import { TrafficMapGL, TrafficMapFilter, AccidentPoint } from '../organisms/TrafficMapGL'; 
import { AmbientGlow } from '../atoms/AmbientGlow';
import { AccidentDetailDialog } from '../organisms/AccidentDetailDialog';
import { AnomalySummaryPanel } from '../organisms/AnomalySummaryPanel';
import { Anomaly } from '../molecules/AnomalyListItem';
import { Siren, Shield, MapPin, Sparkles, Video, Radar, Archive, MessageSquare, FileText, BrainCircuit } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { cn } from '../ui/utils';
import { AgentInteractionPanel } from '../organisms/AgentInteractionPanel';

import { RightDetailPanel, DetailContent } from '../organisms/RightDetailPanel';
import { TimelinePanel } from '../organisms/TimelinePanel';
import { DeploymentGantt } from '../molecules/DeploymentGantt';
import { ObjectProfilePanel, ObjectProfileData } from '../organisms/ObjectProfilePanel';
import { DisposalAppWindow } from '../organisms/DisposalAppWindow';
import { MetroStationFeature } from '../atoms/MetroStationMarker';
import { PoliceUnitsPanel } from '../organisms/PoliceUnitsPanel';
import { EventSurveillancePanel } from '../organisms/EventSurveillancePanel';
import { SmartSearchModal } from '../organisms/SmartSearchModal';
import { PersonSearchConfigModal, SearchConfig } from '../molecules/PersonSearchConfigModal';
import { PoliceUnit } from '../molecules/PoliceUnitCard';
import { SurveillanceFeedProps } from '../molecules/SurveillanceFeedItem';
import { DataCollectionModal, DEFAULT_COLLECTION_STEPS } from '../organisms/DataCollectionModal';
import { CommandDispatchModal } from '../organisms/CommandDispatchModal';
import { CollectionStep } from '../molecules/DataCollectionProgress';
import { PoliceRecalculationDialog } from '../molecules/PoliceRecalculationDialog';
import aiMatchImg from 'figma:asset/49e3783ec0acea5287d792546743c52c0d5df16f.png';
import personSearchImg1 from 'figma:asset/3e3ab414207a9c23d31a8be878d2eecaa5ef951c.png';
import personSearchImg2 from 'figma:asset/b1d71b61ae4a4c0f5d5c7535001ae396cee8eb12.png';
import personSearchImg3 from 'figma:asset/0660979a96be9070c43173854ef9cba916851a16.png';
import personSearchImg4 from 'figma:asset/8943c7f546e5ab868a398212871571e4313013ea.png';
import personSearchImg5 from 'figma:asset/8fff58432020363405388d273f3eb3177044fe1c.png';
import imgSearchRes1 from 'figma:asset/8ad9b3066930e1c97e81d41c3a7a3318f98617f7.png';
import imgSearchRes2 from 'figma:asset/3e3ab414207a9c23d31a8be878d2eecaa5ef951c.png';
import imgSearchRes3 from 'figma:asset/b1d71b61ae4a4c0f5d5c7535001ae396cee8eb12.png';

const EVENT_CAMERAS: SurveillanceFeedProps[] = [
  { id: 'EV-CAM-01', location: '城市广场站 A口 进站闸机', status: 'normal', url: 'https://images.unsplash.com/photo-1569784210445-990e7e44ccfe?auto=format&fit=crop&q=80&w=400&h=225' },
  { id: 'EV-CAM-02', location: '城市广场站 站厅中央 监控', status: 'warning', url: 'https://images.unsplash.com/photo-1759931860668-614644e5818e?auto=format&fit=crop&q=80&w=400&h=225' },
  { id: 'EV-CAM-03', location: '城市广场站 B口 扶梯', status: 'normal', url: 'https://images.unsplash.com/photo-1611349105910-acdce7776996?auto=format&fit=crop&q=80&w=400&h=225' },
  { id: 'EV-CAM-04', location: '城市广场站 站台 东侧', status: 'normal', url: 'https://images.unsplash.com/photo-1767784732923-d70793e6e385?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdWJ3YXklMjBzdGF0aW9uJTIwcGxhdGZvcm0lMjBzdXJ2ZWlsbGFuY2V8ZW58MXx8fHwxNzY5MTU1NzkyfDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 'EV-CAM-05', location: '城市广场站 D口 通道', status: 'normal', url: 'https://images.unsplash.com/photo-1693410218147-67bcc4653e51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRybyUyMHN0YXRpb24lMjBjb3JyaWRvciUyMHVuZGVyZ3JvdW5kfGVufDF8fHx8MTc2OTE1NTc5M3ww&ixlib=rb-4.1.0&q=80&w=1080' },
];

const NETWORK_WIDE_CAMERAS: SurveillanceFeedProps[] = [
  { id: 'NET-01', location: '镜湖中心站 换乘通道', status: 'normal', url: 'https://images.unsplash.com/photo-1711831061176-7671774a86c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmRlcmdyb3VuZCUyMHN0YXRpb24lMjBjb3JyaWRvciUyMGNjdHZ8ZW58MXx8fHwxNzY5Mzk5NzYzfDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 'NET-02', location: '柯桥客运中心 站台', status: 'normal', url: 'https://images.unsplash.com/photo-1641294674810-924caad90675?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRybyUyMHN0YXRpb24lMjBwbGF0Zm9ybSUyMGNyb3dkJTIwc2VjdXJpdHklMjBjYW1lcmF8ZW58MXx8fHwxNzY5Mzk5NzYzfDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 'NET-03', location: '瓜渚湖站 安检口', status: 'normal', url: 'https://images.unsplash.com/photo-1760000843600-a8e0f5257166?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdWJ3YXklMjB0dXJuc3RpbGUlMjB0aWNrZXQlMjBnYXRlJTIwYnVzeXxlbnwxfHx8fDE3NjkzOTk3NjN8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 'NET-04', location: '鲁迅故里站 A口', status: 'normal', url: 'https://images.unsplash.com/photo-1704553773613-32b1d920d533?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdWJ3YXklMjBzdGF0aW9uJTIwY2N0diUyMHZpZXclMjBibHVyfGVufDF8fHx8MTc2OTM5OTc2M3ww&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 'NET-05', location: '黄酒小镇站 扶梯', status: 'normal', url: 'https://images.unsplash.com/photo-1700126658560-948a8146d4f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdWJ3YXklMjBlc2NhbGF0b3IlMjBzdXJ2ZWlsbGFuY2UlMjBhbmdsZXxlbnwxfHx8fDE3NjkzOTk3NjN8MA&ixlib=rb-4.1.0&q=80&w=1080' },
];

const SEARCH_RESULT_FEEDS: SurveillanceFeedProps[] = [
  {
    id: 'SR-01',
    location: '汉中路站 站台 上行6',
    status: 'ai-match',
    url: imgSearchRes1,
    matchText: 'ReID特征: 相似度 98%',
    matchType: 'image-feature'
  },
  {
    id: 'SR-02',
    location: '旅游咨询平台 闸机出口',
    status: 'ai-match',
    url: imgSearchRes2,
    matchText: 'ReID特征: 相似度 96%',
    matchType: 'image-feature'
  },
  {
    id: 'SR-03',
    location: '城市广场站 站厅 东侧',
    status: 'ai-match',
    url: imgSearchRes3,
    matchText: 'ReID特征: 相似度 94%',
    matchType: 'image-feature'
  }
];

const TEXT_SEARCH_RESULTS: SurveillanceFeedProps[] = [
  {
    id: 'SR-03',
    location: '城市广场站 进站闸机',
    status: 'ai-match',
    url: personSearchImg3,
    matchText: '城市广场站 A口 | 16:42 | 蓝外套/6岁/黄包',
    matchType: 'semantic'
  },
  {
    id: 'SR-04',
    location: '城市广场站 站厅',
    status: 'ai-match',
    url: personSearchImg4,
    matchText: '城市广场站 A口 | 16:42 | 蓝外套/6岁/黄包',
    matchType: 'semantic'
  },
  {
    id: 'SR-05',
    location: '城市广场站 安检口',
    status: 'ai-match',
    url: personSearchImg5,
    matchText: '城市广场站 A口 | 16:42 | 蓝外套/6岁/黄包',
    matchType: 'semantic'
  }
];

const SECONDARY_LOCATION_CAMERAS: SurveillanceFeedProps[] = [
  { id: 'FL-CAM-01', location: '凤林站 站厅 东侧', status: 'warning', url: 'https://images.unsplash.com/photo-1763036731348-5336dfe28b43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdWJ3YXklMjBzdGF0aW9uJTIwc3VydmVpbGxhbmNlJTIwY2N0dnxlbnwxfHx8fDE3Njk0Mjc2NDB8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 'FL-CAM-02', location: '凤林站 A口 楼梯', status: 'normal', url: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=400&h=225' },
  { id: 'FL-CAM-03', location: '凤林站 站台 扶梯', status: 'normal', url: 'https://images.unsplash.com/photo-1555952517-2e8e729e0b44?auto=format&fit=crop&q=80&w=400&h=225' },
  { id: 'FL-CAM-04', location: '凤林站 站台 西侧', status: 'normal', url: 'https://images.unsplash.com/photo-1761477103344-3ef087b49dcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdWJ3YXklMjBzdGF0aW9uJTIwcGxhdGZvcm0lMjBjYW1lcmF8ZW58MXx8fHwxNzY5NDI3NjUwfDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 'FL-CAM-05', location: '凤林站 D口 通道', status: 'normal', url: 'https://images.unsplash.com/photo-1673774161922-667ceb138db2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdWJ3YXklMjBzdGF0aW9uJTIwZXhpdCUyMHN0YWlycyUyMGNjdHZ8ZW58MXx8fHwxNzY5NDI3NjU1fDA&ixlib=rb-4.1.0&q=80&w=1080' },
];
import suspectImage from 'figma:asset/f2292114259e8cdf8ba45020c0e599f50ae3e8b4.png';
import cbrImage from 'figma:asset/1f3402597baf1564c2e13fdc8e0b2f2c7af88d10.png';
import cam08Image from 'figma:asset/709d33b6ac94924adc58da70368d4a8a3ac1dbcf.png';
import trainCamImage from 'figma:asset/4fe1abbec76846cf8bcfa0457ebf25f40302d86a.png';
import vcam03Image from 'figma:asset/065f78eade4c22a9ba6bdb830307e6fc729c5c2f.png';
import vcam01Image from 'figma:asset/267c95c3e9bdf4e4c67c292c133700ed8b28bbe1.png';

// New Emergency Anomaly (Will appear after 5 seconds)
const EMERGENCY_ANOMALY: Anomaly = {
  id: "CRIT-240105-06",
  title: "人员走失警情",
  time: "2分钟前",
  level: "critical",
  location: [30.0067083, 120.577122], // City Square Station
  source: "市局110接警平台",
  description: `${new Date(Date.now() - 120000).toLocaleTimeString('zh-CN', { hour12: false, hour: '2-digit', minute: '2-digit' })}，市局110接警平台接到报警人王女士（138****5678）求助，称其在轨道交通1号线城市广场站站厅内与其6岁幼子走失。请求民警协助寻找。`,
  responsePlans: [
      "《轨道交通走失人员应急处置预案 (Missing Person SOP)》",
      "《车站多方联动寻人机制》",
      "《站内视频闭环追踪作业程序》"
  ],
  intelligence: [
      "报警人：王女士，联系电话：138****5678，现位于城市广场站警务室。",
      "失踪目标：男童，6岁，约1.1米，蓝色羽绒服，黄色卡通包。"
  ]
};

// Mock Data for Anomalies (Shaoxing Metro Police Scenarios)
const MOCK_ANOMALIES: Anomaly[] = [
  {
    id: "WARN-240105-01",
    title: "重点人员预警",
    time: "15分钟前",
    level: "high",
    location: [30.0526177, 120.5725024], // Meishan Square Station
    source: "人脸识别系统 V4.2",
    description: "人脸识别系统在梅山广场站检测到在逃人员（张某，涉嫌盗窃），相似度 92%。该人员此时身穿黑色夹克，背灰色双肩包，正往进站闸机方向移动。",
    responsePlans: [
        "《重点人员查控标准作业程序 SOP-03》",
        "《车站封闭与布控预案》"
    ],
    intelligence: [
        "历史轨迹：该人员曾于 2023-11-20 在杭州东站出现。",
        "关联案件：330602... (盗窃案)"
    ],
    images: [suspectImage]
  },
  {
    id: "CRIT-240105-02",
    title: "站台异常聚集",
    time: "12分钟前",
    level: "high",
    location: [30.0067083, 120.577122], // City Square
    source: "客流密度分析算法",
    description: "城市广场站站台区域客流密度突增超过 4人/m² (阈值 95%)。现场视频显示大量乘客滞留，存在踩踏风险。建议立即启动一级限流措施。",
    responsePlans: [
        "《大客流应急疏散预案 (Level 1)》",
        "《站点限流与熔断机制》"
    ],
    intelligence: [
        "周边活动：今日城市广场有大型元宵灯会活动，预计持续至22:00。",
        "天气影响：中雨，大量地面人群涌入地铁避雨。"
    ],
    images: ["https://images.unsplash.com/photo-1517059772886-f43501336e19?auto=format&fit=crop&q=80&w=400&h=225"]
  },

  {
    id: "POL-240105-05",
    title: "治安纠纷警情",
    time: "45分���前",
    level: "medium",
    location: [30.0841626, 120.4851138], // China Textile City
    source: "一键报警柱 #04",
    description: "中国轻纺城站安检处发生乘客与安检员纠纷，一名男性乘客拒绝开包检查并辱骂工作人员，可能升级为肢体冲突。安检人员请求警力支援。",
    responsePlans: [
        "《车站治安事件处置规范》",
        "《安检冲突调解指引》"
    ],
    intelligence: [
        "当事人信息：未实名。",
        "现场警力：最近巡逻组 (PTU-02) 距离 300米。"
    ]
  },
  {
    id: "MAINT-240105-04",
    title: "消防传感异常",
    time: "2小时前",
    level: "low",
    location: [30.1467655, 120.3606203], // Yangxunqiao
    source: "FAS 系统接口",
    description: "杨汛桥站弱电井机房烟感探测器 (ID: SD-202) 数值间歇性波动，初步判断为设备误报或灰尘干扰，需维保人员现场核实。",
    responsePlans: [
        "《消防设备故障排查手册》"
    ],
    intelligence: [
        "维保记录：该探测器上次清洁时间为 6个月前。"
    ]
  }
];

// Mock Data for Police Stations
const MOCK_POLICE_STATIONS = [
  {
    id: "PS-05",
    name: "黄酒小镇站派出所",
    location: [30.0618, 120.5365] as [number, number],
    type: "police_station"
  },
  {
    id: "PS-06",
    name: "绍兴北站派出所",
    location: [30.1020, 120.5330] as [number, number],
    type: "police_station"
  }
];

// --- Helper: Calculate distance in meters between two coordinates ---
const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
  const R = 6371e3; // Earth radius in meters
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lng2 - lng1) * Math.PI) / 180;

  const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
            Math.cos(φ1) * Math.cos(φ2) *
            Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Math.round(R * c);
};

// Mock Police Units Data (Spread across the Shaoxing Metro Line 1 network)
const MOCK_POLICE_UNITS: PoliceUnit[] = [
  {
    id: "OFFICER-01",
    name: "站区处突组-01",
    type: "patrol",
    status: "available",
    distance: 0, 
    location: "城市广场站",
    lat: 30.0068,
    lng: 120.5772,
    leaderName: "张建国",
    leaderType: "officer",
    leaderAvatar: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=crop&q=80&w=100&h=100"
  },
  {
    id: "SEC-01",
    name: "安保组-08",
    type: "security",
    status: "available",
    distance: 0,
    location: "城市广场站D口",
    lat: 30.0075,
    lng: 120.5785,
    leaderName: "刘师傅",
    leaderType: "security",
    leaderAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100&h=100"
  },
  {
    id: "PTU-01",
    name: "巡逻组-01",
    type: "patrol",
    status: "available",
    distance: 0, 
    location: "梅山广场站",
    lat: 30.0520,
    lng: 120.5720,
    leaderName: "赵志刚",
    leaderType: "officer",
    leaderAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100&h=100"
  },
  {
    id: "PTU-03",
    name: "巡逻组-03",
    type: "patrol",
    status: "available",
    distance: 0,
    location: "凤林站",
    lat: 30.0350,
    lng: 120.5750,
    leaderName: "张小强",
    leaderType: "assistant",
    leaderAvatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=100&h=100"
  },
  {
    id: "PTU-02",
    name: "巡逻组-02",
    type: "patrol",
    status: "available",
    distance: 0,
    location: "中国轻纺城站",
    lat: 30.0840,
    lng: 120.4850,
    leaderName: "李明德",
    leaderType: "officer",
    leaderAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100"
  },
  {
    id: "PS-06-UNIT",
    name: "绍兴北站派出所",
    type: "station",
    status: "available",
    distance: 0,
    location: "绍兴北站",
    lat: 30.1020,
    lng: 120.5330,
    leaderName: "王援朝",
    leaderType: "officer",
    leaderAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100&h=100"
  },
  {
    id: "DET-01",
    name: "刑侦组-03",
    type: "detective",
    status: "busy",
    distance: 0,
    location: "鲁迅故里站",
    lat: 29.9980,
    lng: 120.5850,
    leaderName: "陈破案",
    leaderType: "officer",
    leaderAvatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100&h=100"
  },
  {
    id: "SWAT-01",
    name: "特警组-Alpha",
    type: "swat",
    status: "responding",
    distance: 0,
    location: "市公安局基地",
    lat: 30.0150,
    lng: 120.5900,
    leaderName: "铁军",
    leaderType: "officer",
    leaderAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100&h=100"
  },
  {
    id: "PTU-04",
    name: "巡逻组-04",
    type: "patrol",
    status: "available",
    distance: 0,
    location: "杨汛桥站",
    lat: 30.1460,
    lng: 120.3600,
    leaderName: "林动",
    leaderType: "assistant",
    leaderAvatar: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=crop&q=80&w=100&h=100"
  }
];

const parseTimeMinutes = (timeStr: string) => {
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + minutes;
};

// Trajectory Definition (Enhanced for Playback Demo)
const TRAJECTORY_STEPS = [
  { 
      name: '梅山广场 (进站)', 
      id: 'Meishan Square Entry', 
      location: [30.0526177, 120.5725024] as [number, number], 
      time: "14:05",
      image: cbrImage,
      popupTitle: "CBR-024 抓拍",
      popupContent: "发现嫌疑人进站，穿着黑色夹克�����背灰色双肩包。"
  },
  { 
      name: '梅山广场 (站台)', 
      id: 'Meishan Square Platform', 
      location: [30.0526177, 120.5725024] as [number, number], 
      time: "14:06",
      image: cam08Image,
      popupTitle: "CAM-08 抓拍",
      popupContent: "嫌疑人在站台徘徊，等待往姑娘桥方向列车。"
  },
  { 
      name: '奥体中心', 
      id: 'Olympic Sports Center', 
      location: [30.0588702, 120.5658677] as [number, number], 
      time: "14:07",
      image: vcam03Image,
      popupTitle: "VCAM-03 车厢监控",
      popupContent: "嫌疑人进入04车厢，坐在左侧靠窗位置。"
  },
  { 
      name: '张墅 (途经)', 
      id: 'Zhangshu', 
      location: [30.0554338, 120.5496331] as [number, number], 
      time: "14:08",
      image: trainCamImage,
      popupTitle: "VCAM-09 车厢监控",
      popupContent: "嫌疑人依然在座，低头操作手机 (奥体-张墅区间)。"
  },
  {
      name: '列车行驶中 (区间)',
      id: 'En Route - Zhangshu to Huangjiu',
      location: [30.0604, 120.5421] as [number, number],
      time: "14:09",
      image: vcam01Image,
      popupTitle: "VCAM-01 车厢监控",
      popupContent: "嫌疑人更换座位 (��墅-黄酒小镇区间)。"
  },
  {
      name: '列车行驶中 (接近)',
      id: 'En Route - Huangjiu to Shaoxing',
      location: [30.065365, 120.534572] as [number, number],
      time: "14:10",
      image: vcam03Image,
      popupTitle: "VCAM-03 车厢监控",
      popupContent: "嫌疑人起身准备下车，神色紧张。"
  }
];

export const TacticWindow = () => {
  const [mapFilter, setMapFilter] = useState<TrafficMapFilter | null>(null);
  const [selectedAccident, setSelectedAccident] = useState<AccidentPoint | null>(null);
  const [useLeaflet, setUseLeaflet] = useState(true); 
  
  // Anomaly State
  const [selectedAnomalyId, setSelectedAnomalyId] = useState<string | null>(null);
  
  // Right Panel State
  const [rightPanelContent, setRightPanelContent] = useState<DetailContent | null>(null);
  const [ganttSchemeId, setGanttSchemeId] = useState<string | null>(null);
  
  // Object Profile State
  const [selectedObjectData, setSelectedObjectData] = useState<ObjectProfileData | null>(null);

  // Heatmap State
  const [heatmapData, setHeatmapData] = useState<Array<{ stationName: string; count: number }> | undefined>(undefined);

  // Timeline State
  const [isTimelineOpen, setIsTimelineOpen] = useState(false);
  const [timelinePlaying, setTimelinePlaying] = useState(false);
  const [timelineStepIndex, setTimelineStepIndex] = useState(0);
  const [timelineProgress, setTimelineProgress] = useState(0);

  // Disposal App State
  const [isDisposalAppOpen, setIsDisposalAppOpen] = useState(false);

  // Police Units Panel Visibility
  const [isPolicePanelVisible, setIsPolicePanelVisible] = useState(true);
  const [isSurveillancePanelVisible, setIsSurveillancePanelVisible] = useState(true);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isPersonSearchModalOpen, setIsPersonSearchModalOpen] = useState(false);
  const [isPersonSearchActive, setIsPersonSearchActive] = useState(false);
  const [activeSearchQuery, setActiveSearchQuery] = useState<string | null>(null);
  const [isSearchingInPanel, setIsSearchingInPanel] = useState(false);
  const [isDispatchModalOpen, setIsDispatchModalOpen] = useState(false);
  const [selectedUnitForDispatch, setSelectedUnitForDispatch] = useState<PoliceUnit | null>(null);
  const [highlightedPoliceUnitId, setHighlightedPoliceUnitId] = useState<string | null>(null);
  const [activeDispatchUnitId, setActiveDispatchUnitId] = useState<string | null>(null);
  const [activeDispatchDestination, setActiveDispatchDestination] = useState<[number, number] | null>(null);
  const [dispatchProgress, setDispatchProgress] = useState<number>(0); // 0 to 1
  const [isUnitArrived, setIsUnitArrived] = useState(false);
  const [policeUnitsState, setPoliceUnitsState] = useState<PoliceUnit[]>(MOCK_POLICE_UNITS);
  
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isAnomalyUpdating, setIsAnomalyUpdating] = useState(false);
  const [isTagsUpdating, setIsTagsUpdating] = useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [anomalyDisplayState, setAnomalyDisplayState] = useState<'empty' | 'calculating' | 'content'>('content');
  const [isAgentPanelOpen, setIsAgentPanelOpen] = useState(false);
  const [agentInitialQuery, setAgentInitialQuery] = useState<string | null>(null);
  const [extractedTags, setExtractedTags] = useState<{label: string, value: string}[] | undefined>(undefined);
  const [dynamicIntelligence, setDynamicIntelligence] = useState<string[] | undefined>(undefined);
  const [isEventSurveillanceLocked, setIsEventSurveillanceLocked] = useState(false);
  const [isPoliceRetrievalComplete, setIsPoliceRetrievalComplete] = useState(false);
  const [currentAgentStep, setCurrentAgentStep] = useState<number>(0);

  // Emergency Alert State (alert appears in list after 5s delay, no popup)
  const [emergencyAlertConfirmed, setEmergencyAlertConfirmed] = useState(false);
  const [emergencyProcessed, setEmergencyProcessed] = useState(false);

  // New item emphasis state — tracks which anomaly IDs are "newly appeared"
  const [newItemIds, setNewItemIds] = useState<Set<string>>(new Set());

  // Data Collection State
  const [isCollectingData, setIsCollectingData] = useState(false);
  const [collectionSteps, setCollectionSteps] = useState<CollectionStep[]>(DEFAULT_COLLECTION_STEPS);
  const [currentCollectionStep, setCurrentCollectionStep] = useState(0);
  const [pendingAnomalyId, setPendingAnomalyId] = useState<string | null>(null);

  // Secondary Confirmation State
  const [secondaryConfirmationLocation, setSecondaryConfirmationLocation] = useState<[number, number] | null>(null);
  
  // Police Recalculation State
  const [isRecalculateDialogOpen, setIsRecalculateDialogOpen] = useState(false);
  const [activeCalculationCenter, setActiveCalculationCenter] = useState<[number, number] | null>(null);
  const [recenterTrigger, setRecenterTrigger] = useState(0);
  const [isSecondarySurveillanceActive, setIsSecondarySurveillanceActive] = useState(false);
  
  // Result Confirmation State
  // const [isResultDialogOpen, setIsResultDialogOpen] = useState(false);
  // const [resultTime, setResultTime] = useState("");
  // const [archivedAnomalyIds, setArchivedAnomalyIds] = useState<string[]>([]);

  // Emergency anomaly appears in the list after 5 seconds (no popup)
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setEmergencyAlertConfirmed(true);
      // Mark the emergency anomaly as "new" for the 2-second emphasis effect
      setNewItemIds(new Set([EMERGENCY_ANOMALY.id]));
      toast.error("新警情接入", {
        description: "人员走失警情已推送至案事件汇总列表",
        className: "bg-red-950 border border-red-500 text-red-100",
        icon: <Siren className="text-red-400" />,
        duration: 4000
      });
      // Clear emphasis after 2 seconds
      setTimeout(() => setNewItemIds(new Set()), 2000);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  // Data Collection Process - Auto-progress through steps
  React.useEffect(() => {
    if (!isCollectingData) return;

    const timer = setTimeout(() => {
      setCurrentCollectionStep((prev) => {
        const nextStep = prev + 1;
        
        // Update step status
        setCollectionSteps((steps) => 
          steps.map((step, idx) => {
            if (idx < nextStep) return { ...step, status: 'complete' };
            if (idx === nextStep) return { ...step, status: 'loading' };
            return { ...step, status: 'pending' };
          })
        );

        // Collection complete
        if (nextStep >= DEFAULT_COLLECTION_STEPS.length) {
          setTimeout(() => {
            setIsCollectingData(false);
            setSelectedAnomalyId(pendingAnomalyId); // Show detail panel
            setAnomalyDisplayState('empty'); // Start empty waiting for agent
            setIsAgentPanelOpen(true); // 采集完成后自动开启智能体
            setAgentInitialQuery("启动案事件智能处理模式"); // 进度条结束后开始交互
            setIsPolicePanelVisible(true); // Ensure panel is visible for new selection
            setIsSurveillancePanelVisible(true); // Ensure panel is visible for new selection
            
            // Initialize dynamic intelligence for emergency anomaly
            if (pendingAnomalyId === EMERGENCY_ANOMALY.id) {
              setDynamicIntelligence(EMERGENCY_ANOMALY.intelligence);
            }
            
            setPendingAnomalyId(null);
            
            // Reset for next use
            setCollectionSteps(DEFAULT_COLLECTION_STEPS);
            setCurrentCollectionStep(0);
          }, 500);
        }

        return nextStep;
      });
    }, 800); // Each step takes 800ms

    return () => clearTimeout(timer);
  }, [isCollectingData, currentCollectionStep, pendingAnomalyId]);

  // handleEmergencyConfirm removed - flow now triggered by list item click

  // Parse relative time string (e.g. "2分钟前", "2小时前") to minutes-ago number
  const parseRelativeTime = (timeStr: string): number => {
    const hourMatch = timeStr.match(/(\d+)\s*小时/);
    const minMatch = timeStr.match(/(\d+)\s*分钟/);
    let minutes = 0;
    if (hourMatch) minutes += parseInt(hourMatch[1], 10) * 60;
    if (minMatch) minutes += parseInt(minMatch[1], 10);
    if (!hourMatch && !minMatch) return 9999;
    return minutes;
  };

  // Sort anomalies by time (most recent first: smaller minutesAgo = more recent = higher)
  const sortedAnomalies = useMemo(() => {
    // Construct dynamic Emergency Anomaly
    const dynamicEmergency = {
      ...EMERGENCY_ANOMALY,
      description: anomalyDisplayState === 'empty' ? "" : (
        showFullDescription 
          ? `${new Date(Date.now() - 120000).toLocaleTimeString('zh-CN', { hour12: false, hour: '2-digit', minute: '2-digit' })}，市局110接警平台接到报警人王女士（138****5678）求助，称其在轨道交通1号线城市广场站站厅内与其6岁幼子走��。报警人自述：孩子身高约1.1米，上身穿蓝色羽绒服，下身穿深色长裤，背黄色卡通背包。请求民警协助寻找。`
          : EMERGENCY_ANOMALY.description
      ),
      isUpdating: anomalyDisplayState === 'calculating' || isAnomalyUpdating
    };

    const allAnomalies = emergencyAlertConfirmed 
      ? [dynamicEmergency, ...MOCK_ANOMALIES]
      : MOCK_ANOMALIES;
    
    return [...allAnomalies].sort((a, b) => 
      parseRelativeTime(a.time) - parseRelativeTime(b.time)
    );
  }, [emergencyAlertConfirmed, showFullDescription, isAnomalyUpdating, anomalyDisplayState]);

  // We need a separate state for "fully removed"
  // const [removedAnomalyIds, setRemovedAnomalyIds] = useState<string[]>([]);
  
  const finalAnomalies = useMemo(() => {
      return sortedAnomalies;
  }, [sortedAnomalies]);

  // Playback Loop
  React.useEffect(() => {
    let interval: any;
    if (timelinePlaying) {
      interval = setInterval(() => {
        setTimelineProgress(prev => {
           if (prev >= 100) {
              setTimelinePlaying(false);
              return 100;
           }
           return prev + 0.45; // Accelerated 1.5x
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [timelinePlaying]);

  // Sync step
  React.useEffect(() => {
      if (TRAJECTORY_STEPS.length === 0) return;

      const startMins = parseTimeMinutes(TRAJECTORY_STEPS[0].time);
      const endMins = parseTimeMinutes(TRAJECTORY_STEPS[TRAJECTORY_STEPS.length - 1].time);
      const totalMins = Math.max(1, endMins - startMins);
      
      const currentMins = startMins + (timelineProgress / 100) * totalMins;
      
      // Find the latest step that is before or equal to currentMins
      let newIndex = 0;
      for (let i = 0; i < TRAJECTORY_STEPS.length; i++) {
          const stepTime = parseTimeMinutes(TRAJECTORY_STEPS[i].time);
          if (currentMins >= stepTime) {
              newIndex = i;
          } else {
              break; 
          }
      }

      if (newIndex !== timelineStepIndex) {
         setTimelineStepIndex(newIndex);
      }
  }, [timelineProgress, timelineStepIndex]);

  const playbackLocation = useMemo(() => {
      if (!isTimelineOpen) return null;
      // Interpolation could go here, but for now we stick to the step location which matches the popup requirement
      return TRAJECTORY_STEPS[timelineStepIndex].location;
  }, [isTimelineOpen, timelineStepIndex]);

  const playbackPopup = useMemo(() => {
      if (!isTimelineOpen) return null;
      const step = TRAJECTORY_STEPS[timelineStepIndex];
      return {
          location: step.location,
          title: step.popupTitle || step.name,
          image: step.image,
          content: step.popupContent
      };
  }, [isTimelineOpen, timelineStepIndex]);

  const handleAutoDispatch = () => {
    if (dynamicPoliceUnits.length > 0) {
       // dynamicPoliceUnits is already sorted by distance in the useMemo
       const nearestUnit = dynamicPoliceUnits[0];
       
       setSelectedUnitForDispatch(nearestUnit);
       setHighlightedPoliceUnitId(nearestUnit.id);
       // setIsDispatchModalOpen(true); // Removed: Displayed as inline card in Agent Panel
       
       toast.info(`已自动定位最近警力: ${nearestUnit.name}`, {
         description: `距离 ${nearestUnit.distance}m，正在调取指派界面...`,
         icon: <Shield className="text-cyan-400" />
       });
    }
  };

  const handleStationSelect = (station: MetroStationFeature | null) => {
     if (!station) {
         setSelectedObjectData(null);
         return;
     }

     // Mock Object Data based on station
     const mockData: ObjectProfileData = {
         id: `ST-${Math.floor(Math.random() * 1000)}`,
         name: station.properties.name,
         category: "轨道交通枢纽",
         address: `绍兴市越城区 ${station.properties.name} 地下二层站台`,
         status: "运营中",
         personnelStats: "24 站务, 6 安保, 2 警务",
         overviewImage: "https://images.unsplash.com/photo-1617502026859-99e52504b89b?auto=format&fit=crop&q=80&w=800&h=450", // Metro station generic
         personnel: [
             { id: "P1", name: "王建国", role: "值班站长", type: "essential", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100&h=100" },
             { id: "P2", name: "李晓明", role: "客运值班员", type: "essential", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100&h=100" },
             { id: "P3", name: "张伟", role: "驻站民警", type: "security", avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&q=80&w=100&h=100" },
             { id: "P4", name: "陈刚", role: "安检队长", type: "security", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=100&h=100" },
             { id: "P5", name: "刘芳", role: "票务员", type: "non-essential", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100&h=100" },
             { id: "P6", name: "赵强", role: "设施维保", type: "non-essential", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100&h=100" },
         ],
         cameras: [
             { id: "CAM-01-ENT", location: "A口 进站安检", status: "online", thumbnail: "https://images.unsplash.com/photo-1557862921-37829c790f19?auto=format&fit=crop&q=80&w=300&h=200" },
             { id: "CAM-02-PLT", location: "站台 西侧", status: "online", thumbnail: "https://images.unsplash.com/photo-1566378246598-5b11a0d486cc?auto=format&fit=crop&q=80&w=300&h=200" },
             { id: "CAM-03-GATE", location: "闸机口", status: "offline", thumbnail: "https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?auto=format&fit=crop&q=80&w=300&h=200" },
         ]
     };

     setSelectedObjectData(mockData);
  };

  const handleDetailItemClick = (type: 'plan' | 'intelligence' | 'camera' | 'scheme' | 'timeline', id: string, label: string, data?: any) => {
    // Generate mock content based on type
    if (type === 'timeline') {
        setIsTimelineOpen(true);
        setTimelineProgress(0);
        setTimelineStepIndex(0);
        setTimelinePlaying(false);
        setGanttSchemeId(null);
        return;
    }

    if (type === 'scheme' && data) {
       setRightPanelContent({
         type: 'scheme',
         data: data
       });
       setGanttSchemeId(data.id);
       return;
    }
    
    // Reset Gantt for other types
    setGanttSchemeId(null);

    if (type === 'plan') {
      setHeatmapData(undefined); // Clear heatmap
      setRightPanelContent({
        type: 'plan',
        title: label,
        status: 'active',
        steps: [
           "1. 确认现场情况，启动三级响应机制。",
           "2. 通知站务人员配合，控制关键出入口。",
           "3. 派遣最近警力 (PTU-01) 前往现场处置。",
           "4. 调取周边监控，锁定目���/区��。",
           "5. 向指挥中心汇报初步处置结果。"
        ]
      });
    } else if (type === 'intelligence') {
      
      // Special Handling for "History Trajectory"
      if (label.includes("历史轨迹")) {
        setHeatmapData([
            { stationName: "湖西", count: 28 }, // Highest frequency (Matches station name in geojson)
            { stationName: "中国轻纺城", count: 12 },
            { stationName: "绍兴北站", count: 8 },
            { stationName: "城市广场", count: 6 },
            { stationName: "鲁迅故里", count: 5 },
        ]);
        toast.info("历史轨迹热力图已加载", {
            className: "bg-purple-950 border border-purple-500 text-purple-100",
            description: "已为您展示该人员近30天内的高频进出站点（高频点：湖西站）。"
        });
      } else {
        setHeatmapData(undefined);
      }

      setRightPanelContent({
        type: 'intelligence',
        title: "情报详情分析",
        source: "多源数据融合引擎",
        confidence: 0.92,
        details: label, // Using the label as the detail text for now
        relatedEntities: ["张某", "330602...", "杭州东站", "盗窃团伙"]
      });
    } else if (type === 'camera') {
      setHeatmapData(undefined);
      setRightPanelContent({
        type: 'camera',
        id: label,
        location: label === 'VCAM-03' ? "车次0214 04车厢" :
                  label === 'VCAM-01' ? "车次0214 02车厢" :
                  label === 'VCAM-09' ? "车次0214 06车厢" :
                  "绍兴北站 B口 进站闸机上方",
        status: "online",
        feedUrl: label === 'CBR-024' ? cbrImage : 
                 label === 'CAM-08' ? cam08Image :
                 label === 'VCAM-03' ? vcam03Image :
                 label === 'VCAM-01' ? vcam01Image :
                 label === 'VCAM-09' ? trainCamImage :
                 "https://images.unsplash.com/photo-1555952517-2e8e729e0b44?auto=format&fit=crop&q=80&w=800&h=450"
      });
    }
  };
  
  // Scenario Data to pass to Map
  const alertStationName = null;
  const policeUnits: any[] = [];

  const handlePoliceStationSelect = (station: any) => {
      // Mock Object Data for Police Station
      const mockData: ObjectProfileData = {
          id: station.id,
          name: station.name,
          category: "公安机关",
          address: `绍兴市越城区 ${station.name.replace('派出所', '')} F1层`,
          status: "值勤中",
          personnelStats: station.id === 'PS-06' ? "18 民警, 12 ���警" : "12 民警, 8 辅警", // Scale based on station
          overviewImage: station.id === 'PS-06' 
            ? "https://images.unsplash.com/photo-1555952517-2e8e729e0b44?auto=format&fit=crop&q=80&w=800&h=450" // Different image for North Station
            : "https://images.unsplash.com/photo-1596568359553-a56de6970068?auto=format&fit=crop&q=80&w=800&h=450",
          personnel: [
              { id: `${station.id}-POL-01`, name: "张建国", role: "所长", type: "essential", avatar: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=crop&q=80&w=100&h=100" },
              { id: `${station.id}-POL-02`, name: "李刚", role: "教导员", type: "essential", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100&h=100" },
              { id: `${station.id}-POL-03`, name: "王伟", role: "刑侦组长", type: "security", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100" },
          ],
          cameras: [
              { id: `CAM-${station.id}-01`, location: "派出所大门", status: "online", thumbnail: "https://images.unsplash.com/photo-1588611910292-d352c80352fb?auto=format&fit=crop&q=80&w=300&h=200" },
              { id: `CAM-${station.id}-02`, location: "办案区走廊", status: "online", thumbnail: "https://images.unsplash.com/photo-1563205764-6e9352319c53?auto=format&fit=crop&q=80&w=300&h=200" },
          ]
      };
      setSelectedObjectData(mockData);
      setRightPanelContent(null); // Close other panels
  };

  const selectedAnomaly = useMemo(() => 
    sortedAnomalies.find(a => a.id === selectedAnomalyId), 
  [selectedAnomalyId]);

  // Filter anomalies for map: Show only selected one if detail is open
  const mapAnomalies = useMemo(() => {
    if (selectedAnomalyId) {
        return selectedAnomaly ? [selectedAnomaly] : [];
    }
    return sortedAnomalies;
  }, [selectedAnomalyId, selectedAnomaly]);

  const handleDispatch = (unit: PoliceUnit, destination?: [number, number], showUpdateModal: boolean = true) => {
    // If we have a destination, we don't necessarily need selectedAnomalyId
    if (!selectedAnomalyId && !destination) return;
    
    setIsDispatchModalOpen(false);
    setActiveDispatchUnitId(unit.id);
    setActiveDispatchDestination(destination || null);
    setDispatchProgress(0);
    setIsUnitArrived(false);

    // Update unit status to 'responding' (出警中)
    setPoliceUnitsState(prev => prev.map(u => 
      u.id === unit.id ? { ...u, status: 'responding' } : u
    ));
    
    toast.info(`${unit.name} 已接收指令`, {
      description: "正在调取最优路径，警力始向目的地移动。",
      icon: <Shield className="text-cyan-400" />,
      duration: 3000
    });

    // Modified: Remove animation loop, just use timeout for arrival simulation
    setTimeout(() => {
        setIsUnitArrived(true);
        toast.success(`${unit.name} 已到达现场`, {
          description: "警力已就位，开始执行现场布控与信息反馈。",
          icon: <MapPin className="text-green-400" />,
          duration: 5000
        });
        
        // After arriving, wait 3 seconds then show police update popup if requested
        setTimeout(() => {
          // Update the unit's actual position to the destination and set status to busy
          const targetDestination = destination || (selectedAnomaly ? selectedAnomaly.location : null);
          if (targetDestination) {
              setPoliceUnitsState(prev => prev.map(u => 
                u.id === unit.id ? { 
                    ...u, 
                    lat: targetDestination[0], 
                    lng: targetDestination[1], 
                    status: 'busy' 
                } : u
              ));

              // Check if we arrived at secondary confirmation location
              if (secondaryConfirmationLocation && 
                  targetDestination[0] === secondaryConfirmationLocation[0] && 
                  targetDestination[1] === secondaryConfirmationLocation[1]) {
                  
                  setIsSecondarySurveillanceActive(true);
                  setIsPersonSearchActive(false); // Clear search results
                  setActiveSearchQuery(null); // Clear search query
                  
                   toast.info("监控画面已切换", {
                     description: "已自动关联凤林站周边实时监控。",
                     icon: <Video className="text-cyan-400" />
                   });
              }
          }

          setActiveDispatchUnitId(null);
          setActiveDispatchDestination(null);
          if (showUpdateModal) {
             setIsUpdateModalOpen(true);
          }
        }, 3000);
    }, 2000); // Simulate 2s travel time without map animation
  };

  const activeCameras = useMemo(() => {
    if (isSecondarySurveillanceActive) {
        return SECONDARY_LOCATION_CAMERAS;
    }

    // Default to NETWORK_WIDE_CAMERAS (Random) until locked
    let cameras = [...NETWORK_WIDE_CAMERAS];

    // If surveillance is locked (agent retrieved specific cameras), show them
    if (isEventSurveillanceLocked) {
        cameras = [...EVENT_CAMERAS];
    }

    if (isPersonSearchActive) {
      // Prioritize Image Search (ReID) results and replace others
      return SEARCH_RESULT_FEEDS;
    }

    if (activeSearchQuery) {
       cameras = [
         {
           id: 'AI-RESULT-01',
           location: '梅山广场站 闸机 C-2',
           status: 'ai-match' as const,
           url: aiMatchImg,
           matchText: '城市广场站 A口 | 16:42 | 蓝外套/6岁/黄包',
           matchType: 'semantic'
         },
         ...TEXT_SEARCH_RESULTS
       ];
    }

    return cameras;
  }, [activeSearchQuery, isPersonSearchActive, isSecondarySurveillanceActive, isEventSurveillanceLocked]);

  const handleImageSearch = () => {
    // Clear text search to avoid conflict, though isPersonSearchActive takes priority
    setActiveSearchQuery(null);
    setIsPersonSearchActive(true);
    // Ensure panel is visible
    setIsSurveillancePanelVisible(true);
    
    toast.info("已启动全网以图搜图 (ReID)", {
       description: "正在基于确认图像回溯历史轨迹...",
       icon: <BrainCircuit className="text-cyan-400" />
    });
  };

  const handleAgentSearch = (query: string) => {
    setActiveSearchQuery(query);
    setIsSearchingInPanel(true);
    toast.info(`多智能体正在检索：${query}`, {
      description: "正在融合车站视频流、语义特征与全量轨迹信号...",
      icon: <Sparkles className="text-cyan-400" />,
      duration: 3000
    });
    
    // Simulate finding a new relevant feed
    setTimeout(() => {
      setIsSearchingInPanel(false);
      toast.success("语义特征检索完成", {
        description: `已在 城市广场站 站台 发现 4 处与 "${query}" 高匹配度关联信号。`,
        icon: <Video className="text-green-400" />
      });
    }, 3500);
  };

  const openSmartSearch = () => {
    setIsSearchModalOpen(true);
  };

  const clearSmartSearch = () => {
    setActiveSearchQuery(null);
    setIsSearchingInPanel(false);
    setIsPersonSearchActive(false);
  };

  const handlePersonSearchConfirm = (config: SearchConfig) => {
    setIsSearchingInPanel(true);
    toast.success("特征提取成功", {
      description: `正在全网检索最近 ${config.timeRange} 内的目标轨迹`,
      icon: <Sparkles className="text-cyan-400" />
    });

    // Simulate search delay
    setTimeout(() => {
      setIsSearchingInPanel(false);
      setIsPersonSearchActive(true);
      toast.success("目标轨迹检索完成", {
        description: "已成功发现 2 处高置信度目标点位",
        icon: <Video className="text-green-400" />
      });
    }, 2500);
  };

  const handleUpdateConfirm = () => {
    setIsUpdateModalOpen(false);
  };

  const handleSyncDetails = () => {
    setIsAnomalyUpdating(true);
    setTimeout(() => {
      setIsAnomalyUpdating(false);
      setShowFullDescription(true);
      toast.success("警情详情已更新", {
        description: "已同步现场民警补充的详细描述。",
        icon: <FileText className="text-green-400" />
      });
    }, 1500);
  };

  const handleSyncTags = () => {
    setIsTagsUpdating(true);
    setTimeout(() => {
        setIsTagsUpdating(false);
        setExtractedTags([
            { label: "地点", value: "城市广场站 A口" },
            { label: "时间", value: "16:42" },
            { label: "类型", value: "求助-人员走失" },
            { label: "特征", value: "蓝外套 / 6岁 / 黄包" }
        ]);
        toast.success("警情标签已更新", {
            description: "已根据现场反馈更新特征标签。",
            icon: <BrainCircuit className="text-green-400" />
        });
    }, 1500);
  };

  const handleFeedLocate = (id: string) => {
    // Check if this is the "Target Secondary Confirmation" feed
    const targetFeed = [...SEARCH_RESULT_FEEDS, ...TEXT_SEARCH_RESULTS].find(f => f.id === id);
    const isTargetConfirmation = targetFeed?.matchText?.includes('二次确认');
    
    if (isTargetConfirmation || id === 'SR-02') {
       // Set location to Fenglin Station [30.0395, 120.5785] (Slightly offset from station center [30.039537, 120.577375])
       // Explicitly NOT selecting an anomaly to keep it distinct
       setSecondaryConfirmationLocation([30.0395, 120.5785]);
       // setSelectedAnomalyId(null); // REMOVED: Keep the current case selected
       
       toast.success("目标位置已锁定", {
         description: "已在 凤林站 附近自动关联并撒点目标信息。",
         icon: <MapPin className="text-cyan-400" />,
         duration: 4000
       });
    } else {
       toast.info("正在定位...", { description: "正在解析该监控点位的地理坐标..." });
    }
  };

  // Calculate dynamic police unit distances based on focus
  const dynamicPoliceUnits = useMemo(() => {
    // Reference location: Default to City Square [30.0067, 120.5771]
    // If activeCalculationCenter is set (e.g. via Secondary Confirmation), use that instead.
    const targetLat = activeCalculationCenter ? activeCalculationCenter[0] : 30.0067;
    const targetLng = activeCalculationCenter ? activeCalculationCenter[1] : 120.5771;

    // If we have a new center, we might want to sort differently or simulate movement?
    // For now, just recalculating distance is enough to reorder the list if the list sorts by distance.
    
    // Note: The PoliceUnitsPanel likely sorts by distance.
    
    return policeUnitsState.map(unit => ({
      ...unit,
      distance: (unit.lat && unit.lng) 
        ? calculateDistance(unit.lat, unit.lng, targetLat, targetLng) 
        : 9999
    })).sort((a, b) => a.distance - b.distance); // Ensure sorted by distance
  }, [policeUnitsState, activeCalculationCenter]);

  const handleRecalculateConfirm = () => {
     if (secondaryConfirmationLocation) {
         setActiveCalculationCenter(secondaryConfirmationLocation);
         setIsRecalculateDialogOpen(false);
         setRecenterTrigger(prev => prev + 1);
         
         toast.success("警力态势已更新", {
             description: "已基于二次确认点位（凤林站）重新计算周边警力距离。",
             icon: <Radar className="text-cyan-400" />
         });
     }
  };

  /* handleArchiveConfirm removed per requirements */
  const handleArchiveConfirm = () => {};

  return (
    <div className="relative w-full h-full bg-[#020617] overflow-hidden font-sans text-slate-200">
      
      {/* 1. Full Screen Map Background */}
      <div className="absolute inset-0 z-0">
        {useLeaflet ? (
          <LeafletMetroMap 
            filter={mapFilter} 
            alertStationName={alertStationName}
            policeUnits={dynamicPoliceUnits}
            highlightedPoliceUnitId={highlightedPoliceUnitId}
            anomalies={mapAnomalies}
            selectedAnomalyId={selectedAnomalyId}
            onAnomalyClick={(id) => {
              setSelectedAnomalyId(id);
              setIsAgentPanelOpen(true);
            }}
            onStationSelect={handleStationSelect}
            policeStations={MOCK_POLICE_STATIONS}
            onPoliceStationSelect={handlePoliceStationSelect}
            heatmapData={heatmapData}
            activeSchemeId={ganttSchemeId}
            playbackLocation={playbackLocation}
            playbackPopup={playbackPopup}
            dispatchUnitId={activeDispatchUnitId}
            dispatchProgress={dispatchProgress}
            secondaryConfirmationLocation={secondaryConfirmationLocation}
            onSecondaryMarkerClick={() => setIsRecalculateDialogOpen(true)}
            dispatchDestination={activeDispatchDestination}
            recenterTrigger={recenterTrigger}
          />
        ) : (
          <TrafficMapGL 
            filter={mapFilter} 
            onMarkerClick={setSelectedAccident}
          />
        )}
      </div>
      
      {/* Result Confirmation Dialog - Removed */}
      {/* 
      <ResultConfirmationDialog 
        isOpen={isResultDialogOpen}
        time={resultTime}
        onConfirm={handleArchiveConfirm}
        onCancel={() => setIsResultDialogOpen(false)}
      /> 
      */}

      <div className="absolute top-4 left-4 bottom-4 z-10 pointer-events-none flex flex-col gap-4">
         <AnomalySummaryPanel 
            anomalies={finalAnomalies}
            selectedId={selectedAnomalyId}
            onSelect={(id) => {
                // If clicking the emergency anomaly for the first time, trigger data collection flow
                if (id === EMERGENCY_ANOMALY.id && !emergencyProcessed) {
                    setPendingAnomalyId(EMERGENCY_ANOMALY.id);
                    setIsCollectingData(true);
                    setAgentInitialQuery(null);
                    setEmergencyProcessed(true);
                    toast.error("极高优先级预警已接收", { 
                      description: "人员走失预警正在采集关联数据",
                      className: "bg-red-950 border border-red-500 text-red-100"
                    });
                    return;
                }

                setSelectedAnomalyId(id);
                setRightPanelContent(null); // Close right panel when changing selection
                setGanttSchemeId(null);
                setIsPolicePanelVisible(true); // Reset visibility when selecting new event
                setIsSurveillancePanelVisible(true); // Reset visibility when selecting new event
                setExtractedTags(undefined); // Reset tags
                setDynamicIntelligence(undefined); // Reset dynamic intelligence
                setIsEventSurveillanceLocked(false); // Reset surveillance lock
                setIsPoliceRetrievalComplete(false); // Reset police retrieval
                if (id) {
                    setIsAgentPanelOpen(true); // 选中警情后激活智能体交互界面
                    setAgentInitialQuery("启动案事件智能处理模式");
                    setCurrentAgentStep(0);
                    setAnomalyDisplayState('calculating'); // Start calculating immediately
                    
                    // Initialize dynamic intelligence with base data if it's the emergency anomaly
                    if (id === EMERGENCY_ANOMALY.id) {
                        setDynamicIntelligence(EMERGENCY_ANOMALY.intelligence);
                    }
                } else {
                    setIsAgentPanelOpen(false);
                    setIsPolicePanelVisible(false);
                    setIsSurveillancePanelVisible(false);
                }
            }}
            onItemClick={handleDetailItemClick}
            tags={extractedTags}
            customIntelligence={dynamicIntelligence}
            className="shadow-2xl shadow-black/50 flex-1 min-h-0"
            loadingStates={{
                tags: currentAgentStep === 1 || isTagsUpdating,
                intelligence: currentAgentStep === 2
            }}
            newItemIds={newItemIds}
         />

         {/* Police Units Panel - Show when anomaly is selected OR search is active */}
         {(selectedAnomalyId || isPersonSearchActive) && isPolicePanelVisible && (
           <PoliceUnitsPanel 
             units={dynamicPoliceUnits}
             onUnitClick={(unit) => {
               setSelectedUnitForDispatch(unit);
               setIsDispatchModalOpen(true);
               setHighlightedPoliceUnitId(unit.id);
             }}
             onClose={() => setIsPolicePanelVisible(false)}
             className="flex-shrink-0 shadow-2xl shadow-black/50 h-[45%] animate-in fade-in slide-in-from-left-4 duration-300 w-[380px]"
             isRetrievalComplete={isPoliceRetrievalComplete}
             loading={currentAgentStep === 4 && !isPoliceRetrievalComplete}
           />
         )}
      </div>

      {/* 3. Right Side: Stacking Panels Container */}
      <div className={cn(
        "absolute top-4 bottom-4 z-20 flex flex-row-reverse items-start gap-4 pointer-events-none overflow-hidden pl-4 pb-4 transition-all duration-300",
        isAgentPanelOpen ? "right-[436px]" : "right-4"
      )}>
          
          {/* Layer 1: Object Profile (Base Layer, usually Map Selection) */}
          {selectedObjectData && (
             <ObjectProfilePanel 
                data={selectedObjectData}
                onClose={() => setSelectedObjectData(null)}
                className="max-h-full h-auto animate-in slide-in-from-right-10 duration-300"
             />
          )}

          {/* Layer 2: Drill-down Detail Panel (Contextual) */}
          {rightPanelContent && (
             <RightDetailPanel 
                content={rightPanelContent} 
                onClose={() => setRightPanelContent(null)}
                onApproveScheme={() => {
                   setIsDisposalAppOpen(true);
                   toast.success("执行指令已下发", { description: "一线处置终端已收到任务详情" });
                }}
                className="max-h-full h-auto animate-in slide-in-from-right-10 duration-300"
             />
          )}

      </div>

      {/* 4. Agent Interaction Sidebar (Fixed Sidebar Style - "顶天立地") */}
      {isAgentPanelOpen && (
        <div className="fixed top-[80px] right-0 bottom-0 z-40 w-[420px] bg-[#0f172a]/95 backdrop-blur-xl border-l border-white/10 shadow-2xl animate-in slide-in-from-right-10 duration-300 pointer-events-auto">
          <AgentInteractionPanel 
             onClose={() => setIsAgentPanelOpen(false)}
             initialQuery={agentInitialQuery}
             onAutoDispatch={handleAutoDispatch}
             className="w-full h-full border-none shadow-none"
             dispatchCandidate={dynamicPoliceUnits[0]}
             incident={selectedAnomaly}
             onDispatchConfirm={() => {
                const unit = dynamicPoliceUnits[0];
                if (unit) {
                    if (secondaryConfirmationLocation) {
                        handleDispatch(unit, secondaryConfirmationLocation, false);
                    } else {
                        handleDispatch(unit, undefined, false);
                    }
                }
             }}
             onUpdateConfirm={handleUpdateConfirm}
             onSyncDetails={handleSyncDetails}
             onSyncTags={handleSyncTags}
             onAutoSearch={handleAgentSearch}
             onImageSearch={handleImageSearch}
             onFocusStation={(stationName) => {
                 if (stationName === "凤林站") {
                     setIsSecondarySurveillanceActive(true);
                     setIsSurveillancePanelVisible(true);
                     toast.success("已自动切换至凤林站关联监控", {
                         description: "智能体已接管监控墙控制权限，锁定最新线索点位。",
                         icon: <Video className="text-cyan-400" />
                     });
                 }
             }}
             onStepChange={(step) => {
               setCurrentAgentStep(step);
               if (step === 1) {
                 setAnomalyDisplayState('calculating');
               }
               // Step 2: Spatio-temporal analysis & Show Tags (after step 1 finishes)
               if (step === 2) {
                   setAnomalyDisplayState('content');
                   setExtractedTags([
                      { label: "地点", value: "城市广场站 A口" },
                      { label: "时间", value: "16:42" },
                      { label: "类型", value: "求助-人员走失" },
                      { label: "特征", value: "蓝外套 / 6岁 / 男" }
                   ]);

                   setTimeout(() => {
                       setDynamicIntelligence(prev => {
                           const base = prev || [];
                           // Avoid duplicates if step re-runs
                           if (base.some(i => i.includes("实时客流"))) return base;
                           return [
                               ...base,
                               "实时客流：城市广场站当前密度 0.4人/m² (舒适)，未发现异常拥堵。",
                               "列车运行：最近一班往姑娘桥方向列车 (0305) 已离站，下一班预计 4分钟后到达。"
                           ];
                       });
                   }, 2000); // Slight delay to match "thinking" feel
               }
               // Step 3: Retrieve Associated Surveillance
               if (step === 3) {
                   setTimeout(() => {
                       setIsEventSurveillanceLocked(true);
                       toast.info("已调取关联监控", { description: "城市广场站全量视频流已接入，正在进行画面轮巡...", icon: <Video className="text-cyan-400" /> });
                   }, 2000);
               }
               // Step 4: Police resources (Step 3 is video, 4 is police)
               if (step === 4) {
                   setTimeout(() => {
                       setIsPoliceRetrievalComplete(true);
                       toast.success("周边警力检索完成", { 
                           description: "已定位最近警力及周边分布情况",
                           icon: <Shield className="text-cyan-400" />
                       });
                   }, 1500);
               }
             }}
          />
        </div>
      )}

      {/* 3.5 Bottom Surveillance Panel (Moved from Right) */}
      {(selectedAnomalyId || isPersonSearchActive) && isSurveillancePanelVisible && (
          <div className={cn(
            "absolute left-[412px] transition-all duration-500 z-20 flex",
            isAgentPanelOpen ? "right-[436px]" : "right-4",
            ganttSchemeId ? "bottom-[340px]" : "bottom-6"
          )}>
             <EventSurveillancePanel 
                feeds={activeCameras}
                onClose={() => setIsSurveillancePanelVisible(false)}
                onAgentSearch={openSmartSearch}
                activeSearchQuery={activeSearchQuery}
                onClearSearch={clearSmartSearch}
                isSearching={isSearchingInPanel}
                loading={currentAgentStep === 3 && !isEventSurveillanceLocked}
                onPersonSearch={() => setIsPersonSearchModalOpen(true)}
                onLocate={handleFeedLocate}
                orientation="horizontal"
                className="shadow-2xl shadow-black/80 border-cyan-500/30 w-full"
             />
          </div>
      )}

      <PersonSearchConfigModal 
        isOpen={isPersonSearchModalOpen}
        onClose={() => setIsPersonSearchModalOpen(false)}
        onConfirm={handlePersonSearchConfirm}
      />

      <PoliceRecalculationDialog 
        isOpen={isRecalculateDialogOpen}
        onClose={() => setIsRecalculateDialogOpen(false)}
        onConfirm={handleRecalculateConfirm}
      />

      <DisposalAppWindow 
         isOpen={isDisposalAppOpen} 
         onClose={() => setIsDisposalAppOpen(false)} 
      />

      {/* Legacy Dialog for Accidents - kept for backward compatibility if needed, but not used for anomalies anymore */}
      <AccidentDetailDialog 
        open={!!selectedAccident} 
        onOpenChange={(open) => !open && setSelectedAccident(null)} 
        accident={selectedAccident}
      />

      {/* 4. Bottom Gantt Panel */}
      {ganttSchemeId && (
        <TimelinePanel 
            onClose={() => setGanttSchemeId(null)}
            title="方案执行时间轴"
            className={cn(
              "transition-all duration-500",
              isAgentPanelOpen ? "translate-x-[-210px] left-1/2" : "left-1/2 -translate-x-1/2"
            )}
        >
            <DeploymentGantt schemeId={ganttSchemeId} className="bg-transparent border-0 p-0" />
        </TimelinePanel>
      )}

      {/* 2. Ambient Glow & Overlays */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <AmbientGlow />
        {/* Darken edges for focus */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/40 via-transparent to-[#020617]/40" />
      </div>

      {/* Emergency Alert Dialog removed - alert now triggered from list click */}

      {/* Data Collection Modal */}
      {isCollectingData && (
        <DataCollectionModal
          open={isCollectingData}
          eventTitle={sortedAnomalies.find(a => a.id === pendingAnomalyId)?.title || "事件信息"}
          steps={collectionSteps}
          currentStep={currentCollectionStep}
        />
      )}

      {/* Command Dispatch Modal */}
      <CommandDispatchModal 
        isOpen={isDispatchModalOpen}
        onClose={() => {
          setIsDispatchModalOpen(false);
          setSelectedUnitForDispatch(null);
        }}
        unit={selectedUnitForDispatch}
        incident={selectedAnomaly}
        onConfirm={() => {
          if (selectedUnitForDispatch) {
            // If secondary confirmation is active, dispatch to that location and suppress update modal
            if (secondaryConfirmationLocation) {
               handleDispatch(selectedUnitForDispatch, secondaryConfirmationLocation, false);
            } else {
               handleDispatch(selectedUnitForDispatch);
            }
          }
        }}
      />

      {/* Smart Search Modal */}
      <SmartSearchModal 
        isOpen={isSearchModalOpen} 
        onClose={() => setIsSearchModalOpen(false)} 
        onSearch={handleAgentSearch} 
      />

      {/* Police Field Update Modal */}
      {isUpdateModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300 pointer-events-auto">
          <div className="w-full max-w-md bg-[#0f172a] border border-blue-500/30 rounded-lg shadow-2xl shadow-blue-500/20 overflow-hidden">
            <div className="p-4 bg-gradient-to-r from-blue-900/50 to-transparent border-b border-blue-500/20 flex items-center gap-3">
              <div className="p-2 bg-blue-500/20 rounded-full">
                <Shield className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-bold text-blue-100">现场处置反馈</h3>
            </div>
            <div className="p-6">
              <p className="text-slate-300 mb-6 leading-relaxed">
                前方民警 <span className="text-blue-400 font-medium">{selectedUnitForDispatch?.name}</span> 已到达现场并与报警人汇合。现场已补充更详细的失踪者特征描述，是否立即同步至指挥中心警情看板？
              </p>
              <button 
                onClick={handleUpdateConfirm}
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-md transition-colors shadow-lg shadow-blue-600/20 active:scale-[0.98] cursor-pointer"
              >
                确认同步详情
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};