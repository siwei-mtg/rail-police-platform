/**
 * 一键智能铺岗 — 预置排班结果数据
 *
 * 纯数据层，不含运行时 ID。组件层通过 hydration 函数注入 ID 后使用。
 *
 * 层级关系：站点 → 行（ScheduleRowData） → 格（ScheduleSlotData）
 */

// ─── 纯数据类型 ───────────────────────────────────────────

/** 班次格纯数据（不含运行时 ID） */
export interface ScheduleSlotData {
  timeLabel: string;        // 如 "基础班 早班" 或 "休息"
  shiftTime: string;        // 如 "06:00-14:00" 或 "全天"
  shiftType: 'day' | 'middle' | 'night' | 'off';
  iconType: 'morning' | 'noon' | 'evening' | 'night' | 'off';
  color: string;            // 卡片主色
}

/** 排班行纯数据（不含运行时 ID） */
export interface ScheduleRowData {
  name: string;             // 如 "岗位需求 1"
  required: number;
  type: 'post' | 'rotation';
  postCategoryName: string; // 如 "处警岗"
  postCategoryColor: string;
  slots: ScheduleSlotData[];
}

/** 站点预置铺岗结果 */
export interface StationAutoScheduleResult {
  stationName: string;
  rows: ScheduleRowData[];
}

// ─── 班次循环定义（早→中→晚→休，三班倒 + 休息） ─────────

interface ShiftCycleDef {
  label: string;
  time: string;
  type: 'day' | 'middle' | 'night' | 'off';
  icon: 'morning' | 'noon' | 'evening' | 'night' | 'off';
  color: string;
}

const SHIFT_CYCLE_3: ShiftCycleDef[] = [
  { label: '早班', time: '06:00-14:00', type: 'day',    icon: 'morning', color: '#f59e0b' },
  { label: '中班', time: '14:00-22:00', type: 'middle',  icon: 'noon',    color: '#f97316' },
  { label: '晚班', time: '22:00-06:00', type: 'night',   icon: 'evening', color: '#6366f1' },
  { label: '休息', time: '全天',        type: 'off',     icon: 'off',     color: '#475569' },
];

// ─── 工具：生成一行 7 天的 slot 数据 ──────────────────────
// cycleOffset = 该行第一天在 4 天周期中的全局位置

function generateRowSlots(
  variantName: string,
  cycleOffset: number,
): ScheduleSlotData[] {
  return Array.from({ length: 7 }, (_, dayIndex) => {
    const def = SHIFT_CYCLE_3[(cycleOffset + dayIndex) % SHIFT_CYCLE_3.length];
    return {
      timeLabel: def.type === 'off' ? '休息' : `${variantName} ${def.label}`,
      shiftTime: def.time,
      shiftType: def.type,
      iconType: def.icon,
      color: def.color,
    };
  });
}

// ─── 城市广场站 预置铺岗结果 ──────────────────────────────
// 处警岗 — 基础班 / 备勤班
// 规则：
//   - 每行 = 同一岗位的下一周排班，周期在行之间连续
//   - 行 N 的起始偏移 = (N * 7) % CYCLE_LEN，确保上行末尾与下行开头衔接
//   - 4 天周期 × 7 天/周 → LCM(4,7)=28 天 = 4 周后完整重复，故每个 variant 4 行
//   - 不同班次类型按组排列，不混在一起

const CITY_SQUARE_VARIANTS = ['基础班', '备勤班'];
const CYCLE_LEN = SHIFT_CYCLE_3.length; // 4
const WEEKS_PER_VARIANT = 4; // LCM(4,7)/7 = 4 周完成一轮完整循环

function getCategoryColor(name: string): string {
  if (name.includes('处警')) return '#f59e0b';
  if (name.includes('视频')) return '#3b82f6';
  if (name.includes('武装')) return '#ef4444';
  if (name.includes('安检')) return '#10b981';
  return '#6366f1';
}

/**
 * 为一个班次类型生成连续多周排班。
 * 行 N 的周期偏移 = (N * 7) % CYCLE_LEN，保证行与行之间班次无缝衔接。
 */
function generateVariantGroup(
  variantName: string,
  postCategoryName: string,
  startIndex: number,
): ScheduleRowData[] {
  return Array.from({ length: WEEKS_PER_VARIANT }, (_, weekIdx) => ({
    name: `岗位需求 ${startIndex + weekIdx + 1}`,
    required: 1,
    type: 'post' as const,
    postCategoryName,
    postCategoryColor: getCategoryColor(postCategoryName),
    slots: generateRowSlots(variantName, (weekIdx * 7) % CYCLE_LEN),
  }));
}

const CITY_SQUARE_AUTO_ROWS: ScheduleRowData[] = CITY_SQUARE_VARIANTS.flatMap(
  (variant, groupIdx) =>
    generateVariantGroup(variant, '处警岗', groupIdx * WEEKS_PER_VARIANT),
);

// ─── 全部站点铺岗结果注册表 ───────────────────────────────

export const STATION_AUTO_SCHEDULE_RESULTS: Record<string, StationAutoScheduleResult> = {
  '城市广场': {
    stationName: '城市广场',
    rows: CITY_SQUARE_AUTO_ROWS,
  },
  // 后续站点在此追加，如：
  // '钱清': { stationName: '钱清', rows: QIANQING_AUTO_ROWS },
};

/**
 * 获取指定站点的预置铺岗结果。
 * 如果该站点无预置数据，返回 null。
 */
export function getAutoScheduleByStation(stationName: string): StationAutoScheduleResult | null {
  return STATION_AUTO_SCHEDULE_RESULTS[stationName] ?? null;
}