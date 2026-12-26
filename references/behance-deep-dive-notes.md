# Behance 深度案例拆解笔记（表格 · 图表 · AI 交互 · 表单与视觉系统）

基于 2026-12 对 **Orbix Studio**（`behance.net/orbixstudiollc`）与 **Behance UI/UX Gallery** 共 9 个桌面端标杆项目的完整拆解，专门补齐复杂数据表、图表编排、AI Copilot/空间标注、分步表单与字体配色系统规范。

---

## 一、调研项目清单
- **Orbix Studio**：*Zentra*（Crypto SaaS）、*Fleet Track*（车队与物流调度）、*Maven*（B2B 财务与票据）、*Upmatch*（招聘漏斗与排期）、*PXGEN*（暗色 AI 生图工作台）、*AgroPulse*（农业 AI 自动化）。
- **UI/UX Gallery**：*TAO.bot*（Bittensor 交易终端）、*WindFarm*（能源物联网 SaaS）、*Vyra*（AI 健康监测）、*Gluco*（实时血糖与 AI 识餐）。

---

## 二、复杂数据表与筛选交互（Data Tables & Filtering）

1. **保存视图 + ⌘K + 分布直方图筛选器（*Maven Finance*）**
   - 表格顶栏组合：`Saved Data Views` 切换 + `Filters` 弹出层 + `⌘K` 全局检索。
   - **直方图双滑块筛选**：在数值区间滑块**上方**嵌一个迷你柱状分布直方图，并配方向胶囊（`Inflow` / `Outflow`），让用户拖动阈值前就能预判数据密度。
   - **行级右侧滑出检查器**：点击表格行不跳页，右侧滑出抽屉展示刻度消费条、快捷动作胶囊（`Freeze` / `Replace` / `Limits`）和行内可编辑字段。
2. **60 / 40 主从双栏表与 4-Tab 详情检查器（*Fleet Track*）**
   - 左侧 60% 紧凑车辆列表/卡片网格，右侧 40% 吸顶检查器（`Overview | Telemetry | Maintenance | Docs`），滚动或切换条目时始终保持列表上下文。
   - 状态胶囊严格统一：`Active`、`In Transit`、`Delayed +0.4h`、`Idle`，配合等宽 ID 与 `tabular-nums`。
3. **全局单位联动与键盘优先弹窗（*TAO.bot*）**
   - 顶栏单一货币/单位开关同步刷新观察表、图表坐标轴与内联下单面板；弹窗内置 `ESC` 芯片与历史/分类过滤胶囊。

---

## 三、图表与遥测编排（Chart & Telemetry Compositions）

1. **分段刻度弧 & 水平刻度条（*Zentra*, *Fleet Track*, *PXGEN*, *Maven*）**
   - 用 24–40 根锐利径向刻度线替代千篇一律的平滑圆环，或用**水平分段刻度条**（如 `Load Balance 52% / 48%`、`Payment Score: 80`）。
   - *PXGEN* 进阶做法：0%–100% 多色刻度条配合**顶部竖向引线**将特定分段连接到顶部图例标签。
2. **事件锚点样条曲线（*Gluco*, *Fleet Track*, *Maven*）**
   - *Gluco*：把关键事件（`Breakfast`、`Lunch`）做成带图标的锚点钉**直接贴在时间序列曲线上**，背景铺设虚线目标区间带，右侧边缘挂实时值徽章（`112 mg/dl`）。
   - *Fleet Track*：双序列刻度柱状图 + 平滑样条叠加层 + 深色悬浮提示 + 显式 `+0.4h` 异常标注徽章。
   - *Maven*：在图表标题区直接内嵌 **AI Insight 摘要芯片**，一句话点破差异原因。
3. **辐射星型 AI 关联图 & 胶囊柱图（*Vyra*）**
   - 中心深色 `AI` 节点通过虚线弧连接 5 个业务域节点（`Sleep / Heart / Brain / Blood / Energy`）；垂直圆角胶囊柱配深色悬浮评分提示（`82 / 100 Good`）。

---

## 四、AI Copilot、空间标注与异步透明度

1. **双入口副驾驶（*Zentra*）**：左侧栏常驻 AI 输入框 + 画面底部悬浮 `Ask Noa AI` 药丸，不离开交易/订单视图即可随时唤起分析。
2. **空间框选与引线标注（*Gluco*, *Vyra*, *Fleet Track*）**：
   - *Gluco* AI 识餐：取景框四角括号 + 食材引线胶囊（`Grilled chicken 110 g`）+ 血糖峰值预测 + `Swap` 替代方案对比抽屉；
   - *Vyra*：3D 人体锚点圆点 + 磨砂引线状态胶囊；
   - *Fleet Track*：3D 集装箱视口 + 悬浮详情卡与 AI 路径优化图层。
3. **确定性异步状态步进（*Zentra*, *TAO.bot*）**：长耗时任务明确展示 `Detected → Confirming 1 of 3 blocks → Credited` 进度，拒绝静默等待或只弹错误码。

---

## 五、表单、入驻、设置与排期

1. **左右分屏实时预览构建器（*Maven*）**：左侧结构化表单（收款人、明细行、币种、到期日），右侧**实时渲染的发票/结账页预览**，边填边看成品。
2. **顶部 `Finish Setup` 进度卡 + 4 步向导（*Zentra*）** 与 **高对比分屏登录（*PXGEN* `1176px`）**。
3. **列表卡片内嵌微型排期条（*Upmatch*）**：在候选人卡片里直接嵌入可点的面试时间槽条，省去多余弹窗往返。

---

## 六、精确视觉与字体系统速查表

| 项目 | 主色阶与核心 Hex | 字体配对 | 网格与关键特征 |
|---|---|---|---|
| **Gluco** | `#0E220E` / `#233624` / `#F6D045` / `#47C163` / `#7BD3EE` / `#FEF2D1` | `Geist` + tabular nums | `1440px & 1920px`；暖奶油黄底 `#FEF2D1` 配深墨绿主卡 |
| **Vyra** | `#7C9CC8` / `#A4BCE0` 雾蓝渐变 + `#FFFFFF` 磨砂玻璃卡 | `Editorial New`（衬线大标题）+ `General Sans`（正文） | 顶导胶囊分段切换 + 磨砂 `Health Score` 卡 |
| **PXGEN AI** | `#0D0B12` 曜石底 + `#A26CF0` 紫 / `#FF7DA7` 粉 / `#FFAA6F` 桃 | `Whyte` | 12 列 `1176px`（`132px` 外边距、`20px` 槽宽） |
| **Upmatch** | `#101828` 深墨 + `#444CE7` 电光靛蓝 + `#B0EEC9` 薄荷 | `Urbanist` | `1440px` 12 列（`90px` 列宽、`24px` 槽宽、`1120px` 版心） |
| **Maven** | 深炭灰主卡 + 柔和灰白区 + 虹彩柔和渐变 KPI 卡 | 衬线斜体对比主标 + 无衬线正文 | 12 列（`32px` 外边距、`24px` 槽宽）+ `⌘K` |
| **Fleet Track** | `#F6F7F9` 冷灰浅底 + `#FF5A1F` 安全橙 | 几何无衬线 + tabular nums | 顶部 4 KPI → 3D 空间视口 + 右侧详情/载重检查器 |
| **AgroPulse** | 明亮天蓝 UI + 干净中性卡 | `Inter` + `Instrument Sans` | 胶囊流程步进器 + 插画化自动化流 |

> **跨项目通用微细节**：方括号/编号微眉标（`[ 2 ] [ ABOUT PROJECT ]`、`[ ANALYSIS ]`、`1 section`）+ `1px` 精密发丝线 + `12px–20px` 克制圆角 + 全量 `tabular-nums`。
