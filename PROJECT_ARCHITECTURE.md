# 绍兴轨交项目架构手册 (Project Architecture Manual)

本项目采用 **Atomic Design (原子设计)** 模式进行组件化开发，旨在提高代码的复用性、可维护性和视觉一致性。

## 1. 架构核心概念

我们将 UI 划分为五个层级：
- **Atoms (原子)**: 最基础的 UI 单元（如：图标、徽章、装饰性背景）。
- **Molecules (分子)**: 由原子组成的简单功能单元（如：KPI 卡片、信息行、简单按钮）。
- **Organisms (生物)**: 复杂的 UI 区块，由分子和原子组成（如：侧边栏、地图组件、监控墙、弹出表单）。
- **Templates (模板)**: 定义页面排版的容器，通常通过 props 接收 Organisms。
- **Pages (页面)**: 最终交付的视图，注入真实/模拟数据并组合模板与生物。

---

## 2. 组件清单 (Component Inventory)

### 2.1 Pages (页面)
页面是系统的顶层视图，负责业务逻辑的聚合。
- `StrategicWindow.tsx`: 交通事故/警情大屏
- `Workbench.tsx`: 运营指挥中心大屏
- `PortalPage.tsx`: 系统主门户/工作台
- `PatrolManagementPage.tsx`: 巡检管理页面
- `SchedulingPage.tsx`: 排班管理页面
- `TacticWindow.tsx`: 违章分析大屏
- `AgentStore.tsx`: AI 智能体仓库
- `SystemMapPage.tsx`: 系统拓扑图页面
- ... (共 18 个页面)

### 2.2 Templates (模板)
模板决定了页面的骨架。
- `CenterConsoleLayout.tsx`: 中间控制台布局（典型的大屏布局，包含顶部标题区、中间主图区、底部卡片区）
- `FixedResolutionLayout.tsx`: 固定分辨率布局（用于 1920x1080 适配）
- `PortalLayout.tsx`: 门户类平铺布局

### 2.3 Organisms (生物)
具有独立业务意义的复杂模块。
- **地图类**: `TrafficMapGL`, `LeafletMetroMap`, `PatrolMap`, `DomainDistributionMap`
- **监控类**: `SurveillanceWall`, `EventSurveillancePanel`, `HorizontalSurveillanceWall`
- **列表/侧边栏**: `IncidentListSidebar`, `OrgSidebar`, `CameraSidebar`, `AssetListPanel`
- **弹窗/表单**: `AccidentDetailDialog`, `CommandDispatchModal`, `PersonnelEntryForm`
- **特定领域**: `ScheduleBoard` (排班表), `IntelligenceGraph` (情报图谱)

### 2.4 Molecules (分子)
高度复用的功能性组件。
- **图表类**: `TechBarChart`, `TechRoseChart`, `TechRankList`, `TechAreaChart`
- **卡片类**: `TechCard`, `CoreKpiCard`, `AgentDispatchCard`, `AnomalyCard`
- **交互类**: `AgentChatBubble`, `CommonQuestionItem`, `StationSelector`
- **指标类**: `DataMetricCard`, `AttendanceStatsBar`

### 2.5 Atoms (原子)
最基础的视觉元素。
- **装饰**: `AmbientGlow`, `GlowingOrb`, `HeaderDecorations`, `MapGridBackground`
- **状态**: `StatusBadge`, `PoliceStatusBadge`, `AttendanceStatusBadge`
- **交互**: `SmartSearchButton`, `ExternalLinkButton`, `AgentAvatar`
- **地理元素**: `MetroStationMarker`, `PatrolPoint`, `MapNodeIcon`

---

## 3. 架构复用关系 (Architecture & Reuse)

### 3.1 引用层次结构
复用关系严格遵循以下金字塔模型：

```mermaid
graph TD
    Page --> Template
    Page --> Organism
    Template --> Organism
    Organism --> Molecule
    Organism --> Atom
    Molecule --> Atom
```

### 3.2 典型复用模式
1.  **Layout 复用**: `CenterConsoleLayout` 被多个大屏页面（如 `StrategicWindow`, `Workbench`）引用，通过传入不同的 `title` 和 `cards` 实现差异化。
2.  **Chart 组件化**: `TechCard` 作为基础容器，内部包裹 `TechRoseChart` 或 `TechRankList` 等分子组件，广泛分布在各大数据面板中。
3.  **Map Layer 抽象**: `LeafletMetroMap` (Organism) 使用了 `MetroStationMarker` (Atom) 和 `MetroLineLayer` (Atom)，实现了复杂的轨道交通图层展示。
4.  **AI 交互体系**: `AgentInteractionPanel` (Organism) 组合了 `AgentChatBubble` (Molecule) 和 `AgentThoughtStep` (Molecule)，并最终使用 `AgentAvatar` (Atom)。

---

## 4. 样式规范 (Styling Standards)
- **CSS**: 采用原生的 Vanilla CSS 或 Tailwind CSS 类名（见 `StrategicWindow` 中的 `className` 使用）。
- **主题化**: 使用 CSS 变量（Variables）或常量对象（如 `THEME` object）控制赛博朋克/科技感视觉（Cyan/Blue 主色调）。
- **高保真设计**: 结合 Figma 导出的 SVG 路径（`imports/` 目录）和磨砂玻璃效果（`backdrop-blur-md`）。
## 5. 组组件依赖与复用统计 (Component Dependencies & Reuse Stats)

### 5.1 Atoms 层级
| 组件名称 | 复用次数 | 依赖项 |
| :--- | :--- | :--- |
| `MetroStationMarker` | 5 | - |
| `GlassPanel` | 3 | - |
| `LoadingSpinner` | 3 | - |
| `AmbientGlow` | 2 | - |
| `HeaderPaths` | 2 | - |
| `MetroLineLayer` | 2 | - |
| `TrendIndicator` | 2 | - |
| `ConnectionLine` | 2 | - |
| `AgentAvatar` | 1 | - |
| `AttendanceStatCard` | 1 | - |
| `AttendanceStatusBadge` | 1 | - |
| `DateTimeWeather` | 1 | - |
| `GlowingOrb` | 1 | - |
| `HeaderDecorations` | 1 | HeaderPaths (atoms) |
| `HeatmapLayer` | 1 | - |
| `PoliceStatusBadge` | 1 | - |
| `SectionHeader` | 1 | - |
| `SmartSearchButton` | 1 | - |
| `StaticMapBackground` | 1 | - |
| `StatusBadge` | 1 | - |
| `ThinkingIndicator` | 1 | - |
| `TypewriterText` | 1 | - |
| `TypingText` | 1 | - |
| `VoronoiCell` | 1 | - |
| `PatrolPoint` | 1 | - |
| `MapNodeIcon` | 1 | - |
| `RegionLabel` | 1 | - |
| `ExternalLinkButton` | 0 | - |
| `MapGridBackground` | 0 | - |
| `MapVectorLayer` | 0 | - |

### 5.2 Molecules 层级
| 组件名称 | 复用次数 | 依赖项 |
| :--- | :--- | :--- |
| `AnomalyListItem` | 10 | - |
| `PoliceUnitCard` | 9 | PoliceStatusBadge (atoms) |
| `SurveillanceFeedItem` | 7 | - |
| `TechCard` | 5 | - |
| `PatrolPlanCard` | 5 | - |
| `MapControls` | 4 | - |
| `MapLegend` | 4 | - |
| `AgentComputingLoader` | 3 | - |
| `AgentTodoList` | 3 | TypewriterText (atoms) |
| `InfoRow` | 3 | - |
| `AgentChatBubble` | 2 | AgentAvatar (atoms), AgentDispatchCard (molecules), AgentReasoningBlock (molecules), AgentSearchResultCard (molecules), AgentThoughtStep (molecules), AgentTodoList (molecules), AgentUpdateCard (molecules), AgentVerificationCard (molecules), AnomalyListItem (molecules), PoliceUnitCard (molecules) |
| `AgentReasoningBlock` | 2 | TypingText (atoms) |
| `AgentThoughtStep` | 2 | - |
| `AssistantCard` | 2 | - |
| `DataCollectionProgress` | 2 | LoadingSpinner (atoms) |
| `DeploymentGantt` | 2 | - |
| `FUICollapsibleSection` | 2 | - |
| `MessageActionBar` | 2 | - |
| `MetroInfoPanel` | 2 | MetroStationMarker (atoms) |
| `ResourceTreeNode` | 2 | - |
| `SchemeCard` | 2 | - |
| `StationSelector` | 2 | data (organisms) |
| `TechRoseChart` | 2 | - |
| `TimePeriodSelector` | 2 | - |
| `VideoFeedCard` | 2 | - |
| `AgentChatInput` | 1 | - |
| `AgentDispatchCard` | 1 | AnomalyListItem (molecules), PoliceUnitCard (molecules) |
| `AgentPanelHeader` | 1 | StatusBadge (atoms) |
| `AgentSearchResultCard` | 1 | - |
| `AgentUpdateCard` | 1 | PoliceUnitCard (molecules) |
| `AgentVerificationCard` | 1 | - |
| `AttendanceOrgSidebar` | 1 | SharedOrgSidebar (organisms) |
| `AttendanceStatsBar` | 1 | AttendanceStatCard (atoms) |
| `AttendanceWarningCard` | 1 | - |
| `CommonQuestionItem` | 1 | - |
| `ConsoleCard` | 1 | - |
| `DataMetricCard` | 1 | - |
| `DrillDownResult` | 1 | - |
| `HeaderTitle` | 1 | HeaderPaths (atoms) |
| `InteractiveMapBoard` | 1 | - |
| `KnowledgeAnswerCard` | 1 | - |
| `KnowledgeGraphNode` | 1 | - |
| `MessageBubble` | 1 | MessageActionBar (molecules) |
| `MetroMapLayer` | 1 | MetroLineLayer (atoms), MetroStationMarker (atoms) |
| `MobileDeviceFrame` | 1 | - |
| `ObjectProfileHeader` | 1 | - |
| `PageHeader` | 1 | - |
| `PersonSearchConfigModal` | 1 | - |
| `PersonnelList` | 1 | - |
| `PoliceRecalculationDialog` | 1 | - |
| `ResultConfirmationDialog` | 1 | - |
| `ResultGridMessage` | 1 | MessageActionBar (molecules), SurveillanceFeedItem (molecules), SurveillanceQuadGrid (organisms), data (organisms) |
| `SectionDivider` | 1 | - |
| `TechBarChart` | 1 | - |
| `TechPictorialBar` | 1 | - |
| `TechRankList` | 1 | TrendIndicator (atoms) |
| `ThinkingProcess` | 1 | AgentReasoningBlock (molecules), AgentTodoList (molecules) |
| `VoronoiMap` | 1 | VoronoiCell (atoms) |
| `WorkbenchDropdown` | 1 | PortalSidebar (organisms) |
| `PassengerTimeline` | 1 | - |
| `PassengerWarningHistory` | 1 | - |
| `AnomalyCard` | 1 | - |
| `MapConstructionState` | 1 | - |
| `NetworkRegion` | 1 | RegionLabel (atoms) |
| `SystemNode` | 1 | MapNodeIcon (atoms) |
| `AISearchProcessing` | 0 | LoadingSpinner (atoms) |
| `ActivityLogItem` | 0 | - |
| `AnalysisLoader` | 0 | - |
| `CoreKpiCard` | 0 | - |
| `EmergencyAlertDialog` | 0 | - |
| `SecondaryKpiCard` | 0 | - |
| `ShiftCell` | 0 | - |
| `TechAreaChart` | 0 | - |
| `TechBubbleChart` | 0 | - |
| `TechRingChart` | 0 | - |
| `TechTreeMap` | 0 | - |

### 5.3 Organisms 层级
| 组件名称 | 复用次数 | 依赖项 |
| :--- | :--- | :--- |
| `data` | 16 | - |
| `LeafletMetroMap` | 4 | MetroStationMarker (atoms), AnomalyListItem (molecules), MapControls (molecules), MapLegend (molecules), MetroInfoPanel (molecules), PoliceUnitCard (molecules), data (organisms) |
| `PortalSidebar` | 4 | - |
| `AgentInteractionPanel` | 3 | AgentChatBubble (molecules), AgentChatInput (molecules), AgentPanelHeader (molecules), AnomalyListItem (molecules), PoliceUnitCard (molecules) |
| `KnowledgeGraph` | 3 | KnowledgeGraphNode (molecules) |
| `TaskMonitorPanel` | 3 | - |
| `TrafficMapGL` | 3 | HeatmapLayer (atoms), MetroLineLayer (atoms), MetroStationMarker (atoms), StaticMapBackground (atoms), InteractiveMapBoard (molecules), MapControls (molecules), MapLegend (molecules), MetroInfoPanel (molecules), MetroMapLayer (molecules), data (organisms) |
| `AccidentDetailDialog` | 2 | InfoRow (molecules), TrafficMapGL (organisms) |
| `PoliceResourceOrgChart` | 2 | - |
| `SharedOrgSidebar` | 2 | data (organisms) |
| `SmartSearchModal` | 2 | - |
| `SurveillanceQuadGrid` | 2 | SurveillanceFeedItem (molecules) |
| `AllCamerasModal` | 1 | ResourceTreeNode (molecules), VideoFeedCard (molecules), data (organisms) |
| `AnomalyDetailPanel` | 1 | LoadingSpinner (atoms), AgentComputingLoader (molecules), AnomalyListItem (molecules), FUICollapsibleSection (molecules), IntelligenceGraph (organisms) |
| `AnomalySummaryPanel` | 1 | AnomalyListItem (molecules), AnomalyDetailPanel (organisms) |
| `AssetListPanel` | 1 | - |
| `CaseDossier` | 1 | - |
| `ChatInputBar` | 1 | - |
| `CommandDispatchModal` | 1 | AnomalyListItem (molecules), PoliceUnitCard (molecules) |
| `CommonQuestionList` | 1 | CommonQuestionItem (molecules) |
| `CreateTaskForm` | 1 | TaskMonitorPanel (organisms), data (organisms) |
| `DashboardHeader` | 1 | DateTimeWeather (atoms), WorkbenchDropdown (molecules), FUIHeader (organisms), PortalSidebar (organisms) |
| `DataCollectionModal` | 1 | DataCollectionProgress (molecules) |
| `DisposalAppWindow` | 1 | MobileDeviceFrame (molecules), DisposalTaskDetail (organisms) |
| `DisposalTaskDetail` | 1 | InfoRow (molecules) |
| `DomainDistributionMap` | 1 | VoronoiMap (molecules) |
| `EventSurveillancePanel` | 1 | SmartSearchButton (atoms), AgentComputingLoader (molecules), SurveillanceFeedItem (molecules) |
| `FUIHeader` | 1 | HeaderDecorations (atoms), HeaderTitle (molecules) |
| `HorizontalSurveillanceWall` | 1 | SurveillanceFeedItem (molecules) |
| `IncidentListSidebar` | 1 | - |
| `IncidentRelationGraph` | 1 | KnowledgeGraph (organisms) |
| `IncidentWikiDetail` | 1 | SectionHeader (atoms) |
| `IntelligenceGraph` | 1 | KnowledgeGraph (organisms) |
| `ObjectProfilePanel` | 1 | FUICollapsibleSection (molecules), ObjectProfileHeader (molecules), PersonnelList (molecules) |
| `PoliceUnitsPanel` | 1 | AgentComputingLoader (molecules), PoliceUnitCard (molecules) |
| `PortalTopBar` | 1 | - |
| `RightDetailPanel` | 1 | DeploymentGantt (molecules), SchemeCard (molecules), CaseDossier (organisms), data (organisms) |
| `StoreHeader` | 1 | - |
| `SuggestionGrid` | 1 | - |
| `SurveillanceWall` | 1 | SurveillanceFeedItem (molecules) |
| `TaskDetailDrawer` | 1 | PoliceResourceOrgChart (organisms), TaskMonitorPanel (organisms) |
| `TechKpiCard` | 1 | TrendIndicator (atoms) |
| `TimelinePanel` | 1 | - |
| `WorkbenchHeader` | 1 | - |
| `AttendanceFeed` | 1 | AttendanceWarningCard (molecules) |
| `AttendanceList` | 1 | AttendanceStatusBadge (atoms) |
| `EquipmentAnalysisDashboard` | 1 | TechRoseChart (molecules) |
| `EquipmentCategorySidebar` | 1 | - |
| `EquipmentLiveList` | 1 | - |
| `EquipmentMetricsBar` | 1 | - |
| `PassengerHeader` | 1 | - |
| `PassengerIdentityCard` | 1 | PassengerTimeline (molecules) |
| `PassengerRelationPanel` | 1 | PassengerWarningHistory (molecules), KnowledgeGraph (organisms) |
| `PassengerTrajectoryPanel` | 1 | LeafletMetroMap (organisms) |
| `PatrolMap` | 1 | PatrolPoint (atoms), MapConstructionState (molecules) |
| `PatrolRouteDetail` | 1 | PatrolPlanCard (molecules) |
| `PatrolRouteForm` | 1 | PatrolPlanCard (molecules) |
| `PatrolSidebar` | 1 | PatrolPlanCard (molecules) |
| `PersonnelDetailPanel` | 1 | InfoRow (molecules) |
| `PersonnelEntryForm` | 1 | - |
| `PersonnelMainContent` | 1 | - |
| `AutoScheduleModal` | 1 | data (organisms) |
| `ScheduleBoard` | 1 | GlassPanel (atoms), data (organisms) |
| `ScheduleHeader` | 1 | StationSelector (molecules) |
| `ScheduleLeftSidebar` | 1 | GlassPanel (atoms), data (organisms) |
| `ScheduleRightSidebar` | 1 | GlassPanel (atoms), data (organisms) |
| `StationMapViewer` | 1 | StationProfilePage (pages) |
| `StationSidebarLeft` | 1 | StationProfilePage (pages) |
| `StationSidebarRight` | 1 | - |
| `ApplicationLayer` | 1 | ConnectionLine (atoms), SystemNode (molecules), data (organisms) |
| `NetworkLayer` | 1 | NetworkRegion (molecules), data (organisms) |
| `SystemMapCanvas` | 1 | ApplicationLayer (organisms), NetworkLayer (organisms) |
| `CameraDetailPanel` | 1 | - |
| `CameraSidebar` | 1 | ResourceTreeNode (molecules) |
| `VideoGrid` | 1 | VideoFeedCard (molecules) |
| `AIChatFloat` | 0 | AgentInteractionPanel (organisms) |
| `CategorySidebar` | 0 | - |
| `GothamScenario` | 0 | - |
| `HomePageCard` | 0 | TechCard (molecules) |
| `LiveAlertFeed` | 0 | TechCard (molecules) |
| `PortalChatInput` | 0 | - |
| `ScenarioOverlay` | 0 | TechCard (molecules) |
| `SchemeEvaluationSection` | 0 | SchemeCard (molecules) |
| `ShiftEditModal` | 0 | - |
| `TechSortableTable` | 0 | - |
| `TrafficMapBackground` | 0 | MapControls (molecules), MapLegend (molecules) |
| `TrafficMapWidget` | 0 | MapControls (molecules), MapLegend (molecules), TechCard (molecules) |
| `TrajectoryTimelinePanel` | 0 | - |
| `WorkbenchSidebar` | 0 | - |
| `AnomalySidebar` | 0 | AnomalyCard (molecules) |
| `PatrolDetailDrawer` | 0 | PatrolPlanCard (molecules) |
| `OrgSidebar` | 0 | - |

### 5.4 Templates 层级
| 组件名称 | 复用次数 | 依赖项 |
| :--- | :--- | :--- |
| `CenterConsoleLayout` | 1 | - |
| `FixedResolutionLayout` | 1 | - |
| `PortalLayout` | 1 | PortalSidebar (organisms) |

### 5.5 Pages 层级
| 组件名称 | 复用次数 | 依赖项 |
| :--- | :--- | :--- |
| `StationProfilePage` | 3 | StationSelector (molecules), StationMapViewer (organisms), StationSidebarLeft (organisms), StationSidebarRight (organisms) |
| `StrategicWindow` | 1 | AmbientGlow (atoms), TechBarChart (molecules), TechCard (molecules), TechPictorialBar (molecules), TechRankList (molecules), TechRoseChart (molecules), TimePeriodSelector (molecules), AccidentDetailDialog (organisms), AllCamerasModal (organisms), LeafletMetroMap (organisms), SmartSearchModal (organisms), SurveillanceWall (organisms), TechKpiCard (organisms), TrafficMapGL (organisms) |
| `AgentStore` | 1 | AssistantCard (molecules), StoreHeader (organisms) |
| `AttendancePage` | 1 | AttendanceOrgSidebar (molecules), AttendanceStatsBar (molecules), AttendanceFeed (organisms), AttendanceList (organisms) |
| `DataAssetsPage` | 1 | DataMetricCard (molecules), PageHeader (molecules), SectionDivider (molecules), AssetListPanel (organisms), DomainDistributionMap (organisms) |
| `EquipmentPage` | 1 | EquipmentAnalysisDashboard (organisms), EquipmentCategorySidebar (organisms), EquipmentLiveList (organisms), EquipmentMetricsBar (organisms) |
| `CasesProfilePage` | 1 | AgentInteractionPanel (organisms), IncidentListSidebar (organisms), IncidentRelationGraph (organisms), IncidentWikiDetail (organisms) |
| `Workbench` | 1 | AssistantCard (molecules), WorkbenchHeader (organisms) |
| `PassengerProfilePage` | 1 | PassengerHeader (organisms), PassengerIdentityCard (organisms), PassengerRelationPanel (organisms), PassengerTrajectoryPanel (organisms) |
| `PatrolManagementPage` | 1 | PatrolPlanCard (molecules), PatrolMap (organisms), PatrolRouteDetail (organisms), PatrolRouteForm (organisms), PatrolSidebar (organisms) |
| `PersonnelProfilePage` | 1 | SharedOrgSidebar (organisms), PersonnelDetailPanel (organisms), PersonnelEntryForm (organisms), PersonnelMainContent (organisms) |
| `PortalPage` | 1 | GlowingOrb (atoms), ThinkingIndicator (atoms), DrillDownResult (molecules), KnowledgeAnswerCard (molecules), MessageBubble (molecules), ResultGridMessage (molecules), SurveillanceFeedItem (molecules), ThinkingProcess (molecules), ChatInputBar (organisms), CommonQuestionList (organisms), HorizontalSurveillanceWall (organisms), PortalTopBar (organisms), SuggestionGrid (organisms), SurveillanceQuadGrid (organisms) |
| `SchedulingPage` | 1 | AutoScheduleModal (organisms), ScheduleBoard (organisms), ScheduleHeader (organisms), ScheduleLeftSidebar (organisms), ScheduleRightSidebar (organisms), data (organisms) |
| `SystemMapPage` | 1 | SystemMapCanvas (organisms) |
| `TaskDispatchPage` | 1 | AnomalyListItem (molecules), CreateTaskForm (organisms), LeafletMetroMap (organisms), PoliceResourceOrgChart (organisms), TaskDetailDrawer (organisms), TaskMonitorPanel (organisms) |
| `VideoProfilePage` | 1 | data (organisms), CameraDetailPanel (organisms), CameraSidebar (organisms), VideoGrid (organisms) |
| `TacticWindow` | 1 | AmbientGlow (atoms), MetroStationMarker (atoms), AnomalyListItem (molecules), DataCollectionProgress (molecules), DeploymentGantt (molecules), PersonSearchConfigModal (molecules), PoliceRecalculationDialog (molecules), PoliceUnitCard (molecules), ResultConfirmationDialog (molecules), SurveillanceFeedItem (molecules), AccidentDetailDialog (organisms), AgentInteractionPanel (organisms), AnomalySummaryPanel (organisms), CommandDispatchModal (organisms), DataCollectionModal (organisms), DisposalAppWindow (organisms), EventSurveillancePanel (organisms), LeafletMetroMap (organisms), ObjectProfilePanel (organisms), PoliceUnitsPanel (organisms), RightDetailPanel (organisms), SmartSearchModal (organisms), TimelinePanel (organisms), TrafficMapGL (organisms) |
| `HomePage` | 0 | ConsoleCard (molecules), CenterConsoleLayout (templates) |


