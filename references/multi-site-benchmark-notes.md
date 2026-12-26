# 多站点桌面端设计调研笔记（Awwwards + Pinterest 看板 + Envato + Behance）

本笔记记录 2026-12 对四个主流设计源的实测拆解结果，补充至 [pinterest-benchmark-notes.md](pinterest-benchmark-notes.md)。

---

## 一、Awwwards（`awwwards.com` — 首页、SOTD 与 Technology 分类）

### 标杆作品
- *Oui Will*（SOTD，2026-12-25）
- *Loopsii*（SOTD，2026-12-22；Astro + GSAP + WebGL）
- *Autopilot* by OFF+BRAND（SOTD，2026-12-21；Three.js + WebGL 数据可视化）
- *Crusoe – AI Tokenomics Decoded* by Monks（Nominee，2026-12-22）
- *Baseline Studio*、*Surya Aditya*、*VERSEATILE Studios*、*KZNO Studio*、*Monolith*、*STAIRWELL*、*clarify.io*

### 可复用的桌面端模式
1. **带温度的中性画布**：除了冷灰白 SaaS 底色，创意与工作室型界面偏爱 `#F0F0F0`（*Loopsii*）、`#EAEAE6` 暖石色（*VERSEATILE*）与 `#F8F8F8` / `#F3F3F3`（Awwwards 外壳）；暗色标杆 *Autopilot* 使用 `#0D0D0D`–`#404040` 曜石单色阶梯。
2. **超大紧凑标题 + 括号/等宽微元数据**：主标题采用高张力紧字距无衬线，辅助信息用 `11px–12px` 等宽大写括号微标签（如 `(BRAND INTELLIGENCE STUDIO)`、`NOW ONBOARDING FOR Q1 2027 · EST. 2021`）建立“精密工具感”。
3. **Swiss 1px 发丝线网格**：*Baseline Studio* 用容器背景露缝构建精准 `1px` 网格线，克制且秩序极强。
4. **底部悬浮胶囊 Dock**：*Loopsii* 在极简白色应用窗口下方配居中磨砂/悬浮胶囊 Dock，并用少量高辨识模块化几何色块（珊瑚、青、青柠、金）点亮内容区。
5. **动效边界**：滚动驱动 WebGL 与 3D 透明玻璃卡片（*Autopilot*、*Crusoe*、*Oui Will*）极具表现力，但应**限定在落地页/展示页/概念视图**，高频业务后台仍以 `150ms–220ms` 轻量过渡为主。

---

## 二、Pinterest 看板（`ElaineQAQ/pc端界面/` — 78 个精选 Pin）

### 代表案例
- *Steary Stream App Spatial UI Concept*（visionOS 风格空间桌面壳）
- *YouCare: Your Healthcare HQ*、*Zentra*（金融概览）、*Today's Nursing 2026*
- *TeamHub - HR Management Dashboard*、*Neuro - Multipurpose Dashboard*（Plainthing Studio）
- *Liam Parker* Bento、*LeaseFlow AI*、*Gotics - Web Analytics*、*Finezjo*、*Quantro*、*One Design System*（Spline.One）

### 可复用的桌面端模式
1. **无侧栏顶导宽屏 Bento 门户**（*YouCare*、*Zentra*、*Today's Nursing 2026*）：去掉固定左栏，改为顶部水平胶囊导航 + 搜索 + 头像芯片，将横向宽度 100% 留给 3–4 列 Bento 卡片与明细表。
2. **高信任鼠尾草灰画布**（*Today's Nursing 2026*、*TeamHub*）：低饱和 `#EFF2EF` 外底配纯白卡片、环形进度仪表（`86%`）与翠绿/薄荷 `#10B981`/`#14B8A6` 趋势指示，适合医疗、HR、合规与政企专业场景。
3. **单张强情绪 Hero 锚点卡**：
   - *YouCare*：皇家蓝 `#2563EB` / `#3B82F6` 主卡 + 4 列白卡 Bento
   - *Zentra*：暖色弥散渐变 Hero 卡 + 迷你折线图 + 干净交易表
   - *Liam Parker*：深森林绿 `#1B4332` 主卡 + 高对比荧光黄绿 `#A3E635` 数据亮点
4. **脱离边缘的空间玻璃外壳**（*Steary*）：烟熏半透明暗色磨砂侧栏与悬浮顶栏浮在环境渐变底上，取代贴边硬切分栏。
5. **可折叠纯图标左轨 + 悬浮子菜单 & 悬浮右侧检查器卡**：在暗色高信息密度看板（如 *Hello, Olivia* 雷达图 + sparkline 组合）中，用半悬浮右侧卡片保留主画布上下文。

---

## 三、Envato（`app.envato.com` — 实机 SaaS 外壳 & 商业 UI Kit）

### 1. Envato 2026 实机暗色工作台外壳（值得直接复刻的商业级参考）
- **阶梯式暗色表面**：左侧轨 `#141414` / `#161616` → 主画布 `#191919` → 卡片与控件 `#222222`–`#262626` + 极细白边。
- **单一高能主色**：`#84E82E` 电光青柠仅用于核心 CTA（`Choose your plan`、`Download`、搜索触发按钮）。
- **三栏创作/检索效率结构**：
  - 左侧可折叠树状手风琴导航；
  - 顶部整合范围下拉的胶囊搜索框（`Web Templates` / `Graphics Templates`）+ 吸顶多维胶囊筛选条（`Filters` / `Brief` / `Category` / `Properties` / `Date added` / `Sort` / `Grid size`）；
  - 右侧边缘 `48px` 常驻 `Workspace` 收藏/配色窄轨，按需展开不侵占主视口。
- **居中详情弹窗预览**：点击卡片在居中深色弹窗内展示轮播、`"Inside the file"` Tab、标签、规格网格与 `"Similar by Author"`，避免离开当前检索上下文；媒体加载期使用主色块（`#6D8B7D`、`#9A34D7`、`#00E091`、`#C6A47E`）占位。

### 2. 商业级 SaaS & AI Dashboard UI Kit 共性规范
- 代表套件：*aside*、*Skodash*、*Admin.io*、*Guild*、*Monobar*、*Aureon AI Dashboard*、*AI Assistant Dashboard*（`1440×1024` / `1440×1040`）、*14-Category SaaS Dashboard Kit*。
- **标准化 14 模块 SaaS 信息架构**：登录鉴权、概览、项目、任务、看板、日历、CRM/联系人、消息、产品、发票、文件浏览器、报表、帮助中心、通知。
- **AI 助手工作台标配**：以 `1440×1024–1040` 为基准画布，将 KPI 图表、活动时间轴、智能通知流与工作流触发器组合在同一套网格体系中。
- **表格与表单工程细节**：多布局分页/排序数据表、分步向导表单、校验反馈、范围滑块、轻量 Toast 与可滚动面板。

---

## 四、Behance（`behance.net/galleries/ui-ux` — 完整案例拆解）

### 标杆案例
- *TAO.bot — Trading Terminal · UX/UI Design*（Oleksii Luchko / Sergi Antoniuk / Kreyda Studio — 专业交易终端，完整弹窗案例拆解）
- *WindFarm - Renewable Energy SaaS & UX UI Design*（Rondesignlab — 工业物联网/风电运维 SaaS，完整弹窗案例拆解）
- *Drone website | landing page (Matrice 4T)*（Yuliia Korpach & aoora agency — 硬件展示，完整弹窗案例拆解）
- 画廊浏览参考：*Fleet Track*（Orbix Studio）、*Vyra - AI-Powered Health platform*、*Gluco*、*NeutronX*、*SKILLA*（注：访问创作者主页 `orbixstudiollc` 时触发新验证码后即停止，未做绕过）。

### 可复用的桌面端模式
1. **曜石青专业终端色阶（*TAO.bot*）**：深底 `#040B0F` / `#071318` → 抬升模块面 `#0A1A22` + `1px` 青灰发丝线；克制青蓝主按钮 `#1C5D70` / `#288CA6` + 薄荷绿语义完成态 `#2ED47A`；配合多色占比条拆解错误类型分布。
2. **内联「研究 → 执行」耦合与全局单位同步（*TAO.bot*）**：把执行面板（SwapBox）直接内嵌到每个详情/分析页并预选当前对象，避免用户在多个标签页间反复跳转；单一 `USD / TAO` 单位开关同步驱动表格、图表与表单数值。
3. **键盘优先交互与可理解错误恢复（*TAO.bot*）**：弹窗内显式标注 `ESC` 键芯片、快捷时长胶囊（`30m / 1h / 3h / 1d`）、异步状态机微标签（`REVIEW → PENDING → COMPLETED`）及区块确认回执；错误态拒绝晦涩错误码，直接写出“人话原因 + 影响程度 + 下一步动作”。
4. **双色阶混合引导文案 + 稀缺告警红橙（*WindFarm*）**：在干净浅底 `#FFFFFF` / `#F7F8FA` 上，用**浅灰长句嵌入墨黑粗体短语**提升扫读效率；将高对比红橙 `#E83B1D` 严格限定给章节锚点、异常徽章与峰值发电柱，令高密度遥测看板保持冷静有序。
5. **传感器阈值卡片与双序列遥测图（*WindFarm*）**：紧凑白卡组合 `69 °C` 大数值、行内告警徽章与水平阈值条；双序列竖柱对比风速（中性灰）与功率（`#E83B1D`）。
6. **建筑网格暗场展示（*Matrice 4T*）**：`#0A0A0A` 极简网格舞台 + 紧字距白色大标题 + 单一酸柠绿圆形主操作徽章 `#A6CE39`（仅限硬件/品牌展示型页面）。
