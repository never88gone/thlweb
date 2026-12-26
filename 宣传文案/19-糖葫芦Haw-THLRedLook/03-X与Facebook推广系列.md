# 糖葫芦Haw (THLRedLook) — X (Twitter) 与 Facebook 推广系列

> **运营备忘（中文大意）**：
> - **X (Twitter)**：包含 ① 8 条首发 Launch Thread（覆盖 7+ 端架构 Flutter + 原生 SwiftUI tvOS + 原生 ArkTS HarmonyOS NEXT、CarPlay 车载听剧 & 驻车 1080P、CatPawOpen JS 沙箱、端侧流式 CENC/HTTP 解密、多季聚合引擎 `HongguoSeries`、解耦弹幕与无边框 PiP、Windows 绿色便携 `THLData/` & mDNS/WebDAV 同步、隐私保险箱）；② 4 条单功能 Spotlight 短推。
> - **Facebook**：包含 ① 1 篇多图 Carousel 全景贴；② 3 篇场景化广告贴文。
> - **真实链接**：GitHub (`https://github.com/never88gone/THLRedGuo`)、TestFlight (`https://testflight.apple.com/join/rkvvdp7J`)、Telegram (`https://t.me/tanghulutvos`)。严格保留非商业技术研究声明。

---

## 一、 X (Twitter) 推广系列

### 1. 首发 Launch Thread（8 条串联）

**Tweet 1/8 (Hook & 7-Platform Matrix)**
We built **THLRedLook (糖葫芦Haw)** — an open-source, pure client-side short-drama player engineered across **7+ platforms**:

📱 iOS / iPadOS / iPhone Duo
🤖 Android / Android TV
🚗 Apple CarPlay
📺 Native Apple tvOS (SwiftUI)
🔴 Native HarmonyOS NEXT (ArkTS)
💻 Windows (Portable) & macOS (Notarized)

No account required. No proxy servers.
GitHub: https://github.com/never88gone/THLRedGuo
TestFlight: https://testflight.apple.com/join/rkvvdp7J

🧵👇 (1/8)
- **配图**：`./images/desktop_overview.png`

---

**Tweet 2/8 (CarPlay Audio & Parked 1080P)**
Short dramas on the road? 🚗
THLRedLook integrates native **Apple CarPlay** Audio & playback controls:
• Browse Continue Watching, 50-ep chunks & **Offline Cached Dramas** right on your dash
• Steering wheel next/prev episode controls & 1.25x speed
• Crisp **1080P parked video output** while charging or resting. (2/8)
- **配图**：`./images/carplay_player.png`

---

**Tweet 3/8 (Native HarmonyOS NEXT & Apple tvOS)**
We didn't wrap everything in a sluggish webview.
• **HarmonyOS NEXT (`harmonyos/`)**: Pure ArkTS + ArkUI + **OpenSSL CENC hardware streaming decryption** + AVPlayer.
• **Apple tvOS (`tvos/`)**: Dedicated Swift 6 / SwiftUI app with **THLRedLookTopShelf** integration and **17 switchable app icon themes**. 📺🔴 (3/8)
- **配图**：`./images/harmonyos_home.png`

---

**Tweet 4/8 (CatPawOpen JS Sandbox & On-Device Decryption)**
All source parsing runs locally inside `CatPawJsRuntime`—an isolated QuickJS / JavaScriptCore sandbox (`<15ms` cold start, 8s watchdog, zero CORS `fetch`, `crypto`, `html` DOM parser).

Media streams decrypt on-device via a `127.0.0.1` loopback proxy on iOS/tvOS, OpenSSL CENC on HarmonyOS, or `libmpv` on desktop. 🔒⚡ (4/8)
- **配图**：`./images/mobile_js_sources.png`

---

**Tweet 5/8 (Multi-Season Aggregator & 50-Episode Chunks)**
Hate searching across 14 fragmented listings for Season 2, 3, and 10?

Our `HongguoSeries` engine strips resolution/status noise (`4K`, `完结`), parses Chinese/Roman/English numerals, and groups every season into instant switcher pills—plus auto-advances from Episode N straight into Next Season Ep 1. 🧩 (5/8)
- **配图**：`./images/desktop_player.png`

---

**Tweet 6/8 (Speed-Decoupled Danmaku, Emoji & Portable Windows)**
Small UX touches that make daily watching better:
• **Speed-decoupled Danmaku**: Watch at 2.0x speed while danmaku glides at a readable 1x with anti-overlap lanes & Emoji support.
• **Windows Portable**: Everything lives inside a local `THLData/` folder—zero registry edits, run straight off a USB stick!
• **macOS**: Developer ID notarized + native iCloud KVS. 💻✨ (6/8)
- **配图**：`./images/tvos_danmaku.png`

---

**Tweet 7/8 (mDNS LAN Handoff, Offline Export & AES WebDAV)**
Seamless continuity without cloud lock-in:
• **mDNS (`_zgj-link._tcp`) Handoff**: Push a drama + timestamp from phone to Apple TV over LAN, with CRDT watch-history reconciliation.
• **HTTP Range & HLS Offline Downloads**: Watch zero-data offline or decrypt/export cleanly to iOS Files/Photos.
• **AES-Encrypted WebDAV** sync isolated per JS source. ☁️📡 (7/8)
- **配图**：`./images/mobile_downloads.png`

---

**Tweet 8/8 (Privacy Vault & Open Source CTA)**
Keep your watchlist private:
• Salted-hash gesture/PIN lock (with brute-force cooldown)
• Private-source history masking inside an isolated **Privacy Vault**
• Gaussian blur guard in the app switcher

*For technical exchange & cross-platform architecture research only. Non-commercial & 100% local.*
⭐ GitHub: https://github.com/never88gone/THLRedGuo
✈️ TestFlight: https://testflight.apple.com/join/rkvvdp7J
💬 Telegram: https://t.me/tanghulutvos (8/8)
- **配图**：`./images/privacy_vault.png`

---

### 2. 单功能 Feature Spotlight 短推文（4 条）

**Spotlight 1 — Apple CarPlay Drama Mode**
Ever wanted to binge audio dramas during traffic or watch **1080P** while EV charging?
THLRedLook brings full **Apple CarPlay** support—offline library access, episode chunk browsing, steering-wheel skipping, 1.25x speed, and auto-next episode sync. 🚗🎧
TestFlight: https://testflight.apple.com/join/rkvvdp7J
- **配图**：`./images/carplay_player.png`

**Spotlight 2 — iPhone Duo & Foldable Ergonomics**
Foldables & dual-screen phones deserve real layouts, not stretched phone UIs.
THLRedLook adapts dynamically to **iPhone Duo**—giving you a clean compact feed when folded and an expansive 5-column grid + side rail when unfolded. 📱✨
- **配图**：`./images/iphone_duo_unfolded.png`

**Spotlight 3 — Speed-Decoupled Danmaku + 14-Season Switcher**
Why should speeding up video to 2.0x turn live comments into unreadable blur?
THLRedLook decouples danmaku velocity from playback speed, renders crisp emojis, and automatically groups multi-season series (up to 14+ seasons) right beside your player! 🎬💬
- **配图**：`./images/desktop_player.png`

**Spotlight 4 — Pure Native HarmonyOS NEXT + OpenSSL CENC**
Cross-platform doesn't mean compromising native quality.
Inside our open-source repo, `/harmonyos` is a dedicated **ArkTS + ArkUI** app featuring on-device **OpenSSL CENC** stream decryption and hardware `AVPlayer` rendering. 🔴⚡
https://github.com/never88gone/THLRedGuo
- **配图**：`./images/harmonyos_player.png`

---

## 二、 Facebook 推广系列

### 1. Carousel 多图全景长贴

- **Primary Text**:
  What happens when you engineer a short-drama & media player with zero ads, zero logins, and pure on-device execution across **every screen you own**?

  Meet **THLRedLook (糖葫芦Haw)** — an open-source technical showcase combining **Flutter 3.44+**, **native Apple tvOS (SwiftUI)**, and **native HarmonyOS NEXT (ArkTS)**.

  Swipe through what's inside:
  ✅ **7+ Platforms Supported**: iOS, iPadOS, iPhone Duo foldables, Android, Android TV, Windows (USB-portable), macOS (Apple notarized), HarmonyOS NEXT, Apple tvOS, and **Apple CarPlay**.
  ✅ **CarPlay Audio & 1080P Parked Playback**: Listen hands-free on your commute with steering-wheel episode controls, or watch 1080P while parked.
  ✅ **On-Device JS Sandbox (`CatPawJsRuntime`)**: Clean separation between player core and `hongguo.js` / user-imported JS plugins—with an 8s watchdog and zero cloud relays.
  ✅ **Multi-Season Smart Grouping**: Automatically consolidates scattered Season 1–14 listings and 50-episode chunks into one seamless binge flow.
  ✅ **Privacy Vault & LAN Handoff**: Gesture lock, app-switcher blur guard, offline HTTP Range/HLS downloads, AES WebDAV sync, and `_zgj-link._tcp` LAN handoff to TV.

  *Disclaimer: Built strictly for programming exchange and cross-platform architecture research. Pure local player with zero server hosting.*

- **Carousel 卡片安排（5 张）**：
  1. `./images/desktop_overview.png` | **Headline**: 7+ Platforms, Zero Ads & Zero Logins
  2. `./images/carplay_player.png` | **Headline**: Apple CarPlay Audio & 1080P Parked Mode
  3. `./images/iphone_duo_unfolded.png` | **Headline**: Foldable, iOS & HarmonyOS NEXT Native
  4. `./images/tvos_player.png` | **Headline**: Native tvOS + Top Shelf & 17 App Icons
  5. `./images/privacy_vault.png` | **Headline**: Gesture Lock & Private Watchlist Vault

- **CTA Button**: `Learn More` → `https://github.com/never88gone/THLRedGuo`

---

### 2. 场景化单功能广告贴文（3 篇）

#### Ad Post 1｜车载出行场景：Apple CarPlay 听剧与驻车观看
- **Headline**: Turn Your Commute Into Binge Time With Apple CarPlay
- **Primary Text**:
  Stuck in traffic or waiting at an EV charger? **THLRedLook** brings native CarPlay controls—access your continue-watching queue and offline downloads, adjust 1.25x speed, skip episodes from your steering wheel, or enjoy 1080P parked playback.
  Join our public iOS/tvOS TestFlight beta today!
- **配图**：`./images/carplay_player.png`
- **CTA**：Join TestFlight (`https://testflight.apple.com/join/rkvvdp7J`)

#### Ad Post 2｜桌面极客与便携场景：Windows U 盘免安装 + macOS 公证
- **Headline**: A USB-Portable Desktop Player With Smart Multi-Season Grouping
- **Primary Text**:
  Keep your Windows PC spotless—THLRedLook stores all configs, caches, and downloads inside a single portable `THLData/` folder with zero registry edits. On macOS, enjoy Apple-notarized builds, native iCloud sync, borderless PiP, and speed-decoupled danmaku.
- **配图**：`./images/desktop_player.png`
- **CTA**：View on GitHub (`https://github.com/never88gone/THLRedGuo`)

#### Ad Post 3｜隐私安全场景：九宫格保险箱与后台防窥模糊
- **Headline**: Keep Your Watch History Strictly Yours—Even on Shared Devices
- **Primary Text**:
  Handing your phone to a friend shouldn't expose your watchlist. **THLRedLook** features a salted-hash gesture lock with brute-force cooldown, source-isolated history masking in a dedicated Privacy Vault, and automatic Gaussian blur in the OS task switcher.
- **配图**：`./images/privacy_lock.png`
- **CTA**：Join TestFlight (`https://testflight.apple.com/join/rkvvdp7J`)
