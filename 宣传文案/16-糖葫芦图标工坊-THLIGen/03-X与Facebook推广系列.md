# 16-糖葫芦图标工坊 (THLIGen) — X (Twitter) 与 Facebook 推广系列

> **运营中文导读**：本文件面向海外 iOS/tvOS/macOS 开发者、AI Coding 极客（Claude Desktop / Cursor 用户）及独立软件工作室。
> - **配图提示**：项目目前提供 `./images/AppIcon-1024.png` 及多张真实 1024×1024 源图（含带 Gemini 水印的样本 `./images/sample_gemini_watermark_gear.png` 等）；涉及软件 UI 实机画面处标注了 `[待补充实机截图]`，建议发推/投广前补拍 1~2 张 macOS 主界面图与 Xcode `.brandassets` 效果对比图。
> - **链接占位**：`[待替换为正式 App Store ID / 官网下载页]`。

---

## 一、X (Twitter) 推广系列

### 1.1 首发 Launch Thread（6 条推文串联）

#### Tweet 1 / 6 (Hook & Problem)
> **配图**：`./images/AppIcon-1024.png` *(建议合成双栏 App UI 预览图)*

I got tired of:
1. Sketchy web icon slicers full of ads
2. Fixing AI-generated app icons with Gemini watermarks in the corner
3. Hand-building tvOS `.brandassets` & `.imagestack` parallax layers

So I built **THLIGen** — a native macOS app icon engine with built-in watermark removal & an **MCP server** so Claude/Cursor exports assets automatically 🧵👇 #buildinpublic #macOS #iOSDev

---

#### Tweet 2 / 6 (5 Platforms in 2 Seconds)
> **配图**：`./images/sample_neon_play.png`

1/ Drop one `1024×1024` PNG/JPEG. Export 5 platforms in <2 seconds via pure CoreGraphics:

- **iOS / iPadOS**: Complete `.appiconset` (20pt–60pt @2x/@3x + 1024) + `Contents.json`
- **macOS**: Full 16px–512px @1x/@2x `.appiconset`
- **Android**: `mdpi` through `xxxhdpi` + 512px Play Store icon
- **tvOS**: Full `.brandassets`!

Zero web uploads. 100% local & sandbox-friendly.

---

#### Tweet 3 / 6 (tvOS `.brandassets` & 5 Background Styles)
> **配图**：`./images/sample_markdown_mint.png`

2/ Anyone who has shipped a tvOS app knows `.imagestack` + Top Shelf assets are brutal to make by hand.

THLIGen automatically builds:
- `App Icon - Large.imagestack` (1280×768) & `Small` (400×240) @1x/@2x
- `Top Shelf Image` (1920×720) & `Wide` (2320×720) @1x/@2x
- 5 background modes (Auto Edge Color, Custom Display P3, Gaussian Blur, Edge Clamp, Aspect Fill Blur + 80px feathered front layer)
- `forceOpaque` on Back layers so Xcode never rejects alpha channels!

---

#### Tweet 4 / 6 (Built-in AI Watermark Removal)
> **配图**：`./images/sample_gemini_watermark_gear.png`

3/ AI icon generators (like Gemini) love slapping a sparkle watermark in the bottom-right corner — or wrapping icons in ugly white borders.

THLIGen ships 3 local CoreGraphics/CoreImage cleanup modes:
- **Solid Color Diffuse**: Blends left/top boundary pixels across the bottom-right `220×220` corner
- **Macro Crop**: Clean `1.4x` center crop to slice off borders/watermarks
- **Remove White Edge**: 40px-deep flood-fill cleanup + corner diffuse

---

#### Tweet 5 / 6 (MCP Full-Stack AI Integration)
> **配图**：`[待补充实机截图：MCPSettingsView + IDE 对话触发导出]`

4/ The killer feature: native **Model Context Protocol (MCP)** integration.

One click inside THLIGen registers `server.py` with **Claude Desktop, Cursor, or antigravity IDE** (sandbox-safe NSOpenPanel grant, no terminal hacking needed).

Ask your AI: *"Generate a weather app icon and export it."*
It reads `guidelines://apple-icon` (no rounded corners, 80% safe zone!), generates the 1024px image, and wakes THLIGen via `thligen://mcp-task` to slice & save everything silently!

---

#### Tweet 6 / 6 (Custom Corner Radius, CLI & CTA)
> **配图**：`./images/sample_gemini_watermark_music.png`

5/ Also includes:
- Optional `0–512 px` custom corner radius (off by default so Apple's squircle mask isn't double-cropped!)
- Standalone **`THLIGenCLI`** for scripts & CI pipelines
- Built with SwiftUI, MVVM, XcodeGen & XCTest

Download / Source info: `[待替换为正式 App Store ID / 官网下载页]`

What's the most annoying part of shipping icons for your apps? 👇

---

### 1.2 单功能 Feature Spotlight 短推（3 条）

#### Spotlight 1: MCP Silent Export Workflow
> **配图**：`[待补充实机截图：MCP 设置界面与自动导出反馈]`

Imagine telling Claude or Cursor *"Make an icon for this app"* and watching all iOS, macOS, tvOS, and Android `.xcassets` appear in your project folder automatically.

That's **THLIGen's MCP server** + `thligen://mcp-task` IPC + Security-Scoped Bookmarks.
No terminal setup — one-click IDE config injection inside the Mac app. #MCP #AI #Cursor #iOSDev

---

#### Spotlight 2: Automatic AI Watermark Removal
> **配图**：`./images/sample_gemini_watermark_gear.png`

Using Gemini to prototype app icons, but tired of cropping out that bottom-right sparkle watermark every single time?

**THLIGen** has built-in `Solid Color Diffuse` (220×220 edge-weighted blending) and `1.4x Macro Crop` — plus our MCP prompt even tells your AI agent when to turn on `macroCrop` automatically! #IndieDev #AIArt #macOS

---

#### Spotlight 3: Zero-Pain tvOS `.brandassets`
> **配图**：`./images/sample_gemini_watermark_neon.png`

Generating tvOS parallax `.imagestack` layers and 1920×720 / 2320×720 Top Shelf banners manually is a rite of passage nobody wants.

With **THLIGen**, pick `Aspect Fill Blur` (60px `CIFilter.gaussianBlur` back layer + 80px feathered front layer + forced opaque back layer) and get compliant `.brandassets` in 2 seconds. #tvOS #AppleTV #SwiftUI

---

## 二、Facebook 推广系列

### 2.1 产品全景 Carousel 长贴（4 张轮播卡片）

- **Primary Text**:
  Stop wasting time on ad-filled icon websites, cropping AI watermarks in Photoshop, or fighting tvOS `.brandassets` errors in Xcode!

  **THLIGen (App Icon Generator)** is a lightweight, native SwiftUI tool for macOS 13+ built specifically for mobile & Apple-ecosystem developers.

  🚀 **Drag in ONE `1024×1024` image and get:**
  ✅ **5-Platform Export**: Full `.appiconset` for iOS, iPadOS & macOS, `Android_res` (`mdpi`–`xxxhdpi` + Play Store), and multi-layer tvOS `.brandassets` + Top Shelf banners.
  ✅ **Built-in AI Watermark Removal**: Wipe bottom-right AI watermarks (`Solid Color Diffuse`), crop outer frames (`1.4x Macro Crop`), or flood-fill white edges cleanly offline.
  ✅ **Custom Corner Radius (0–512 px)**: Keep sharp 90° corners by default for App Store compliance, or apply proportional smooth corners for Android/web previews.
  ✅ **Native MCP Integration for Claude & Cursor**: Register THLIGen as an MCP tool in one click — let your AI coding assistant design icons following Apple guidelines and trigger silent background exports automatically!

  👉 Check it out: `[待替换为正式 App Store ID / 官网下载页]`

- **Carousel 卡片设置**：
  - **Card 1** (`./images/AppIcon-1024.png`) | **Headline**: `One 1024px Image → 5 Platforms in 2 Seconds` | **Desc**: `iOS, iPadOS, macOS, tvOS .brandassets & Android mipmap.`
  - **Card 2** (`./images/sample_gemini_watermark_gear.png`) | **Headline**: `Erase AI Watermarks & White Borders Offline` | **Desc**: `220×220 edge diffusion, 1.4x Macro Crop & flood-fill cleanup.`
  - **Card 3** (`./images/sample_neon_play.png`) | **Headline**: `Pain-Free tvOS Parallax & Top Shelf Assets` | **Desc**: `5 background modes, 80px feathering & opaque compliance.`
  - **Card 4** (`[待补充实机截图：MCPSettingsView]` 或 `./images/sample_markdown_mint.png`) | **Headline**: `Native MCP Integration for Claude & Cursor` | **Desc**: `AI designs & silently slices icons into your project.`
- **CTA Button**: `Learn More` / `Download`

---

### 2.2 场景化功能广告贴文（2 篇）

#### Ad 1：AI 生图 + 去水印痛点篇
- **配图**：`./images/sample_gemini_watermark_gear.png`
- **Headline**: `Generated an App Icon with AI? Clean & Slice It in 1 Click`
- **Primary Text**:
  AI tools are amazing for prototyping app icons — until you have to remove corner watermarks, strip white borders, and slice 25+ sizes for iOS, macOS, and Android.

  **THLIGen** handles all of it locally on your Mac in under 2 seconds. Choose `Solid Color Diffuse`, `Macro Crop`, or `Remove White Edge`, and export clean `.appiconset` and `Android_res` folders immediately.

  Built natively with SwiftUI & CoreGraphics. `[待替换为正式 App Store ID / 官网下载页]`
- **CTA**：`Learn More`

---

#### Ad 2：MCP AI 自动化工作流篇
- **配图**：`./images/AppIcon-1024.png` *(搭配 `[待补充实机截图：MCP设置]`)*
- **Headline**: `Connect Claude & Cursor Directly to Your Mac Icon Engine`
- **Primary Text**:
  Using Claude Desktop or Cursor to ship apps faster? Connect **THLIGen** via **Model Context Protocol (MCP)** in one click — no terminal configuration required.

  Your AI assistant automatically reads Apple's 1024×1024 no-rounded-corner guidelines, generates your icon, and invokes `thligen://mcp-task` to silently export every required platform size straight into your project directory.

  Try the modern AI-native icon workflow on macOS: `[待替换为正式 App Store ID / 官网下载页]`
- **CTA**：`Get Started`
