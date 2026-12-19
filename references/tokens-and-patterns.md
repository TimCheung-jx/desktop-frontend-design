# Desktop UI Tokens & Component Patterns

可直接复制到 HTML/CSS 或 Tailwind 项目的桌面端现代 SaaS 设计 Token 与核心微组件样式。

---

## 1. 基础色板与表面层级（CSS Variables）

```css
:root {
  /* 表面层级：浅雾底 + 纯白浮层 */
  --bg-canvas: #F4F5F8;           /* 通用冷灰白底层；AI 驾驶舱可用 #F3F5FA */
  --bg-surface: #FFFFFF;          /* 主卡片 / 面板 */
  --bg-subtle: #F8FAFC;           /* 卡片内次级区块、引用块 */
  --bg-viewport-dark: #18181B;    /* 高对比文档/海报审片视口底色（Kenzai 模式） */

  /* 发丝线与边框 */
  --border-hairline: rgba(15, 23, 42, 0.07);
  --border-strong: rgba(15, 23, 42, 0.13);
  --border-dark-glass: rgba(255, 255, 255, 0.12);

  /* 轻柔投影（克制使用） */
  --shadow-card: 0 1px 2px rgba(15, 23, 42, 0.04);
  --shadow-airy: 0 4px 20px -2px rgba(15, 23, 42, 0.05);
  --shadow-float: 0 10px 30px -6px rgba(15, 23, 42, 0.14);

  /* 文字层级 */
  --text-primary: #0F172A;
  --text-secondary: #475569;
  --text-muted: #94A3B8;

  /* 主强调色（三选一，严禁混用） */
  --accent-obsidian: #111827;     /* 方案 A：法务/专业文档工具 */
  --accent-indigo: #4F46E5;       /* 方案 B：现代 AI SaaS 驾驶舱 */
  --accent-teal: #0F766E;         /* 方案 C：根因/合规对比审校台 */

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

  /* 圆角规范 */
  --radius-panel: 16px;
  --radius-card: 12px;
  --radius-control: 8px;
  --radius-pill: 9999px;

  /* 字体 */
  --font-sans: "Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  --font-mono: "JetBrains Mono", "SF Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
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

## 3. 画布内悬浮磨砂控制条（Floating Frosted Toolbar）

适用于深色审片视口（方案 A）或浅色宽画布（方案 C）：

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
```

---

## 4. 三类桌面端布局骨架参考（1440×900）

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
/* 中央视口内含深炭灰 #18181B 圆角容器，视觉聚焦度最高 */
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

---

## 5. 渐进展开手风琴卡片（防文字墙）

- **折叠态**：单行/双行高度（`56px–68px`），只展示序号圆点 + 风险胶囊 + 标题 + 展开箭头。
- **展开态**：平滑展示冲突说明、浅底引用块（法规/判例）、`Before → After` 改写建议条、一键采纳按钮。
- **单选聚焦**：同时仅展开 1 条（支持用户手动切换），保证右侧检查器永远清爽不拥挤。
