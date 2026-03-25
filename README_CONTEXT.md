# README_CONTEXT.md

这个文档旨在为 AI 助手提供项目背景上下文，减少 Token 消耗，提高协作效率。

## 1. 项目概览
- **项目名称**：绍兴轨交智能指挥调度平台 (Demo)
- **业务背景**：一个高保真、科幻风格（Sci-Fi/HUD）的城市轨道交通监控与管理大屏系统，集成战略监控、战术指挥、勤务调度、警情研判等多个实战模块。

## 2. 核心技术栈
- **框架**：React 18 (Vite) + TypeScript
- **样式**：Tailwind CSS + Framer Motion (动画) + Lucide React (图标)
- **UI 组件库**：shadcn/ui (基于 Radix UI)
- **可视化**：ECharts + Recharts + D3 (Delaunay/Polygon)
- **交互**：React DND (拖拽) + Sonner (通知)

## 3. 关键文件结构
- `/src/components/atoms`: 最基础的 UI 元素（如 `Badge`, `Indicator`, `Glow`）。
- `/src/components/molecules`: 简单组合组件（如 `Card`, `AssistantCard`）。
- `/src/components/organisms`: 复杂业务块（如 `Sidebar`, `Header`, `MapLayers`）。
- `/src/components/pages`: 核心业务页面（如 `TacticWindow`, `StrategicWindow`）。
- `/src/components/ui`: shadcn/ui 基础组件生成的原始文件。
- `/src/components/utils`: 业务工具函数（如 `amap-loader`) 与复杂逻辑 hooks (`useAgentChat`)。
- `/src/data`: 项目静态业务数据（如地铁线路图、站点信息）。

## 4. 数据流与状态
- **导航状态**：`App.tsx` 中的 `currentTab` 驱动整站页面切换。
- **页面布局**：使用 `PortalLayout` (带侧边栏) 和 `FixedResolutionLayout` (全屏居中) 进行结构约束。
- **复杂逻辑**：核心交互（如 AI 对话、任务流转）封装在 `useAgentChat.ts` 等 Custom Hooks 中。
- **本地 Mock**：数据主要来自 `/src/data` 和 `/src/components/utils/mockData.ts`。

## 5. 代码风格与约束
- **组件规范**：严格遵守 **Atomic Design** (Atoms -> Molecules -> Organisms -> Pages)。
- **命名规范**：组件文件为 `PascalCase.tsx`，变量与函数使用 `camelCase`。
- **视觉风格**：优先使用 `GlassPanel` (玻璃拟态)、`AmbientGlow` (环境光) 和霓虹色系。
- **图标偏好**：统一使用 `lucide-react`，避免引入不一致的图标库。
- **逻辑习惯**：优先使用 Early Return，逻辑过于复杂时必须抽离至 Custom Hooks，保持页面组件纯粹。

## 6. Token 节省规则 (AI 专属)
- **输出要求**：修改代码时，请**仅输出受影响的函数或 Diff**，禁止输出未修改的全量代码。
- **解释风格**：简洁扼要，除非必要，否则直接给出代码方案。
- **搜索路径**：优先在 `src/components` 和 `src/data` 下寻找逻辑，避免全量扫描。
