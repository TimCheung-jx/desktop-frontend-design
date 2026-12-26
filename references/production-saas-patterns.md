# 生产级 SaaS 与 AI 工具设计模式参考（Refero · SaaS Interface · Linear/Geist · Godly）

基于 2026-12 对真实上线产品截图库（**SaaS Interface**、**Refero**、**Godly → Recent.design**、**Landingfolio**）与行业标杆设计系统（**Linear**、**Vercel Geist**、**n8n**、**Dify**、**LangGraph**）的实测与检索汇总，专门补齐 **AI 工作流节点画布、企业设置/RBAC/计费配额、批量操作、`⌘K` 命令面板与空状态** 五大生产级模块。

---

## 一、Linear / Vercel Geist · Neo-Dark 生产级视觉规范
- **极深底 + 亮度抬升**（而非死黑 + 厚阴影）：画布底 `#08090A`–`#090A0F` → 面板/卡片 `#11131B` / `#16181D` / `#1A1A1A` → 悬停态 `#181B26`。
- **Alpha-Gray 边框体系**：使用 `rgba(255, 255, 255, 0.05–0.08)`（悬停 `0.16`）动态融合底层色阶，避免实色灰框交界处显得脏厚，也避免半透明边框重叠发亮。
- **精细排版**：`Inter Variable`（`font-weight: 510` 中间字重，开启 OpenType `"cv01"`, `"ss03"`）或 `Geist Sans` + `Geist Mono` / `JetBrains Mono` 等宽数字与快捷键标签。
- **单一高亮锚点**：电光靛蓝 `#5E6AD2` / `#6366F1` 或酸柠 `#E4F222` 仅用于激活态、主按钮与状态脉冲点。
- **DTCG 三层 Token 组织**：Primitive（原始色阶）→ Semantic（`--bg-canvas` / `--surface-elevated` / `--border-subtle`）→ Component（`--btn-bg-hover`）。

---

## 二、AI 工作流节点画布与推理工作台

| 产品/平台 | 核心 UI/UX 模式 | 值得直接复刻的细节 |
|---|---|---|
| **n8n** (`refero.design`) | 暗色节点画布 + 顶栏 `Editor \| Executions \| Eval` 切换 | **AI Agent 主节点底沿子端口**：主执行流保持左右水平连接，而 `Chat Model`、`Memory`、`Tool` 从主节点**底部向下挂接紧凑子节点**；支持节点数据 **Pin 固定** 便于下游调试 |
| **Dify / LangGraph** | 语义色节点块 + 可视化循环边 | 为知识检索/LLM/分类器分配低饱和色标；支持**显式循环边（ReAct）**并标出 `Max Iterations` 防失控；右侧常驻 Playground/Trace 调试抽屉（展示 Token 与延迟） |
| **fal** (`refero.design`) | 左右分屏 AI 推理工作台 | 左侧参数表单底部内嵌**实时成本预估（`Est. $0.72`）**与带快捷键的主按钮（`Run ⌘↵`）；右侧生成结果流提供 `Show Metadata` 开关与延迟徽章 |
| **Recraft / LottieFiles / Endless Tools** (`saasinterface.com`) | 专业创作器 4 区外壳 | 无限浅画布 `#EAECF0` + 底部居中缩略图变体条（激活态 `#FF6B00` 描边）；播放进度条 `#117 / 180` + `1x`；暗色 `#1C1C1E` 空间画布悬浮磨砂属性卡 |
| **Human-in-the-Loop (HITL)** | 人工审批断点节点 | 高风险写操作前插入视觉明显的“暂停/审批门控”节点，点击配置 Slack/邮件通知与审批卡片 |

---

## 三、表格增强、批量操作与高密度观测台
- **Attio**（极高密度 CRM 表）：`1px solid #E5E7EB` 精密网格、`36px–40px` 紧凑行高、行内站点图标/头像芯片、语义连接强度胶囊（`Very strong` / `Strong` / `Weak`），以及表底吸底聚合行 **`+ Add calculation`**。
- **TheyDo**（悬浮批量操作条）：多选框支持表头半选态（Indeterminate `-`）；选中 ≥1 行后，底部弹出**深炭灰悬浮胶囊条（`#18181B`）**：`1 journey selected` + 图标动作（`Tag / Type / Status / Group / Owner`）+ 关闭 `×` + 右端实心红 `#DC2626` `Delete` 按钮。
- **Grafana**（暗色观测看板）：`#111217` 底 + `#181B1F` 边框面板（`1px solid #2C3235`）、`12px–16px` 紧槽宽、全局 `Search or jump to... cmd+k` + 右侧时间窗控制（`Last 1 hour`）；图表旁并排展示内联文档说明面板。

---

## 四、企业设置、RBAC 权限矩阵、配额计费与 Danger Zone
- **两栏设置骨架 + 行内权益徽章（*Clerk* / *ClickUp*）**：左列标题与简短文档链接，右列圆角表单卡；在受限功能/单选选项旁**直接贴出 `Pro` / `Business` 迷你徽章**，替代生硬的全局升级横幅。
- **三级设置导航（*ClickUp*）**：`56px` 纯黑主轨 + `240px` `#F7F8F9` 分组设置侧栏（`Workspace` vs `Personal`）+ 居中 `Search ⌘K` + Light/Dark/System 可视化主题缩略卡。
- **RBAC 权限矩阵最佳实践**：`Resource × Action` 矩阵（左侧资源列水平吸顶 + 按模块折叠）；明确区分**显式授予 / 继承 / 拒绝**三态；禁止点击即自动保存，改动后在底部弹出吸顶未保存条（`Discard` / `Save Changes`）。
- **配额透明度与 Schema 抽屉（*Supabase* / *BaseHub*）**：
  - *Supabase*：`#1C1C1C` 表面 + `#3ECF8E` 翠绿主色、计费周期进度条（`16 days remaining`）、`Spend cap` 开关说明；右侧 `480px` Schema 抽屉内嵌 `public` 等宽徽章、`RLS Recommended` 标签与可拖拽列编辑。
  - *BaseHub*：`#0A0A0A` / `#141414` 并排配额卡（`0 / 375`、`0 / 75,000`），附琥珀色 `Limit Set` 徽章与**单价超额说明（`$2.5 per 125`）**。
- **Danger Zone（*Taskade* 及行业共识）**：置底隔离容器（`1px` 低饱和红边 + 极浅底 tint）；一级破坏性操作强制 **Type-to-confirm**（输入组织名或 `delete permanently`），关键删除提供 7–30 天软删除缓冲期。

---

## 五、`⌘K` 命令面板与高转化空状态
- **Height / Fibery 命令面板**：
  - 居中抬升暗色弹窗（`#262628`），顶栏内置实时过滤胶囊（`Status / Assignees / Lists`）与 `Show completed` 开关；
  - 匹配词柔和黄底高亮、任务号右对齐（`T-7`）、锁图标标识权限受限项（*不直接隐藏，点击可申请权限*）；
  - 空查询默认展示 4–6 条近期记录，**底部吸底快捷键图例**：`↑↓ navigate` · `↵ open` · `⌘+↵ new tab` · `⌥+↵ panel`。
- **Front 结构化检索 Popover**：搜索框内嵌作用域下拉 + 弹窗分为 `Quick filters`（Unread/Attachment）与等宽令牌芯片组（`from:`、`subject:"text"`、`before:yyyy-mm-dd`）。
- **空状态四件套（*Groove* / *Brevo* / *Tack* / *Amie*）**：
  1. 精简语义插画/图标（企业 SaaS 忌幼稚大卡通）；
  2. 明确标题 + 1 句价值说明；
  3. **唯一主 CTA** + 低焦虑微文案（如 `This will only take 3 minutes`）；
  4. 进阶技巧：手绘虚线箭头直接指向顶栏真实 `+ Create` 按钮（*Tack*），或挂 `Test mode` 安全沙盒徽章（*Amie*）。
- **零抖动加载骨架（*Refero*）**：与真实卡片宽高比（如 `16:10`）完全一致的 `#E5E7EB` / `#EEF1F6` 圆角占位块。
