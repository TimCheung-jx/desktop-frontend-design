# Desktop Frontend Design Skill

[![License: MIT + NO CLAUDE](https://img.shields.io/badge/License-MIT%20%2B%20NO%20CLAUDE-red.svg)](LICENSE)
[![OpenClaw](https://img.shields.io/badge/OpenClaw-Skill-blue)](https://openclaw.ai)
![UI/UX](https://img.shields.io/badge/UI%2FUX-SaaS%20Design-blueviolet.svg)

[中文](#中文说明) · [English](#english)

---

## 中文说明

现代电脑端 Web 应用与 SaaS 工作台前端设计专家技能（Agent Skill）。

提炼自对 **Pinterest**、**Awwwards SOTD**、**Behance UI/UX**（含 **Orbix Studio** 9 个深度案例）、**Envato** 商业级 UI Kit，以及 **Refero / SaaS Interface / Godly (Recent.design) / Linear / Vercel Geist** 等真实上线产品的视觉与结构拆解，帮助 AI Agent 彻底告别“传统 OA 后台感”、“死黑霓虹暗色感”与“同骨架换皮”，稳定输出一线现代桌面端前端界面。

### 包含内容

- `SKILL.md`：核心设计六原则（阶梯式浅/暗表面层级、六类差异化布局骨架、防文字墙渐进展开、90/10 柔和语义色彩、微元数据与微组件、商业级 SaaS 架构与克制动效）、反模式黑名单与交付视觉门禁。
- `references/tokens-and-patterns.md`：可直接复用的浅/暗色 CSS 变量（含曜石灰与曜石青终端）、微元数据标签、双色阶引导文案、快捷键芯片、传感器阈值条、吸顶胶囊筛选条、底部悬浮 Dock、主色占位容器与 A–F 六类 1440×900 布局骨架代码。
- `references/pinterest-benchmark-notes.md`：6 个经典 Pinterest 标杆桌面端产品的机制拆解笔记。
- `references/multi-site-benchmark-notes.md`：Awwwards、Pinterest 看板（`ElaineQAQ/pc端界面`）、Envato 实机工作台/UI Kit 与 Behance UI/UX 案例的增量调研笔记。
- `references/behance-deep-dive-notes.md`：Behance 9 个桌面端 SaaS/AI 深度案例拆解（复杂表格、直方图筛选器、分段刻度仪表、事件锚点曲线、AI 空间标注、分屏实时预览与字体配色速查表）。
- `references/production-saas-patterns.md`：真实上线生产级 SaaS 与 AI 工具模式（Linear/Geist Neo-Dark Token、n8n/Dify/LangGraph/fal 工作流与推理台、TheyDo 批量操作条、RBAC/计费/Danger Zone、`⌘K` 命令面板与高转化空状态）。
- `references/specialized-scenarios.md`：专题场景规范（桌面→移动端响应式降级、数据大屏与 BI 钻取、协作富文本块编辑器）。
- `templates/`：3 个可直接打开/复制的单文件 Starter 模板：
  - `saas-bento-starter.html`（浅色 Bento KPI + 分段刻度条 + Attio 风高密度表 + 悬浮批量操作底条 + 滑出检查器 + `⌘K`）
  - `dark-ai-workspace-starter.html`（Neo-Dark 分屏 AI 推理台 + n8n 底沿子端口节点画布 + Runs/Eval 切换）
  - `settings-rbac-starter.jsx`（React + Tailwind 企业设置、行内权益徽章、RBAC 权限矩阵、配额透明卡与 Type-to-confirm Danger Zone）

### 安装方式

```bash
# 克隆到本地 Agent Skills 目录
git clone https://github.com/TimCheung-jx/desktop-frontend-design.git ~/.agents/skills/desktop-frontend-design

# 如使用 Antigravity / Gemini 配置目录，可建立软链接
ln -s ~/.agents/skills/desktop-frontend-design ~/.gemini/config/skills/desktop-frontend-design
```

### 适用场景

- 桌面端 SaaS 工作台 / 管理后台 / 数据驾驶舱
- AI 辅助工具 / Copilot 工作区
- 文档审阅、广告合规校对、法务检索与对比系统
- 高保真 HTML / React 交互原型设计

---

## English

An expert Agent Skill for designing modern desktop web apps and SaaS workbenches.

Synthesized from structural teardowns of **Pinterest**, **Awwwards SOTD**, **Behance UI/UX** (including 9 deep dives on **Orbix Studio**), commercial **Envato** UI kits, and shipped products across **Refero / SaaS Interface / Godly / Linear / Vercel Geist**. Helps AI agents avoid dated "enterprise admin" aesthetics, garish neon dark modes, and repetitive template reskins.

### Contents

- `SKILL.md`: 6 core design principles (stepped light/dark surface hierarchy, 6 distinct layout skeletons, progressive disclosure, 90/10 muted semantic color, micro-metadata & micro-components, commercial SaaS architecture & restrained motion), anti-pattern checklist, and visual QA gates.
- `references/tokens-and-patterns.md`: Ready-to-use light/dark CSS tokens, micro-metadata labels, shortcut chips, threshold bars, sticky pill filters, floating bottom docks, and 6 `1440×900` layout skeletons (A–F).
- `references/pinterest-benchmark-notes.md`: Mechanics teardown of 6 classic desktop product benchmarks from Pinterest.
- `references/multi-site-benchmark-notes.md`: Incremental research notes from Awwwards, Pinterest boards, Envato UI kits, and Behance cases.
- `references/behance-deep-dive-notes.md`: 9 Behance SaaS/AI deep dives (dense tables, histogram filters, segmented gauges, event-anchored charts, AI spatial annotations, split live preview, font & palette quick reference).
- `references/production-saas-patterns.md`: Production SaaS & AI patterns (Linear/Geist Neo-Dark tokens, n8n/Dify/LangGraph/fal workspaces, bulk-action bars, RBAC/billing/Danger Zone, `⌘K` command palettes, and high-conversion empty states).
- `references/specialized-scenarios.md`: Specialized guidance (desktop→mobile responsive degradation, BI dashboards & drill-down, collaborative block editors).
- `templates/`: 3 single-file starter templates:
  - `saas-bento-starter.html` (light Bento KPI + segmented gauge + dense table + floating bulk bar + slide-over inspector + `⌘K`)
  - `dark-ai-workspace-starter.html` (Neo-Dark split AI playground + node workflow canvas + Runs/Eval toggle)
  - `settings-rbac-starter.jsx` (React + Tailwind settings, inline plan badges, RBAC matrix, quota card & type-to-confirm Danger Zone)

### Installation

```bash
git clone https://github.com/TimCheung-jx/desktop-frontend-design.git ~/.agents/skills/desktop-frontend-design

# Optional symlink for Antigravity / Gemini config directory
ln -s ~/.agents/skills/desktop-frontend-design ~/.gemini/config/skills/desktop-frontend-design
```

### Use Cases

- Desktop SaaS workbenches, admin consoles, and analytics dashboards
- AI assistants, workflow orchestrators, and Copilot workspaces
- Document review, ad-compliance, legal research, and comparison tools
- High-fidelity HTML / React interactive prototypes
