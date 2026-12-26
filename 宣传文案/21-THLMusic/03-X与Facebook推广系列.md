# 糖葫芦悦音 (THLMusic) · X (Twitter) 与 Facebook 推广系列

> **运营中文导读**：
> - **X (Twitter) 板块**：包含 1 组 7 条 **Launch Thread**（聚焦 JS 插件驱动多音源聚合架构、跨平台 JSC/QuickJS 运行时、Apple TV 4K 10-foot Soft Glow 歌词与黑胶播控、免抓包统一扫码/短信登录、Apple CarPlay 支持与主题调音引擎）+ 4 条 **Feature Spotlight** 单推。
> - **Facebook 板块**：包含 1 篇 **Carousel 全景多图广告** + 2 篇场景化帖文（客厅 Apple TV 4K 体验、全端同源插件化架构）。
> - ⚠️ **链接说明**：当前工程已通过 GitLab CI & Fastlane 内部持续分发构建，公开 App Store / TestFlight 链接待补充，外链统一引导至官方主页 `https://www.thltv.com/` 与 Telegram 频道 `https://t.me/tanghulutvos`。

---

## 一、X (Twitter) 首发 Launch Thread（7 条串联推文）

### Tweet 1/7（Hook & 核心定位）
> **配图**：`./images/01_tvos_player.png`

Tired of juggling 4 different music apps just to play your favorite tracks across your iPhone, Apple TV, and Mac? 🎵📺

Meet **THLMusic (糖葫芦悦音)** — a cross-platform music player completely decoupled by **extensible JavaScript plugins**.

One unified interface. Native tvOS 4K + iOS/Android/macOS/Windows/CarPlay. 🧵👇

---

### Tweet 2/7（JS 插件驱动架构核心）
> **配图**：`./images/02_tab_home.png`

1/ **Plugin-Driven Architecture (`JavaScriptCore` + `QuickJS`)**

Business logic & UI never hardcode platform APIs. Every music source lives in a clean `.js` adapter (`src_netease.js`, `src_qq.js`, `src_qishui.js`, `src_kugou.js`, `src_bodian.js`).

Native bridges expose HTTP, AES/MD5/HMAC/Zlib crypto, KRC/QRC decoding & isolated storage. Import custom `.js` sources anytime.

---

### Tweet 3/7（Apple TV 4K 客厅 10-foot 播放体验）
> **配图**：`./images/tvos_lyrics_highlight.png`

2/ Built natively for **Apple TV 4K** living rooms.

- Glowing artwork + 5-button symmetric control bar
- Siri Remote `±15s` instant seek with non-blocking capsule HUD
- 10-foot scrolling lyrics with **Soft Glow** active line highlights — click any lyric line to seek straight to that timestamp
- Slide-out translucent Playlist Queue drawer ✨

---

### Tweet 4/7（iOS 拟物黑胶 & 悬浮胶囊体验）
> **配图**：`./images/01_tab_player.png`

3/ On **iPhone**, THLMusic pairs a tactile **Vinyl Record player** with frosted-glass floating pill navigation.

Jump back/forward `15s` in a tap, switch repeat modes, or browse Recommendations, Genres, and 4-way Search (Songs / Albums / Artists / Playlists) across active sources. 💿

---

### Tweet 5/7（免抓包统一多方式登录 v4.2）
> **配图**：`./images/05_tvos_mine.png`

4/ No more manual browser F12 cookie copy-pasting.

Our unified **`PlatformLoginDialog`** dynamically adapts to each JS source's `loginMethods`:
✅ QR Code Scan (including WeChat 25s long-polling)
✅ Phone / Email + Password (in-memory hash only, never saved in plaintext)
✅ SMS verification code
✅ Cookie import fallback

---

### Tweet 6/7（逐字歌词、音频解密与高阶声学 DSP）
> **配图**：`./images/03_tvos_browse.png`

5/ Under the hood for audiophiles:
- Word-by-word lyric decoding (**YRC / QRC / KRC** + LRC) with optional translation & romaji transliteration
- Transparent on-the-fly AES-CTR decryption for encrypted streams
- 10-band DSP Equalizer, 16-band Spectrum Visualizer, Spatial Audio & AirPlay / DLNA casting 🎧

---

### Tweet 7/7（全端覆盖 + Apple CarPlay + 关注入口）
> **配图**：`./images/app_icon_1024.png`

6/ One JS source ecosystem across every screen:
- Native **Apple TV** (`tvOS 17+`)
- **iOS + Apple CarPlay** (minimal Now Playing + Queue templates for safe driving)
- **Android / macOS / Windows** (Flutter + `media_kit`)

Follow updates & TestFlight drops:
🌐 https://www.thltv.com/
💬 https://t.me/tanghulutvos
📮 support@thltv.com

---

## 二、X (Twitter) 单功能 Feature Spotlight 推文（4 条）

### Spotlight 1｜tvOS Soft Glow 大屏交互歌词
> **配图**：`./images/tvos_lyrics_highlight.png`

Watching lyrics from 3 meters away on a 65" TV shouldn't strain your eyes.

In **THLMusic for Apple TV**, active lines light up with an emerald **Soft Glow** pill — and you can scroll the lyric panel with your Siri Remote to jump straight to any chorus. 🎤📺

#AppleTV #tvOS #SwiftUI #MusicPlayer

---

### Spotlight 2｜JS 插件沙盒：一处修复，全端生效
> **配图**：`./images/02_tab_home.png`

Why wait for an App Store review every time a music API tweaks a parameter?

In **THLMusic**, platforms are clean `.js` scripts sharing identical bridge contracts across native Swift (`JavaScriptCore`) on tvOS and Flutter (`flutter_js`) on iOS/Android/macOS/Windows.

Fix once, sync everywhere. ⚡️ #DevTools #JavaScript #Flutter

---

### Spotlight 3｜iOS 拟物黑胶 + ±15s 精准微调
> **配图**：`./images/01_tab_player.png`

Sometimes you just want a clean vinyl disc, frosted glass tabs, and `-15s / +15s` buttons to replay that guitar solo. 🎸💿

THLMusic brings tactile control and multi-source aggregation together in one crisp dark emerald theme.

🌐 https://www.thltv.com/ #iOS #UIUX #MusicApp

---

### Spotlight 4｜Apple CarPlay 极简安全播控
> **配图**：`./images/04_tab_search.png`

THLMusic now ships with official **Apple CarPlay** audio entitlement (`com.apple.developer.carplay-audio`) in our iOS client! 🚗🎶

Pick tracks across your JS sources on iPhone, then seamlessly control Now Playing & your active Playlist Queue on your car display.

Join community: https://t.me/tanghulutvos #CarPlay #iOS

---

## 三、Facebook 推广系列

### Campaign 1｜产品全景 Carousel 多图长贴
- **Headline**: One JS-Powered Music Player for Your Apple TV, Phone, Desktop & CarPlay
- **Carousel 卡片配图顺序**：
  - Card 1: `./images/01_tvos_player.png` — *Apple TV 4K Full-Screen Player & Lyrics*
  - Card 2: `./images/tvos_lyrics_highlight.png` — *10-Foot Soft Glow Word-Synced Lyrics*
  - Card 3: `./images/01_tab_player.png` — *Tactile Vinyl Player & ±15s Seek on iOS*
  - Card 4: `./images/02_tvos_home_recommend.png` — *Multi-Source Recommendations & Charts*
  - Card 5: `./images/05_tvos_mine.png` — *QR Code Login & Cross-Device Playlist Sync*
- **Primary Text**:
  Stop switching between half a dozen apps just to listen to your own playlists.

  **THLMusic (糖葫芦悦音)** brings an extensible, JavaScript plugin-driven music experience to **Apple TV (tvOS)**, **iOS (with Apple CarPlay)**, **Android**, **macOS**, and **Windows**:
  🎵 **Extensible JS Sources**: Built-in support for multiple platforms via standardized `.js` plugins, plus custom `.js` import and fallback resolution.
  📺 **Crafted for Apple TV 4K**: Glowing album art, `±15s` Siri Remote skipping, slide-out translucent queue drawer, and 10-foot Soft Glow lyrics you can click to seek.
  🔐 **Effortless Login**: Unified QR Code, SMS verification, and password login flows — no tedious browser cookie sniffing required.
  🎧 **Audiophile Engine**: Word-by-word lyrics (YRC/QRC/KRC/LRC) with translations, 10-band EQ, 16-band visualizer, Spatial Audio, and AirPlay/DLNA casting.

  Visit our official portal & Telegram channel for release and TestFlight updates!
- **CTA**: `Learn More` -> `https://www.thltv.com/`

---

### Campaign 2｜场景化广告：Apple TV 4K 客厅视听聚会
- **Headline**: Turn Your Living Room TV Into a Glowing Lyric & Vinyl Stage
- **配图**：`./images/tvos_lyrics_highlight.png`
- **Primary Text**:
  Most TV music apps feel like stretched phone screens. **THLMusic** was engineered natively in SwiftUI for Apple TV 4K:

  - Glanceable **Soft Glow lyrics** readable from 3 meters away
  - Effortless **Siri Remote control** (`↑` Prev, `↓` Next, `↔` ±15s Seek)
  - Big-screen QR login so you never have to type complex passwords with a TV remote

  Bring your favorite playlists to the biggest screen in your house.
- **CTA**: `Join Community` -> `https://t.me/tanghulutvos`

---

### Campaign 3｜场景化广告：极客跨端同步 & CarPlay 接力
- **Headline**: Same JS Plugins Across tvOS, iOS, macOS, Windows & Apple CarPlay
- **配图**：`./images/01_tab_player.png`
- **Primary Text**:
  Whether you're on your couch with Apple TV, commuting with iPhone + **Apple CarPlay**, or working on macOS/Windows, **THLMusic** keeps the exact same JavaScript source ecosystem and audio experience everywhere.

  Supports encrypted stream playback, custom `.js` plugins, 10-band DSP EQ, and local/cloud JSON backup sync.
- **CTA**: `Learn More` -> `https://www.thltv.com/`
