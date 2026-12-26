# 糖葫芦视界 (THLDYTV) · Reddit 社区深度分享系列

> **传播策略说明**：Reddit 的 `r/appletv`、`r/AndroidTV` 与 `r/iOSProgramming` 社区技术嗅觉极强，绝不能用夸大广告词。必须真诚介绍产品跨平台技术栈（tvOS SwiftUI + FFmpeg 9.0/Metal `THLPlayer` + `CADisplayLink` 60fps 弹幕；Android TV Jetpack Compose for TV + ExoPlayer），说明真实可用平台（Android TV 已上架 Google Play，Apple TV 目前开放官网 TestFlight 申请），并把最吸引极客的「60fps 弹幕避坑」「D-pad / Focus Engine 防 Focus Trap」「本地离线 Geek 时钟」拆出来探讨。

---

## 一、精准匹配的 Subreddit 矩阵

| Subreddit | 社区调性 | 切入角度 |
| :--- | :--- | :--- |
| **`r/appletv`** | Apple TV 4K 深度用户，热爱原汁原味 Focus Engine、Top Shelf、PiP、以及高质量时钟/屏保与影音工具 | 重点展示 Siri Remote 焦点交互、FFmpeg 9.0 + Metal 自研播放器内核切换、17 套 3D 图标/Top Shelf、以及 16 款极客时钟+后台白噪音+悬浮 PiP |
| **`r/AndroidTV`** | Nvidia Shield / Chromecast / Google TV 用户，偏爱 Jetpack Compose TV 原生 D-pad 流畅体验，痛恨手机 APK 强行横屏 | 分享基于 `androidx.tv.material3` 的原生 D-pad 焦点解耦架构与 ExoPlayer 流畅播控，附上真实的 **Google Play 正式版 & 测试版链接** |
| **`r/iOSProgramming` / `r/tvOS`** | 苹果生态开发者，对 tvOS `CADisplayLink` 60fps 弹幕优化、FFmpeg + Metal 集成、`AVPictureInPictureController`、Top Shelf 跨进程隔离极感兴趣 | 技术深潜帖：拆解如何从掉帧的 SwiftUI `ForEach` 迁移到 `DanmakuTrackScheduler` + 预光栅化 `CATransform3D` 跑满 60fps |
| **`r/homelab` / `r/battlestations`** | 极客桌面与客厅美学爱好者，对能实时显示 CPU/内存/磁盘/网速的极客控制台时钟墙非常买账 | 以 `clock_geek_console.png` 和 `clock_binary.png` 切入，分享客厅大屏时间与状态展示体验（100% 本地硬件读取，零数据外传） |

---

## 二、社区首发 Showcase 贴（主推 `r/appletv` & `r/AndroidTV`）

### Post Title
**We built THLDYTV — a native Apple TV (tvOS) & Android TV short-video, livestreaming & geek clock client (Dual AVPlayer/FFmpeg+Metal engines, 60fps danmaku, Google Play live + tvOS TestFlight)**

### Body Copy
Hey everyone,

Most short-video or livestreaming experiences on a TV are either sluggish mobile web wrappers or phone casts that leave giant black bars across 65% of your 4K screen.

We’ve been building **THLDYTV (糖葫芦视界)** natively for **Apple TV (`tvOS`)** and **Android TV (`Jetpack Compose for TV`)** so your living room remote feels like a first-class citizen.

**Key things we obsessed over:**
- **Zero Harsh Black Bars**: Real-time dominant color extraction generates a smooth, dynamic frosted-glass ambient glow on both sides of vertical videos.
- **Dual Playback Engines on tvOS (v1.1.2)**: In `Settings → Video Control`, you can toggle between Apple's native **`AVPlayer`** and our custom **`THLPlayer`** (built on **FFmpeg 9.0 + Apple Metal**), backed by `KTVHTTPCache` smart pre-buffering and instant H.265 1080P/720P/540P switching.
- **60fps Hardware-Composited Danmaku & Live Search (v1.1.3)**: We replaced SwiftUI list-diffing danmaku with a `CADisplayLink` + pre-rasterized `CALayer` engine and a track collision scheduler—supporting customizable opacity (20–100%), font sizes, speed, screen area (`1/4` to full), and frosted side-cards. You can also search directly for **Videos or Live Streamers** (live rooms pinned at the top!).
- **Strict Remote & Focus Ergonomics**: On Android TV (`v1.0.7`), we decoupled sidebar vs. content focus so D-pad navigation never traps you, and closing a fullscreen player restores focus back to the exact card you clicked.
- **Smart Storage Housekeeper**: TV boxes don't have infinite storage, so you can set a local cache cap and let the background cleaner silently evict oldest video fragments.
- **Bonus — 16 Geek Clock Screensavers, White Noise & 17 Top Shelves**: When idle, switch to a local **Geek Console** (showing CPU, RAM, Disk & Network graphs), Binary, Cyber Neon, or Minimalist clock—with background rain/fireplace audio, a floating PiP mini-clock, and 17 selectable 3D app icons / Top Shelf banners on tvOS.

**Where to get it:**
- **Android TV (Google Play)**: https://play.google.com/store/apps/details?id=com.never88gone.thldytv
- **Android TV Open Testing**: https://play.google.com/apps/testing/com.never88gone.thldytv
- **Apple TV (tvOS)**: Currently available via **TestFlight** (request an invite on our THLWeb portal for `thl-dytv`, as there isn't a public tvOS App Store link yet).

Note: The primary content integrations target Chinese short-video/live platforms (with full English/Simplified Chinese UI toggles in Settings), while the clock/ambient modes work completely standalone offline. Would love feedback on the remote ergonomics and Metal playback performance!

📎 **Attached Screenshots**:
1. `./images/video_play.jpg` (Dynamic frosted-glass vertical framing)
2. `./images/live_danmaku.jpg` (60fps danmaku & live customization panel)
3. `./images/remote_controller.jpg` (1080P H.265 & remote action dock)
4. `./images/clock_geek_console.png` (Geek Console real-time telemetry clock)

---

## 三、技术深潜讨论贴（主推 `r/iOSProgramming`）

### Post Title
**How we fixed tvOS SwiftUI danmaku frame drops (60fps `CADisplayLink` + `CATransform3D`) & shipped a dual `AVPlayer` / FFmpeg+Metal player architecture**

### Body Copy
Sharing two tvOS performance lessons from shipping **THLDYTV** (`v1.1.2` & `v1.1.3`) on Apple TV:

**1. Killing SwiftUI Danmaku Stutter (`ForEach` + `.drawingGroup()` Trap)**
Our initial flying comment overlay rendered each bullet comment in SwiftUI using `ForEach`, `.shadow` × 2, `.cornerRadius`, and `.drawingGroup()`, animated via `withAnimation(.linear)`. At high livestream volumes, every comment insertion/removal forced SwiftUI to diff the tree and allocate new offscreen Metal textures, causing visible frame drops on Apple TV.

How we fixed it in `v1.1.3`:
- Built a pure-Swift `DanmakuTrackScheduler` (unit-testable via CLI) to compute non-overlapping lane timestamps across 4/8/12/16 lanes and handle seek resets cleanly.
- Wrapped a non-interactive `UIView` (`DanmakuCanvasRepresentable`) driven by a single 60fps `CADisplayLink` (`CAFrameRateRange(minimum: 60, maximum: 60, preferred: 60)`).
- Pre-rendered each comment string (with exact `NSAttributedString` width measurement—fixing early-disappear bugs caused by character-count heuristics on CJK + Emoji) into a rasterized `CALayer` once on entry.
- On every display link tick, clamped `deltaTime` to `0.05s` (preventing teleportation after backgrounding) and mutated only `CATransform3DMakeTranslation` inside `CATransaction.setDisableActions(true)`. Zero SwiftUI layout passes per frame.

**2. Hot-Swapping `AVPlayer` and Custom `THLPlayer` (FFmpeg 9.0 + Metal)**
While `AVPlayer` is lightweight for standard HLS/MP4, certain custom containers and jittery live streams benefit from custom buffering and decoding. We abstracted our `ShortVideoPlayerView` behind a factory driven by `SettingsManager.playerEngine`, letting users switch between `AVPlayerContainerView` and `THLPlayerContainerView` (wrapping an FFmpeg 9.0 + Metal pipeline) with sub-2.5s first-frame UI test assertions.

Happy to chat about tvOS Focus Engine quirks, Keychain-isolated Top Shelf extensions across multiple bundle IDs, or Jetpack Compose TV D-pad focus traps if anyone's building for the big screen!

📎 **Attached Screenshots**:
1. `./images/live_danmaku.jpg` (60fps danmaku rendering with frosted card styling)
2. `./images/settings_video_control.jpg` (Video Control & engine selection panel)
3. `./images/clock_geek_console.png` (Local telemetry console mode)

---

## 四、发帖避坑与评论区回复话术建议

### 1. 发帖合规避坑（Anti-Spam Checklist）
- **明确平台可用性与内容源**：在海外社区（如 `r/appletv`、`r/AndroidTV`）发帖时，主动说明该客户端目前主要适配中文短视频/直播生态（并支持英/中双语 UI 切换），但桌面时钟/白噪音/PiP 模式完全独立本地可用，避免老外下载后因内容平台语言门槛给出差评。
- **不虚构 tvOS App Store 链接**：明确写明 Android TV 可直接通过 Google Play 下载，而 Apple TV 版本目前通过官网申请 TestFlight 内测。
- **技术讨论贴避免推销口吻**：在 `r/iOSProgramming` 重点讲 `CADisplayLink`、`CATransaction.setDisableActions(true)`、`DanmakuTrackScheduler` 与 `FFmpeg + Metal` 工厂分发逻辑。

### 2. 高频质疑与标准回复话术（Templates）

- **Q1: "Is there an Apple TV App Store link, or only TestFlight?"**
  > Right now Android TV is live on Google Play (`com.never88gone.thldytv`), while the Apple TV (tvOS) build is distributed via **TestFlight**—you can request an invite directly through our website's TestFlight portal (`thl-dytv`).

- **Q2: "Does the Geek Console clock send my Apple TV system stats anywhere?"**
  > Not at all. All clock rendering and local device telemetry (CPU, memory, disk, uptime) are computed 100% locally on your Apple TV with zero analytics SDKs or external network calls for the clock module.

- **Q3: "Why offer both AVPlayer and a custom FFmpeg/Metal player?"**
  > Apple's `AVPlayer` is super power-efficient and rock-solid for standard streams, so we keep it as the default. But for certain container formats, variable framerates, or unstable live streams, our FFmpeg 9.0 + Metal `THLPlayer` handles recovery and buffering much better—giving power users the best of both worlds right in Settings.
