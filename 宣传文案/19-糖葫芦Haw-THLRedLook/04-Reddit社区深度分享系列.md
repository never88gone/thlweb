# 糖葫芦Haw (THLRedLook) — Reddit 社区深度分享系列

> **Subreddit 精准匹配矩阵**：
> 1. `r/FlutterDev`（跨端架构主力受众，探讨 Flutter 3.44+ 与纯 Dart 核心调度 + QuickJS/JSC 沙箱 + 混合原生 SwiftUI tvOS & ArkTS HarmonyOS NEXT 工程实践）
> 2. `r/CarPlay`（车载生态垂直受众，重点分享标准 CarPlay Audio 权限集成、离线剧集播放、驻车 1080P 与方向盘播控体验）
> 3. `r/appletv`（tvOS 大屏原生生态，分享 SwiftUI + `THLRedLookTopShelf` + 17 套桌面图标切换 + mDNS `_zgj-link._tcp` 手机投屏接续）
> 4. `r/opensource` / `r/privacy`（开源合规与端侧隐私安全，探讨零后台中转、Salt+Hash 门禁锁、隐私源脱敏、AES WebDAV 与仓库隔离架构）

---

## 一、 社区首发 Showcase 贴（推荐发往 `r/FlutterDev` / `r/opensource`）

**Title**:
`[Open Source] THLRedLook — A cross-platform media player combining Flutter 3.44+ (Windows portable/macOS/iOS/Android/CarPlay), native SwiftUI tvOS, and native ArkTS HarmonyOS NEXT with an isolated JS plugin sandbox`

**Body**:
Hey r/FlutterDev!

I'd like to share **THLRedLook (糖葫芦Haw)** — an open-source, pure client-side short-drama & streaming player architecture we've been building across **7+ platforms**.

*(Disclaimer: Built strictly for programming & cross-platform architecture research. Zero server backend, zero ads, zero logins; all parsing, network requests, and stream decryption happen locally on-device.)*

**Architecture at a glance (`github.com/never88gone/THLRedGuo`):**
1. **Shared Flutter + Pure Dart Core (`lib/core/`)**:
   - Powers **Android, Android TV, iOS, iPadOS, iPhone Duo foldables, Windows, and macOS**.
   - `CatPawJsRuntime` embeds a lightweight QuickJS / JavaScriptCore sandbox (`<15ms` cold start, 8s watchdog fuse, isolated KV storage, no-CORS `fetch`, `crypto`, and lightweight DOM parser) so source scripts stay 100% decoupled from the client binary.
2. **Native Sibling Targets Where Native Shines**:
   - **Apple tvOS (`tvos/`)**: Dedicated Swift 6 / SwiftUI codebase with Siri Remote focus routing, `THLRedLookTopShelf` home-screen extension, system PiP, and **17 switchable app icon sets**.
   - **HarmonyOS NEXT (`harmonyos/`)**: Pure ArkTS + ArkUI native project featuring on-device **OpenSSL CENC** streaming decryption (`CencDecryptor` / `Mp4Box`) and hardware `AVPlayer`.
3. **Apple CarPlay Audio & Parked Playback**:
   - Adopts standard CarPlay Audio entitlements (`carplay_bridge_service.dart`), supporting continue-watching & offline library browsing, 50-episode chunk pagination, steering-wheel episode skip, `1.25x` speed, and **1080P parked video output**.
4. **Desktop & Cross-Device Continuity**:
   - **Windows**: Uses `libmpv` (`media_kit`) + custom shaders and stores everything inside a relative `THLData/` folder (zero registry writes—drop it on a USB drive and run anywhere).
   - **macOS**: Developer ID signed & Apple notarized, with native iCloud KVS sync and borderless resizable PiP.
   - **LAN Handoff & Sync**: Zero-config mDNS (`_zgj-link._tcp`) pushes playback state (`LanPlaybackIntent`) from mobile to TV, backed by CRDT watch-history merging (`LanVersion`) and AES-encrypted WebDAV sync.
5. **UX & Privacy Details**:
   - `HongguoSeries` regex/numeral aggregator groups scattered Season 1–14 entries automatically.
   - **Speed-decoupled danmaku** (video at 2.0x, danmaku stays at readable 1x with `flutter_emoji`).
   - **Privacy Vault**: Salted-hash gesture/PIN gate (3-strike cooldown), private-source history masking, and Gaussian blur in the OS task switcher.

**Screenshots across platforms:**
- Desktop Overview & 14-Season Player (`./images/desktop_overview.png`, `./images/desktop_player.png`)
- iPhone Duo Unfolded (`./images/iphone_duo_unfolded.png`)
- Apple CarPlay Player (`./images/carplay_player.png`)
- HarmonyOS NEXT Native (`./images/harmonyos_home.png`)
- Apple tvOS & Privacy Vault (`./images/tvos_player.png`, `./images/privacy_vault.png`)

**Links:**
- **GitHub**: https://github.com/never88gone/THLRedGuo
- **Public TestFlight (iOS / iPadOS / tvOS)**: https://testflight.apple.com/join/rkvvdp7J
- **Telegram Dev Group**: https://t.me/tanghulutvos

Happy to answer any questions about mixing Flutter with native SwiftUI/ArkTS targets, mDNS CRDT sync, or our CENC / loopback stream decryption setups!

---

## 二、 垂直社区技术深潜贴（推荐发往 `r/CarPlay` / `r/appletv`）

**Title**:
`Building Apple CarPlay audio + 1080P parked playback and a native SwiftUI tvOS companion for an open-source media app`

**Body**:
Hey folks,

While working on our open-source multi-platform player (**THLRedLook**), two of the most rewarding native integrations were **Apple CarPlay** and **Apple tvOS**—both running on top of the exact same on-device data model contracts tested via cross-platform unit tests (`tvos_cross_platform_contract_test.dart`).

Here's what worked well for us:
- **Apple CarPlay (`./images/carplay_player.png`, `./images/carplay_offline.png`)**:
  Instead of fighting fragile UI hacks, we adopted standard CarPlay Audio entitlements and long-audio playback policies. That gives you clean OS Now Playing integration, steering-wheel previous/next episode triggers, adaptive multi-row poster grids, smart episode-range chunking, offline library playback in dead zones, and 1080P parked display output.
- **Native Apple tvOS (`./images/tvos_home.png`, `./images/tvos_danmaku.png`)**:
  We kept `/tvos` as a dedicated SwiftUI + AVKit Xcode project with `THLRedLookTopShelf` for home-screen quick resume, 17 switchable theme icons, system PiP restore, strict `is18Plus` family filtering for the living room, and local `127.0.0.1` loopback decryption straight into hardware `AVPlayer` (avoiding redundant pre-roll probes that trigger client disconnects).
- **Zero-Config LAN Handoff (`_zgj-link._tcp`)**:
  Watch half an episode on your phone, tap handoff, and `NWListener` on Apple TV picks up the `LanPlaybackIntent` (title, episode, exact timestamp) and resumes seamlessly.

Both iOS/CarPlay and tvOS are live in our public TestFlight (`https://testflight.apple.com/join/rkvvdp7J`), and the full source is on GitHub (`https://github.com/never88gone/THLRedGuo`).

Would love feedback from CarPlay and Apple TV power users on navigation ergonomics!

---

## 三、 发帖避坑指南与高赞回复话术建议

### 1. Reddit 发帖避坑清单
- **绝不在帖中夹带任何第三方未授权爬虫源/敏感源**：只展示开源模板契约 `hongguo.js` 与纯本地 JS 沙箱架构设计，强调客户端和规则物理分离的合规架构。
- **在 `r/CarPlay` 强调安全合规**：务必要说清楚“采用标准 CarPlay Audio 权限，行车时为音频连播与方向盘播控，视频仅在驻车状态输出（`驻车视频输出中·1080P`）”，避免被车机社区误解为危险的越狱行车看视频插件。
- **展示自动化测试与真实数据**：提到项目中包含 34 项核心自动化测试（覆盖 Spider 契约、DartCoreEngine、HongguoSeries、LocalStore、LAN Sync/CRDT 与 tvOS 跨端契约），能极大提升工程师社区信任度。

### 2. 高频质疑与专业回复话术

- **Q1: "Why maintain separate native `/tvos` and `/harmonyos` projects alongside Flutter?"**
  > "Fair question! Flutter handles Android, Android TV, iOS, iPadOS, foldables, Windows, and macOS remarkably well from one codebase. However, on Apple tvOS (where Siri Remote Focus Engine, Top Shelf extensions, and native AVKit PiP shine) and HarmonyOS NEXT (pure ArkTS/ArkUI without mature third-party Flutter embedding + direct OpenSSL CENC decryption), writing dedicated native targets gave us zero compromises in performance and platform compliance—while sharing strict JSON/Codable model contracts tested in CI."

- **Q2: "How does the Windows portable `THLData/` mode handle updates?"**
  > "In `THLData/` portable mode, all user settings, encrypted sources, WebView2 caches, and downloads live relative to the executable directory with zero registry or `%APPDATA%` writes. When a new portable ZIP drops, you just replace the binaries or copy `THLData/` over—or move it onto a USB stick and plug it into another PC."

- **Q3: "Why is `127.0.0.1` loopback used for encrypted streams on iOS?"**
  > "iOS hardware `AVPlayer` is vastly more power-efficient and supports native PiP and AirPlay video casting far better than software decoders—but it doesn't natively handle custom chunk encryption schemes. Running a lightweight local loopback decryptor on `127.0.0.1` lets us decrypt chunks on-device in memory and feed clean media straight into hardware `AVPlayer` with minimal latency."
