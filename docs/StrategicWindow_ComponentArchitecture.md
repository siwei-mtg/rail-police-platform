# StrategicWindow.tsx 组件架构文档

## 📋 概述

`StrategicWindow.tsx` 是交通事故/警情大屏的首页，是系统的默认首页，采用 **Atomic Design** 设计模式。该页面主要展示实时交通事故、警情统计和地图监控信息。

- **原子 (Atoms)**: 基础 UI 单元
- **分子 (Molecules)**: 由原子组成的功能单元，主要用于图表和时间选择
- **生物 (Organisms)**: 复杂的 UI 区块，包括地图、弹窗和监控面板

---

## 📦 组件清单

### 🔷 原子 (Atoms) - 1 个

| 组件名称 | 描述 | 复用次数 |
|---------|------|--------|
| `AmbientGlow` | 背景光晕效果装饰 | 2 |

---

### 🔹 分子 (Molecules) - 6 个

| 组件名称 | 描述 | 复用次数 | 依赖原子 |
|---------|------|--------|--------|
| `TechBarChart` | 条形图表组件 | 1 | - |
| `TechCard` | 科技卡片容器 | 5 | - |
| `TechPictorialBar` | 象形柱状图 | 1 | - |
| `TechRankList` | 排名列表组件 | 1 | TrendIndicator |
| `TechRoseChart` | 玫瑰图表组件 | 2 | - |
| `TimePeriodSelector` | 时间周期选择器 | 2 | - |

---

### 🔴 生物 (Organisms) - 7 个

| 组件名称 | 描述 | 复用次数 | 主要依赖 |
|---------|------|--------|--------|
| `AccidentDetailDialog` | 事故详情对话框 | 2 | InfoRow (M), TrafficMapGL (O) |
| `AllCamerasModal` | 全部摄像头弹窗 | 1 | ResourceTreeNode (M), VideoFeedCard (M) |
| `LeafletMetroMap` | 地铁地图（Leaflet） | 4 | 多个地图相关 Molecules |
| `SmartSearchModal` | 智能搜索弹窗 | 2 | - |
| `SurveillanceWall` | 监控墙面板 | 1 | SurveillanceFeedItem (M) |
| `TechKpiCard` | KPI 关键指标卡片 | 1 | TrendIndicator (A) |
| `TrafficMapGL` | 交通地图（WebGL） | 3 | 多个地图相关 Molecules & Atoms |

---

## 🏗️ 依赖关系图

### 完整依赖树

```mermaid
graph TD
    StrategicWindow["🔵 StrategicWindow<br/>(Page)"]

    %% Atoms
    AmbientGlow["🔷 AmbientGlow<br/>(Atom)"]
    TrendIndicator["🔷 TrendIndicator<br/>(Atom)"]
    HeatmapLayer["🔷 HeatmapLayer<br/>(Atom)"]
    MetroLineLayer["🔷 MetroLineLayer<br/>(Atom)"]
    MetroStationMarker["🔷 MetroStationMarker<br/>(Atom)"]
    StaticMapBackground["🔷 StaticMapBackground<br/>(Atom)"]

    %% Molecules - Direct
    TechBarChart["🔹 TechBarChart<br/>(Molecule)"]
    TechCard["🔹 TechCard<br/>(Molecule)"]
    TechPictorialBar["🔹 TechPictorialBar<br/>(Molecule)"]
    TechRankList["🔹 TechRankList<br/>(Molecule)"]
    TechRoseChart["🔹 TechRoseChart<br/>(Molecule)"]
    TimePeriodSelector["🔹 TimePeriodSelector<br/>(Molecule)"]

    %% Molecules - Supporting
    InfoRow["🔹 InfoRow<br/>(Molecule)"]
    ResourceTreeNode["🔹 ResourceTreeNode<br/>(Molecule)"]
    VideoFeedCard["🔹 VideoFeedCard<br/>(Molecule)"]
    SurveillanceFeedItem["🔹 SurveillanceFeedItem<br/>(Molecule)"]
    InteractiveMapBoard["🔹 InteractiveMapBoard<br/>(Molecule)"]
    MapControls["🔹 MapControls<br/>(Molecule)"]
    MapLegend["🔹 MapLegend<br/>(Molecule)"]
    MetroInfoPanel["🔹 MetroInfoPanel<br/>(Molecule)"]
    MetroMapLayer["🔹 MetroMapLayer<br/>(Molecule)"]
    AnomalyListItem["🔹 AnomalyListItem<br/>(Molecule)"]
    PoliceUnitCard["🔹 PoliceUnitCard<br/>(Molecule)"]

    %% Organisms
    AccidentDetailDialog["🔴 AccidentDetailDialog<br/>(Organism)"]
    AllCamerasModal["🔴 AllCamerasModal<br/>(Organism)"]
    LeafletMetroMap["🔴 LeafletMetroMap<br/>(Organism)"]
    SmartSearchModal["🔴 SmartSearchModal<br/>(Organism)"]
    SurveillanceWall["🔴 SurveillanceWall<br/>(Organism)"]
    TechKpiCard["🔴 TechKpiCard<br/>(Organism)"]
    TrafficMapGL["🔴 TrafficMapGL<br/>(Organism)"]

    %% StrategicWindow 直接依赖
    StrategicWindow --> AmbientGlow

    StrategicWindow --> TechBarChart
    StrategicWindow --> TechCard
    StrategicWindow --> TechPictorialBar
    StrategicWindow --> TechRankList
    StrategicWindow --> TechRoseChart
    StrategicWindow --> TimePeriodSelector

    StrategicWindow --> AccidentDetailDialog
    StrategicWindow --> AllCamerasModal
    StrategicWindow --> LeafletMetroMap
    StrategicWindow --> SmartSearchModal
    StrategicWindow --> SurveillanceWall
    StrategicWindow --> TechKpiCard
    StrategicWindow --> TrafficMapGL

    %% TechRankList 依赖
    TechRankList --> TrendIndicator

    %% TechKpiCard 依赖
    TechKpiCard --> TrendIndicator

    %% AccidentDetailDialog 内部依赖
    AccidentDetailDialog --> InfoRow
    AccidentDetailDialog --> TrafficMapGL

    %% AllCamerasModal 内部依赖
    AllCamerasModal --> ResourceTreeNode
    AllCamerasModal --> VideoFeedCard

    %% LeafletMetroMap 内部依赖
    LeafletMetroMap --> MetroStationMarker
    LeafletMetroMap --> AnomalyListItem
    LeafletMetroMap --> MapControls
    LeafletMetroMap --> MapLegend
    LeafletMetroMap --> MetroInfoPanel
    LeafletMetroMap --> PoliceUnitCard

    %% SurveillanceWall 内部依赖
    SurveillanceWall --> SurveillanceFeedItem

    %% TrafficMapGL 内部依赖
    TrafficMapGL --> HeatmapLayer
    TrafficMapGL --> MetroLineLayer
    TrafficMapGL --> MetroStationMarker
    TrafficMapGL --> StaticMapBackground
    TrafficMapGL --> InteractiveMapBoard
    TrafficMapGL --> MapControls
    TrafficMapGL --> MapLegend
    TrafficMapGL --> MetroInfoPanel
    TrafficMapGL --> MetroMapLayer

    %% MetroMapLayer 和 MetroInfoPanel 的 Atom 依赖
    MetroMapLayer --> MetroLineLayer
    MetroMapLayer --> MetroStationMarker
    MetroInfoPanel --> MetroStationMarker

    %% Styling
    classDef pageStyle fill:#4B5BFF,stroke:#3A48CC,color:#fff,stroke-width:3px
    classDef atomStyle fill:#7C6EFF,stroke:#5D55CC,color:#fff,stroke-width:2px
    classDef moleculeStyle fill:#00D9FF,stroke:#00A8C4,color:#000,stroke-width:2px
    classDef organismStyle fill:#FF3366,stroke:#CC1A4D,color:#fff,stroke-width:2px

    class StrategicWindow pageStyle
    class AmbientGlow,TrendIndicator,HeatmapLayer,MetroLineLayer,MetroStationMarker,StaticMapBackground atomStyle
    class TechBarChart,TechCard,TechPictorialBar,TechRankList,TechRoseChart,TimePeriodSelector,InfoRow,ResourceTreeNode,VideoFeedCard,SurveillanceFeedItem,InteractiveMapBoard,MapControls,MapLegend,MetroInfoPanel,MetroMapLayer,AnomalyListItem,PoliceUnitCard moleculeStyle
    class AccidentDetailDialog,AllCamerasModal,LeafletMetroMap,SmartSearchModal,SurveillanceWall,TechKpiCard,TrafficMapGL organismStyle
```

---

## 🎯 分层依赖关系

### Level 1: StrategicWindow 直接依赖（14 个组件）

```mermaid
graph LR
    SW["StrategicWindow<br/>(Page)"]

    subgraph Atoms["🔷 Atoms (1)"]
        A1["AmbientGlow"]
    end

    subgraph Molecules["🔹 Molecules (6)"]
        M1["TechBarChart"]
        M2["TechCard"]
        M3["TechPictorialBar"]
        M4["TechRankList"]
        M5["TechRoseChart"]
        M6["TimePeriodSelector"]
    end

    subgraph Organisms["🔴 Organisms (7)"]
        O1["AccidentDetailDialog"]
        O2["AllCamerasModal"]
        O3["LeafletMetroMap"]
        O4["SmartSearchModal"]
        O5["SurveillanceWall"]
        O6["TechKpiCard"]
        O7["TrafficMapGL"]
    end

    SW --> A1
    SW --> M1
    SW --> M2
    SW --> M3
    SW --> M4
    SW --> M5
    SW --> M6
    SW --> O1
    SW --> O2
    SW --> O3
    SW --> O4
    SW --> O5
    SW --> O6
    SW --> O7

    classDef page fill:#4B5BFF,stroke:#3A48CC,color:#fff
    classDef atom fill:#7C6EFF,stroke:#5D55CC,color:#fff
    classDef molecule fill:#00D9FF,stroke:#00A8C4,color:#000
    classDef organism fill:#FF3366,stroke:#CC1A4D,color:#fff

    class SW page
    class A1 atom
    class M1,M2,M3,M4,M5,M6 molecule
    class O1,O2,O3,O4,O5,O6,O7 organism
```

### Level 2: 关键 Organisms 的内部依赖

```mermaid
graph TD
    subgraph LeafletMetroMap["🔴 LeafletMetroMap"]
        LM1["依赖 Atoms:<br/>MetroStationMarker"]
        LM2["依赖 Molecules:<br/>AnomalyListItem<br/>MapControls<br/>MapLegend<br/>MetroInfoPanel<br/>PoliceUnitCard"]
    end

    subgraph TrafficMapGL["🔴 TrafficMapGL"]
        TM1["依赖 Atoms:<br/>HeatmapLayer<br/>MetroLineLayer<br/>MetroStationMarker<br/>StaticMapBackground"]
        TM2["依赖 Molecules:<br/>InteractiveMapBoard<br/>MapControls<br/>MapLegend<br/>MetroInfoPanel<br/>MetroMapLayer"]
    end

    subgraph AccidentDetailDialog["🔴 AccidentDetailDialog"]
        AD1["依赖 Molecules:<br/>InfoRow"]
        AD2["依赖 Organisms:<br/>TrafficMapGL"]
    end

    subgraph AllCamerasModal["🔴 AllCamerasModal"]
        AC1["依赖 Molecules:<br/>ResourceTreeNode<br/>VideoFeedCard"]
    end

    subgraph SurveillanceWall["🔴 SurveillanceWall"]
        SW1["依赖 Molecules:<br/>SurveillanceFeedItem"]
    end

    classDef organism fill:#FF3366,stroke:#CC1A4D,color:#fff
    class LeafletMetroMap,TrafficMapGL,AccidentDetailDialog,AllCamerasModal,SurveillanceWall organism
```

### Level 3: Molecules 对 Atoms 的依赖

```mermaid
graph LR
    subgraph Molecules["🔹 Molecules"]
        M1["TechRankList"]
        M2["MetroMapLayer"]
        M3["MetroInfoPanel"]
    end

    subgraph Atoms["🔷 Atoms"]
        A1["TrendIndicator"]
        A2["MetroLineLayer"]
        A3["MetroStationMarker"]
    end

    M1 --> A1
    M2 --> A2
    M2 --> A3
    M3 --> A3

    classDef molecule fill:#00D9FF,stroke:#00A8C4,color:#000
    classDef atom fill:#7C6EFF,stroke:#5D55CC,color:#fff

    class M1,M2,M3 molecule
    class A1,A2,A3 atom
```

---

## 📊 组件统计

| 层级 | 数量 | 占比 | 说明 |
|------|------|------|------|
| **Atoms (原子)** | 6 | 21% | 直接依赖 1 个，间接依赖 5 个 |
| **Molecules (分子)** | 17 | 59% | 直接依赖 6 个，间接依赖 11 个 |
| **Organisms (生物)** | 7 | 24% | 全部直接依赖 |
| **总计** | **30** | 100% | - |

---

## 🎯 功能模块分组

### 📍 地图与位置模块 (最核心)
```
├─ LeafletMetroMap (Organism) - 地铁地图展示
├─ TrafficMapGL (Organism) - 交通热力图
└─ 依赖多个地图组件 (Molecules & Atoms)
```

### 📊 数据展示模块 (重点)
```
├─ TechBarChart (Molecule) - 警情时间分布
├─ TechRoseChart (Molecule) - 警情/预警类型分布
├─ TechRankList (Molecule) - TOP5 安检预警
├─ TechCard (Molecule) - 图表容器
└─ TechKpiCard (Organism) - 警情/预警数量卡片
```

### ⏱️ 交互控制模块
```
└─ TimePeriodSelector (Molecule) - 时间筛选（本日/本周/本月/本年）
```

### 📹 监控与查询模块
```
├─ SurveillanceWall (Organism) - 监控墙
├─ AllCamerasModal (Organism) - 全部摄像头弹窗
└─ SmartSearchModal (Organism) - 智能搜索
```

### 📋 详情展示模块
```
└─ AccidentDetailDialog (Organism) - 事故详情（包含地图嵌入）
```

### ✨ 装饰效果
```
└─ AmbientGlow (Atom) - 背景光晕
```

---

## 🔄 数据流向与功能流

```
┌─────────────────────────────────────┐
│     StrategicWindow (首页)          │
└─────────────────────────────────────┘
           │                │
     ┌─────┴────────┬────────┴─────┐
     │              │               │
  ┌──▼─────┐   ┌───▼───┐   ┌───────▼────┐
  │ 时间选择 │   │数据展示 │   │地图与监控  │
  └────┬────┘   └───┬───┘   └────┬──────┘
       │            │             │
       │    ┌───────┴──────┐      │
       │    │              │      │
    ┌──▼────▼──┐    ┌──────▼───┐ │
    │ KPI卡片  │    │ 图表组件  │ │
    │(TechKpiCard)│  │(TechChart)│ │
    └──────────┘    └─────┬────┘ │
                          │      │
                    ┌─────┴──────▼──┐
                    │ 地图交互面板  │
                    │ LeafletMetroMap
                    │ TrafficMapGL  │
                    └────┬──────────┘
                         │
                    ┌────▼──────┐
                    │详情弹窗    │
                    │监控查询    │
                    └───────────┘
```

---

## 🔗 高复用组件

| 组件 | 在 StrategicWindow 中的角色 | 复用次数 | 重要性 |
|------|---------------------------|--------|--------|
| `TechCard` | 图表容器包裹器 | 5 | ⭐⭐⭐⭐ 极高 |
| `LeafletMetroMap` | 地铁地图展示 | 4 | ⭐⭐⭐⭐ 极高 |
| `TrafficMapGL` | 热力地图展示 | 3 | ⭐⭐⭐⭐ 极高 |
| `TechRoseChart` | 饼图/玫瑰图 | 2 | ⭐⭐⭐ 高 |
| `TimePeriodSelector` | 时间筛选器 | 2 | ⭐⭐⭐ 高 |

---

## 📐 布局结构

```
┌─────────────────────────────────────────────────────┐
│           StrategicWindow 主页面                    │
├──────────────────┬────────────────┬────────────────┤
│   左侧：         │   中央：        │   右侧：       │
│   空间预留       │   地图展示      │   数据面板     │
│                  │   • LeafletMap  │   • 警情数量   │
│                  │   • TrafficMap  │   • 预警数量   │
│                  │                 │   • 时间筛选   │
├──────────────────┴────────────────┴────────────────┤
│   底部：图表展示区                                   │
│   ┌───────────┬───────────┬───────────┐           │
│   │警情时间   │警情类型   │TOP5 安检  │           │
│   │分布(Bar)  │分布(Rose) │预警(Rank) │           │
│   └───────────┴───────────┴───────────┘           │
├────────────────────────────────────────────────────┤
│   弹窗/交互：                                        │
│   • AccidentDetailDialog（点击事件时）             │
│   • AllCamerasModal（摄像头查看）                  │
│   • SmartSearchModal（搜索）                        │
└────────────────────────────────────────────────────┘
```

---

## ✅ 设计特点

✨ **高度集成**
- 单页展示多个功能：地图 + 图表 + 监控 + 查询

✨ **响应式交互**
- 时间选择器联动数据更新
- 地图点击触发详情弹窗

✨ **视觉层次清晰**
- 6 个高复用的 Molecules
- 7 个功能各异的 Organisms
- 层级关系明确

✨ **可维护性高**
- TechCard 作为通用容器
- 地图组件独立但可组合
- 弹窗模态化设计

---

## 🛠️ 常见使用场景

### 场景 1：修改图表样式
```
1. 找到相关图表组件（TechBarChart / TechRoseChart / TechRankList）
2. 这些都是 Molecules，可直接修改而不影响其他页面
3. TechCard 作为容器提供统一的样式框架
```

### 场景 2：添加新的地图交互
```
1. 选择 LeafletMetroMap 或 TrafficMapGL
2. 在其内部添加新的 Molecules
3. 更新交互逻辑，维持原有的 Organisms 接口
```

### 场景 3：修改数据面板
```
1. 找到 TechKpiCard (Organism)
2. 修改其 Props 和内部逻辑
3. 由于复用次数低（仅 1 次），改动影响范围小
```

---

## 📝 注意事项

⚠️ **TrafficMapGL 在 AccidentDetailDialog 中嵌入**
- 修改 TrafficMapGL 时需考虑弹窗场景
- 确保响应式设计在小尺寸容器中也有效

⚠️ **高复用的 Molecules 谨慎修改**
- TechCard (复用 5 次)、LeafletMetroMap (复用 4 次)
- 任何改动都会影响整个系统

⚠️ **地图组件性能关键**
- LeafletMetroMap 和 TrafficMapGL 都涉及大量渲染
- 优化首先考虑这两个组件

---

**文档更新日期**: 2026-03-25
**项目**: 绍兴轨交 - v0d
**参考**: PROJECT_ARCHITECTURE.md
**页面类型**: 首页（默认显示）
