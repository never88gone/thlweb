# 糖葫芦墨记 (Tanghulu Moji) — Reddit 社区深度分享系列

> **运营中文导读**：海外技术与写作社区（`r/macapps`、`r/Markdown`、`r/PKMS`、`r/technicalwriting`）非常关注 Markdown 编辑器相比 Typora、Obsidian、iA Writer 的**真实差异化设计**。糖葫芦墨记最打动老外的四大工程亮点是：**① 东方美学知识卡片（`Cmd+K`）② 双轨主题隔离防黑底 PDF 导出管线 ③ H1-H6 拓扑脑图看板与结构健康评分 ④ 100% 纯本地无账号隐私架构**。

---

## 一、精准 Subreddit 匹配矩阵

| Subreddit | 受众画像 | 切入角度 |
| :--- | :--- | :--- |
| **r/macapps** | macOS 效率工具与独立软件发烧友 | 首发 Showcase：展示完整工作流（四栏快照、墨记雅卡、拓扑看板、深度透视仪、双轨 PDF/DOCX 导出、零账号本地隐私） |
| **r/Markdown** | Markdown 语法重度爱好者与技术作者 | 重点对比传统工具痛点：深色模式导出 PDF 不发黑、代码块自动跨页拆分、盘古中英混排引擎、自动清理未引用 `assets/` 图片 |
| **r/PKMS** | 个人知识管理（Obsidian / Logseq / Notion 用户） | 聚焦本地 Markdown 工作区、思维脉络看板（结构梳理）、多维透视仪与雅卡视觉输出 |
| **r/FlutterDev** *(技术复盘向)* | Flutter 桌面开发者 | 技术幕后深潜：解决 Flutter `pdf`/`htmltopdfwidgets` 长 `<pre>` 不跨页、macOS 光学字体/中文伪斜体锯齿消除、GPU 双指捏合零闪烁缩放 |

---

## 二、帖子 01：社区首发 Showcase 贴（主推 r/macapps 与 r/Markdown）

### Title
`[Showcase / TestFlight] Tanghulu Moji (糖葫芦墨记) — A privacy-first macOS Markdown suite with oriental aesthetic knowledge cards, H1–H6 mind board, doc telemetry & dark-mode-proof PDF/DOCX export`

### Body
Hey r/macapps!

I've been working on **Tanghulu Moji (糖葫芦墨记)** — a local-first, zero-account Markdown authoring and publishing app for **macOS** (`v1.0.3`), designed to bridge clean distraction-free writing with high-fidelity exporting and visual knowledge sharing.

🖼️ **Screenshots**
- Full Workspace (File Tree + Split Editor + Live Preview + Structure Snapshot): `./images/墨记结构快照.png`
- Moji Knowledge Card Generator (`Cmd+K`): `./images/墨记卡片.png`
- Interactive H1–H6 Mind Board (`Cmd+M`): `./images/墨记拓扑看板.png`
- Document Depth Analyzer (`Cmd+I`): `./images/墨记分析.png`
- KaTeX Math & Offline Mermaid Diagrams: `./images/markdown流程图.png`

#### What makes it different from standard Markdown editors?
1. **Moji Cards (`Cmd+K`) — Instant Knowledge Cards**:
   - Select any Markdown quote or section and export a crisp, non-truncated PNG card in 4 oriental aesthetic themes (*Paper Ink*, *Bamboo Green*, *Midnight Gold*, *Dusk Violet*).
   - Automatically adapts card width across 5 tiers (`380px–800px`) based on text length, with optional author signature, creation date, and vermilion seal.
2. **Mind Board (`Cmd+M`) & Structure Snapshot**:
   - Parses `H1–H6` headings (properly ignoring `#` comments inside fenced code blocks) into a collapsible, searchable tree map with node depth stats and click-to-jump line navigation.
3. **Multi-Dimensional Document Analyzer (`Cmd+I`)**:
   - Gives you split CJK/English word counts, pure code-line counts, weighted reading-time estimation, counts of LaTeX/Mermaid/tables/links/images, and a 0–100 structure health score with 1-click report copy.
4. **Dual-Track Dark-Mode-Proof Export**:
   - Keeps your dark editing UI **physically isolated** from the export engine—no more pitch-black code blocks or dark-background artifacts when exporting PDFs at night.
   - Exports **A4/Letter PDF** (with bundled offline `NotoSans` + `NotoSansSC` fonts and smart code-block page splitting), **Word (`.docx`)**, **HTML**, **Plain Text**, and **Multi-page Long Images**.
5. **Technical & macOS Craftsmanship (`v1.0.3`)**:
   - Native **KaTeX** math (`$` / `$$`) + offline **Mermaid** diagrams with GPU-accelerated, flicker-free pinch-to-zoom.
   - `820px` optimal preview column width, native macOS optical system font + PingFang SC alignment (eliminating synthetic CJK italic jaggedness), and smooth horizontal trackpad table scrolling.
   - Auto-saves dragged/pasted screenshots into a relative `assets/` folder (optional PicGo upload only if configured) + a 1-click **unused local image cleaner**.

#### Privacy Commitment
- **0 accounts required. 0 cloud servers. 0 tracking or ad SDKs.**
- All `.md` files and `assets/` stay strictly on your local disk.

#### Links
- Product Page: https://www.thltv.com/app/thl-markdown
- TestFlight Access: https://www.thltv.com/testflight?app_id=thl-markdown
- GitHub Repo & Docs: https://github.com/never88gone/THLMarkDown
- Privacy Policy: https://www.thltv.com/privacy/thl-markdown
- *(Mac App Store link: `[待替换为正式商店链接，或前往官网申请 TestFlight]`)*

Would love feedback from fellow Markdown nerds—especially on our export fidelity and Mind Board ergonomics!

---

## 三、帖子 02：技术深潜贴（主推 r/Markdown 或 r/FlutterDev）

### Title
`Fixing the classic "Dark Mode PDF Export" & "Long Code Block Pagination" headaches in a macOS Markdown suite`

### Body
Hey folks — sharing two technical problems we ran into while building **Tanghulu Moji** (`v1.0.3`), a local-first Markdown editor & publishing suite (`https://github.com/never88gone/THLMarkDown`).

#### 1. Eliminating Dark-Mode Bleed in PDF Exports
A surprisingly common issue in Markdown editors: you write in Dark Mode, hit Export PDF, and the resulting document has dark-gray code blocks or unreadable black-on-black table cells because the exporter shares styles with the preview DOM/theme.
- **Our approach (`PdfService` + `MojiMarkdownExportConverter`)**: We physically decoupled the live preview renderer from the print/export pipeline. Regardless of your active editor theme (`./images/墨记结构快照.png`), PDF generation compiles against a clean white-paper stylesheet, bundles `NotoSans` + compressed `NotoSansSC` fonts offline, and preprocesses relative local images to Base64 (`PdfImagePreprocessor`).

#### 2. Splitting Long `<pre>` Code Blocks Across PDF Pages
PDF layout engines (like `htmltopdfwidgets` / `pdf`) often wrap `<pre>` blocks in non-spanning containers—meaning a 60-line code snippet gets pushed awkwardly onto a new page or clipped.
- **Our approach**: Before layout compilation, we split long `<pre>` blocks into ~25-line chunks styled seamlessly together, paired with `PdfLayoutOptimizer` to avoid slicing Mermaid diagrams (cached as bitmaps via `MermaidCache`) mid-page.

#### 3. Preventing `#` Comments in Code Blocks from Polluting the Outline / Mind Board
Naively regex-scanning `^#{1,6}\s+` breaks immediately on Python, Bash, or YAML comments.
- **Our approach (`MojiMindBoardDialog` & `MojiDocumentMetrics`)**: Stateful fence tracking (`inCodeBlock` toggling on ```` ``` ````) before building both the interactive Mind Board (`./images/墨记拓扑看板.png`) and the 100-point document health analyzer (`./images/墨记分析.png`).

Happy to dive deeper into any part of the typography engine (`MojiTypographyEngine` for CJK-English Pangu spacing + heading hierarchy normalization) or Mermaid offscreen caching!

---

## 四、Reddit 发帖避坑与高赞回复话术指南

### ⚠️ 发帖避坑准则
1. **客观面对竞品对比**：Reddit 用户必然会拿 Typora / Obsidian 对比。记住我们的定位不是去取代 Obsidian 的海量双链知识库，而是**专注「单文档/项目级创作美学 × 知识卡片输出 × 结构脉络透视 × 高保真出版级导出」**。
2. **坦诚说明图床与 Mermaid 加载边界**：隐私贴里主动说明“默认完全离线，仅当你主动配置第三方 PicGo 图床时才上传图片”，非常能建立极客信任。
3. **如实标注下载方式**：现阶段直接引导到 GitHub 与官网 TestFlight 申请页，不要放占位假链接。

### 💬 常见灵魂拷问回复模板

- **Q1: "How does this compare to Obsidian or Typora?"**
  > Great question! Obsidian is unbeatable if you want a massive graph-linked personal wiki with hundreds of community plugins, and Typora is the classic minimal WYSIWYG benchmark. **Tanghulu Moji** focuses on a slightly different sweet spot: (1) turning Markdown passages straight into classical-styled knowledge cards (`Cmd+K`) without external tools, (2) a dual-pane workflow with an instant H1–H6 Mind Board (`Cmd+M`) & document telemetry score (`Cmd+I`), and (3) a dark-mode-isolated publishing pipeline for clean PDF/DOCX/HTML/long-image exports out of the box.

- **Q2: "Does it require an account or send telemetry?"**
  > Zero accounts, zero cloud servers, and zero analytics/ad SDKs. Everything—`.md` files, local `assets/` images, fonts, and KaTeX/Mermaid rendering—runs locally on your Mac. The only optional external network feature is PicGo image hosting, which never triggers unless you explicitly configure and enable it in settings.

- **Q3: "Is the Pangu CJK-English spacing automatic or optional?"**
  > `MojiTypographyEngine` handles CJK-English micro-spacing, heading hierarchy smoothing, and FNV-1a content fingerprinting cleanly without mutating your raw files unexpectedly, and `v1.0.3` also tuned macOS optical system font + PingFang SC fallback so mixed CJK/English prose looks crisp in both editor and preview.
