import React from 'react';
import { Shield, MapPin, Car, Eye, ScanLine, Radio } from 'lucide-react';
import {
  PostTemplateData,
  PostIconKey,
  ShiftItemData,
  ShiftVariantData,
  getPostsByStation,
  generateShifts as generateShiftsFromData,
} from '../../../data/scheduling_posts';
import {
  ScheduleRowData,
  getAutoScheduleByStation,
} from '../../../data/scheduling_auto_results';

// ─── Re-export types used by components ───────────────────

export type { ShiftItemData, ShiftVariantData, PostTemplateData, PostIconKey };

export interface ShiftItem {
  id: string;
  name: string; // e.g., "早班"
  timeRange: string; // e.g., "06:00-12:00"
  type: 'morning' | 'noon' | 'evening' | 'night';
  // Additional props for editing context simulation
  categoryName?: string;
  postName?: string;
  color?: string;
  texture?: 'solid' | 'striped' | 'dotted';
}

export interface ShiftVariant {
  id: string;
  name: string; // e.g., "基础班"
  shifts: ShiftItem[];
}

export interface PostTemplate {
  id: string;
  name: string; // e.g., "处警岗"
  icon: React.ElementType; 
  type: 'station' | 'patrol'; 
  variants: ShiftVariant[];
}

export interface ScheduleSlot {
  id: string; // "rowId-date-shift"
  timeLabel: string; // e.g., "早班"
  shiftTime?: string; // e.g., "06:00-12:00"
  status: 'empty' | 'filled' | 'conflict' | 'pending';
  assignedUser?: {
    id: string;
    name: string;
    avatarUrl?: string;
  };
  shiftType?: 'day' | 'middle' | 'night' | 'off'; // For color coding
  // For dropped shift styles
  customColor?: string;
  customTexture?: 'solid' | 'striped' | 'dotted';
  iconType?: 'morning' | 'noon' | 'evening' | 'night' | 'off';
}

export interface ScheduleRow {
  id: string;
  name: string;
  required: number;
  type: 'post' | 'rotation';
  postCategory?: {
    name: string;
    color?: string;
  };
  slots: ScheduleSlot[];
}

// ─── Icon mapping ─────────────────────────────────────────

const ICON_MAP: Record<PostIconKey, React.ElementType> = {
  'shield': Shield,
  'map-pin': MapPin,
  'car': Car,
  'eye': Eye,
  'scan': ScanLine,
  'radio': Radio,
};

// ─── Adapter: data → component model ──────────────────────

function toPostTemplate(data: PostTemplateData): PostTemplate {
  return {
    id: data.id,
    name: data.name,
    icon: ICON_MAP[data.iconKey] ?? Shield,
    type: data.type,
    variants: data.variants.map(v => ({
      id: v.id,
      name: v.name,
      shifts: v.shifts.map(s => ({ ...s })),
    })),
  };
}

// ─── Public helpers ───────────────────────────────────────

export const generateShifts = generateShiftsFromData;

/**
 * 获取指定站点的岗位模板（已映射为组件可用的 PostTemplate 格式）。
 * 默认为"城市广场"站。
 */
export function getTemplatesForStation(stationName = '城市广场'): PostTemplate[] {
  return getPostsByStation(stationName).map(toPostTemplate);
}

/** 向后兼容：默认导出城市广场站的岗位数据 */
export const INITIAL_TEMPLATES: PostTemplate[] = getTemplatesForStation('城市广场');

// ─── Hydration: 预置铺岗数据 → 带运行时 ID 的 ScheduleRow[] ─

/**
 * 将纯数据 ScheduleRowData[] 注入运行时唯一 ID，转为组件可用的 ScheduleRow[]。
 * @param stationName 站点名称
 * @param existingRowCount 已有行数（用于编号续接）
 * @returns 带 ID 的 ScheduleRow[] 或 null（无预置数据时）
 */
export function hydrateAutoSchedule(
  stationName: string,
  existingRowCount = 0,
): ScheduleRow[] | null {
  const result = getAutoScheduleByStation(stationName);
  if (!result) return null;

  const ts = Date.now();
  return result.rows.map((row, rowIndex) => {
    const rowId = `auto-row-${rowIndex}-${ts}`;
    return {
      id: rowId,
      name: `岗位需求 ${existingRowCount + rowIndex + 1}`,
      required: row.required,
      type: row.type,
      postCategory: {
        name: row.postCategoryName,
        color: row.postCategoryColor,
      },
      slots: row.slots.map((slot, dayIndex) => ({
        id: `${rowId}-${dayIndex}`,
        timeLabel: slot.timeLabel,
        shiftTime: slot.shiftTime,
        status: 'pending' as const,
        shiftType: slot.shiftType,
        customColor: slot.color,
        iconType: slot.iconType,
      })),
    };
  });
}