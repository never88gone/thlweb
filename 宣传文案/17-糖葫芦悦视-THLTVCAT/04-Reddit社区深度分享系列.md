# 糖葫芦悦视 (THLTVCAT) — Reddit 社区深度分享系列

> **Subreddit 精准匹配矩阵**：
> 1. `r/appletv`（核心客厅大屏受众，关注原生 HIG 体验、Siri Remote 交互、4K/HDR 与杜比视界/Metal 解码）
> 2. `r/SwiftUI`（技术开发受众，关注四端原生自适应、`.onTvOSMoveCommand` 焦点管理、SwiftUI + Metal/UIKit 桥接）
> 3. `r/selfhosted`（私有云与协议受众，关注零内置源、WebDAV 私有同步、多线程真实延迟测速与诊断）
> 4. `r/macapps`（桌面多端生态受众，关注 Mac 原生/Catalyst 适配与 iCloud 跨端无缝接力）

---

## 一、 社区首发 Showcase 贴（推荐发往 `r/appletv` / `r/macapps`）

**Title**:
`[Open Source] I built THLTVCAT, a Swift/SwiftUI multi-platform player for Apple TV, iOS, iPadOS & macOS with dual cores (AVPlayer + FFmpeg/Metal), live diagnostics HUD, and WebDAV/iCloud sync`

**Body**:
Hey r/appletv!

I've been working on an open-source Apple-ecosystem video player called **THLTVCAT (糖葫芦悦视)**, and we just opened a public TestFlight alongside the full Swift/SwiftUI source on GitHub.

**First, to be 100% transparent about what this is (and isn't):**
- THLTVCAT is a **pure client / protocol renderer** following the open **CatPawOpen** specification. It ships with **zero built-in media, zero hardcoded feeds, and zero mocks**. You bring your own JSON/TXT/MD5 subscription feeds or LAN streams.
- **Privacy**: No tracking, no ads. Sync happens exclusively through your own **iCloud Private CloudKit** or your own **WebDAV** server.

**Why I built it for Apple TV & Apple devices:**
1. **Dual Playback Cores + Soft Fallback**:
   - System `AVPlayer` for power efficiency and native Dolby Vision.
   - `THLPlayer`: a custom core rebuilt on **ijkplayer + FFmpeg 9** routed through an **Apple Metal** rendering pipeline for 4K/HDR, complex subtitles, and real-time **Metal Super-Resolution** sharpening.
   - `VLCKit` fallback for edge-case containers.
2. **tvOS Ergonomics First**:
   - Custom `CatPawFocusButton` with 3D parallax & glow overlays, plus `.onTvOSMoveCommand` routing so Siri Remote focus never gets lost between grids, tabs, and overlays.
   - 72×72pt right-hand quick controls and a 3-tab side drawer (Switch Lines/Episodes, Audio/Subtitle tracks with **50ms sync delay steps**, and **0.5x–3.0x speed / zoom & pan / brightness-contrast-saturation tuning**).
3. **Real-Time Geek Diagnostics & Smart Failover**:
   - Toggle the Diagnostics HUD (`CatPawDiagnosticsOverlay`) to watch live FPS, pull bitrate, Buffer read/write rates (KB/s), buffer level (s), jitter (ms), packet loss (%), audio delay, and hardware decoder status.
   - If a stream drops or fails to resolve, `CatPawFailoverSheetView` concurrently checks your other configured sources for healthy alternatives.
4. **Concurrent Multi-Site Latency Testing**:
   - Import via URL, QR, or LAN Web upload, then run one-tap concurrent ping tests across dozens of endpoints (our test view handles 80+ sites) and auto-pick the fastest node.

**Screenshots (captured via tvOS UI automation):**
- Main Browse Grid (`./images/01_Browse_MainScreen.png`)
- Player Controls & Right 72pt Focus (`./images/05_Player_ControlsOverlay.png`)
- Geek Diagnostics Overlay (`./images/07_Player_DiagnosticsOverlay.png`)
- 50ms Audio/Subtitle Sync Drawer (`./images/09_PlayerDrawer_TracksTab.png`)
- Source Latency Matrix (`./images/14_Sources_Management.png`)

**Links:**
- **GitHub (Open Source)**: https://github.com/never88gone/THLCat
- **Public TestFlight (iOS / iPadOS / tvOS)**: https://testflight.apple.com/join/JMdsb3YZ
- **Telegram Community**: https://t.me/tanghulutvos

I'd genuinely love feedback from fellow Apple TV users—especially on Siri Remote focus feel, Metal super-res sharpness on 1080p content, and any edge cases with WebDAV sync!

---

## 二、 技术深潜讨论贴（推荐发往 `r/SwiftUI` / `r/selfhosted`）

**Title**:
`How we solved tvOS focus routing, HTML stream sniffing, and cross-device state sync in a SwiftUI player (with XCTest screenshot automation)`

**Body**:
Hi r/SwiftUI,

Building a single SwiftUI codebase that behaves gracefully across **tvOS 16.6+**, **iOS (Dynamic Island safe areas)**, **iPadOS**, and **macOS** came with some surprisingly tricky engineering problems. Sharing a few patterns from our open-source repo (**THLTVCAT**) in case they help anyone building media or tvOS apps:

1. **Deterministic tvOS Focus Navigation (`CatPawFocusButton` + `.onTvOSMoveCommand`)**
   Standard SwiftUI `FocusState` on tvOS often jumps unexpectedly when mixing horizontal category pills, a 5-column poster grid, a left navigation rail, and floating player side drawers. We wrapped interactive controls in custom focus buttons and explicitly routed directional transitions using `.onTvOSMoveCommand` alongside dedicated `TVFocusElement` enums per screen.
2. **Thread-Safe History & Playback Context Sync (`CatPawHistoryManager`)**
   Instead of only saving `progressSeconds`, our `PlaybackHistoryItem` persists `lineIndex`, `audioTrackId`, `subtitleTrackId`, `playRate`, `audioDelay`, and `subtitleDelay` inside an Actor-isolated debounced queue backed by a dual-layer LRU cache, syncing across **iCloud Private CloudKit** and **WebDAV**.
3. **Lightweight Stream Sniffing (`CatPawStreamSniffer`)**
   Third-party feeds often return HTML wrapper pages instead of direct `.m3u8`/`.mp4` URLs. Rather than spinning up a heavy headless browser, `CatPawStreamSniffer` fetches the HTML asynchronously with a short timeout, extracts embedded player URLs (`DPlayer`/`ckplayer`/`hls.js` patterns), resolves relative paths against `baseURL`, and caches the resolved direct link in `NSCache`.
4. **Automated tvOS Full-Page UI Verification (`./images/07_Player_DiagnosticsOverlay.png`, `./images/10_PlayerDrawer_VideoEffectTab.png`)**
   We set up a headless XCTest script (`scripts/run_tvos18_thlplayer_quality_ui.sh`) that spins up a local HLS test fixture, drives the tvOS simulator through all 18 core screens and drawer states, and extracts `.xcresult` screenshots automatically.

Full source is on GitHub if you want to dig into `DeviceConfig.swift`, `CatPawDiagnosticsOverlay.swift`, or `CatPawHistoryManager.swift`:
https://github.com/never88gone/THLCat

Happy to answer questions on SwiftUI tvOS focus quirks or bridging FFmpeg/Metal cores into SwiftUI!

---

## 三、 发帖避坑指南与高赞回复话术建议

### 1. Reddit 发帖避坑清单
- **绝对不要发测试源 URL 到正文**：`r/appletv` 和 `r/macapps` 对版权与盗版链接极度敏感。发帖时务必强调“Zero built-in sources / BYO CatPawOpen feeds / Open-source client only”，不要在 Reddit 贴文内附带任何第三方点播/直播聚合测试源 URL。
- **使用真实截图而非渲染 Mock 图**：Reddit 极客一眼就能认出真实模拟器/实机截图（尤其是带有 `60.0 FPS` / `avcodec 63.1.101` 的诊断悬浮图 `./images/07_Player_DiagnosticsOverlay.png`），这比任何宣传海报都更有说服力。
- **遵守 Self-Promotion 比例与语气**：用“I built / Sharing engineering lessons / Looking for feedback”代替商业广告口吻；主动说明免费开源与无广告原则。

### 2. 高频质疑与专业回复话术

- **Q1: "Why another player? How does THLPlayer compare to Infuse or VLC?"**
  > "Great question! Infuse is fantastic for local/NAS library management (SMB/Plex/Jellyfin), whereas THLTVCAT is built specifically around the open **CatPawOpen** JSON/feed ecosystem with multi-site concurrent latency testing, smart failover across feeds, and an in-player live telemetry HUD. Under the hood, we keep `AVPlayer` for Dolby Vision/efficiency, `THLPlayer` (FFmpeg 9 + Metal) for 4K/HDR & real-time Metal super-resolution, and include `VLCKit` for edge containers—all 100% open source."

- **Q2: "Does it collect any user data or require an account?"**
  > "Zero accounts, zero analytics, zero ads. Sync is strictly opt-in via your own Apple iCloud Private CloudKit container or your own WebDAV server. You can verify everything directly in `CatPawHistoryManager.swift` on GitHub."

- **Q3: "Is the Metal Super-Resolution using AI upscaling?"**
  > "To be totally accurate: it's a real-time Metal shader sharpening & detail-enhancement pass inside the `THLPlayer` Metal rendering pipeline, tuned specifically to make 720p/1080p streams look noticeably crisper on 4K TVs without burning battery or causing frame drops."
