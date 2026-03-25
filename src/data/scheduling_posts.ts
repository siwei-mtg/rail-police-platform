/**
 * 勤务排班 — 站点岗位模板数据
 *
 * 每个站点可拥有独立的一套岗位列表（PostTemplate[]）。
 * 当前仅"城市广场"站配置了完整岗位数据，后续按需为其他站点补充。
 *
 * 层级关系：站点 → 岗位（PostTemplate） → 班次类型（ShiftVariant） → 班次（ShiftItem）
 */

// ─── 基础类型 ─────────────────────────────────────────────

/** 班次时段类型 */
export type ShiftTimeType = 'morning' | 'noon' | 'evening' | 'night';

/** 单个班次 */
export interface ShiftItemData {
  id: string;
  name: string;           // 如 "早班"
  timeRange: string;      // 如 "06:00-12:00"
  type: ShiftTimeType;
}

/** 班次类型（一组班次的集合） */
export interface ShiftVariantData {
  id: string;
  name: string;           // 如 "基础班"
  shifts: ShiftItemData[];
}

/** 岗位类别 */
export type PostType = 'station' | 'patrol';

/** 岗位图标键名 —— 组件层根据此键映射 lucide-react 图标 */
export type PostIconKey = 'shield' | 'map-pin' | 'car' | 'eye' | 'scan' | 'radio';

/** 岗位模板 */
export interface PostTemplateData {
  id: string;
  name: string;           // 如 "处警岗"
  iconKey: PostIconKey;   // 组件层映射为实际图标
  type: PostType;
  variants: ShiftVariantData[];
}

/** 站点岗位配置 */
export interface StationPostConfig {
  stationName: string;
  posts: PostTemplateData[];
}

// ─── 工具函数 ─────────────────────────────────────────────

/** 为指定班次类型 ID 生成三班倒班次（早/中/晚，每班 8 小时） */
export const generateShifts = (variantId: string): ShiftItemData[] => [
  { id: `${variantId}-1`, name: '早班', timeRange: '06:00-14:00', type: 'morning' },
  { id: `${variantId}-2`, name: '中班', timeRange: '14:00-22:00', type: 'noon' },
  { id: `${variantId}-3`, name: '晚班', timeRange: '22:00-06:00', type: 'evening' },
];

// ─── 城市广场站 岗位数据（仅保留处警岗） ──────────────────

const CITY_SQUARE_POSTS: PostTemplateData[] = [
  {
    id: 'post1',
    name: '处警岗',
    iconKey: 'shield',
    type: 'station',
    variants: [
      { id: 'v1', name: '基础班', shifts: generateShifts('v1') },
      { id: 'v3', name: '备勤班', shifts: generateShifts('v3') },
    ],
  },
];

// ─── 钱清站 岗位数据（完整四岗） ──────────────────────────

const QIANQING_POSTS: PostTemplateData[] = [
  {
    id: 'qq-post1',
    name: '处警岗',
    iconKey: 'shield',
    type: 'station',
    variants: [
      { id: 'qq-v1', name: '基础班', shifts: generateShifts('qq-v1') },
      { id: 'qq-v2', name: '机动班', shifts: generateShifts('qq-v2') },
      { id: 'qq-v3', name: '备勤班', shifts: generateShifts('qq-v3') },
    ],
  },
  {
    id: 'qq-post2',
    name: '视频巡控岗',
    iconKey: 'eye',
    type: 'station',
    variants: [
      { id: 'qq-v4', name: '全天班', shifts: generateShifts('qq-v4') },
      { id: 'qq-v5', name: '夜间加强', shifts: generateShifts('qq-v5') },
    ],
  },
  {
    id: 'qq-post3',
    name: '武装巡逻',
    iconKey: 'car',
    type: 'patrol',
    variants: [
      { id: 'qq-v6', name: 'PTU单元', shifts: generateShifts('qq-v6') },
    ],
  },
  {
    id: 'qq-post4',
    name: '安检督导岗',
    iconKey: 'scan',
    type: 'station',
    variants: [
      { id: 'qq-v7', name: '早高峰', shifts: generateShifts('qq-v7') },
      { id: 'qq-v8', name: '晚高峰', shifts: generateShifts('qq-v8') },
    ],
  },
];

// ─── 全部站点岗位注册表 ───────────────────────────────────

/**
 * 以站点名称为键的岗位配置映射。
 * 新增站点岗位时只需在此处追加即可。
 */
export const STATION_POST_CONFIGS: Record<string, StationPostConfig> = {
  '城市广场': {
    stationName: '城市广场',
    posts: CITY_SQUARE_POSTS,
  },
  '钱清': {
    stationName: '钱清',
    posts: QIANQING_POSTS,
  },
};

/**
 * 根据站点名称获取岗位模板列表。
 * 如果该站点尚未配置岗位数据，返回空数组。
 */
export function getPostsByStation(stationName: string): PostTemplateData[] {
  return STATION_POST_CONFIGS[stationName]?.posts ?? [];
}