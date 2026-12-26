# 07 - 糖葫芦投屏 (Tanghulu TV) Reddit 社区深度分享系列

> **中文运营摘要**：针对海外 Apple TV、家庭极简美学、Cord-Cutting（去有线电视极客）与本地自托管玩家群体，重点突出：**极简时钟屏保待机 + 局域网本地嵌入 HTTP 扫码推 URL + 无广告无追踪隐私承诺 + 明确区隔同团队的 THLPlay**。

---

## 一、精准匹配的 Subreddit 矩阵

| Subreddit | 社区属性 | 推荐切入角度 |
| :--- | :--- | :--- |
| **r/appletv** | Apple TV 核心玩家社区 | “最安静的 Apple TV 屏保时钟 + DLNA + 访客免装扫码投屏工具”，重点强调兼容旧款 Siri Remote 右滑手势与零广告 |
| **r/cordcutters** | 家庭流媒体与客厅大屏玩家 | 给 Apple TV 补齐原生 DLNA 支持，并支持直接推送网页/自建媒体直链 URL |
| **r/SideProject** / **r/AppHookup** | 独立应用发布与极客实用软件 | $0.99 轻量级工具美学：如何用 `Swifter` + `FSPlayer`/`TVVLCKit` 打造“无主态”局域网二维码投屏 |
| **r/minimalism** / **r/malelivingspace**（仅讨论讨论类/工具类合适时）或 **r/iosapps** | 极简设计与苹果应用推荐 | 客厅电视闲置时钟主题（7 色卡片极简排版）+ 隐私零追踪架构 |

---

## 二、社区首发 Showcase 贴（适用于 r/appletv、r/iosapps）

### Title
**I built Tanghulu TV — a minimalist clock standby for Apple TV (tvOS 16+) that doubles as a DLNA receiver & zero-app HTTP QR video caster (Zero ads, zero tracking)**

### Image Attachment
- 主贴图：`./images/home_clock.png` 与 `./images/mobile_web_push.png`（配合 `./images/bottom_menu.png` 展示主题切换）

### Post Body
Hey r/appletv,

I wanted a casting utility for my Apple TV that **didn't look like a noisy ad-supported dashboard** while sitting idle on my living room TV. And I also needed an effortless way for Android-using guests—or myself when finding a direct video link in Safari—to throw a stream onto the TV without installing yet another mobile companion app.

So I built **Tanghulu TV (糖葫芦投屏)**.

**How it stays out of your way:**
- **Minimalist Clock Standby**: Launches straight into a clean 3-card digital clock (time, AM/PM, weekday, and full date). All controls are hidden by default.
- **7 Color Themes via Down Key**: Press **Down** on your Siri Remote to reveal a subtle bottom bar with 7 clock color themes and the Settings shortcut.
- **Native DLNA / UPnP Receiver**: Built on `Swifter`, `CocoaAsyncSocket`, and `Ono` so DLNA-enabled video apps can discover your Apple TV on the same Wi-Fi and cast directly (letting your phone lock its screen).
- **Zero-App HTTP QR Casting**: Press **Right** (or swipe right on older trackpad Siri Remotes) to pop up a QR code pointing to a lightweight local web server running right inside your Apple TV. Scan with any phone camera, paste a valid video URL into the `Upload Video` form, tap **Send**, and `FSPlayer` / `TVVLCKit` plays it immediately on the big screen.

**Zero Telemetry & Zero Ads:**
Per our privacy policy (`Privacy.md`), there are **no ads**, **no analytics/crash-tracking SDKs**, and **no external backend servers**. Everything runs strictly inside your local LAN.

**Note on our two apps:**
If you're looking for full **AirPlay Screen Mirroring** across Apple/Android/HarmonyOS with Stats for Nerds and live screen annotations, check out our sibling app **THLPlay (`id6764002086`)**. **Tanghulu TV (`id6756602456`)** is specifically designed for Apple TV users who want a serene clock standby + DLNA + browser QR casting.

- **App Store (tvOS 16+)**: https://apps.apple.com/us/app/%E7%B3%96%E8%91%AB%E8%8A%A6%E6%8A%95%E5%B1%8F/id6756602456
- **Website**: https://www.thltv.com/
- **Telegram Community**: https://t.me/tanghulutvos

Would love to hear your feedback—especially on what additional clock layouts or video stream formats you'd like supported!

---

## 三、技术深潜讨论贴（适用于 r/SideProject / r/iOSProgramming）

### Title
**Designing a "Zero-App-on-Phone" HTTP QR Casting Flow on tvOS with Swifter, FSPlayer & TVVLCKit**

### Image Attachment
- 配图：`./images/http_qrcode.png` + `./images/mobile_web_push.png`

### Post Body
Typing URLs with the Siri Remote on Apple TV is universally painful. Even Apple's Continuity Keyboard only works if you're using an iPhone/iPad on the same Apple ID—which leaves guests, Android users, and desktop browsers stranded.

For **Tanghulu TV**, I wanted a truly stateless, guest-friendly flow:

1. **Instant Remote Shortcut**: From the idle clock screen, pressing Right (or swiping right for 1st-gen Siri Remotes) brings up a QR code encoding the Apple TV's local LAN HTTP endpoint (e.g. `http://10.x.x.x:port`).
2. **Embedded Micro-Server via `Swifter`**: The Apple TV serves a lightweight mobile-first HTML form directly from local memory—no internet required, no external signaling server.
3. **Immediate Feedback Loop**: When the user pastes a stream URL and taps Send, the web page shows a loading state while handing the URI off to our playback layer (`FSPlayer` + `TVVLCKit` for broad container/codec compatibility), plus an in-app casting log in the secondary Settings menu for easy debugging.

Combined with an embedded UPnP/DLNA listener (`CocoaAsyncSocket` + `Ono` XML parser), it turns Apple TV into a zero-friction receiver while looking like an understated desk clock when idle.

Happy to chat about tvOS focus-engine quirks, `Swifter` on tvOS, or dual-player fallback strategies!

---

## 四、Reddit 发帖避坑指南与高频回复话术

### 1. 发帖核心避坑清单
- **价格透明解释**：官网页面展示 `$0.99 下载 / 年费 $0.99`，而在 2026-01-30 `releases.md` 中增加了内购支持。回复评论时务必如实说明：*It's a tiny indie utility ($0.99 tier on the App Store), with zero ads and zero trackers—check your regional App Store listing for exact local pricing.*
- **不夸大支持协议**：明确告诉用户 **Tanghulu TV (`id6756602456`) 主打的是 DLNA + HTTP URL 网页扫码推送 + 时钟待机**；如果用户问能不能做手机屏幕镜像（Mirroring），真诚推荐自家的 **THLPlay / 糖葫芦享屏 (`id6764002086`)**，不要含糊混淆。
- **注意 r/appletv 发帖规则**：周一至周六避免高频推广贴，尽量选在社区允许开发者展示的时间窗口发布，并附上清晰的真实使用场景说明。

### 2. 高频评论区回复话术模板
- **Q1: "Wait, what's the difference between Tanghulu TV and THLPlay?"**
  > Great question! **Tanghulu TV** (`id6756602456`) is tvOS-only and built around a minimalist 7-theme clock standby + native DLNA receiver + a zero-app HTTP QR web form to push video URLs from any phone browser. **THLPlay** (`id6764002086`) is our cross-platform AirPlay Screen Mirroring + lossless RAOP audio + DLNA + Stats for Nerds + live doodle/recording receiver across iOS, tvOS, macOS, Android & HarmonyOS.
- **Q2: "Does the QR web casting support streaming from outside my home network?"**
  > The QR web form runs completely locally inside your Apple TV on your home Wi-Fi (for privacy and zero-server architecture), so your phone needs to be on the same local network to scan and submit the URL. Once submitted, any valid internet or LAN video URL reachable by the Apple TV will play directly!
- **Q3: "Can I use it with the older swipe-only Siri Remote?"**
  > Yes! We specifically added right-swipe gesture support in an update (`2025-12-23`) so older Siri Remotes can pull up the QR code just as easily as newer directional remotes.
