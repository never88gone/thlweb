# 糖葫芦悦视 (THLTVCAT) — X (Twitter) 与 Facebook 推广系列

> **运营备忘（中文大意）**：
> - **X (Twitter)**：包含 ① 7 条首发 Launch Thread（聚焦 Swift/SwiftUI 四端原生、CatPawOpen 开放协议、AVPlayer + THLPlayer FFmpeg/Metal 双核、网页直链嗅探、极客悬浮诊断面板、50ms 音画同步抽屉、iCloud/WebDAV 同步与开源链接）；② 4 条单功能 Spotlight 短推。
> - **Facebook**：包含 ① 1 篇多图 Carousel 长贴；② 3 篇场景化功能广告贴文（含 Primary Text、Headline、配图建议与明确 CTA）。
> - 所有公开链接均使用真实有效的 **GitHub (`https://github.com/never88gone/THLCat`)** 与 **TestFlight (`https://testflight.apple.com/join/JMdsb3YZ`)**。

---

## 一、 X (Twitter) 推广系列

### 1. 首发 Launch Thread（7 条串联）

**Tweet 1/7 (Hook & Overview)**
Meet **THLTVCAT (糖葫芦悦视)** — a fast, open-source, multi-platform Apple ecosystem video player built 100% with Swift & SwiftUI.

No built-in streams. No ads. No mocks.
Just pure native performance across iOS, iPadOS, macOS, and Apple TV (tvOS). 🍎📺

GitHub: https://github.com/never88gone/THLCat
TestFlight: https://testflight.apple.com/join/JMdsb3YZ

🧵👇 (1/7)
- **配图**：`./images/01_Browse_MainScreen.png`

---

**Tweet 2/7 (CatPawOpen Protocol & 81-Site Speed Test)**
Built around the open **CatPawOpen** subscription standard, THLTVCAT stays completely clean out of the box.

Import JSON/TXT/MD5 feeds via URL, QR code, or LAN Web upload—then run concurrent ping tests across 80+ sites in one tap or let Smart Optimize pick the fastest node automatically. ⚡️ (2/7)
- **配图**：`./images/14_Sources_Management.png`

---

**Tweet 3/7 (Dual Playback Engines + Metal Super-Resolution)**
Standard streams run efficiently on native `AVPlayer` (with Dolby Vision support).

Need 4K/HDR, Blu-ray rips, or complex subtitles? Switch seamlessly to **THLPlayer**—our custom core rebuilt on FFmpeg 9 & Apple Metal—or enable real-time **Metal Super-Resolution** right from the top player bar. 🎬 (3/7)
- **配图**：`./images/16_Settings_Playback.png`

---

**Tweet 4/7 (Geek Diagnostics HUD & Auto Failover)**
Ever wondered *why* a stream is buffering?

Toggle our **Geek Diagnostics Overlay** to inspect live FPS, pull bitrate, Buffer read/write rates (KB/s), buffer level, network jitter (ms), packet loss, audio delay, and hardware decoder status in real time.

If a stream fails, Smart Failover concurrently searches your other configured sources for backup links. 📊 (4/7)
- **配图**：`./images/07_Player_DiagnosticsOverlay.png`

---

**Tweet 5/7 (3-Tab Side Drawer: 50ms Sync & Remote Zoom/Pan)**
Never leave full-screen playback to fix audio/subtitle drift again.

Slide out the 3-Tab Side Drawer on tvOS:
• Switch lines & episodes
• Adjust audio & subtitle delay independently in **50ms steps**
• Toggle 0.5x–3.0x speed, aspect ratio, remote zoom/pan, and live brightness/contrast/saturation. 🎛️ (5/7)
- **配图**：`./images/09_PlayerDrawer_TracksTab.png`

---

**Tweet 6/7 (tvOS Focus Engine & Dynamic Island Safe Area)**
Every interaction respects native Apple ergonomics:
• On **tvOS**: 3D parallax focus cards (`CatPawFocusButton`) & 72×72pt thumb-friendly control capsules
• On **iPhone**: Dynamic safe-area awareness so your back button never hides behind the Dynamic Island, plus left/right swipe brightness & volume gestures. ✨ (6/7)
- **配图**：`./images/05_Player_ControlsOverlay.png`

---

**Tweet 7/7 (iCloud + WebDAV Sync & Open Source CTA)**
Start watching on iPhone, finish on Apple TV 4K.

**iCloud Private CloudKit** + **WebDAV** keep your sources, favorites, playback timestamps, and even track/delay settings synced across devices.

Try the public beta on TestFlight or star the repo on GitHub:
🔗 TestFlight: https://testflight.apple.com/join/JMdsb3YZ
💻 GitHub: https://github.com/never88gone/THLCat
🌐 Web: https://www.thltv.com/ (7/7)
- **配图**：`./images/17_Settings_CacheAndSync.png`

---

### 2. 单功能 Feature Spotlight 短推文（4 条）

**Spotlight 1 — HTML Stream Sniffer (`CatPawStreamSniffer`)**
Some media feeds hand you a web share page (`/share/...`) instead of a direct `.m3u8` or `.mp4`.

THLTVCAT's `CatPawStreamSniffer` asynchronously parses nested player configs (DPlayer/ckplayer/hls.js) in milliseconds, resolves relative paths to absolute URLs, and caches the direct stream automatically. Zero manual copy-pasting. 🎯

https://github.com/never88gone/THLCat
- **配图**：`./images/03_Detail_Overview.png`

**Spotlight 2 — 50ms Audio & Subtitle Sync on Apple TV**
Subtitles off by 200ms on your 4K TV? Don't quit the movie.

Open THLTVCAT's Tracks Drawer and nudge audio or subtitle delay in precise **50ms increments** while the video keeps rolling. Available now in our public TestFlight build 👇
https://testflight.apple.com/join/JMdsb3YZ
- **配图**：`./images/09_PlayerDrawer_TracksTab.png`

**Spotlight 3 — Real-Time Video Tuning & Zoom/Pan**
Letterbox bars too thick or dark scenes too dim?
In THLTVCAT's Video Effect Drawer, you can fine-tune **Brightness, Contrast, Saturation**, switch playback speeds from **0.5x to 3.0x**, or enter **Remote Gesture Zoom & Pan** directly on tvOS. 📺✨
- **配图**：`./images/10_PlayerDrawer_VideoEffectTab.png`

**Spotlight 4 — Multi-Source Concurrent Search**
Searching 10+ sources one by one is painful.
Type once in THLTVCAT's Search view—our engine queries all configured sites concurrently, deduplicates matching titles, and groups every available playback line in one clean view. 🔍
- **配图**：`./images/13_Search_MainView.png`

---

## 二、 Facebook 推广系列

### 1. Carousel 多图全景长贴

- **Primary Text**:
  Looking for a clean, ad-free, open-source media player that truly shines on **Apple TV 4K** while syncing effortlessly with your **iPhone, iPad, and Mac**?

  Meet **THLTVCAT (糖葫芦悦视)** — built natively in Swift & SwiftUI around the open **CatPawOpen** subscription protocol.

  Swipe through to see what makes it different:
  ✅ **Zero Built-in Content, Zero Ads**: You stay 100% in control of your own JSON/TXT/MD5 subscription feeds.
  ✅ **Dual Core Architecture**: Native `AVPlayer` for efficiency & Dolby Vision + our custom `THLPlayer` (FFmpeg 9 + Apple Metal) with real-time Super-Resolution.
  ✅ **80+ Site Latency Testing**: One-tap concurrent ping checks and Smart Optimize to find the fastest route instantly.
  ✅ **Live Geek Diagnostics**: Monitor FPS, bandwidth, buffer read/write rates, jitter, and hardware decoding right on screen.
  ✅ **50ms Audio/Subtitle Sync & Video Tuning**: Adjust track delays, brightness, contrast, saturation, and 0.5x–3.0x speed inside a sleek side drawer.
  ✅ **iCloud & WebDAV Sync**: Seamless resume across every Apple device you own.

  Join the public TestFlight beta or explore the Swift source code on GitHub today!

- **Carousel 卡片安排（5 张）**：
  1. `./images/01_Browse_MainScreen.png` | **Headline**: Native 4K Apple TV & Multi-Device Player
  2. `./images/14_Sources_Management.png` | **Headline**: Test 80+ Sources in One Tap
  3. `./images/07_Player_DiagnosticsOverlay.png` | **Headline**: Real-Time Playback Telemetry HUD
  4. `./images/10_PlayerDrawer_VideoEffectTab.png` | **Headline**: 0.5x–3x Speed, Zoom & Color Tuning
  5. `./images/17_Settings_CacheAndSync.png` | **Headline**: Seamless iCloud & WebDAV Sync

- **CTA Button**: `Learn More` → `https://testflight.apple.com/join/JMdsb3YZ` (or `https://github.com/never88gone/THLCat`)

---

### 2. 场景化单功能广告贴文（3 篇）

#### Ad Post 1｜客厅 Apple TV 党痛点：告别卡顿与糟糕遥控体验
- **Headline**: Turn Your Apple TV Into a True Geek Cinema
- **Primary Text**:
  Tired of clunky TV players that stutter on high-bitrate streams or lose focus every time you swipe your Siri Remote?
  **THLTVCAT** brings custom 3D parallax focus cards, 72×72pt side control capsules, an FFmpeg 9 + Metal decoding core (`THLPlayer`), and a live Diagnostics HUD straight to your living room.
  Try it free via Apple TestFlight or inspect the open-source Swift codebase on GitHub.
- **配图**：`./images/05_Player_ControlsOverlay.png`
- **CTA**：Join Public TestFlight (`https://testflight.apple.com/join/JMdsb3YZ`)

#### Ad Post 2｜多设备苹果全家桶痛点：无缝断点续播
- **Headline**: Watch on iPhone. Resume on Apple TV. Synced via iCloud & WebDAV.
- **Primary Text**:
  Never lose your spot again. **THLTVCAT** silently syncs your subscription feeds, favorites, watch timestamps, and even your selected audio tracks and playback speed across iPhone, iPad, Mac, and Apple TV—using Apple iCloud CloudKit or your own private WebDAV server.
- **配图**：`./images/11_History_PlaybackHistory.png`
- **CTA**：Try on TestFlight (`https://testflight.apple.com/join/JMdsb3YZ`)

#### Ad Post 3｜极客画质与字幕同步痛点：不中断播控微调
- **Headline**: Fix Subtitle Drift in 50ms Steps—Without Pausing Your Movie
- **Primary Text**:
  Out-of-sync subtitles or washed-out dark scenes shouldn't ruin movie night. Open THLTVCAT's side drawer to shift audio or subtitle timing in 50ms steps, enable Metal Super-Resolution, or tweak brightness, contrast, and saturation live.
- **配图**：`./images/09_PlayerDrawer_TracksTab.png`
- **CTA**：View on GitHub (`https://github.com/never88gone/THLCat`)
