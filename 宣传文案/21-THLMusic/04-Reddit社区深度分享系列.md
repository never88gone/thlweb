# 糖葫芦悦音 (THLMusic) · Reddit 社区深度分享系列

> **传播策略**：Reddit 音乐/Apple TV/跨平台开发社区对“无硬广、真实工程架构、插件解耦思路、tvOS 原生焦点控制、CarPlay 权限规范”兴趣极高。切忌把版权灰区作为卖点，重点分享**插件沙盒架构、tvOS 10-foot 交互工程实践与跨端一致性设计**。

---

## 一、精准匹配的 Subreddit 矩阵

| Subreddit | 社区属性 | 切入角度 |
| :--- | :--- | :--- |
| **`r/appletv`** | Apple TV 软硬件玩家社区 | 展示原生 SwiftUI 打造的 Apple TV 4K 音乐播放体验（Soft Glow 歌词、毛玻璃抽屉、±15s HUD、大屏扫码登录） |
| **`r/FlutterDev`** | Flutter 跨平台工程社区 | 探讨如何用一套 Flutter 代码 + `flutter_js` (JSC/QuickJS) 100% 复刻原生 tvOS JS 插件桥接协议，以及单文件单类 ≤500 行静态门禁 & CarPlay 集成 |
| **`r/SwiftUI`** | SwiftUI / Apple 开发社区 | 拆解 tvOS Focus Engine 防死锁状态机、`AudioPlayerEngine` `0.92` 防爆音 Headroom 与 60fps 拟物黑胶动画实现 |
| **`r/CarPlay`** | Apple CarPlay 车载用户体验社区 | 分享如何在遵循苹果行车安全规范下设计极简 `CPNowPlayingTemplate` + `CPListTemplate` 队列双视图 |

---

## 二、社区首发 Showcase 贴（主推 `r/appletv`）

### Title
I built a JS-plugin-driven music player natively for Apple TV 4K (SwiftUI, 10-foot Soft Glow lyrics, ±15s Siri Remote skip & QR login) — plus a cross-platform Flutter companion

### 配图建议
- 主图：`./images/01_tvos_player.png`
- 附图：`./images/tvos_lyrics_highlight.png`、`./images/02_tvos_home_recommend.png`、`./images/01_tab_player.png`

### Body
Hey `r/appletv`,

Building a good music player on Apple TV is tricky — stretched mobile UIs feel awful from 3 meters away, Siri Remote focus gets trapped easily in complex layouts, and typing long credentials on a TV screen is pure pain.

We've been building **THLMusic (糖葫芦悦音)**, a cross-platform music player powered by extensible JavaScript source plugins, with a dedicated native **SwiftUI + AVFoundation** experience for **Apple TV 4K (tvOS 17+)**.

**What makes the Apple TV experience feel native:**
- **10-Foot Player & Soft Glow Lyrics**: Glowing album artwork paired with large, legible scrolling lyrics where the active line highlights in a soft emerald glow. You can even move focus into the lyric column and click any line to seek straight to that timestamp.
- **Siri Remote-First Controls**: Symmetric 5-button transport bar + direct `±15s` skipping with a quick 1.5s auto-fading HUD, and quick remote hints (`↑` Prev, `↓` Next, `↔` Seek) tucked neatly on the artwork overlay.
- **Slide-Out Translucent Queue Drawer**: Inspect and jump to tracks in your active queue via a 680pt frosted panel with animated 4-bar playing indicators — hitting Menu always returns focus cleanly to the control bar without trapping you.
- **Big-Screen QR Login**: Instead of typing passwords or pasting raw cookies on your TV, scan the on-screen QR code with your phone to sync playlists, favorites, and history.
- **Guest Mode Out of the Box**: Browse recommendations, genre charts, and search immediately without logging in first.

**Under the hood — JS Plugin Architecture:**
- On Apple TV, plugins run inside native `JavaScriptCore.framework` behind a standardized `MusicPluginProtocol` (`search`, `getMediaURL`, `getLyric`, `getPlaylistDetail`, auth flows).
- Our companion **Flutter** client (targeting iOS with **Apple CarPlay**, Android, macOS, and Windows) implements the exact same `THL.*` JS bridge (`JSC` on Apple, `QuickJS` on Android/Windows) so the exact same `.js` plugins work seamlessly across every device.

We're actively distributing internal/beta builds and gathering feedback via our portal and Telegram group:
- Portal: https://www.thltv.com/
- Telegram: https://t.me/tanghulutvos
- Contact: `support@thltv.com`

Happy to answer any questions about tvOS Focus Engine handling, audio buffering, or the JS bridge design!

---

## 三、技术深潜讨论贴（主推 `r/FlutterDev` / `r/SwiftUI`）

### Title
How we shared a single JS plugin runtime (`THL.*` bridge) between a native SwiftUI tvOS app and a cross-platform Flutter app (iOS/CarPlay/Android/macOS/Windows)

### 配图建议
- `./images/02_tab_home.png`、`./images/01_tab_player.png`

### Body
Hey folks,

Thought I'd share an architectural pattern we've been using for **THLMusic** (`com.never88gone.thlmusic`) that saved us from rewriting API adapters twice.

**The Problem:**
We wanted a native **SwiftUI** app on **Apple TV** (because tvOS Focus Engine and 10-foot UI nuances really shine in native SwiftUI) while supporting **iOS (including CarPlay)**, **Android**, **macOS**, and **Windows** from a unified **Flutter** codebase. Hardcoding music-source parsers in both Swift and Dart would double our maintenance surface every time an upstream API changed.

**Our Solution: A Shared `THL.*` JS Runtime Contract**
1. **Identical Native Bridge**:
   - On tvOS (`Swift`), `JSSourceEngine` runs on `JavaScriptCore.framework` on a dedicated isolated thread with Promise dispatch.
   - On Flutter, `flutter_js` wraps `JavaScriptCore` on iOS/macOS and `QuickJS` on Android/Windows, exposing the exact same `globalThis.THL` surface (`THL.http`, `THL.crypto` for AES/MD5/HMAC/Zlib/KRC/QRC lyric decoding, and namespaced `THL.storage` backed by `SecureKvStore` / `FlutterSecureStorage`).
2. **Dynamic Login Capability Negotiation**:
   - Instead of hardcoding auth screens per platform, each `.js` source declares `manifest.loginMethods` (`qrcode`, `phonePassword`, `emailPassword`, `phoneCode`).
   - The UI (`PlatformLoginDialog`) renders only supported tabs dynamically, handles 25s WeChat QR long-polling with an in-flight mutex lock (preventing timer stacking), and gracefully falls back to QR scan if an upstream platform triggers slider/2FA risk checks.
3. **Strict Flutter Hygiene & CarPlay**:
   - Our Flutter codebase enforces one top-level class/enum per file (`<= 500` lines) and a single color source (`app_colors.dart`) via automated pre-build verification scripts (`verify_code_rules.py`).
   - On iOS, we integrated `com.apple.developer.carplay-audio` with a distraction-free two-template flow (`CPNowPlayingTemplate` + `CPListTemplate` for the active queue).

Anyone else bridging `JavaScriptCore`/`QuickJS` across native Swift and Flutter? Curious how you handle async Promise cancellation during rapid track switching!

---

## 四、Reddit 发帖避坑与回复话术建议

### 1. 发帖避坑清单
1. **严禁宣传绕过 DRM 或破解版权**：Reddit 版规对侵权内容零容忍。遇到“这软件是不是免费听付费歌”的提问，务必明确说明：**“THLMusic is a player runtime/client that connects to user-configured/official JS source plugins and supports users' own authenticated accounts & VIP tiers.”**
2. **如实说明音频解密边界**：技术讨论中提到的 AES-CTR / KRC / QRC 解析仅属于客户端对合法协议返回流的播放器兼容实现，切勿写成“免费白嫖全网 VIP”。
3. **勿夸大上架状态**：当前未给出公开 App Store 链接时，在正文坦诚注明目前在 `thltv.com` 与 Telegram 频道发布内测更新，避免被质疑虚假宣传。

### 2. 高频评论区回复话术模板
- **Q: "Does this work with Apple CarPlay?"**
  > Yes! The iOS Flutter client has `com.apple.developer.carplay-audio` configured. Following Apple's CarPlay Audio guidelines for safe driving, it exposes a clean two-screen experience: `CPNowPlayingTemplate` (with play/pause, skip, favorite, and repeat mode sync) and `CPListTemplate` for your active queue. Browsing/searching stays on iPhone and syncs straight to the dash.
- **Q: "How do you avoid focus deadlocks in SwiftUI on tvOS?"**
  > We isolate the player into distinct `@FocusState` scopes (`ControlBar`, `LyricSection`, `PlaylistDrawer`) and hook `.onMoveCommand` / `.onExitCommand`. For instance, pressing Menu or moving left out of the `PlaylistDrawer` always programmatically restores focus back to the drawer toggle button on the control bar rather than letting tvOS guess the nearest view.
- **Q: "How are credentials stored when logging into sources?"**
  > Plaintext passwords are never written to disk — they stay in transient form memory only long enough for the JS source to compute the encrypted/hashed request. Session cookies are persisted per-source in sandboxed secure storage (`Keychain` / `FlutterSecureStorage`).
