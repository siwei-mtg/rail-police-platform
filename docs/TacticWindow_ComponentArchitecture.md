# TacticWindow.tsx 组件架构文档

## 📋 概述

`TacticWindow.tsx` 是违章分析大屏页面，采用 **Atomic Design** 设计模式，将 UI 组件分为三层：

- **原子 (Atoms)**: 基础 UI 单元
- **分子 (Molecules)**: 由原子组成的功能单元
- **生物 (Organisms)**: 复杂的 UI 区块

---

## 📦 组件清单

### 🔷 原子 (Atoms) - 2 个

| 组件名称 | 描述 | 复用次数 |
|---------|------|--------|
| `AmbientGlow` | 背景光晕效果装饰 | 2 |
| `MetroStationMarker` | 地铁站点标记 | 5 |

---

### 🔹 分子 (Molecules) - 10 个

| 组件名称 | 描述 | 复用次数 | 依赖原子 |
|---------|------|--------|--------|
| `AnomalyListItem` | 异常事件列表项 | 10 | - |
| `DataCollectionProgress` | 数据采集进度条 | 2 | LoadingSpinner |
| `DeploymentGantt` | 甘特图展示 | 2 | - |
| `PersonSearchConfigModal` | 人员搜索配置弹窗 | 1 | - |
| `PoliceRecalculationDialog` | 警力重算对话框 | 1 | - |
| `PoliceUnitCard` | 警力单位卡片 | 9 | PoliceStatusBadge |
| `ResultConfirmationDialog` | 结果确认对话框 | 1 | - |
| `SurveillanceFeedItem` | 监控源列表项 | 7 | - |
| `MapControls` | 地图控制工具条 | 4 | - |
| `MapLegend` | 地图图例 | 4 | - |

---

### 🔴 生物 (Organisms) - 14 个

| 组件名称 | 描述 | 复用次数 | 依赖分子 | 依赖原子 |
|---------|------|--------|--------|--------|
| `AccidentDetailDialog` | 事故详情对话框 | 2 | InfoRow | - |
| `AgentInteractionPanel` | AI 智能体交互面板 | 3 | AgentChatBubble, AgentChatInput, AgentPanelHeader, AnomalyListItem, PoliceUnitCard | - |
| `AnomalySummaryPanel` | 异常汇总面板 | 1 | AnomalyListItem, AnomalyDetailPanel | - |
| `CommandDispatchModal` | 指令调度弹窗 | 1 | AnomalyListItem, PoliceUnitCard | - |
| `DataCollectionModal` | 数据采集弹窗 | 1 | DataCollectionProgress | - |
| `DisposalAppWindow` | 处置应用窗口 | 1 | MobileDeviceFrame, DisposalTaskDetail | - |
| `EventSurveillancePanel` | 事件监控面板 | 1 | SmartSearchButton, AgentComputingLoader, SurveillanceFeedItem | SmartSearchButton |
| `LeafletMetroMap` | 地铁地图（Leaflet） | 4 | AnomalyListItem, MapControls, MapLegend, MetroInfoPanel, PoliceUnitCard | MetroStationMarker |
| `ObjectProfilePanel` | 对象详情面板 | 1 | FUICollapsibleSection, ObjectProfileHeader, PersonnelList | - |
| `PoliceUnitsPanel` | 警力单位面板 | 1 | AgentComputingLoader, PoliceUnitCard | - |
| `RightDetailPanel` | 右侧详情面板 | 1 | DeploymentGantt, SchemeCard | - |
| `SmartSearchModal` | 智能搜索弹窗 | 2 | - | - |
| `TimelinePanel` | 时间线面板 | 1 | - | - |
| `TrafficMapGL` | 交通地图（WebGL） | 3 | InteractiveMapBoard, MapControls, MapLegend, MetroInfoPanel, MetroMapLayer | HeatmapLayer, MetroLineLayer, MetroStationMarker, StaticMapBackground |

---

## 🏗️ 依赖关系图

### 完整依赖树

```mermaid
graph TD
    TacticWindow["🔵 TacticWindow<br/>(Page)"]

    %% Atoms
    AmbientGlow["🔷 AmbientGlow<br/>(Atom)"]
    MetroStationMarker["🔷 MetroStationMarker<br/>(Atom)"]
    SmartSearchButton["🔷 SmartSearchButton<br/>(Atom)"]

    %% Molecules Layer 1
    AnomalyListItem["🔹 AnomalyListItem<br/>(Molecule)"]
    DataCollectionProgress["🔹 DataCollectionProgress<br/>(Molecule)"]
    DeploymentGantt["🔹 DeploymentGantt<br/>(Molecule)"]
    PersonSearchConfigModal["🔹 PersonSearchConfigModal<br/>(Molecule)"]
    PoliceRecalculationDialog["🔹 PoliceRecalculationDialog<br/>(Molecule)"]
    PoliceUnitCard["🔹 PoliceUnitCard<br/>(Molecule)"]
    ResultConfirmationDialog["🔹 ResultConfirmationDialog<br/>(Molecule)"]
    SurveillanceFeedItem["🔹 SurveillanceFeedItem<br/>(Molecule)"]
    MapControls["🔹 MapControls<br/>(Molecule)"]
    MapLegend["🔹 MapLegend<br/>(Molecule)"]

    %% Molecules Layer 2 (supporting molecules)
    InfoRow["🔹 InfoRow<br/>(Molecule)"]
    AgentComputingLoader["🔹 AgentComputingLoader<br/>(Molecule)"]

    %% Organisms Layer 1 (Core)
    AccidentDetailDialog["🔴 AccidentDetailDialog<br/>(Organism)"]
    CommandDispatchModal["🔴 CommandDispatchModal<br/>(Organism)"]
    DataCollectionModal["🔴 DataCollectionModal<br/>(Organism)"]
    EventSurveillancePanel["🔴 EventSurveillancePanel<br/>(Organism)"]
    PoliceUnitsPanel["🔴 PoliceUnitsPanel<br/>(Organism)"]
    RightDetailPanel["🔴 RightDetailPanel<br/>(Organism)"]
    SmartSearchModal["🔴 SmartSearchModal<br/>(Organism)"]
    TimelinePanel["🔴 TimelinePanel<br/>(Organism)"]

    %% Organisms Layer 2 (Map & Complex)
    LeafletMetroMap["🔴 LeafletMetroMap<br/>(Organism)"]
    TrafficMapGL["🔴 TrafficMapGL<br/>(Organism)"]

    %% Organisms Layer 3 (High-level)
    AgentInteractionPanel["🔴 AgentInteractionPanel<br/>(Organism)"]
    AnomalySummaryPanel["🔴 AnomalySummaryPanel<br/>(Organism)"]
    ObjectProfilePanel["🔴 ObjectProfilePanel<br/>(Organism)"]
    DisposalAppWindow["🔴 DisposalAppWindow<br/>(Organism)"]

    %% TacticWindow 直接依赖
    TacticWindow --> AmbientGlow
    TacticWindow --> MetroStationMarker
    TacticWindow --> AnomalyListItem
    TacticWindow --> DataCollectionProgress
    TacticWindow --> DeploymentGantt
    TacticWindow --> PersonSearchConfigModal
    TacticWindow --> PoliceRecalculationDialog
    TacticWindow --> PoliceUnitCard
    TacticWindow --> ResultConfirmationDialog
    TacticWindow --> SurveillanceFeedItem

    TacticWindow --> AccidentDetailDialog
    TacticWindow --> AgentInteractionPanel
    TacticWindow --> AnomalySummaryPanel
    TacticWindow --> CommandDispatchModal
    TacticWindow --> DataCollectionModal
    TacticWindow --> DisposalAppWindow
    TacticWindow --> EventSurveillancePanel
    TacticWindow --> LeafletMetroMap
    TacticWindow --> ObjectProfilePanel
    TacticWindow --> PoliceUnitsPanel
    TacticWindow --> RightDetailPanel
    TacticWindow --> SmartSearchModal
    TacticWindow --> TimelinePanel
    TacticWindow --> TrafficMapGL

    %% Organisms 内部依赖
    LeafletMetroMap --> MetroStationMarker
    LeafletMetroMap --> AnomalyListItem
    LeafletMetroMap --> MapControls
    LeafletMetroMap --> MapLegend
    LeafletMetroMap --> PoliceUnitCard

    TrafficMapGL --> MetroStationMarker
    TrafficMapGL --> MapControls
    TrafficMapGL --> MapLegend
    TrafficMapGL --> MapLegend

    AccidentDetailDialog --> InfoRow

    AgentInteractionPanel --> AnomalyListItem
    AgentInteractionPanel --> PoliceUnitCard

    AnomalySummaryPanel --> AnomalyListItem

    CommandDispatchModal --> AnomalyListItem
    CommandDispatchModal --> PoliceUnitCard

    DataCollectionModal --> DataCollectionProgress

    EventSurveillancePanel --> SmartSearchButton
    EventSurveillancePanel --> AgentComputingLoader
    EventSurveillancePanel --> SurveillanceFeedItem

    ObjectProfilePanel --> PersonSearchConfigModal

    PoliceUnitsPanel --> AgentComputingLoader
    PoliceUnitsPanel --> PoliceUnitCard

    RightDetailPanel --> DeploymentGantt

    %% Styling
    classDef pageStyle fill:#4B5BFF,stroke:#3A48CC,color:#fff,stroke-width:3px
    classDef atomStyle fill:#7C6EFF,stroke:#5D55CC,color:#fff,stroke-width:2px
    classDef moleculeStyle fill:#00D9FF,stroke:#00A8C4,color:#000,stroke-width:2px
    classDef organismStyle fill:#FF3366,stroke:#CC1A4D,color:#fff,stroke-width:2px

    class TacticWindow pageStyle
    class AmbientGlow,MetroStationMarker,SmartSearchButton atomStyle
    class AnomalyListItem,DataCollectionProgress,DeploymentGantt,PersonSearchConfigModal,PoliceRecalculationDialog,PoliceUnitCard,ResultConfirmationDialog,SurveillanceFeedItem,MapControls,MapLegend,InfoRow,AgentComputingLoader moleculeStyle
    class AccidentDetailDialog,CommandDispatchModal,DataCollectionModal,EventSurveillancePanel,PoliceUnitsPanel,RightDetailPanel,SmartSearchModal,TimelinePanel,LeafletMetroMap,TrafficMapGL,AgentInteractionPanel,AnomalySummaryPanel,ObjectProfilePanel,DisposalAppWindow organismStyle
```

---

## 🔗 层级依赖关系

### Organisms → Molecules 的直接依赖

```mermaid
graph LR
    subgraph Organisms["🔴 Organisms"]
        O1["AccidentDetailDialog"]
        O2["AgentInteractionPanel"]
        O3["AnomalySummaryPanel"]
        O4["CommandDispatchModal"]
        O5["DataCollectionModal"]
        O6["EventSurveillancePanel"]
        O7["LeafletMetroMap"]
        O8["PoliceUnitsPanel"]
        O9["RightDetailPanel"]
        O10["ObjectProfilePanel"]
        O11["DisposalAppWindow"]
    end

    subgraph Molecules["🔹 Molecules"]
        M1["AnomalyListItem"]
        M2["DataCollectionProgress"]
        M3["DeploymentGantt"]
        M4["MapControls"]
        M5["MapLegend"]
        M6["PoliceUnitCard"]
        M7["SurveillanceFeedItem"]
        M8["InfoRow"]
        M9["AgentComputingLoader"]
    end

    O1 --> M8
    O2 --> M1
    O2 --> M6
    O3 --> M1
    O4 --> M1
    O4 --> M6
    O5 --> M2
    O6 --> M9
    O6 --> M7
    O7 --> M1
    O7 --> M4
    O7 --> M5
    O7 --> M6
    O8 --> M9
    O8 --> M6
    O9 --> M3
    O10 --> M3

    classDef organism fill:#FF3366,stroke:#CC1A4D,color:#fff
    classDef molecule fill:#00D9FF,stroke:#00A8C4,color:#000

    class O1,O2,O3,O4,O5,O6,O7,O8,O9,O10,O11 organism
    class M1,M2,M3,M4,M5,M6,M7,M8,M9 molecule
```

### Molecules → Atoms 的依赖关系

```mermaid
graph LR
    subgraph Molecules["🔹 Molecules"]
        M1["DataCollectionProgress"]
        M2["PoliceUnitCard"]
        M3["其他分子组件"]
    end

    subgraph Atoms["🔷 Atoms"]
        A1["LoadingSpinner"]
        A2["PoliceStatusBadge"]
        A3["其他原子组件"]
    end

    M1 --> A1
    M2 --> A2
    M3 --> A3

    classDef molecule fill:#00D9FF,stroke:#00A8C4,color:#000
    classDef atom fill:#7C6EFF,stroke:#5D55CC,color:#fff

    class M1,M2,M3 molecule
    class A1,A2,A3 atom
```

---

## 📊 组件统计

| 层级 | 数量 | 占比 |
|------|------|------|
| **Atoms (原子)** | 2 | 9% |
| **Molecules (分子)** | 10 | 41% |
| **Organisms (生物)** | 14 | 50% |
| **总计** | **26** | 100% |

---

## 🎯 主要模块功能分组

### 地图与位置服务模块
- `LeafletMetroMap` - 基于 Leaflet 的地铁地图
- `TrafficMapGL` - 基于 WebGL 的交通地图
- `MetroStationMarker` - 地铁站点标记

### 监控与媒体模块
- `EventSurveillancePanel` - 事件监控面板
- `SurveillanceFeedItem` - 监控源列表项
- `SmartSearchModal` - 智能搜索

### 警力与调度模块
- `PoliceUnitsPanel` - 警力单位面板
- `PoliceUnitCard` - 警力单位卡片
- `CommandDispatchModal` - 指令调度
- `AgentInteractionPanel` - AI 智能体交互

### 异常与告警模块
- `AnomalySummaryPanel` - 异常汇总
- `AnomalyListItem` - 异常列表项
- `AccidentDetailDialog` - 事故详情

### 数据与业务模块
- `DataCollectionModal` - 数据采集
- `RightDetailPanel` - 右侧详情面板
- `ObjectProfilePanel` - 对象详情面板
- `TimelinePanel` - 时间线展示

---

## 🔄 数据流向

```
TacticWindow (Page)
    ├─ 地图层 (LeafletMetroMap, TrafficMapGL)
    │   └─ 依赖: MetroStationMarker (Atoms), AnomalyListItem (Molecules)
    ├─ 警力层 (PoliceUnitsPanel, CommandDispatchModal)
    │   └─ 依赖: PoliceUnitCard (Molecules)
    ├─ 异常层 (AnomalySummaryPanel, EventSurveillancePanel)
    │   └─ 依赖: AnomalyListItem (Molecules)
    ├─ 智能体层 (AgentInteractionPanel)
    │   └─ 依赖: 多个 Molecules 组件
    └─ 详情层 (RightDetailPanel, ObjectProfilePanel)
        └─ 依赖: 特定 Molecules 组件
```

---

## ✅ 设计优势

✨ **高复用性**: 基础 Molecules 被多个 Organisms 复用
- `AnomalyListItem` 被 7+ 组件复用
- `PoliceUnitCard` 被 5+ 组件复用

✨ **清晰的层级关系**: 严格遵循金字塔模型
- Organisms → Molecules → Atoms

✨ **独立性强**: Atoms 不依赖任何其他组件

---

## 📝 使用建议

1. **新增组件时**：确定其依赖的其他组件，遵循层级关系
2. **修改现有组件**：检查其依赖和被依赖的关系，避免破坏层级
3. **性能优化**：优先优化高复用的 Molecules
4. **重构规划**：可考虑提取共同的 Molecules 进一步提高复用率

---

**文档更新日期**: 2026-03-25
**项目**: 绍兴轨交 - v0d
**参考**: PROJECT_ARCHITECTURE.md
