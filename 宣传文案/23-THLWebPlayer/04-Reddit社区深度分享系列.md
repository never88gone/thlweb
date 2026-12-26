# 糖葫芦 Reel / THL Web Player · Reddit 社区深度分享系列

> **传播策略**：Reddit `r/appletv`、`r/selfhosted`、`r/AndroidTV`、`r/homelab` 用户非常成熟，最讨厌空洞宣传词，最看重**架构真实性（纯本地免服务端、Keychain 本地密钥、无版权资源内置）、底层协议库（`libsmb2` / `MPV` / `VideoToolbox`）与实测痛点解决（手机扫码配 SMB、零点击切换导航）**。

---

## 一、精准匹配的 Subreddit 矩阵

| Subreddit | 社区属性 | 切入角度 |
| :--- | :--- | :--- |
| **`r/appletv`** | Apple TV 核心玩家社区 | 宣布 **糖葫芦 Reel** 开放 tvOS 16+ 免费 TestFlight 公测：零账号开箱即用、Bonjour + QR 扫码加 SMB、零点击切 Tab、VideoToolbox / HDR / Dolby Vision / Atmos 直通 |
| **`r/selfhosted`** / **`r/homelab`** | 自托管 / NAS 极客社区 | 探讨无需任何后端代理的纯本地直连播放器方案（`libsmb2` + WebDAV + Emby + Jellyfin + NFO），重点分享局域网临时 HTTP 表单扫码填 SMB 凭据的工程实现 |
| **`r/AndroidTV`** | 安卓电视/盒子用户社区 | 分享开源仅 ~15MB 的 **Ghosten Player**（分离式 Phone/TV APK），覆盖 SMB/WebDAV/Emby/Jellyfin、MPV 老旧格式兼容、IPTV EPG 与 DLNA |
| **`r/Jellyfin`** / **`r/emby`** | 私有媒体服务器社区 | 作为轻量原生客户端选项，重点介绍直连同步与本地海报墙、外置 ASS/SRT 字幕、跳过片头片尾与直链诊断工具 |

---

## 二、社区首发 Showcase 贴（主推 `r/appletv`）

### Title
[TestFlight] Built a local-first Apple TV media player (SMB via libsmb2, WebDAV, Emby/Jellyfin) with QR-code phone SMB setup & zero-click tab navigation

### 配图建议
- 主图：`./images/02_lan_smb_discovery.png`
- 附图：`./images/03_qr_companion_setup.png`、`./images/06_playback_decoder_settings.png`、`./images/01_home_welcome.png`

### Body
Hey `r/appletv`,

We just opened public **TestFlight** builds for **糖葫芦 Reel (THL Web Player)** — a native SwiftUI personal media center & LAN video player for **tvOS 16.0+** (alongside our open-source Android/iOS companion project [Ghosten-Player](https://github.com/GhostenEditor/Ghosten-Player)).

No developer account, no subscription wall, and **no backend server** required — it runs 100% locally against your own NAS, media servers, or drives.

**Key things we focused on for Apple TV:**
1. **LAN Discovery + Phone QR Setup for SMB**:
   - Integrates native **`libsmb2`** (SMB v2/v3) alongside WebDAV, Emby, and Jellyfin.
   - Automatically discovers servers via Bonjour (`_smb._tcp`, `_webdav._tcp`, `_http._tcp`) and concurrent LAN port probing.
   - Hate typing complex SMB passwords on the Siri Remote? Tap **"Scan with Phone to Add SMB"** to spin up a temporary local web form on your Wi-Fi, fill/paste credentials on your phone, and push them straight to your Apple TV.
2. **Zero-Click Focus Tab Navigation**:
   - Top bar tabs (Series, Movies, Explore, Sources, Search, Settings), filter/sort bars, season pickers, and player drawers switch and refresh automatically as soon as your Siri Remote focus lands on them — cutting out unnecessary Select presses, while using `focusSection` so moving up returns cleanly without accidental tab switches.
3. **Scraping & Extensible JS Scrapers**:
   - Supports TMDB, Douban, local NFO files, and even custom external `.js` scraper scripts via `JavaScriptCore`.
4. **Hardware Decoding & Passthrough (`THLPlayer`)**:
   - VideoToolbox hardware acceleration, HDR10 / Dolby Vision passthrough, AC-3 / E-AC-3 / Atmos audio passthrough, HTTP stream buffering cache, live Danmaku, external `ASS/SRT/VTT/XML` subtitles, plus a built-in `http://` / `smb://` URL tester in Settings.
5. **Privacy Lock & Customization**:
   - Built-in Privacy Lock on the top bar for hidden local folders, Obsidian Dark / Moonlight Light themes, bilingual (`en` / `zh-Hans`) UI, and `0.85x / 1.0x / 1.15x` UI scaling.

**Public TestFlight Links (tvOS 16.0+, free & no login needed):**
- **糖葫芦Real**: https://testflight.apple.com/join/4hp3Nz9Z
- **糖葫芦Mi**: https://testflight.apple.com/join/8MM9Qjh5
- **糖葫芦See**: https://testflight.apple.com/join/8Q5QZA5s

*Disclaimer: This is strictly a local player for your own media; no media content or streaming subscriptions are included.*

Would love for `r/appletv` NAS & Emby/Jellyfin users to test the SMB2 seeking stability and QR setup flow and tell us what breaks or feels off!

---

## 三、技术深潜与开源社区贴（主推 `r/selfhosted` & `r/AndroidTV`）

### Title
Ghosten Player (THL Web Player) — A lightweight (~15MB), open-source, local-first player for Android TV/Phone (with MPV, SMB/WebDAV, Emby/Jellyfin & IPTV) + new native tvOS TestFlight

### 配图建议
- `./images/03_qr_companion_setup.png`、`./images/06_playback_decoder_settings.png`

### Body
Hey `r/selfhosted` & `r/AndroidTV`,

Sharing **Ghosten Player / THL Web Player** — an open-source media player designed around one rule: **zero backend server required**. Everything stays on your device.

**Core Capabilities:**
- **Sources**: SMB v2/v3 (`libsmb2` on tvOS), WebDAV, Emby, Jellyfin, local/external USB storage (Android), plus Aliyun/Quark drives.
- **Metadata**: Automatic TMDB, Douban, and local `.nfo` scraping (plus custom `.js` scrapers on tvOS).
- **Playback**: MPV integration on mobile/Android for legacy codecs, VideoToolbox + HDR/Dolby Vision/Atmos passthrough on tvOS, multi-thread network acceleration, stream-while-downloading cache, intro/outro skip markers, and embedded + external `XML/VTT/ASS/SRT` subtitles.
- **IPTV**: Channel auto-grouping, multi-source switching, and EPG schedules.
- **TV Ergonomics**: Separate optimized APKs for Android Phone vs. Android TV (`arm64-v8a` & `armeabi-v7a`, ~15 MB), phone-assisted input for TV, and QR-code LAN form setup on Apple TV.

**Links:**
- **GitHub & Releases**: https://github.com/GhostenEditor/Ghosten-Player
- **Web Demo (Desktop Chrome/Edge)**: https://ghosteneditor.github.io/Ghosten-Player
- **Apple TV TestFlight**: https://testflight.apple.com/join/4hp3Nz9Z
- **Community / Support**: `support@thltv.com` | https://t.me/tanghulutvos

Feedback, bug reports, and PRs on GitHub Issues are always welcome!

---

## 四、Reddit 发帖避坑与回复话术建议

### 1. 发帖避坑清单
1. **严格遵守“纯本地无资源”红线**：在 `r/appletv` 与 `r/selfhosted` 务必先声明“不内置任何影视或 IPTV 源，仅读取用户自己的 NAS/服务端”，避免被版主误判为盗版聚合软件删帖。
2. **明确解释为何有 3 个 TestFlight 包名**：如被问到为什么有 `糖葫芦Real / Mi / See` 三个包，直接坦诚说明是不同分发渠道标识（`thlbrowsermore` / `thlwathtv` / `thlbrowsertv`），核心体验一致，任选一个可加入名额的即可。
3. **如实说明正在开发中的端**：不要宣称 Windows / macOS 客户端已正式发布，若被问到桌面端，明确回答目前在 Roadmap 开发中，Android 端已稳定发布、Apple TV 在 TestFlight 公测、iOS 亦有 TestFlight 构建。

### 2. 高频评论区回复话术模板
- **Q: "Why does it ask for Local Network permission on Apple TV?"**
  > It's strictly used for three user-triggered actions: (1) Bonjour discovery (`_smb._tcp`, `_webdav._tcp`, `_http._tcp`) and port scanning on your home LAN, (2) streaming directly from the NAS/Emby/Jellyfin IP you configure, and (3) hosting the temporary local HTTP form when you open the QR-code SMB setup. Nothing ever leaves your LAN.
- **Q: "How are my SMB/WebDAV/Emby credentials stored?"**
  > All server credentials are stored strictly in Apple TV's local Keychain / sandboxed app storage. There is no developer account system and no cloud credential sync server.
- **Q: "Does the Apple TV version support Dolby Vision and Atmos?"**
  > Yes, under **Settings → Playback & Decoder Settings**, you can toggle **VideoToolbox Hardware Acceleration**, **HDR / Dolby Vision Passthrough**, and **Audio Bitstream Passthrough (AC-3 / E-AC-3 / Atmos)** to your AVR/soundbar, and even test any `http://` or `smb://` stream directly via the built-in URL tester.
