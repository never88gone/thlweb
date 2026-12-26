# 糖葫芦干杯 (THLBLBL) — X (Twitter) 与 Facebook 推广系列

> **运营备忘（中文大意）**：
> - **X (Twitter)**：包含 ① 6 条首发 Launch Thread（聚焦 Apple TV 原生 Liquid Glass `UIGlassEffect` 液态玻璃设计、电影级景深转场、`THLPlayer` 4K/HDR 硬解与 MPEG-DASH 管线、256KB 启动 CDN 实测择优、WebSocket+Brotli 实时弹幕与 SponsorBlock、游客即开即看/家庭多账号秒切/UPnP 投屏）；② 3 条单功能 Spotlight 短推。
> - **Facebook**：包含 ① 1 篇多图 Carousel 长贴；② 2 篇场景化功能贴文。
> - **注意**：本项目当前未在公开 README 提供正式 App Store ID 或公开 TestFlight 链接，因此所有 CTA 严格引导至 **Telegram 官方技术交流群 (`https://t.me/tanghulutvos`)** 与联系邮箱 `support@thltv.com`，并保留合规技术探索免责声明。

---

## 一、 X (Twitter) 推广系列

### 1. 首发 Launch Thread（6 条串联）

**Tweet 1/6 (Hook & Design Language)**
Meet **THLBLBL (糖葫芦干杯)** — a native **Apple TV (tvOS)** streaming & danmaku client built from the ground up with Apple's **Liquid Glass (`UIGlassEffect`)** design language and our custom **THLPlayer** 4K/HDR decoding core. 📺✨

Built for open technical exploration and living-room cinema comfort.

🧵👇 (1/6)
- **配图**：`./images/01_Home_HotFeed.jpg`

---

**Tweet 2/6 (Liquid Glass & Cinematic Transitions)**
Forget flat, dated TV boxes.
THLBLBL pairs translucent `UIGlassEffect` panels with an optical `AtmosphereBackgroundView` and **THLCinematicTransition**—delivering 0.40s spring-damped spatial depth transitions, parallax focus cards, and a brand palette inspired by our Tanghulu artwork. 🎨 (2/6)
- **配图**：`./images/04_Brand_AppIcon.png`

---

**Tweet 3/6 (THLPlayer 4K/HDR + MPEG-DASH + Active CDN Probing)**
Under the hood:
• Dual decoding engines: custom **THLPlayer** (Metal + FFmpeg hardware passthrough) + `AVPlayer` with a custom `bilibili://` MPEG-DASH SIDX resource loader.
• **CDNDiagnostics**: Before playback starts, it runs a lightweight 256KB throughput probe across candidate CDNs to pick the fastest node and deprioritize PCDN automatically. ⚡️ (3/6)
- **配图**：`./images/02_Detail_VideoOverview.jpg`

---

**Tweet 4/6 (Live Brotli Danmaku, Mask Anti-Blocking & SponsorBlock)**
Danmaku on a 4K TV hits different:
• Protobuf video danmaku + **WebSocket + Brotli-decompressed** live danmaku
• Anti-blocking person masks (`MaskViewPlugin`)
• Configurable 4/6/8s speed & AI filters
• Built-in **SponsorBlock** plugin to auto-skip or prompt past sponsor segments, plus 0.5x–2.0x pitch-corrected playback. 💬 (4/6)
- **配图**：`./images/03_Player_DanmakuFullscreen.png`

---

**Tweet 5/6 (Compact 71% Unobstructed Info Overlay)**
Need to check episodes, follow a creator, or browse related videos mid-stream?

Our custom `THLPlayerInfoOverlayView` floats inside a sleek **1720×310pt** bottom glass island—leaving **71% of your video frame completely unobstructed** while letting your Siri Remote glide across 4 tabs. 🎛️ (5/6)
- **配图**：`./images/03_Player_DanmakuFullscreen.png`

---

**Tweet 6/6 (Guest Mode, Family Account Switcher & Disclaimer)**
Designed for shared living rooms:
• **Guest Mode**: Browse feeds, rankings, and live streams right away—no forced QR login wall
• **Family Multi-Account Switcher**: Isolated cookies/tokens for instant profile switching
• **UPnP DMR** casting receiver + customizable Top TabBar order

Note: Non-commercial open technical exploration tool; all content copyrights belong to original platforms & creators.
Join our community: https://t.me/tanghulutvos 🍡 (6/6)
- **配图**：`./images/05_Brand_TopShelfWide.png`

---

### 2. 单功能 Feature Spotlight 短推文（3 条）

**Spotlight 1 — Active CDN Speed Probing (`CDNDiagnostics`)**
Static CDN priority lists break fast when ISP routing shifts.
In THLBLBL, `CDNDiagnostics` runs a quick **256KB sequential range test** across candidate hosts right before playback—avoiding bandwidth contention while picking the fastest server and pushing slow PCDN nodes to the bottom. 🚀

Community & updates: https://t.me/tanghulutvos
- **配图**：`./images/02_Detail_VideoOverview.jpg`

**Spotlight 2 — Live WebSocket + Brotli Danmaku on tvOS**
High-velocity live chat on Apple TV without dropping frames:
THLBLBL's `LiveDanMuProvider` keeps a 30s-heartbeat WebSocket alive, runs **hardware-accelerated Brotli decompression**, deduplicates floods over 60s windows, and renders smooth multi-track danmaku via `DanmakuKit`. 💬📺
- **配图**：`./images/03_Player_DanmakuFullscreen.png`

**Spotlight 3 — Native Liquid Glass & Top Shelf Integration**
Built natively in Swift for tvOS 16+ (with full `tvOS 26 UIGlassEffect` support), spring-damped `THLCinematicTransition` depth animations, and custom Top Shelf artwork right on your Apple TV home screen. ✨
- **配图**：`./images/01_Home_HotFeed.jpg`

---

## 二、 Facebook 推广系列

### 1. Carousel 多图全景长贴

- **Primary Text**:
  Bring real 4K/HDR streaming, live Brotli-decompressed danmaku, and Apple's native **Liquid Glass (`UIGlassEffect`)** aesthetic to your living-room **Apple TV** with **THLBLBL (糖葫芦干杯)**.

  Key highlights engineered for tvOS:
  ✅ **Guest Mode Out of the Box**: Explore hot feeds, rankings, and live streams immediately without a mandatory QR scan wall.
  ✅ **THLPlayer + MPEG-DASH Core**: Custom Metal/FFmpeg hardware passthrough engine paired with an `AVPlayer` SIDX segment resource loader.
  ✅ **Smart CDN Probing**: 256KB pre-roll throughput benchmark picks the fastest node and avoids sluggish PCDN routes.
  ✅ **Living-Room Danmaku & Plugins**: Protobuf + WebSocket Brotli danmaku, person anti-blocking masks, 0.5x–2.0x pitch-corrected speed, and SponsorBlock skipping.
  ✅ **Family Multi-Account Switcher & UPnP DMR**: Switch family profiles in one click and receive wireless casting streams natively.

  *Disclaimer: THLBLBL is an open-source technical exploration tool for living-room media experiences. All content copyrights belong to their respective platforms and creators. Not for commercial use.*

- **Carousel 卡片安排（4 张）**：
  1. `./images/01_Home_HotFeed.jpg` | **Headline**: Liquid Glass UI for Apple TV
  2. `./images/02_Detail_VideoOverview.jpg` | **Headline**: 4K/HDR Decoding & Smart CDN Probing
  3. `./images/03_Player_DanmakuFullscreen.png` | **Headline**: Live Brotli Danmaku & Mask Support
  4. `./images/05_Brand_TopShelfWide.png` | **Headline**: Guest Mode & Family Profile Switching

- **CTA Button**: `Learn More` → `https://t.me/tanghulutvos`

---

### 2. 场景化单功能广告贴文（2 篇）

#### Ad Post 1｜客厅共享痛点：免扫码即看 + 家庭多账号无缝切换
- **Headline**: One Apple TV, Everyone's Own Feed—No Re-Scanning Needed
- **Primary Text**:
  Sharing an Apple TV shouldn't mean messing up each other's recommendations—or scanning a QR code every time someone else picks up the Siri Remote.
  **THLBLBL** lets guests browse immediately, while storing isolated sessions in `AccountManager` so family members can switch profiles in a single tap.
  Join our Telegram community to follow builds & technical updates.
- **配图**：`./images/01_Home_HotFeed.jpg`
- **CTA**：Join Telegram (`https://t.me/tanghulutvos`)

#### Ad Post 2｜发烧友画质与弹幕痛点：自研 THLPlayer + 实时防挡弹幕
- **Headline**: Native 4K/HDR Playback & Smooth Danmaku Built for tvOS
- **Primary Text**:
  Skip clunky screen mirroring that drains your phone and hides danmaku. **THLBLBL** combines our Metal/FFmpeg `THLPlayer` engine, active 256KB CDN speed selection, WebSocket Brotli live danmaku, and a SponsorBlock skip plugin in one native tvOS app.
- **配图**：`./images/03_Player_DanmakuFullscreen.png`
- **CTA**：Contact & Community (`https://t.me/tanghulutvos`)
