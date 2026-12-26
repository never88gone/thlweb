# 16-糖葫芦图标工坊 (THLIGen) — Reddit 社区深度分享系列

> **Reddit 投放核心准则**：面向海外开发者社区（`r/iOSProgramming`、`r/macapps`、`r/ClaudeAI`、`r/cursor`、`r/tvOS`）以“我造了一个能被 MCP 直接唤起切图、顺便把 AI 水印和 tvOS `.brandassets` 痛点一起解决的原生 SwiftUI Mac 工具”口吻真诚分享技术原理，严禁空洞吹嘘；若暂时还没有公开下载页/App Store 链接，须诚实说明当前支持 XcodeGen 源码构建或等待正式上架。

---

## 一、精确匹配 Subreddit 清单

| Subreddit | 人群属性 | 适合发帖类型 | 切入重点与版规提醒 |
| :--- | :--- | :--- | :--- |
| **r/iOSProgramming** | iOS / tvOS / macOS 开发者 | 痛点工具分享（tvOS `.brandassets` + App Store 合规默认直角） | 强调默认不切圆角防止审核踩坑、自动生成 `Large`/`Small` `.imagestack` 与强制 `forceOpaque` 背层 |
| **r/ClaudeAI** / **r/cursor** | AI 编程工具与 MCP 重度玩家 | MCP Server 实战演示贴 | **重点拆解 MCP 闭环**：Resource (`guidelines://apple-icon`) 约束 AI 不画圆角 + Tool 通过 URL Scheme (`thligen://mcp-task`) 唤起沙盒原生 Mac App 静默导出 |
| **r/macapps** | macOS 原生效率工具玩家 | SwiftUI 工具 Showcase | 突出轻量原生、纯本地 CoreGraphics/CoreImage、不上传隐私图片、内置 AI 去水印算法 |
| **r/SwiftUI** | SwiftUI 工程师 | 技术架构分享（`Security-Scoped Bookmark` + `NSOpenPanel` 写 MCP 配置） | 探讨如何在 macOS App Sandbox 约束下优雅地写入外部 IDE 配置文件及实现静默导出 |

---

## 二、社区首发 Showcase 贴（适用于 r/iOSProgramming & r/macapps）

### 标题
`I built a native SwiftUI macOS App Icon Generator with automatic tvOS .brandassets synthesis, offline AI watermark removal, and native MCP integration for Claude/Cursor`

### 推荐配图
- 主图：`[待补充实机截图：THLIGen 主界面图]`（或附 `./images/AppIcon-1024.png` 与 `./images/sample_gemini_watermark_gear.png` 说明去水印前样本）

### 正文内容（英文）
Hey everyone,

Like most indie Apple devs here, I got sick of using ad-heavy web icon generators whenever starting a new app — and even more annoyed when trying to ship for **tvOS** (`.brandassets`, `Large`/`Small` `.imagestack` layers, mandatory opaque `Back` layers, and `Top Shelf` banners) or cleaning up corner watermarks from AI-prototyped icons.

So I built **THLIGen (App Icon Generator)** — a native SwiftUI + CoreGraphics/CoreImage macOS 13+ app (also includes a standalone `THLIGenCLI` target).

### What it does:
1. **5-Platform Export in <2s**:
   Drop a strict `1024×1024` PNG/JPEG and export:
   - `iOS_AppIcon.appiconset` (20pt, 29pt, 40pt, 60pt @2x/@3x + 1024×1024 + `Contents.json`)
   - `macOS_AppIcon.appiconset` (16pt–512pt @1x/@2x + `Contents.json`)
   - `Android_res` (`mipmap-mdpi` to `xxxhdpi` + 512px `playstore`)
   - `tvOS_AppIcon.brandassets`

2. **Full tvOS Parallax & Top Shelf Automation**:
   Automatically creates `App Icon - Large.imagestack` (1280×768 back / 720×720 front), `App Icon - Small.imagestack` (400×240 / 180×180), `Top Shelf Image` (1920×720), and `Top Shelf Image Wide` (2320×720) at `@1x`/`@2x`.
   Supports **5 background strategies**: `autoEdgeColor`, `customColor` (Display P3), `gaussianBlur` (`CIFilter.gaussianBlur` radius 60), `edgeClamp` (`CIFilter.affineClamp`), and `aspectFillBlur` (which adds an 80px alpha-feathered mask to the front layer). Every `Back` layer goes through `forceOpaque` (`noneSkipLast`) so Xcode never complains about alpha channels.

3. **Offline AI Watermark & Border Removal**:
   - **Solid Color Diffuse**: Blends left/top boundary pixels weighted by distance across the bottom-right `220×220` corner to erase corner watermarks (like Gemini's star) without cropping the subject.
   - **Macro Crop**: `1.4x` centered crop (slices 20% off all edges) for bordered or complex-background images.
   - **Remove White Edge**: 40px-deep 4-way flood fill replacing white borders (`R,G,B > 200`) + corner diffuse.

4. **Optional Custom Corner Radius (0–512 px)**:
   Disabled by default so iOS/macOS icons stay sharp 90° squares for Apple's squircle mask, or toggleable with proportional scaling (`cornerRadius * (pixelSize / 1024.0)`) for Android/web assets.

5. **Native MCP (Model Context Protocol) Integration**:
   Includes a Python `mcp` server (`server.py`) and one-click sandbox-friendly IDE config injection (`NSOpenPanel` grant) for **Claude Desktop, Cursor, and antigravity IDE**. When your AI generates a `1024×1024` icon, it invokes `thligen://mcp-task` — and if you enable Auto-Export (backed by a Security-Scoped Bookmark), THLIGen slices all platform assets silently in the background!

Currently preparing distribution (`[App Store ID / Release link pending]` — project builds via `xcodegen generate && pod install`). Would love to hear what edge cases you hit with Xcode asset catalogs or AI icon workflows!

---

## 三、技术深潜讨论贴（适用于 r/ClaudeAI & r/cursor）

### 标题
`Connecting Claude Desktop & Cursor to a native sandboxed macOS SwiftUI app via MCP + URL Scheme IPC (for automated App Icon generation)`

### 推荐配图
- `[待补充实机截图：MCP 设置界面与 IDE 调用日志]`、`./images/AppIcon-1024.png`

### 正文内容（英文）
Wanted to share an architectural pattern we implemented in **THLIGen** for bridging MCP (`mcp-server/server.py`) cleanly with a native macOS GUI app — without forcing users to edit JSON files in a terminal or fight sandbox permissions:

1. **Enforcing Design Constraints via MCP Resources (`guidelines://apple-icon`)**:
   Whenever you ask an AI to draw an app icon, it almost always draws rounded corners by default (which breaks Apple's squircle validation) or puts graphics right on the edge (which gets clipped by tvOS parallax).
   By exposing `guidelines://apple-icon` as an MCP Resource and referencing it inside our `generate-icon` Prompt, the AI enforces: *exact 1024×1024, sharp 90° edges, opaque background, 80% safe center zone*, and automatically passes `watermark_style="macroCrop"` if its underlying image model adds a corner watermark.

2. **One-Click Config Injection Inside macOS Sandbox (`MCPIntegrationManager`)**:
   Instead of telling users to `nano ~/.gemini/config/mcp.json` or `claude_desktop_config.json`, clicking "Connect Claude / Cursor / antigravity" opens an `NSOpenPanel` pre-navigated to the IDE's config folder. Once the user clicks Grant, the Swift app safely merges the `"thligen"` entry into `"mcpServers"` without wiping existing servers.

3. **URL Scheme IPC (`thligen://mcp-task`) + Security-Scoped Bookmarks**:
   When the AI calls `generate_multiplatform_icons`, `server.py` writes a request JSON (`~/.thligen_req_<uuid>.json`), runs `open thligen://mcp-task?req=...`, and polls for the response JSON. Inside the Mac app, `MCPIPCServer` either prompts via `NSAlert` or — if Auto-Export is enabled using a stored Security-Scoped Bookmark (`defaultExportBookmark`) — exports directly to the project's default folder in the background and reports success back to Claude/Cursor!

Happy to share tips on SwiftUI URL-scheme IPC or MCP resource/prompt design if anyone is building native Mac companions for AI IDEs!

---

## 四、Reddit 发帖避坑与高频回复话术

### 4.1 避坑指南
1. **关于去水印算法边界**：如实向极客说明 `Solid Color Diffuse` 是基于 `220×220` 区域左/上边界像素的距离加权融合算法（非大模型重绘），因此它最适合**纯色或柔和微渐变角落**；遇到复杂纹理角落，引导使用 `1.4x Macro Crop`。诚实交代边界最能赢得工程师好感。
2. **关于测试与代码质量**：可提及工程已包含 `THLIGenTests` 与 `THLIGenUITests`（Unit / Integration / UI 三层测试覆盖），并用 `XcodeGen` 管理项目文件，避免 `.xcodeproj` 合并冲突。

### 4.2 高频评论回复话术（英文）
- **Q1: Why use a URL scheme (`thligen://mcp-task`) instead of calling `THLIGenCLI` directly from `server.py`?**
  > *Reply*: Great question! We actually *have* `THLIGenCLI` for headless scripts, but for interactive desktop use with Claude/Cursor, waking the GUI app via URL scheme lets users visually confirm or cancel exports, leverage macOS Security-Scoped Bookmarks for sandboxed folder access, and keep preferences (like default output directory and auto-export toggle) unified in one place.

- **Q2: Does the `Solid Color Diffuse` watermark remover work on textured/illustrated corners?**
  > *Reply*: Good catch — `removeWatermark` uses a lightweight distance-weighted pixel blend from the left and top edges of the bottom-right `220×220` box, so it shines on solid or smooth-gradient backgrounds. For busy/textured backgrounds, our `Macro Crop` mode (`1.4x` centered zoom-crop) cleanly slices off the watermark instead — and the MCP resource explicitly instructs AI models to pass `watermark_style="macroCrop"` when needed.

- **Q3: Does it work on macOS 12 Monterey?**
  > *Reply*: It targets **macOS 13.0+** because it uses modern SwiftUI `NavigationSplitView` and `SettingsLink` APIs.
