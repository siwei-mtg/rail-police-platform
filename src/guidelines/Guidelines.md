1. **Atoms**: 基础元素（Button, Input, Label, Icon）应独立封装为最小组件
2. **Molecules**: 组合 Atoms 形成功能单元（SearchBar = Input + Button + Icon）
3. **Organisms**: 组合 Molecules 构建复杂区块（Header, Card, Form）
4. **Templates**: 定义页面布局结构，使用 Organisms 占位
5. **Pages**: 填充真实数据的完整页面实例
6. **命名规范**: 使用 `atoms/`, `molecules/`, `organisms/` 小写文件夹分层存放
7. **复用优先**: 新建组件前先检查是否有可复用的现有组件
8. **单一职责**: 每个组件只做一件事，保持独立可测试

## 目录结构强制规范

### 允许的 `components/` 顶层文件夹（白名单）

`components/` 下只允许以下固定文件夹，**禁止新建任何其他顶层文件夹**：

```
components/
├── atoms/          # Atomic Design - 原子组件
├── molecules/      # Atomic Design - 分子组件
├── organisms/      # Atomic Design - 有机体组件
├── templates/      # Atomic Design - 页面模板
├── pages/          # Atomic Design - 完整页面
├── ui/             # shadcn/ui 基础组件库（不可修改）
├── utils/          # 工具函数、自定义 Hooks
├── figma/          # Figma 导入相关（系统保护，不可修改）
```

### 强制分类规则

- **所有新建的业务组件必须归入 `atoms/`、`molecules/` 或 `organisms/`**，不得在 `components/` 下为某个业务领域创建独立文件夹（例如 ~~`components/attendance/`~~、~~`components/scheduling/`~~ 均为违规）。
- 当某个业务领域在同一层级有多个组件时，使用 **子目录** 进行分组，子目录位于对应层级文件夹内部：
  ```
  components/organisms/attendance/AttendanceList.tsx    ✅ 正确
  components/organisms/patrol/PatrolMap.tsx             ✅ 正确
  components/attendance/AttendanceList.tsx               ❌ 违规
  ```
- Atoms 和 Molecules 如数量较少可直接放在顶层（如 `atoms/AttendanceStatusBadge.tsx`），数量较多时也可按领域建子目录（如 `atoms/patrol/PatrolPoint.tsx`）。

### 分层判断标准

| 层级 | 判断依据 | 示例 |
|------|---------|------|
| **Atom** | 无业务逻辑，纯展示，不组合其他自定义组件 | `StatusBadge`, `StatCard`, `LoadingSpinner` |
| **Molecule** | 组合 2+ 个 Atoms，承载单一交互功能 | `WarningCard`, `StatsBar`, `SearchBar` |
| **Organism** | 组合 Molecules，包含业务逻辑/状态管理，构成页面独立区块 | `AttendanceList`, `AttendanceFeed`, `PatrolMap` |

### 新建组件检查清单

创建任何新组件前，必须按以下顺序确认：

1. ✅ 是否已有可复用的现有组件？
2. ✅ 该组件属于 Atom / Molecule / Organism 哪一层？
3. ✅ 文件是否放在了 `atoms/`、`molecules/` 或 `organisms/` 内？
4. ❌ 是否在 `components/` 下新建了白名单之外的文件夹？如果是，必须改正。
