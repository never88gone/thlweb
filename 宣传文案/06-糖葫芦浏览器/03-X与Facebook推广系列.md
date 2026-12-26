# 糖葫芦浏览器（Tanghulu Browser）— X (Twitter) 与 Facebook 推广系列（英文）

> **中文运营导读**：
> - **核心卖点提炼**：专为 Apple TV (tvOS) 打造的“全能大屏浏览器 + 原生级视频播放控制器”，主打 **4 维遥控交互（Click / Scroll / Touch / Drag 拖过验证码）**、**全屏视频拦截与 4 核播放器（System / FSPlayer / KSPlayer / VLC）**、**本地 JS 脚本注入与自定义宏按钮**、**极简翻页时钟主屏 + 100% 本地零追踪隐私**。
> - **真实跳转链接**：TestFlight 公开测试 `https://testflight.apple.com/join/WpRhUUyp`；开源伴侣遥控器仓库 `https://github.com/never88gone/HSBRemoteBrowserTV`；官网 `https://www.thltv.com/`；Telegram 社群 `https://t.me/tanghulutvos`。

---

## Part 1｜X (Twitter) Launch Thread（7 条串联推文）

### Tweet 1/7（Hook & Big Picture）
> **配图**：`./images/banner_1920x1080.png`

Browsing the modern web on an Apple TV usually feels broken—tiny buttons, unclickable hover menus, dead-end CAPTCHAs, and buggy web video players.

Meet **Tanghulu Browser**: a purpose-built web browser & media powerhouse for **tvOS**. 📺🚀

Here's how we re-engineered the living room web experience 🧵👇

---

### Tweet 2/7（The 4-Mode Remote Engine）
> **配图**：`./images/验证码拖动效果.gif`

1/ **4-Mode Remote Interaction Matrix** 🖱️

Double-tap the Siri Remote touch surface to switch instantly between:
• **Click**: Precision nonlinear cursor + long-press to open `iframe` in a new window
• **Scroll**: Smooth page scrolling
• **Touch**: Fires native `mousedown`/`mousemove` for stubborn hover menus
• **Drag**: Long-press & drag slider CAPTCHAs effortlessly!

---

### Tweet 3/7（Video Hijack & 4-Engine Player）
> **配图**：`./images/videoplayprocess.png`

2/ **Universal Video Interceptor & Native Player** 🎬

Web video players shouldn't freeze your TV.

Tanghulu intercepts `requestFullscreen` at document start, extracts the stream URL & exact timestamp, and hands it to a native tvOS player!

Press Left/Right to scrub progress right on top of the page—or long-press Play/Pause for instant fullscreen.

---

### Tweet 4/7（4 Decoding Engines）
> **配图**：`./images/playsetting.png`

3/ **Choose Your Own Decoder Engine** ⚙️

Every site streams differently. In Settings, switch seamlessly between 4 built-in playback engines:
• System (`AVPlayerViewController`)
• `FSPlayer`
• `KSPlayer`
• `VLCPlay` (`TVVLCKit`)

Plus adjustable playback speed & live AI subtitle translation.

---

### Tweet 5/7（Local JS Scripting Ecosystem）
> **配图**：`./images/自动脚本_final.gif`

4/ **Local JavaScript Automation (Yes, on tvOS!)** 🧑‍💻

Scan a QR code to upload your own `.js` scripts via local Wi-Fi (port `9961`).

Trigger scripts automatically per domain:
• On Page Load (auto-login, cleanup, delayed fullscreen)
• On Enter/Exit Fullscreen
• Or pin scripts as **Custom Action Buttons** in the quick menu!

---

### Tweet 6/7（Disguised Clock Home & Strict Privacy）
> **配图**：`./images/home.png`

5/ **Minimalist Clock Standby & Zero Tracking** 🕰️🔒

At rest, Tanghulu displays a sleek ambient clock (5 styles: Flip, Minimalist, Cartoon, Analog, Neon) to save shared RAM/VRAM and protect living-room privacy.

Double-tap Play/Pause to reveal your browser home.
• Zero analytics/ad SDKs
• Private Mode + 30s App Lock

---

### Tweet 7/7（Companion Ecosystem & CTA）
> **配图**：`./images/custombtn.gif`

6/ **iPhone, Apple Watch & Open-Source Companion** 📱⌚️

Pair it with our open-source **Tanghulu Remote** (`HSBRemoteBrowserTV` on GitHub) for a Mac-grade multi-touch trackpad, synced video scrubbing, on-device AI translation, and Apple Watch wrist-flick navigation!

Try Tanghulu Browser free on TestFlight today 👇
🔗 https://testflight.apple.com/join/WpRhUUyp

---

## Part 2｜X (Twitter) Feature Spotlight 单推文（4 条）

### Spotlight 1｜Slider CAPTCHA Killer
> **配图**：`./images/验证码拖动效果.gif`

Ever tried solving a slider CAPTCHA with an Apple TV remote? Impossible—until now.

Tanghulu Browser's **Drag Mode** lets you long-press to grab any DOM slider and drag it smoothly across your 4K screen. Double-tap the touch surface to switch modes anytime.

Join the tvOS TestFlight: https://testflight.apple.com/join/WpRhUUyp

#AppleTV #tvOS #IndieDev

---

### Spotlight 2｜4-Engine Media Playback
> **配图**：`./images/playsetting.png`

Why settle for WebView's limited video player on Apple TV?

Tanghulu Browser lets you swap between **System, FSPlayer, KSPlayer, and VLCPlay** engines on the fly—plus instant Left/Right progress scrubbing directly on webpages.

Grab the beta: https://testflight.apple.com/join/WpRhUUyp #tvOS #HomeTheater

---

### Spotlight 3｜Per-Domain JS Injection
> **配图**：`./images/douyinsetting.png`

Power users on Apple TV: Tanghulu Browser brings **per-domain User-Agent spoofing, custom viewport resolutions, and local JS script injection** to tvOS.

Upload `.js` via QR code, bind to Page Load or Fullscreen hooks, and automate your favorite streaming sites.

TestFlight: https://testflight.apple.com/join/WpRhUUyp #WebKit #Automation

---

### Spotlight 4｜Privacy-First Ambient Clock
> **配图**：`./images/browsersetting.png`

A living room TV browser shouldn't expose your tabs to everyone walking by.

Tanghulu Browser defaults to a distraction-free ambient clock (5 themes), hides behind an optional 30-second App Lock, and contains **ZERO tracking or ad SDKs**. Everything stays local on your Apple TV.

Test it now: https://testflight.apple.com/join/WpRhUUyp #PrivacyFirst

---

## Part 3｜Facebook 推广系列（1 篇 Carousel 长贴 + 3 篇场景广告贴文）

### Post 1｜Product Panorama Carousel Post（产品全景轮播长贴）
- **Carousel 卡片配图顺序**：
  - Card 1: `./images/banner_1920x1080.png` — *Reinvent Web Browsing on Your 4K TV*
  - Card 2: `./images/验证码拖动效果.gif` — *4-Mode Remote Engine: Click, Scroll, Touch & Drag*
  - Card 3: `./images/videoplayprocess.png` — *Instant Video Hijack & 4 Playback Engines*
  - Card 4: `./images/scriptmanager.png` — *Local JS Script Manager & Per-Domain Rules*
  - Card 5: `./images/home.png` — *Ambient Clock Home & 100% Local Privacy*
- **Headline**: `Tanghulu Browser — The Ultimate Apple TV (tvOS) Web & Video Companion`
- **Primary Text**:
  Tired of struggling with half-baked TV browsers or constantly mirroring from your phone? **Tanghulu Browser** is engineered from the ground up for **Apple TV (tvOS)** so you can browse, automate, and stream comfortably from your couch.

  ✨ **What makes Tanghulu Browser different?**
  • **4-Mode Remote Control**: Switch seamlessly between Click, Scroll, Touch (`mousedown`/`mousemove` for hidden hover menus), and Drag (beat slider CAPTCHAs effortlessly!).
  • **Universal Video Controller**: Automatically intercepts fullscreen web video and hands it off to your choice of **System, FSPlayer, KSPlayer, or VLCPlay**—with exact timestamp continuity and Left/Right progress scrubbing.
  • **Custom JS Scripting**: Wirelessly upload local `.js` files over Wi-Fi via QR code to automate logins, custom fullscreen layouts, or add macro buttons to your quick menu.
  • **Living-Room Privacy**: Starts as a sleek minimalist ambient clock (5 styles), backed by Private Mode, a 30s App Lock, and **zero tracking SDKs**.
  • **Phone & Watch Synergy**: Use our companion iOS/Watch remote (`Tanghulu Remote`) for Mac-style trackpad control, wrist gestures, and on-device AI translation.

  Join thousands of Apple TV enthusiasts testing it for free on TestFlight today!
- **CTA Button**: `Download / Join TestFlight` → `https://testflight.apple.com/join/WpRhUUyp`

---

### Post 2｜Scenario Ad — For Streaming & Video Lovers（流媒体影音党场景）
- **配图**：`./images/videoplayprocess.png`（配合辅图 `./images/playsetting.png`）
- **Headline**: `Turn Any Web Video into a Native Apple TV Cinema Experience`
- **Primary Text**:
  Web video players weren't made for Siri Remote. Tiny scrub bars, frozen fullscreen buttons, and unsupported formats ruin movie night.

  With **Tanghulu Browser**, one long-press on Play/Pause extracts the video stream right from the page and launches a true native tvOS player—complete with **System, FSPlayer, KSPlayer, and VLCPlay** decoder options. Want to skip an intro right on the page? Just tap Left/Right to pull up the top OSD progress bar.

  No ads. No cloud tracking. Pure 4K living-room playback.
- **CTA**: `Try Free on TestFlight` → `https://testflight.apple.com/join/WpRhUUyp`

---

### Post 3｜Scenario Ad — For Remote Frustration & CAPTCHA Pain（交互痛点场景）
- **配图**：`./images/验证码拖动效果.gif`
- **Headline**: `Finally: A TV Browser That Actually Handles Hover Menus & Slider CAPTCHAs`
- **Primary Text**:
  Most TV browsers fail the moment a website asks you to hover a menu, interact with an `iframe`, or slide a puzzle CAPTCHA.

  **Tanghulu Browser** embeds a 4-mode interaction simulator right into your Apple TV remote. Double-tap the touch pad to jump into **Touch Mode** (true pointer events) or **Drag Mode** (long-press and slide any element across the screen). You can even connect a game controller or pair your iPhone as a multi-touch trackpad.

  Stop fighting your TV browser. Start browsing freely.
- **CTA**: `Join Beta Now` → `https://testflight.apple.com/join/WpRhUUyp`

---

### Post 4｜Scenario Ad — For Power Users & Home Automation Fans（极客自定义场景）
- **配图**：`./images/custombtn.gif`
- **Headline**: `Per-Domain User Agents & Local JavaScript Automation on Apple TV`
- **Primary Text**:
  Want iPad mini layout for Site A, Desktop mode for Site B, and automatic fullscreen scripts when a video loads?

  **Tanghulu Browser** puts desktop-grade power on tvOS:
  ✅ Scan a QR code to upload local `.js` scripts directly to your Apple TV sandbox
  ✅ Auto-trigger scripts on Page Load, Enter Fullscreen, or Exit Fullscreen
  ✅ Create custom one-click Action Macro buttons inside the 30+ item Advanced Menu
  ✅ Monitor real-time shared RAM/VRAM usage with built-in memory graphs

  Built by indie developers who respect your privacy—100% offline storage, zero third-party SDKs.
- **CTA**: `Get TestFlight Access` → `https://testflight.apple.com/join/WpRhUUyp`
