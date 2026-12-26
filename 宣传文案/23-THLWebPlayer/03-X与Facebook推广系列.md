# 糖葫芦 Reel / THL Web Player · X (Twitter) 与 Facebook 推广系列

> **运营中文导读**：
> - **X (Twitter) 板块**：包含 1 组 7 条 **Launch Thread**（聚焦 tvOS TestFlight 公测三包链接、Android/iOS 全端支持、零后端纯本地架构、`libsmb2` + Bonjour + 手机扫码填 SMB、TMDB/豆瓣/JS 刮削海报墙、VideoToolbox/HDR/Atmos 直通 + 弹幕/IPTV、零确认焦点导航）+ 4 条单功能 **Feature Spotlight**。
> - **Facebook 板块**：包含 1 篇 **Carousel 多图全景长贴** + 2 篇场景化广告（Apple TV NAS 扫码配网痛点、Android TV 15MB 开源全能播放器与 TestFlight 邀请）。
> - ✅ **链接核实**：全部采用真实有效的 Apple TV TestFlight 公测链接（`4hp3Nz9Z`、`8MM9Qjh5`、`8Q5QZA5s`）、GitHub 开源仓库 `https://github.com/GhostenEditor/Ghosten-Player` 与官网 `https://www.thltv.com/`。

---

## 一、X (Twitter) 首发 Launch Thread（7 条串联推文）

### Tweet 1/7（Hook & 公测/开源重磅发布）
> **配图**：`./images/01_home_welcome.png`

Your personal cinema shouldn't require running a backend server or typing 20-character NAS passwords with a TV remote. 🎬📺

Meet **THL Web Player / 糖葫芦 Reel** (`Ghosten Player`):
- Local-first media center & poster wall
- Native **Apple TV** (`tvOS 16+` TestFlight open now!)
- **Android Phone / Android TV** (~15 MB APK) + **iOS**

🧵👇

---

### Tweet 2/7（零后端全协议挂载）
> **配图**：`./images/02_lan_smb_discovery.png`

1/ Connect everything in one hub — **zero backend required**:
- Native **`libsmb2`** (SMB v2/v3) & **WebDAV**
- **Emby** & **Jellyfin** direct playback
- **Aliyun Drive** (with resolution switching) & **Quark Drive**
- Local & external USB storage (Android)

Automatic **Bonjour** (`_smb._tcp`, `_webdav._tcp`) + concurrent LAN port discovery finds your servers in seconds. ⚡️

---

### Tweet 3/7（杀手级痛点解决：手机扫码配网 SMB）
> **配图**：`./images/03_qr_companion_setup.png`

2/ Typing complex SMB credentials & symbols on a TV remote is awful.

Hit **"Scan with Phone to Add SMB"** on Apple TV — it spins up a tiny temporary local web page on your Wi-Fi. Scan the QR code, paste from your phone's password manager, submit, and your TV connects automatically. 📱➡️📺

---

### Tweet 4/7（海报墙刮削 & 自定义 JS 刮削器）
> **配图**：`./images/04_settings_cards.png`

3/ Automatic Poster Wall & extensible scrapers:
- Smart title/season cleanup + **TMDB**, **Douban**, and **local NFO** support
- Built-in **JS Scraper Manager** (`JavaScriptCore` on tvOS): import external `.js` scraper scripts anytime
- **Privacy Lock** right on the top bar to hide sensitive local libraries 🔒

---

### Tweet 5/7（硬核解码直通、弹幕、字幕与诊断）
> **配图**：`./images/06_playback_decoder_settings.png`

4/ Built for home theater enthusiasts (`THLPlayer` / `MPV`):
- **VideoToolbox** hardware acceleration
- **HDR10 & Dolby Vision** passthrough
- **AC-3 / E-AC-3 / Atmos** audio bitstream passthrough
- Live **Danmaku** overlay, embedded + external `XML/VTT/ASS/SRT` subtitles & **HTTP stream-while-buffering**
- Built-in `http://` & `smb://` direct URL tester! 🧪

---

### Tweet 6/7（tvOS 零确认焦点体验 & 缩放主题）
> **配图**：`./images/07_appearance_theme_settings.png`

5/ Crafted for 10-foot TV ergonomics:
- **Zero-click tab switching**: move Siri Remote focus across top tabs, filters, or seasons and views update automatically
- Obsidian Dark, Moonlight Light, or System themes
- Bilingual (`zh-Hans` / `en`) + `0.85x` / `1.0x` / `1.15x` UI scaling
- Plus **IPTV** with channel auto-grouping & **EPG** schedules! 📡

---

### Tweet 7/7（真实 TestFlight 链接 + GitHub 开源地址）
> **配图**：`./images/tvos_topshelf_wide.png`

6/ Try it today (no account login required!):

🍎 **Apple TV TestFlight Public Betas (`tvOS 16+`)**:
- 糖葫芦Real: https://testflight.apple.com/join/4hp3Nz9Z
- 糖葫芦Mi: https://testflight.apple.com/join/8MM9Qjh5
- 糖葫芦See: https://testflight.apple.com/join/8Q5QZA5s

🤖 **Android / Open Source / Web Demo**:
https://github.com/GhostenEditor/Ghosten-Player
🌐 https://www.thltv.com/ | 💬 https://t.me/tanghulutvos

---

## 二、X (Twitter) 单功能 Feature Spotlight 推文（4 条）

### Spotlight 1｜手机扫码配网 SMB
> **配图**：`./images/03_qr_companion_setup.png`

The best UX improvement in an Apple TV player isn't a fancy shader — it's **never having to type a password with the Siri Remote**. 😅

Scan the QR code in **糖葫芦 Reel**, fill in your SMB IP/credentials on your phone over local Wi-Fi, and connect in 5 seconds.

Join tvOS TestFlight: https://testflight.apple.com/join/4hp3Nz9Z #AppleTV #NAS #HomeLab

---

### Spotlight 2｜Bonjour + 端口并发扫描
> **配图**：`./images/02_lan_smb_discovery.png`

Don't remember your NAS local IP or WebDAV port?

**糖葫芦 Reel** runs Bonjour (`_smb._tcp` / `_webdav._tcp`) + concurrent port probing simultaneously so all your home servers show up as clickable cards on Apple TV. 🖥️⚡️

TestFlight: https://testflight.apple.com/join/8MM9Qjh5 #tvOS #SelfHosted

---

### Spotlight 3｜VideoToolbox + HDR/Dolby Vision + Atmos 直通
> **配图**：`./images/06_playback_decoder_settings.png`

Home theater checklist on Apple TV ✅:
- VideoToolbox hardware decoding
- HDR10 / Dolby Vision passthrough
- AC-3 / E-AC-3 / Atmos audio passthrough
- HTTP buffering cache + live Danmaku + direct `smb://` URL tester

Try our public TestFlight build: https://testflight.apple.com/join/8Q5QZA5s #HomeTheater #DolbyVision

---

### Spotlight 4｜15MB 开源 Android TV & Phone 全能播放器
> **配图**：`./images/app_icon_square.png`

Looking for a lightweight (~15 MB), local-first media player for **Android Phone & Android TV**?

**Ghosten Player (THL Web Player)** supports SMB, WebDAV, Emby, Jellyfin, cloud drives, TMDB/NFO scraping, MPV legacy codec fallback, DLNA casting & IPTV with EPG — 100% open source on GitHub:
https://github.com/GhostenEditor/Ghosten-Player #AndroidTV #OpenSource

---

## 三、Facebook 推广系列

### Campaign 1｜产品全景 Carousel 多图长贴
- **Headline**: Build a Private Living Room Cinema Without a Server — Now Open on Apple TV TestFlight & Android
- **Carousel 卡片配图顺序**：
  - Card 1: `./images/01_home_welcome.png` — *Clean tvOS Media Hub — Zero Backend Needed*
  - Card 2: `./images/02_lan_smb_discovery.png` — *Auto-Discover SMB, WebDAV, Emby & Jellyfin*
  - Card 3: `./images/03_qr_companion_setup.png` — *Scan QR Code With Phone to Add NAS Credentials*
  - Card 4: `./images/06_playback_decoder_settings.png` — *VideoToolbox, Dolby Vision & Atmos Passthrough*
  - Card 5: `./images/07_appearance_theme_settings.png` — *Light/Dark Themes, Bilingual & UI Scaling*
- **Primary Text**:
  Turn your NAS, Emby/Jellyfin server, WebDAV storage, or cloud drives into a sleek living room movie wall — without installing any heavy backend service!

  **THL Web Player / 糖葫芦 Reel (Ghosten Player)** supports **Apple TV (tvOS 16+)**, **iOS**, **Android Phone**, and **Android TV**:
  ✅ **LAN & Media Servers**: Native `libsmb2` (SMB v2/v3), WebDAV, Emby, Jellyfin, plus Aliyun & Quark Cloud Drives.
  ✅ **Effortless QR Setup**: Discover nearby servers via Bonjour and scan a QR code on your phone to push complex SMB passwords straight to your TV.
  ✅ **Smart Scraping & IPTV**: Auto-scrape posters via TMDB, Douban, NFO, or custom `.js` scrapers — plus full IPTV channel grouping & EPG support.
  ✅ **Pro Playback**: Hardware acceleration, HDR/Dolby Vision & audio bitstream passthrough, ASS/SRT/VTT subtitles, Danmaku, and DLNA casting.
  ✅ **Privacy First**: No developer accounts, no tracking. All credentials stay locally in your device Keychain/sandbox.

  Try Apple TV TestFlight now (free public beta):
  👉 https://testflight.apple.com/join/4hp3Nz9Z
  Or grab the open-source Android APK on GitHub:
  👉 https://github.com/GhostenEditor/Ghosten-Player
- **CTA**: `Get Started` -> `https://testflight.apple.com/join/4hp3Nz9Z`

---

### Campaign 2｜场景化广告：Apple TV NAS 玩家扫码救星
- **Headline**: Stop Typing NAS Passwords With Your Apple TV Remote
- **配图**：`./images/03_qr_companion_setup.png`
- **Primary Text**:
  Anyone with a home NAS knows the pain of entering IP addresses and special-character passwords on a TV screen.

  **糖葫芦 Reel** automatically discovers your SMB & WebDAV servers via Bonjour and lets you scan a QR code with your phone to enter credentials in seconds. Paired with `libsmb2` streaming optimization, VideoToolbox hardware decoding, and zero-click tab navigation on tvOS.

  Join the free public TestFlight beta today (no login required)!
- **CTA**: `Join Beta` -> `https://testflight.apple.com/join/4hp3Nz9Z`

---

### Campaign 3｜场景化广告：GitHub 开源 & Android TV / Web Demo
- **Headline**: 15 MB Local-First Video Player for Android TV, Phone & Web Demo
- **配图**：`./images/06_playback_decoder_settings.png`
- **Primary Text**:
  **Ghosten Player (THL Web Player)** packs SMB, WebDAV, Emby, Jellyfin, TMDB/NFO scraping, MPV codec compatibility, custom subtitle styling, DLNA casting, and IPTV EPG into a lightweight ~15 MB Android app — with zero backend server required.

  Check out the source code, Releases, or try the interactive Web Demo in Chrome/Edge!
- **CTA**: `Learn More` -> `https://github.com/GhostenEditor/Ghosten-Player`
