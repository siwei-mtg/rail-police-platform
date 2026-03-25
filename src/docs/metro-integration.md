# 绍兴地铁地图集成 - Atomic Design 架构说明

## 概述
本次更新在战略视窗中集成了绍兴地铁1号线的真实地理数据，严格遵循 Atomic Design 原则进行组件设计。

## 数据文件
- `/data/shaoxing_metro_lines.json` - 地铁线路 GeoJSON 数据
- `/data/shaoxing_metro_stations.json` - 地铁站点 GeoJSON 数据（共39个站点）

## Atomic Design 组件层级

### Atoms (原子组件)
基础、不可再分的 UI 元素，负责单一职责。

#### 1. `MetroLineLayer.tsx`
- **职责**: 渲染单条地铁线路
- **输入**: MetroLineFeature (线路 GeoJSON)
- **功能**: 
  - 经纬度坐标投影
  - SVG 路径绘制
  - 发光效果样式

#### 2. `MetroStationMarker.tsx`
- **职责**: 渲染单个地铁站点标记
- **输入**: MetroStationFeature (站点 GeoJSON)
- **功能**:
  - 站点位置投影
  - 多层圆形标记（外圈光晕、中圈、内圈）
  - 悬浮显示站点名称
  - 点击交互支持

### Molecules (分子组件)
组合多个原子组件形成功能单元。

#### 1. `MetroMapLayer.tsx`
- **职责**: 组合所有地铁线路和站点形成完整地铁图层
- **组合**: MetroLineLayer + MetroStationMarker
- **功能**:
  - 批量渲染所有线路和站点
  - 统一管理图层样式
  - 站点点击事件传递

#### 2. `MetroInfoPanel.tsx`
- **职责**: 显示选中站点的详细信息面板
- **功能**:
  - 站点中英文名称
  - 地理坐标显示
  - 关闭按钮交互

### Organisms (有机体组件)
组合分子组件构建复杂业务模块。

#### `TrafficMapGL.tsx` (已更新)
- **职责**: 完整的交通地图可视化系统
- **集成的地铁相关组件**:
  - MetroMapLayer (地铁图层)
  - MetroInfoPanel (站点信息面板)
- **新增功能**:
  - 加载并解析 GeoJSON 数据
  - 地铁图层与事故热力图共存
  - 站点选择状态管理

### Pages (页面组件)
完整的页面实现。

#### `AccidentDashboard.tsx` (战略视窗)
- **使用**: TrafficMapGL 组件
- **效果**: 地图背景上同时显示事故分布和地铁线路网络

## 数据流

```
GeoJSON 文件 
  ↓
TrafficMapGL (加载数据)
  ↓
MetroMapLayer (分发数据)
  ↓
MetroLineLayer + MetroStationMarker (渲染)
  ↓
用户交互 → MetroInfoPanel (信息展示)
```

## 投影算法
使用简单的线性投影将 WGS84 经纬度坐标映射到 SVG 百分比坐标系：

```typescript
// 绍兴地铁覆盖范围
bounds = {
  minLng: 120.30, maxLng: 120.68,
  minLat: 29.90, maxLat: 30.20
}

// 投影公式
x = ((lng - minLng) / (maxLng - minLng)) * 100
y = 100 - ((lat - minLat) / (maxLat - minLat)) * 100
```

## 样式设计
- **线路颜色**: Cyan (#06b6d4) - 与科技主题一致
- **站点标记**: 三层圆形设计（光晕 + 主体 + 内核）
- **发光效果**: 使用 CSS `drop-shadow` 滤镜
- **动画**: 站点外圈脉冲动画，悬浮渐显标签

## 使用示例

```tsx
// 在战略视窗中自动加载显示
<TrafficMapGL 
  filter={mapFilter} 
  onMarkerClick={setSelectedAccident}
/>
```

地铁图层会自动叠加在地图背景上，与事故标记和热力图协同显示。

## 扩展性
遵循 Atomic Design 原则，后续可轻松扩展：
- 添加新的地铁线路（不同颜色）
- 支持多条线路的换乘站标识
- 添加线路筛选功能
- 实现站点之间的路径规划

## 注意事项
1. 所有组件都使用 TypeScript 确保类型安全
2. 保持单一职责原则，每个组件只做一件事
3. 使用 `useMemo` 优化 GeoJSON 数据解析性能
4. SVG 渲染性能良好，可支持大量站点和复杂线路
