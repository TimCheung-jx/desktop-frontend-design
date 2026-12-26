# Desktop UI Tokens & Component Patterns

可直接复制到 HTML/CSS 或 Tailwind 项目的桌面端现代 SaaS 设计 Token 与核心微组件样式。

---

## 1. 基础色板与表面层级（CSS Variables）

```css
:root {
  /* 表面层级（浅色模式）：按产品气质三选一 */
  --bg-canvas: #F4F5F8;           /* 通用冷灰白底层；AI 驾驶舱可用 #F3F5FA / #F5F7FA */
  --bg-canvas-stone: #EAEAE6;     /* 暖石编辑画布（创意/品牌/工作室工具） */
  --bg-canvas-studio: #F0F0F0;    /* 中性灰工作室画布 */
  --bg-canvas-sage: #EFF2EF;      /* 低饱和鼠尾草灰（医疗/护理/高信任运营看板） */

  --bg-surface: #FFFFFF;          /* 主卡片 / 面板 */
  --bg-subtle: #F8FAFC;           /* 卡片内次级区块、引用块 */
  --bg-viewport-dark: #18181B;    /* 高对比文档/海报审片视口底色（Kenzai 模式） */

  /* 暗色模式：阶梯式曜石灰（创作/SaaS）与曜石青（专业终端/Fintech），严禁死黑 #000000 */
  --dark-rail: #141414;           /* 左侧导航轨 / 底部基座 */
  --dark-canvas: #191919;         /* 主工作区画布 */
  --dark-surface: #222222;        /* 卡片 / 常规面板 */
  --dark-elevated: #262626;       /* 悬浮下拉 / 激活控件 */

  --term-canvas: #040B0F;         /* 专业终端极深青底（TAO.bot 模式） */
  --term-base: #071318;           /* 终端主工作底 */
  --term-surface: #0A1A22;        /* 终端模块卡片 */
  --term-accent: #288CA6;         /* 终端青蓝强调色 */
  --term-pass: #2ED47A;           /* 终端完成态薄荷绿 */

  /* Neo-Dark 开发者/高精密 SaaS（Linear / Vercel Geist 模式） */
  --neo-void: #08090A;
  --neo-surface: #11131B;
  --neo-hover: #181B26;
  --neo-border: rgba(255, 255, 255, 0.08);
  --neo-accent: #5E6AD2;

  /* 发丝线与边框 */
  --border-hairline: rgba(15, 23, 42, 0.07);
  --border-strong: rgba(15, 23, 42, 0.13);
  --border-dark-glass: rgba(255, 255, 255, 0.12);
  --border-dark-hairline: rgba(255, 255, 255, 0.08);

  /* 轻柔投影（克制使用） */
  --shadow-card: 0 1px 2px rgba(15, 23, 42, 0.04);
  --shadow-airy: 0 4px 20px -2px rgba(15, 23, 42, 0.05);
  --shadow-float: 0 10px 30px -6px rgba(15, 23, 42, 0.14);

  /* 文字层级 */
  --text-primary: #0F172A;
  --text-secondary: #475569;
  --text-muted: #94A3B8;

  /* 主强调色（每套界面仅选 1 种主色，严禁混用） */
  --accent-obsidian: #111827;     /* 法务/专业文档工具 */
  --accent-indigo: #4F46E5;       /* 现代 AI SaaS 驾驶舱 */
  --accent-teal: #0F766E;         /* 根因/合规对比审校台 */
  --accent-royal: #2563EB;        /* 门户/医疗/金融 Bento 主卡 */
  --accent-forest: #1B4332;       /* 高质感深绿主卡（可点缀少量 --accent-chartreuse） */
  --accent-chartreuse: #A3E635;   /* 深绿体系下的图表/微亮点 */
  --accent-lime: #84E82E;         /* 暗色创作/资源工作台主 CTA（Envato 模式） */
  --accent-mint: #00E091;         /* 暗色数据面板高亮指标 */
  --accent-signal: #E83B1D;       /* 工业/遥测稀缺告警与峰值柱（WindFarm 模式） */

  /* 低饱和柔和语义色 */
  --danger-bg: #FFF1F2;
  --danger-text: #BE123C;
  --danger-border: rgba(190, 18, 60, 0.16);

  --warn-bg: #FFFBEB;
  --warn-text: #B45309;
  --warn-border: rgba(180, 83, 9, 0.18);

  --pass-bg: #ECFDF5;
  --pass-text: #047857;
  --pass-border: rgba(4, 120, 87, 0.16);

  --info-bg: #EEF2FF;
  --info-text: #4338CA;
  --info-border: rgba(67, 56, 202, 0.16);

  /* 备选产品主题速查（按需替换，勿混用）：
   * Gluco 健康奶油风：底 #FEF2D1 / 主墨绿 #0E220E / 辅 #233624 / 黄 #F6D045 / 绿 #47C163（Geist）
   * PXGEN 暗色 AI 紫：底 #0D0B12 / 紫 #A26CF0 / 粉 #FF7DA7 / 桃 #FFAA6F（Whyte）
   * Fleet Track 物流：底 #F6F7F9 / 安全橙 #FF5A1F（Geometric Sans）
   * Upmatch 招聘门户：主墨 #101828 / 电光靛蓝 #444CE7 / 薄荷 #B0EEC9（Urbanist）
   */

  /* 圆角规范 */
  --radius-bento: 20px;
  --radius-panel: 16px;
  --radius-card: 12px;
  --radius-control: 8px;
  --radius-pill: 9999px;

  /* 字体 */
  --font-sans: "Inter", "Geist", -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  --font-mono: "JetBrains Mono", "SF Mono", ui-monospace, SFMono-Regular, Menlo, monospace;

  /* 克制动效曲线 */
  --ease-snappy: cubic-bezier(0.2, 0.8, 0.2, 1);
  --duration-fast: 160ms;
}
```

---

## 2. 柔和语义状态胶囊（Soft Status Pill）

```css
.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
  border: 1px solid transparent;
  font-variant-numeric: tabular-nums;
}
.status-pill::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}
.status-pill.is-danger { background: var(--danger-bg); color: var(--danger-text); border-color: var(--danger-border); }
.status-pill.is-warn   { background: var(--warn-bg);   color: var(--warn-text);   border-color: var(--warn-border); }
.status-pill.is-pass   { background: var(--pass-bg);   color: var(--pass-text);   border-color: var(--pass-border); }
.status-pill.is-info   { background: var(--info-bg);   color: var(--info-text);   border-color: var(--info-border); }
```

---

## 3. 技术感微元数据标签（Micro-Metadata Eyebrow）

用于卡片眉标、版本号、时间戳、状态摘要（参考 Awwwards SOTD 排版秩序）：

```css
.micro-label {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
}
/* 示例：(BRAND STUDIO) · Q1 2027 · RUN #482 */

/* 双色阶混合引导文案（WindFarm 模式）：灰句中嵌黑体关键词 */
.lead-mixed {
  font-size: 15px;
  line-height: 1.55;
  color: #8E9299;
}
.lead-mixed strong {
  color: #111111;
  font-weight: 600;
}

/* 键盘优先快捷键芯片（TAO.bot 模式） */
.kbd-chip {
  display: inline-flex;
  align-items: center;
  padding: 2px 6px;
  border-radius: 6px;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.04em;
  border: 1px solid var(--border-dark-glass);
  background: rgba(255, 255, 255, 0.06);
  color: #CBD5E1;
}

/* 传感器 / 指标阈值进度条（WindFarm 模式） */
.sensor-meter {
  height: 4px;
  border-radius: 9999px;
  background: rgba(15, 23, 42, 0.08);
  overflow: hidden;
}
.sensor-meter > span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--accent-signal);
}

/* 水平分段刻度条（Zentra / Fleet Track / Maven 模式） */
.tick-meter {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  gap: 3px;
  height: 14px;
}
.tick-meter > i {
  display: block;
  border-radius: 2px;
  background: rgba(15, 23, 42, 0.08);
}
.tick-meter > i.is-filled {
  background: var(--accent-royal);
}

/* 60/40 主从双栏表 + 吸顶检查器（Fleet Track 模式） */
.layout-master-detail {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(320px, 1fr);
  gap: 16px;
  align-items: start;
}
.layout-master-detail > .inspector-sticky {
  position: sticky;
  top: 72px;
}

/* 左右分屏实时预览构建器（Maven 发票/表单模式） */
.layout-split-builder {
  display: grid;
  grid-template-columns: minmax(360px, 1fr) minmax(420px, 1.15fr);
  gap: 20px;
  align-items: start;
}

/* 悬浮批量操作底条（TheyDo 模式） */
.bulk-action-bar {
  position: fixed;
  left: 50%;
  bottom: 24px;
  transform: translateX(-50%);
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px 8px 16px;
  border-radius: 9999px;
  background: #18181B;
  color: #F4F4F5;
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 18px 40px -10px rgba(0, 0, 0, 0.45);
  font-size: 13px;
  z-index: 50;
}

/* 设置页 Danger Zone（低噪音高安全隔离） */
.danger-zone {
  padding: 16px 20px;
  border-radius: var(--radius-card);
  border: 1px solid rgba(190, 18, 60, 0.22);
  background: rgba(255, 241, 242, 0.55);
}

/* ⌘K 命令面板底部快捷键图例（Fibery 模式） */
.cmd-footer {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 8px 14px;
  border-top: 1px solid var(--border-dark-hairline);
  font-size: 11px;
  color: #94A3B8;
}
```

---

## 4. 画布内悬浮磨砂控制条 & 底部 Dock

适用于深色审片视口（骨架 A）、宽画布（骨架 C）或空间悬浮壳（骨架 F）：

```css
.floating-toolbar-dark {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  border-radius: 9999px;
  background: rgba(24, 24, 27, 0.82);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #F4F4F5;
  box-shadow: 0 12px 28px -8px rgba(0, 0, 0, 0.45);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.floating-bottom-dock {
  position: fixed;
  left: 50%;
  bottom: 20px;
  transform: translateX(-50%);
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.86);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--border-hairline);
  box-shadow: var(--shadow-float);
  z-index: 40;
}
```

---

## 5. 吸顶胶囊筛选条（Sticky Pill Filter Bar）

适合资产库、模板列表、多维度数据查询页（参考 `app.envato.com`）：

```css
.filter-pill-bar {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-bottom: 1px solid var(--border-hairline);
  background: rgba(244, 245, 248, 0.88);
  backdrop-filter: blur(12px);
}
.filter-pill {
  height: 32px;
  padding: 0 12px;
  border-radius: 9999px;
  border: 1px solid var(--border-hairline);
  background: var(--bg-surface);
  font-size: 12px;
  font-weight: 500;
  color: var(--text-secondary);
  transition: border-color var(--duration-fast) var(--ease-snappy), color var(--duration-fast) var(--ease-snappy);
}
.filter-pill.is-active {
  background: var(--accent-obsidian);
  color: #FFFFFF;
  border-color: transparent;
}
```

---

## 6. 主色占位图容器（Dominant-Color Media Placeholder）

图片/缩略图加载前用低饱和主色块占位，避免生硬灰块闪烁：

```css
.media-placeholder {
  aspect-ratio: 16 / 10;
  border-radius: var(--radius-card);
  overflow: hidden;
  background: #6D8B7D; /* 可按素材主色动态替换：#6D8B7D / #C6A47E / #9A34D7 / #1E293B */
}
```

---

## 7. 六类桌面端布局骨架参考（1440×900）

### 骨架 A：暗室视口三栏法务/文档台（Kenzai 模式）
```css
.layout-vault {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr) 388px;
  gap: 12px;
  height: 100vh;
  padding: 12px;
  background: var(--bg-canvas);
}
```

### 骨架 B：轻盈 AI 驾驶舱（Donezo + Zynovate 模式）
```css
.layout-cockpit {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  height: 100vh;
  background: #F3F5FA;
}
.kpi-bento-row {
  display: grid;
  grid-template-columns: 1.35fr 1fr 1fr 1fr; /* 第 1 张为主色渐变 Hero 评分卡 */
  gap: 14px;
}
```

### 骨架 C：悬浮胶囊轨 + 双模式主舞台（OrchestrateIQ + Control AI 模式）
```css
.layout-trace {
  display: grid;
  grid-template-columns: 72px minmax(0, 1fr); /* 左侧为脱离边缘的 56px 悬浮圆角胶囊轨 */
  height: 100vh;
  padding: 14px;
  gap: 14px;
  background: #F7F8FA;
}
```

### 骨架 D：无侧栏顶导宽屏 Bento 门户（YouCare / Zentra 模式）
```css
.layout-topbar-bento {
  display: grid;
  grid-template-rows: 60px minmax(0, 1fr);
  min-height: 100vh;
  background: var(--bg-canvas-sage); /* 或 #F5F7FA */
}
.bento-grid-4 {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  padding: 20px 24px;
}
```

### 骨架 E：暗色三栏资源/创作工作台（Envato 模式）
```css
.layout-creator-saas {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr) 48px; /* 右侧 48px 常驻收藏/灵感窄轨，可展开 */
  height: 100vh;
  background: var(--dark-canvas);
  color: #F4F4F5;
}
.layout-creator-saas aside.left-rail {
  background: var(--dark-rail);
  border-right: 1px solid var(--border-dark-hairline);
}
```

### 骨架 F：Swiss 1px 发丝线编辑网格（Baseline Studio 模式）
```css
.swiss-hairline-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 1px;
  background: var(--border-hairline); /* 利用容器背景形成精准 1px 网格线 */
  border: 1px solid var(--border-hairline);
}
.swiss-hairline-grid > * {
  background: var(--bg-canvas-stone);
  padding: 20px;
}
```

---

## 8. 渐进展开手风琴卡片（防文字墙）

- **折叠态**：单行/双行高度（`56px–68px`），只展示序号圆点 + 风险胶囊 + 标题 + 展开箭头。
- **展开态**：平滑展示冲突说明、浅底引用块（法规/判例）、`Before → After` 改写建议条、一键采纳按钮。
- **单选聚焦**：同时仅展开 1 条（支持用户手动切换），保证右侧检查器永远清爽不拥挤。
