# 糖葫芦浏览器（Tanghulu Browser）— Reddit 社区深度分享系列（英文）

> **社区传播准则**：Reddit（尤其是技术向、Apple TV 向板块）极度反感营销腔和浮夸广告词，极度推崇**坦诚透明的技术细节、已知局限性（如 tvOS 4GB 内存共享、MSE 限制）的坦白、隐私零追踪承诺，以及真实的开发者/极客交流态度**。

---

## 一、精准匹配的 4 个目标 Subreddit

| Subreddit | 人群画像 | 切入角度 |
| :--- | :--- | :--- |
| **`r/appletv`** | Apple TV 4K 重度用户、家庭影音玩家 | 解决 tvOS 原生无浏览器痛点：四维遥控引擎、长按呼出原生 VLC/FSPlayer 全屏播放器、翻页时钟待机 |
| **`r/tvos`** | tvOS 生态爱好者、独立开发者、TestFlight 尝鲜党 | 深入剖析 tvOS 共享 4GB RAM/VRAM 内存限制、WebKit `WKWebView` 注入 `requestFullscreen` 拦截、TestFlight 反馈征集 |
| **`r/shortcuts` / `r/automation`（或 `r/userscripts`）** | 自动化脚本、油猴/UserScript 玩家 | 在无越狱 Apple TV 上如何通过本地 HTTP 二维码上传 `.js` 脚本、按域名生命周期自动触发与动作宏按钮 |
| **`r/selfhosted` / `r/homelab`** | NAS/家庭服务器玩家（常用本地 Web 管理页） | 在客厅大屏直接打开内网 Web 面板、手机扫码一键推送局域网脚本或 JSON 首页导航配置、无第三方服务器零隐私泄露 |

---

## 二、社区首发 Showcase 贴（适合 `r/appletv` & `r/tvos`）

### Title
> `[TestFlight] I built Tanghulu Browser for Apple TV — 4-mode remote engine (handles hover & slider CAPTCHAs), native video hijacking (System/VLC/FSPlayer/KSPlayer), and local JS script injection`

### Body（配合上传图片：`./images/banner_1920x1080.png`、`./images/验证码拖动效果.gif`、`./images/videoplayprocess.png`、`./images/playsetting.png`）

Hey `r/appletv`!

Like many of you, I got tired of trying to use clunky TV browsers that break the moment a site uses hover menus, `iframe` embeds, slider CAPTCHAs, or non-standard web video players. So I spent the past year building **Tanghulu Browser**, a native tvOS web browser & video playback tool—and it's currently open on TestFlight for free.

Here is what actually works under the hood:

**1. 4-Mode Remote Interaction Engine (Double-tap touch surface to switch)**
* **Click Mode**: Nonlinear acceleration virtual cursor (for pixel-level targeting without overshooting on a 4K TV). Long-pressing an `iframe` lets you pop it out into a new window.
* **Scroll Mode**: Smooth vertical page scrolling via swipe or D-pad.
* **Touch Mode**: Dispatches genuine `mousedown` / `mouseup` / `mousemove` DOM events—this fixes buttons that refuse regular clicks and exposes CSS `:hover` menus.
* **Drag Mode**: Long-press to grab an element and drag it—yes, you can actually solve slider/puzzle CAPTCHAs with the Siri Remote. (Triple-tap the touch surface anytime to snap back to Click Mode.)

**2. Fullscreen Video Interception & 4 Decoder Engines**
* We inject a lightweight interceptor at `documentStart` that catches `requestFullscreen` / `webkitEnterFullscreen`, grabs the stream URL and `currentTime`, pauses the webpage, and hands playback off to a native tvOS player.
* When a video is playing inline on a webpage, tapping Left/Right pops up a clean OSD progress bar at the top so you can scrub without hunting for tiny HTML controls.
* Inside Settings, you can switch the default decoder between **System (AVPlayer), FSPlayer, KSPlayer, and VLCPlay (TVVLCKit)** depending on the stream.

**3. Per-Domain Overrides & Local JS Script Injection**
* Different sites need different setups: configure per-domain **User-Agent spoofing** (e.g., iPad mini vs. Desktop), **custom viewport resolutions**, and **auto-fit scaling**.
* Scan a QR code to upload local `.js` files over your LAN (runs a lightweight local HTTP server on port `9961`, configurable). Scripts can auto-run on **Page Load**, **Enter Fullscreen**, or **Exit Fullscreen**, or be pinned as custom Action Macro buttons inside the 30+ item Advanced Menu (double-tap Play/Pause).

**4. Ambient Clock Standby & Zero Tracking**
* At launch, it can display a minimalist ambient clock (5 styles: Flip, Minimalist, Cartoon, Analog, Neon) to keep living-room tabs private and save memory until you double-tap Play/Pause to enter the home grid.
* Optional **30-second background App Lock** + Private Browsing mode.
* **Privacy**: Zero analytics SDKs, zero ad SDKs, zero developer servers. Bookmarks, history, domain rules, and JS scripts stay 100% local on your Apple TV.

**Honest Known Limitations (Important!)**
* **MSE Streams**: Sites strictly relying on Media Source Extensions (MSE) for DRM/live streams face tvOS system-level WebKit restrictions and may not play cleanly yet.
* **tvOS 4GB Unified Memory**: Because Apple TV shares RAM and 4K VRAM (and tvOS 26's fluid glass effects consume significant memory), heavy desktop webpages can trigger memory pressure. I added a real-time **Memory Monitor overlay & chart** in Settings so you can inspect WebView footprint directly.
* **Play/Pause Interception**: When a web video is actively playing, tvOS intercepts the first Play/Pause press to pause playback—simply press twice/long-press after pausing to bring up menus or fullscreen.

**Links:**
* **TestFlight**: https://testflight.apple.com/join/WpRhUUyp
* **Open-Source Companion Remote (iOS & Apple Watch)**: https://github.com/never88gone/HSBRemoteBrowserTV (TestFlight: https://testflight.apple.com/join/uZz9NZz4)
* **Telegram Community**: https://t.me/tanghulutvos

Would genuinely love feedback on which sites break for you or what UX tweaks would make couch browsing feel even smoother!

---

## 三、技术深潜讨论贴（适合 `r/tvos` / `r/userscripts`）

### Title
> `How I solved slider CAPTCHAs, WebView fullscreen freezes, and shared 4GB RAM bottlenecks while building a tvOS browser`

### Body（配合图片：`./images/scriptmanager.png`、`./images/douyinsetting.png`、`./images/自动脚本_final.gif`）

Building a real browser on **tvOS** is an exercise in working around platform constraints. Since `WebKit` isn't officially documented as a turnkey TV browsing solution on tvOS and Apple TV only has 4GB of unified RAM/VRAM, I wanted to share three engineering hurdles we hit in **Tanghulu Browser** and how we approached them:

1. **The "Fullscreen Freeze" & Native Player Handoff**
   In tvOS WebViews, letting an HTML5 `<video>` trigger its native browser fullscreen often traps focus or drops playback controls. Our solution (`VideoFullscreenInterceptor`) injects a `documentStart` hook overriding `requestFullscreen` and `webkitEnterFullscreen`. Instead of letting the WebView expand blindly, it posts `{src, currentTime, duration}` back to native Objective-C/Swift, pauses the DOM video, and presents our unified player (supporting `AVPlayer`, `TVVLCKit`, `FSPlayer`, or `KSPlayer`) seamlessly at the exact timestamp.

2. **Why D-Pad Focus Engines Fail Modern Web Apps (and Our 4-Mode Simulator)**
   Standard tvOS focus navigation breaks on nested `div` buttons, `iframe` players, and CSS `:hover` dropdowns. We built a nonlinear hyperbolic-tangent velocity curve for the virtual cursor so small thumb movements give pixel precision on a 65" 4K panel while fast swipes cross the screen quickly. Adding a dedicated **Touch Mode** (`mousedown`/`mousemove`/`mouseup` synthesis) and **Drag Mode** (long-press element capture) finally let users pass slider CAPTCHAs from the couch.

3. **LAN QR-Code UserScripts Without Cloud Servers**
   Typing code on an Apple TV is non-starter. Embedding `Swifter` on a configurable LAN port (default `9961`) lets users scan a QR code from their phone/laptop and drop `.js` files or custom home JSON configs straight into the tvOS sandbox—triggering at Document Load, Enter Fullscreen, Exit Fullscreen, or via custom macro buttons.

We're also experimenting with offloading heavy AI tasks (page translation, live subtitle translation, voice commands) to our open-source companion iOS app ([HSBRemoteBrowserTV](https://github.com/never88gone/HSBRemoteBrowserTV)) so the Apple TV doesn't choke on memory.

Curious how other tvOS devs handle `WKWebView` memory ceilings on 4K displays—any tricks with process termination recovery or cache pruning you've found reliable?

---

## 四、Reddit 发帖避坑与回复话术建议

### 1. 发帖避坑清单（Do's & Don'ts）
- ❌ **切忌跨版块同日无脑群发**：`r/appletv` 与 `r/tvos` 建议间隔 2~3 天发布不同侧重点的帖子（`r/appletv` 侧重用户体验/动图，`r/tvos` 侧重技术架构/内存与 WebKit 折腾）。
- ❌ **不要在标题使用全大写营销词**（如 `BEST EVER!!`、`MUST DOWNLOAD`），容易被版主判定为 Spam 删帖。
- ❌ **不要回避闭源原因与已知缺陷**：README 中明确提到的 **MSE 限制（如部分直播流）**、**4GB 内存上限**、**因 Apple 政策主端闭源但 iOS 遥控器已开源**，在 Reddit 主动坦诚写出来反而会赢得极高的信任度与 Upvote。
- ✅ **务必查看各版块规则**：部分版块周末才允许 Self-Promotion（如 "Self-Promotion Saturday"），发帖前先看 Sidebar `Rules`。

### 2. 高频评论区回复话术模板

- **Q1：为什么主应用不开源？安全/隐私如何保证？**
  > *"Totally fair question! Due to Apple App Store / tvOS WebKit policy constraints, the main tvOS browser repo stays closed-source for now. However, we open-sourced the companion iOS/Watch remote (`HSBRemoteBrowserTV` on GitHub), and the browser itself bundles zero third-party analytics, crash, or ad SDKs—all history, domain rules, and JS scripts stay strictly inside your Apple TV's local sandbox. No developer servers exist."*

- **Q2：为什么有些网站加载桌面版会提示内存不足？**
  > *"Apple TV shares 4GB between system RAM and 4K VRAM (and newer tvOS fluid glass effects use a hefty chunk of it). Heavy desktop web apps eat memory fast—try closing background apps, turning off dynamic glass effects in tvOS settings, or switching that specific domain's UA to iPad mini / Mobile mode inside Domain Behavior Settings. You can also toggle the real-time Memory Monitor in Settings to see exact WebView usage."*

- **Q3：播放视频时按 Play/Pause 为什么第一次没有弹出菜单？**
  > *"Good catch—tvOS intercepts the very first Play/Pause press while a video is actively playing in order to pause it. Just pause the video first, then double-tap Play/Pause for the 30-item Advanced Menu or long-press Play/Pause to launch the native fullscreen player!"*
