# 糖葫芦截屏 (Thlshot) — Reddit 社区深度分享系列

> **运营中文导读**：Reddit 用户极其反感营销腔和虚假赞美，偏爱**技术透明、架构干货、真实隐私承诺、坦诚的系统要求说明**。本系列精准匹配 4 个高价值 Subreddit，提供 ① 首发 Showcase 贴、② 技术深潜讨论贴（macOS 原生事件拦截与长截图穿透踩坑记）、③ 社区避坑与评论区高赞回复话术。

---

## 一、精准 Subreddit 匹配矩阵

| Subreddit | 受众画像 | 切入角度 |
| :--- | :--- | :--- |
| **r/macapps** | macOS 效率工具重度玩家、独立软件爱好者 | 首发 Showcase：ScreenCaptureKit、4x 取色、图钉二次切图、后台滚轮长拼图、纯端侧 Apple Vision OCR，对比系统自带工具的差异化体验 |
| **r/macOS** | 普通及进阶 Mac 用户（注重系统原生感与隐私） | 专注 macOS 15+ 原生集成：Apple Vision + Apple Translation 离线能力、菜单栏轻量驻留、无账号无遥测的隐私声明 |
| **r/MacOSProgramming** *(或 r/FlutterDev)* | macOS / Swift / Flutter 桌面端开发者 | 技术深潜复盘：Flutter 覆盖层 + Swift 原生层混合架构中解决的 `CGEventPostToPid` 定向滚轮穿透、Retina `scaleFactor` 1:1 贴图纠偏、Local+Global Esc 监听兜底 |
| **r/privacy** *(适合功能讨论)* | 注重端侧运行与数据安全的极客 | 强调无联网权限滥用、暗底浅字反色本地 OCR、可选统计默认关闭且绝不联网 |

---

## 二、帖子 01：社区首发 Showcase 贴（主推 r/macapps）

### Title
`[TestFlight] Thlshot — A macOS 15+ screenshot tool with 4x pixel loupe, pin-to-screen re-cropping, background-scroll stitching, and 100% on-device Vision OCR`

### Body
Hey r/macapps!

I've been building **Thlshot**, a menu-bar screenshot and annotation utility designed specifically for **macOS 15+**, and I'd love to share our TestFlight build and get honest feedback from fellow Mac power users.

🖼️ **Quick Visual Tour**
- Smart Selection, 4x Loupe & Annotation Bar: `./images/01-smart-capture.png` *(Upload image inline on Reddit)*
- Pin-to-Screen & Re-Crop Mode: `./images/02-pin-window.png`
- Scrolling Long Capture: `./images/03-scroll-capture.png`
- On-Device Vision OCR & Translation: `./images/04-offline-ocr.png`

#### What it does & why I built it
I wanted a fast, keyboard-friendly screenshot flow (similar to the snappy selection UX many of us like) without needing a heavy chat client running in the background or uploading screenshots to cloud servers.

**Core features implemented so far:**
1. **ScreenCaptureKit Capture & 1px Precision**:
   - Global shortcut (`⌥ + ⌘ + A`, customizable with conflict detection) freezes the virtual desktop while preserving native physical pixel density across mixed-DPI displays.
   - **160×160 4x pixel loupe** with crosshair, live coordinates, and instant **HEX (`C`) / RGB (`Shift+C`)** copy.
   - `Space` to pan selection mid-drag; `Arrow keys` nudge by **1px** (`Shift` = 10px, `Alt+Arrows` resizes selection).
2. **Full Annotation Suite + Lag-Free Mosaic**:
   - Single-key switching: Rect (`R`), Ellipse (`E`), Arrow (`A`), Pen (`P`), 12px Mosaic (`M`), Text (`T` — double-click existing text to re-edit), Auto-increment Badges (`B`: 1, 2, 3...), Emoji (`G`).
   - Isolated cursor layer for smooth mosaic brushing + 50-step Undo/Redo.
3. **Floating Pins & Pin-Lock Re-Crop**:
   - Press `T` to pin any capture as an always-on-top `.nonactivatingPanel` across all Spaces.
   - Scroll wheel zooms **50%–300%** anchored right at your cursor position; right-click for 1:1 reset, opacity adjustment, copy (`Option+C`), or save (`Cmd+S`).
   - **Pin-Lock Re-Crop**: Lock a pin and trigger a new screenshot—the pin stays put so you can annotate across pinned references and compose comparison shots.
4. **Scrolling Capture (Long Screenshots)**:
   - Uses `CoreGraphics` (`CGEventPostToPid`) to forward your scroll wheel directly to the underlying target window PID while keeping the capture overlay active, plus `Enter` manual frame capture fallback and overlap stitching.
5. **100% On-Device OCR & Translation**:
   - Uses **Apple Vision** (`VNRecognizeTextRequest` in `.accurate` mode) locally for Simplified Chinese, Traditional Chinese, and English—with an automatic `CIColorInvert` retry pass for dark-mode screenshots/terminals.
   - Integrates with **macOS 15+ Apple Translation** (`TranslationSession`). Missing language models are handled by macOS itself.

#### Privacy & Architecture Notes
- **Zero accounts, zero ads, zero third-party tracking/crash SDKs.**
- Screenshots, OCR text, and translations **never leave your Mac**.
- Optional usage stats are OFF by default (and even if toggled on, stay strictly local without network transmission).
- Built with a Flutter macOS UI overlay + native Swift/Cocoa platform layer (`ScreenCaptureKit`, `Vision`, `Translation`, `CoreGraphics`, `AppKit`).

#### Links
- Product Page: https://www.thltv.com/app/thl-shot
- TestFlight Access Request: https://www.thltv.com/testflight?app_id=thl-shot
- *(Mac App Store link: `[待替换为正式商店链接，或前往官网申请 TestFlight]` — currently in TestFlight beta)*
- Privacy Policy: https://www.thltv.com/privacy/thl-shot

Would love to hear what feels missing or clunky compared to Shottr / CleanShot X / Snipaste in your daily workflow!

---

## 三、帖子 02：开发者技术深潜贴（主推 r/MacOSProgramming 或 r/FlutterDev）

### Title
`Lessons learned building a macOS screenshot & pin-window utility (Flutter overlay + Swift/ScreenCaptureKit/CGEventPostToPid)`

### Body
Hey folks — sharing a few macOS engineering edge cases we solved while building **Thlshot** (a hybrid Flutter macOS + Swift utility targeting macOS 15+). Hopefully this saves someone hours of debugging!

#### 1. Forwarding Scroll Events Through a Fullscreen Capture Overlay (`CGEventPostToPid`)
For scrolling capture, the user sees a transparent fullscreen overlay showing the capture bounds and a glassmorphic HUD (`./images/03-scroll-capture.png`). The obvious problem: the overlay intercepts all mouse scroll events!
- **Solution**: On scroll events inside the selection rect, Flutter passes `(dx, dy, globalX, globalY)` over a `MethodChannel` (`thlshot/scroll`) to Swift.
- Swift inspects the window list under `(globalX, globalY)` to locate the top-most non-Thlshot window `pid`, and posts the synthetic scroll event directly via `CGEventPostToPid(pid, scrollEvent)`. No need to hide the overlay or steal focus from the target app.

#### 2. Fixing Blurry/Jumpy Pins Across Mixed-DPI Displays (`PinnedWindowController`)
When dragging a pinned screenshot from a Retina built-in display (`2x`) to an external monitor (`1x` or `1.5x`), naive logical sizing causes blurry scaling or frame drift (`./images/02-pin-window.png`).
- **Solution**: We persist the captured `scaleFactor`, calculate `originalImageSize = pixelSize / scaleFactor`, lock `panel.contentAspectRatio`, and compute AppKit screen coordinates relative to the primary screen origin.
- For scroll-to-zoom (`50%–300%`), we anchor the zoom around `event.locationInWindow` so the pixel directly under your pointer stays stationary while resizing.

#### 3. Making Apple Vision OCR Actually Work on Dark-Mode Terminals
Apple's `VNRecognizeTextRequest` is fast and accurate (`./images/04-offline-ocr.png`), *except* it can silently return empty strings on certain low-contrast dark-mode IDE/terminal screenshots.
- **Solution**: Run the normal `.accurate` pass first (`zh-Hans`, `zh-Hant`, `en-US`). Only if `text.isEmpty`, apply a `CoreImage` `CIColorInvert` filter and run a fallback pass on the inverted `CGImage`. Minimal latency overhead on normal screenshots, dramatically better hit rate on dark themes.

#### 4. Bulletproof `Esc` Exit Without Getting Trapped by Text Inputs
A fullscreen capture overlay is terrifying if `Esc` ever fails to dismiss it.
- **Solution**: Dual-layer interception. Cocoa installs both Local and Global `NSEvent` monitors for `KeyCode 53` to force-close/orderOut if needed, while Flutter's `HardwareKeyboard` layer handles a clean state machine (dismiss active text editing first -> exit overlay on next `Esc`).

Happy to answer any questions about `ScreenCaptureKit`, `TranslationSession` on macOS 15+, or Flutter-to-AppKit bridging!

---

## 四、Reddit 发帖避坑与高赞回复话术指南

### ⚠️ 发帖避坑准则
1. **切勿吹嘘“免费取代所有收费竞品”**：如实标注当前处于 TestFlight 公测阶段，不要使用“Best screenshot app ever!”等营销夸张标题，用具体技术名词（`ScreenCaptureKit`, `CGEventPostToPid`, `On-device Vision OCR`）建立极客信任。
2. **明确系统要求**：一开始就说明 `macOS 15+`（避免 macOS 13/14 用户下载后报错给出负面反馈）。
3. **如实说明语言支持范围**：OCR 明确写支持 `Simplified Chinese, Traditional Chinese, and English`，不要笼统吹嘘“支持全球所有语言”。

### 💬 常见灵魂拷问回复模板

- **Q1: "Why use Flutter instead of pure Swift/AppKit? Isn't memory usage high?"**
  > Great question! The capture engine (`ScreenCaptureKit`), floating pin panels (`NSPanel`), `Vision` OCR, `Translation`, and `CGEventPostToPid` scroll injection are all written in native Swift/AppKit (`macos/Runner/`). Flutter is used strictly for the transient annotation overlay & preferences UI, and we dispose capture frames immediately after output/cancel to keep idle footprint minimal.

- **Q2: "How does this compare to Shottr or CleanShot X?"**
  > Shottr and CleanShot X are fantastic benchmarks! Our main focus with Thlshot is combining three things in one lightweight flow: (1) on-device Apple Vision OCR + macOS 15 Translation with dark-mode color-inversion fallback (zero cloud), (2) pin-lock re-cropping where you can annotate across pinned floating shots, and (3) a familiar keyboard-driven workflow (`⌥⌘A`, `T` to pin, `1px` arrow nudge, `C`/`Shift+C` color copy). Still actively polishing based on user feedback!

- **Q3: "Why macOS 15+ only?"**
  > Both the `ScreenCaptureKit` capture pipeline and SwiftUI's native `TranslationSession` API (`Apple Translation` on-device) require macOS 15.0+. Supporting older macOS versions would require legacy CGWindow APIs or third-party cloud translation, which goes against our privacy-first offline design.
