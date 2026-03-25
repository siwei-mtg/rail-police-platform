/**
 * 系统全景图 — 拓扑数据
 * ───────────────────────────────────────────────────────────────
 * 增减节点 / 连接只需编辑本文件，ApplicationLayer 会自动渲染。
 *
 * 节点坐标 (x, y) 均为 0-100 百分比，相对于所属网络区域内部。
 * ApplicationLayer 根据 CSS Grid 布局动态计算区域边界，将区域
 * 相对坐标转换为画布绝对像素，确保卡片始终在区域内居中分布。
 */

import {
  Activity,
  AlertTriangle,
  BarChartBig,
  BookOpen,
  Brain,
  Briefcase,
  CalendarClock,
  ClipboardList,
  Cpu,
  CreditCard,
  Database,
  FileText,
  Globe,
  HardDrive,
  Library,
  MessageSquare,
  Monitor,
  Network,
  Package,
  Radar,
  Route,
  Search,
  Send,
  Shield,
  Target,
  TrainFront,
  UserCheck,
  UserX,
  Users,
  Video,
  Waypoints,
  ScanSearch,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type {
  ConnectionRouteMode,
  ConnectionTheme,
  ConnectionFlowDirection,
} from '../components/atoms/system-map/ConnectionLine';

// ─── Rail Tier (轨交专网内部分层) ────────────────────────────────────────────

/**
 * 轨交专网 4 层架构，从上到下：
 *  interaction  → 交互层
 *  module       → 功能模块
 *  agent        → 智能体
 *  asset        → 数据资产
 */
export type RailTier = 'interaction' | 'module' | 'agent' | 'asset';

export interface RailTierMeta {
  id: RailTier;
  label: string;
  /** 该层在轨交区域内的 Y 中心（0-100 百分比，相对轨交区域） */
  yCenter: number;
}

/**
 * 轨交专网分层定义
 * ── 轨交区域大约覆盖画布 y: 2% ~ 78%（row-span-2 / 总高 2.5fr 中的 2fr）
 * ── 4 层均匀分布，间距约 25%
 */
export const RAIL_TIERS: RailTierMeta[] = [
  { id: 'interaction', label: '交互层',   yCenter: 13 },
  { id: 'module',      label: '功能模块', yCenter: 38 },
  { id: 'agent',       label: '智能体',   yCenter: 63 },
  { id: 'asset',       label: '数据资产', yCenter: 88 },
];

// ─── Node ────────────────────────────────────────────────────────────────────

export interface NodeData {
  /** 唯一标识，也是连接线引用的 key */
  id: string;
  /** 显示名称 */
  title: string;
  /** Lucide 图标组件 */
  icon: LucideIcon;
  /**
   * 位置 X（0-100 百分比）
   * ── 相对于所属网络区域内部，0 = 区域左边缘，100 = 区域右边缘
   */
  x: number;
  /**
   * 位置 Y（0-100 百分比）
   * ── 相对于所属网络区域内部，0 = 区域上边缘，100 = 区域下边缘
   */
  y: number;
  /** 节点状态 */
  status: 'active' | 'warning' | 'error' | 'offline';
  /** 英文副标题 / 简述 */
  description?: string;
  /** 所属网络层 */
  layer: 'video' | 'security' | 'rail';
  /** 轨交专网内部分层（仅 layer='rail' 时有效） */
  railTier?: RailTier;
}

// ─── Connection ──────────────────────────────────────────────────────────────

export interface ConnectionData {
  /** 唯一标识 */
  id: string;
  /** 起始节点 id */
  from: string;
  /** 目标节点 id */
  to: string;
  /** 连接状态 */
  status: 'active' | 'inactive';
  /** 路由模式，默认 bezier */
  routeMode?: ConnectionRouteMode;
  /** 颜色主题 */
  theme?: ConnectionTheme;
  /** 流动方向，默认 forward（from → to） */
  flowDirection?: ConnectionFlowDirection;
  /** 连接线上的标签 */
  label?: string;
  /** 动画周期（秒） */
  animationDuration?: number;
  /** 是否显示箭头 */
  showArrow?: boolean;
}

// ═══════════════════════════════════════════════════════════════════════════════
//  节点定义
// ═══════════════════════════════════════════════════════════════════════════════

export const SYSTEM_MAP_NODES: NodeData[] = [
  // ── 轨交专网 Rail Transit Network ─────────────────────────────────────
  //   坐标均为区域内相对百分比（0-100）
  //   交互层 (interaction) — y ≈ 13
  { id: 'chat',     title: '智能对话', icon: MessageSquare, x: 50, y: 13, status: 'active', layer: 'rail', railTier: 'interaction', description: 'AI Chat' },
  { id: 'strategy', title: '战略视窗', icon: Radar,         x: 25, y: 13, status: 'active', layer: 'rail', railTier: 'interaction', description: 'Strategic View' },
  { id: 'tactics',  title: '战术视窗', icon: Target,        x: 75, y: 13, status: 'active', layer: 'rail', railTier: 'interaction', description: 'Tactical View' },

  //   功能模块 (module) — y ≈ 38，10 个节点均匀分布
  { id: 'mod-duty',     title: '勤务排班', icon: ClipboardList, x: 10, y: 38, status: 'active', layer: 'rail', railTier: 'module', description: 'Duty Scheduling' },
  { id: 'mod-dispatch', title: '任务派发', icon: Send,          x: 19, y: 38, status: 'active', layer: 'rail', railTier: 'module', description: 'Task Dispatch' },
  { id: 'mod-patrol',   title: '巡逻管理', icon: Route,         x: 28, y: 38, status: 'active', layer: 'rail', railTier: 'module', description: 'Patrol Mgmt' },
  { id: 'mod-attend',   title: '考勤管理', icon: UserCheck,     x: 37, y: 38, status: 'active', layer: 'rail', railTier: 'module', description: 'Attendance' },
  { id: 'mod-person',   title: '人员管理', icon: Users,         x: 46, y: 38, status: 'active', layer: 'rail', railTier: 'module', description: 'Personnel Mgmt' },
  { id: 'mod-equip',    title: '装备管理', icon: Package,       x: 55, y: 38, status: 'active', layer: 'rail', railTier: 'module', description: 'Equipment Mgmt' },
  { id: 'mod-case',     title: '警情档案', icon: Shield,        x: 64, y: 38, status: 'active', layer: 'rail', railTier: 'module', description: 'Incident Records' },
  { id: 'mod-passenger',title: '乘客档案', icon: Briefcase,     x: 73, y: 38, status: 'active', layer: 'rail', railTier: 'module', description: 'Passenger Records' },
  { id: 'mod-station',  title: '站点档案', icon: TrainFront,    x: 82, y: 38, status: 'active', layer: 'rail', railTier: 'module', description: 'Station Records' },
  { id: 'mod-video',    title: '视频管理', icon: FileText,      x: 91, y: 38, status: 'active', layer: 'rail', railTier: 'module', description: 'Video Mgmt' },

  //   智能体 (agent) — y ≈ 63，7 个节点均匀分布
  { id: 'ai-schedule', title: '智能排班', icon: CalendarClock, x: 13, y: 63, status: 'active', layer: 'rail', railTier: 'agent', description: 'Smart Scheduling' },
  { id: 'ai-knowledge',title: '知识问答', icon: BookOpen,     x: 25, y: 63, status: 'active', layer: 'rail', railTier: 'agent', description: 'Knowledge Q&A' },
  { id: 'ai-audit',    title: '智能查稽', icon: Search,       x: 38, y: 63, status: 'active', layer: 'rail', railTier: 'agent', description: 'Smart Audit' },
  { id: 'ai-metric',   title: '指标问数', icon: BarChartBig,  x: 50, y: 63, status: 'active', layer: 'rail', railTier: 'agent', description: 'Metric Q&A' },
  { id: 'ai-drill',    title: '智能下钻', icon: Waypoints,    x: 63, y: 63, status: 'active', layer: 'rail', railTier: 'agent', description: 'Smart Drill-down' },
  { id: 'ai-search',   title: '图文智', icon: ScanSearch,   x: 75, y: 63, status: 'active', layer: 'rail', railTier: 'agent', description: 'Visual Search' },
  { id: 'ai-command',  title: '指挥辅助', icon: Brain,        x: 88, y: 63, status: 'active', layer: 'rail', railTier: 'agent', description: 'Command Assist' },

  //   数据资产 (asset) — y ≈ 88，11 个节点均匀分布
  { id: 'data-duty',      title: '勤务数据', icon: ClipboardList, x:  9, y: 88, status: 'active', layer: 'rail', railTier: 'asset', description: 'Duty Data' },
  { id: 'data-task',      title: '任务数据', icon: Send,          x: 17, y: 88, status: 'active', layer: 'rail', railTier: 'asset', description: 'Task Data' },
  { id: 'data-patrol',    title: '巡逻数据', icon: Route,         x: 25, y: 88, status: 'active', layer: 'rail', railTier: 'asset', description: 'Patrol Data' },
  { id: 'data-attend',    title: '考勤数据', icon: UserCheck,     x: 33, y: 88, status: 'active', layer: 'rail', railTier: 'asset', description: 'Attendance Data' },
  { id: 'data-person',    title: '人员数据', icon: Users,         x: 42, y: 88, status: 'active', layer: 'rail', railTier: 'asset', description: 'Personnel Data' },
  { id: 'data-kg',        title: '知识图谱', icon: Network,       x: 50, y: 88, status: 'active', layer: 'rail', railTier: 'asset', description: 'Knowledge Graph' },
  { id: 'data-kb',        title: '知识库',   icon: Library,       x: 58, y: 88, status: 'active', layer: 'rail', railTier: 'asset', description: 'Knowledge Base' },
  { id: 'data-equip',     title: '装备数据', icon: Package,       x: 66, y: 88, status: 'active', layer: 'rail', railTier: 'asset', description: 'Equipment Data' },
  { id: 'data-case',      title: '警情数据', icon: Shield,        x: 75, y: 88, status: 'active', layer: 'rail', railTier: 'asset', description: 'Incident Data' },
  { id: 'data-keyperson', title: '重点人员预警', icon: UserX,         x: 83, y: 88, status: 'active', layer: 'rail', railTier: 'asset', description: 'Key Personnel Warning' },
  { id: 'data-warning',   title: '事件预警', icon: AlertTriangle, x: 91, y: 88, status: 'active', layer: 'rail', railTier: 'asset', description: 'Event Warning' },

  // ── 轨交专网 Rail Transit Network ─────────────────────────────────────
  //   坐标均为轨交专网区域内相对百分比（0-100）
  { id: 'data-swipe',    title: '刷卡数据', icon: CreditCard,    x: 30, y: 88, status: 'active', layer: 'security', description: 'Card Swipe Data' },
  { id: 'data-station',  title: '站点数据', icon: TrainFront,    x: 70, y: 88, status: 'active', layer: 'security', description: 'Station Data' },

  // ── 视频专网 Video Network ───────────────────────────────────────────
  //   坐标均为区域内相对百分比（0-100）
  { id: 'cam-1',   title: '前端感知设备', icon: Video,     x: 25, y: 50, status: 'active', layer: 'video', description: 'Edge Sensors' },
  { id: 'store-1', title: '本地视频算法', icon: Cpu,       x: 50, y: 50, status: 'active', layer: 'video', description: 'Local Video Algorithm' },
  { id: 'ana-1',   title: '视频汇聚平台', icon: HardDrive, x: 75, y: 50, status: 'active', layer: 'video', description: 'Video Aggregation' },
];

// ═══════════════════════════════════════════════════════════════════════════════
//  连接定义
// ═══════════════════════════════════════════════════════════════════════════════

export const SYSTEM_MAP_CONNECTIONS: ConnectionData[] = [
  // ── 视频专网内部（cyan / 直线） ───────────────────────────────────────
  { id: 'c1', from: 'cam-1',   to: 'store-1', status: 'active', routeMode: 'straight', theme: 'cyan' },
  { id: 'c2', from: 'store-1', to: 'ana-1',   status: 'active', routeMode: 'straight', theme: 'cyan' },

  // ── 跨网络：视频专网 → 公安网 ─────────────────────────────────────────
  { id: 'algo-to-warning', from: 'store-1', to: 'data-warning', status: 'active', routeMode: 'bezier', theme: 'cyan' },
  { id: 'algo-to-keyperson', from: 'store-1', to: 'data-keyperson', status: 'active', routeMode: 'bezier', theme: 'cyan' },

  // ── 公安网：数据资产 → 交互层 ─────────────────────────────────────────
  { id: 'warning-to-tactics', from: 'data-warning', to: 'tactics', status: 'active', routeMode: 'bezier', theme: 'amber' },
  { id: 'keyperson-to-tactics', from: 'data-keyperson', to: 'tactics', status: 'active', routeMode: 'bezier', theme: 'amber' },

  // ── 轨交专网：智能体层 → 智能对话（green） ────────────────────────────
  { id: 'chat-ai-1', from: 'ai-metric',    to: 'chat', status: 'active', routeMode: 'bezier', theme: 'green' },
  { id: 'chat-ai-2', from: 'ai-knowledge', to: 'chat', status: 'active', routeMode: 'bezier', theme: 'green' },
  { id: 'chat-ai-3', from: 'ai-audit',     to: 'chat', status: 'active', routeMode: 'bezier', theme: 'green' },
  { id: 'chat-ai-4', from: 'ai-drill',     to: 'chat', status: 'active', routeMode: 'bezier', theme: 'green' },
  { id: 'chat-ai-7', from: 'ai-search',    to: 'chat', status: 'active', routeMode: 'bezier', theme: 'green' },

  // ── 轨交专网：跨层连接（emerald） ─────────────────────────────────────
  { id: 'sched-duty',   from: 'ai-schedule', to: 'mod-duty', status: 'active', routeMode: 'bezier', theme: 'emerald' },
  { id: 'cmd-tactics',  from: 'ai-command',  to: 'tactics',  status: 'active', routeMode: 'bezier', theme: 'emerald' },
  { id: 'video-mod-chat', from: 'mod-video', to: 'chat', status: 'active', routeMode: 'bezier', theme: 'amber' },
  { id: 'ana-to-video', from: 'ana-1', to: 'mod-video', status: 'active', routeMode: 'bezier', theme: 'cyan' },

  // ── 轨交专网：数据资产 → 智能体 ──────────────────────────────────────
  { id: 'kb-knowledge', from: 'data-kb', to: 'ai-knowledge', status: 'active', routeMode: 'bezier', theme: 'purple' },
  { id: 'kb-command',   from: 'data-kb', to: 'ai-command',   status: 'active', routeMode: 'bezier', theme: 'purple' },
  { id: 'kg-metric',    from: 'data-kg', to: 'ai-metric',    status: 'active', routeMode: 'bezier', theme: 'purple' },
  { id: 'kg-audit',     from: 'data-kg', to: 'ai-audit',     status: 'active', routeMode: 'bezier', theme: 'purple' },
  { id: 'kg-drill',     from: 'data-kg', to: 'ai-drill',     status: 'active', routeMode: 'bezier', theme: 'purple' },

  // ── 轨交专网：功能模块 → 战术视窗 ─────────────────────────────────────
  { id: 'video-tactics',     from: 'mod-video',     to: 'tactics', status: 'active', routeMode: 'bezier', theme: 'amber' },
  { id: 'passenger-tactics', from: 'mod-passenger', to: 'tactics', status: 'active', routeMode: 'bezier', theme: 'amber' },
  { id: 'case-tactics',     from: 'mod-case',      to: 'tactics', status: 'active', routeMode: 'bezier', theme: 'amber' },
  { id: 'person-tactics',   from: 'mod-person',    to: 'tactics', status: 'active', routeMode: 'bezier', theme: 'amber' },
  { id: 'dispatch-tactics', from: 'mod-dispatch',  to: 'tactics', status: 'active', routeMode: 'bezier', theme: 'amber' },

  // ── 轨交专网：功能模块 → 战略视窗 ─────────────────────────────────────
  { id: 'attend-strategy',    from: 'mod-attend',    to: 'strategy', status: 'active', routeMode: 'bezier', theme: 'amber' },
  { id: 'person-strategy',    from: 'mod-person',    to: 'strategy', status: 'active', routeMode: 'bezier', theme: 'amber' },
  { id: 'case-strategy',      from: 'mod-case',      to: 'strategy', status: 'active', routeMode: 'bezier', theme: 'amber' },
  { id: 'station-strategy',   from: 'mod-station',   to: 'strategy', status: 'active', routeMode: 'bezier', theme: 'amber' },
  { id: 'video-strategy',     from: 'mod-video',     to: 'strategy', status: 'active', routeMode: 'bezier', theme: 'amber' },

  // ── 轨交专网：数据资产 → 功能模块 ─────────────────────────────────────
  { id: 'duty-data-mod',   from: 'data-duty',   to: 'mod-duty', status: 'active', routeMode: 'bezier', theme: 'purple' },
  { id: 'person-data-mod', from: 'data-person', to: 'mod-duty', status: 'active', routeMode: 'bezier', theme: 'purple' },
  { id: 'task-data-dispatch',   from: 'data-task',   to: 'mod-dispatch', status: 'active', routeMode: 'bezier', theme: 'purple' },
  { id: 'person-data-dispatch', from: 'data-person', to: 'mod-dispatch', status: 'active', routeMode: 'bezier', theme: 'purple' },
  { id: 'person-data-patrol',    from: 'data-person',    to: 'mod-patrol',    status: 'active', routeMode: 'bezier', theme: 'purple' },
  { id: 'patrol-data-patrol',    from: 'data-patrol',    to: 'mod-patrol',    status: 'active', routeMode: 'bezier', theme: 'purple' },
  { id: 'equip-data-equip',      from: 'data-equip',     to: 'mod-equip',     status: 'active', routeMode: 'bezier', theme: 'purple' },
  { id: 'case-data-case',        from: 'data-case',      to: 'mod-case',      status: 'active', routeMode: 'bezier', theme: 'purple' },
  { id: 'passenger-data-passenger', from: 'data-swipe', to: 'mod-passenger', status: 'active', routeMode: 'bezier', theme: 'purple' },
  { id: 'station-data-station',  from: 'data-station',   to: 'mod-station',   status: 'active', routeMode: 'bezier', theme: 'purple' },
  { id: 'duty-data-attend',      from: 'data-duty',      to: 'mod-attend',    status: 'active', routeMode: 'bezier', theme: 'purple' },
  { id: 'attend-data-attend',    from: 'data-attend',    to: 'mod-attend',    status: 'active', routeMode: 'bezier', theme: 'purple' },
  { id: 'person-data-attend',    from: 'data-person',    to: 'mod-attend',    status: 'active', routeMode: 'bezier', theme: 'purple' },
  { id: 'person-data-person',    from: 'data-person',    to: 'mod-person',    status: 'active', routeMode: 'bezier', theme: 'purple' },
];