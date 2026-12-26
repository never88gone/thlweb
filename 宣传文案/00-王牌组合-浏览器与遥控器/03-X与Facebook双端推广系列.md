# 糖葫芦浏览器 × 糖葫芦遥控器 — X (Twitter) 与 Facebook 组合推广系列

> **运营导读**：面向海外 Apple TV、极客科技与 Apple 全家桶用户。重点打穿 **“A Real Browser for Apple TV + Trackpad & Edge AI Remote Companion”** 的组合心智——因为 Apple TV 官方本身没有内置 Safari，海外用户对“如何在 tvOS 上真正流畅地操作网页、输入文字、过滑块验证、看网页视频”痛点极强，且对 **“Open-source iOS/Watch remote + Local MLX AI + Zero telemetry”** 非常买账！

---

## 一、X (Twitter) 首发 Launch Thread（7 条串联长推）

### Tweet 1/7 (Hook + 双端合照)
Apple TV doesn't have Safari. And even when you get a browser on tvOS, typing URLs or dragging sliders with the Siri Remote is pure pain.

So we paired **Tanghulu Browser (tvOS)** with **Tanghulu Smart Remote (iOS + Apple Watch)** — turning your iPhone into a 5.5x trackpad & local MLX AI brain for your TV. 🧵👇

- 配图建议：`./images/remote_dual_mode_dpad.png` + `./images/browser_web.png`
- 标签：`#AppleTV #tvOS #indiedev #buildinpublic`

### Tweet 2/7 (双模通道 + 毫秒唤醒)
1/ Most third-party TV remotes break the moment you enter a web browser — or they can't control TV volume and Home/Power.

Tanghulu Smart Remote runs a **Dual-Mode Coordinator**:
- Native Apple TV channel (Companion Link + MRP + SRP-6a / ChaCha20)
- Dedicated Browser channel (`_thltv._tcp` over mDNS)
- 4-port concurrent wake-up for sleeping Apple TVs.

- 配图建议：`./images/remote_discovery.png`

### Tweet 3/7 (5.5x 无限重置触控板 + 攻克滑块验证)
2/ Try dragging a CAPTCHA slider or clicking a 10px close button on a 4K TV with a D-pad. Good luck.

With our **5.5x Ballistics Trackpad + 1000×1000 Infinite Recentering**, your thumb never hits the edge of your iPhone screen.
Combined with the browser's 4D cursor engine (Click / Scroll / Touch / Drag), you can drag sliders and pinch-zoom effortlessly. 👇

- 配图建议：`./images/browser_captcha_drag.gif` + `./images/remote_touchpad_55x.png`

### Tweet 4/7 (RTI 防抖键盘 + 盲操视频面板)
3/ Typing URLs or CJK text on TV? Our pure-Swift RTI BinaryPlist encoder filters uncommitted IME characters (`markedRange`) and falls back to direct JS injection when web inputs misbehave.

Watching web videos? The browser intercepts fullscreen into AVPlayer/FSPlayer/KSPlayer/VLC, while your iPhone becomes a blind-control video deck (10s seek, 0.5x–2.0x speed).

- 配图建议：`./images/remote_video_control.png` + `./images/browser_video_osd.png`

### Tweet 5/7 (本地 JS 注入 + 端侧 MLX AI 写脚本/OCR 翻译)
4/ Power-user magic:
- Upload local `.js` scripts via Wi-Fi (`:9961`) to Tanghulu Browser for auto-login or custom full-screen macros.
- Or trigger them straight from the iPhone shortcut bar — and use on-device **MLX-Swift LLMs** (Qwen1.5 / SmolLM / Gemma-2) + **Apple Vision OCR** for millisecond offline subtitle translation. Zero cloud uploads.

- 配图建议：`./images/browser_auto_script.gif` + `./images/remote_edge_ai_mlx.png`

### Tweet 6/7 (Apple Watch 独立端 Air Mouse)
5/ Phone charging across the room?
Raise your wrist. The companion **watchOS app** (`< 5ms` via WatchConnectivity) gives you:
- Haptic D-Pad
- Digital Crown smooth web scrolling
- 6-axis Gyro **Air Mouse**
- Wrist-flick gesture control for short videos

- 配图建议：`./images/watch_air_mouse.png` + `./images/watch_dpad.png`

### Tweet 7/7 (行动号召 CTA)
6/ Both apps are 100% ad-free & local-first (and the iOS/Watch remote `HSBRemoteBrowserTV` is open-source on GitHub!).

Try the combo on TestFlight today:
📺 Browser (tvOS): https://testflight.apple.com/join/WpRhUUyp
📱 Remote (iOS/Watch): https://testflight.apple.com/join/uZz9NZz4
💻 Remote GitHub: https://github.com/never88gone/HSBRemoteBrowserTV

- 配图建议：`./images/remote_tv_ecosystem.png`

---

## 二、X (Twitter) 单功能 Feature Spotlight 短推（3 条）

### Spotlight 1｜滑块验证码与 5.5x 触控板
> Stopping a TV browser session because of a slide-to-verify CAPTCHA? Not anymore.
> Pair Tanghulu Browser's 4D Drag Mode with our 5.5x Infinite-Recentering iPhone Trackpad — drag sliders and pinch-zoom 4K webpages like a MacBook.
> 📺 TestFlight: https://testflight.apple.com/join/WpRhUUyp
- 配图：`./images/browser_captcha_drag.gif`

### Spotlight 2｜本地 JS 脚本与快捷按钮联动
> Built a mini Tampermonkey for Apple TV — and put the trigger buttons right on your iPhone.
> Auto-run local `.js` scripts on page load (`:9961`), or fire custom macros straight from Tanghulu Smart Remote's browser deck.
- 配图：`./images/browser_custom_btn.gif` + `./images/remote_browser_control.png`

### Spotlight 3｜纯端侧 MLX AI 字幕翻译
> Watching foreign tech talks or raw videos on your Apple TV browser?
> Tanghulu Smart Remote turns your iPhone into a local edge-AI translator using Apple Vision OCR + MLX-Swift (Qwen1.5 / Gemma-2). Everything stays on your LAN.
- 配图：`./images/remote_edge_ai_translation.png`

---

## 三、Facebook 推广系列（1 篇 Carousel 全景 + 2 篇场景广告）

### FB Post 1｜Carousel 多图全景广告（4 张轮播卡）
- **Primary Text**:
  Apple TV doesn't come with a native web browser — and using a regular TV remote to type URLs, zoom into text, or control web video players is frustrating.

  Meet the ultimate living-room duo: **Tanghulu Browser (tvOS)** + **Tanghulu Smart Remote (iOS & Apple Watch)**.
  ✅ Turn your iPhone into a 5.5x Mac-like trackpad with pinch-to-zoom & slider dragging
  ✅ Type URLs and search seamlessly from your phone keyboard
  ✅ Intercept web videos into 4-engine native playback with 0.5x–2x speed control on your phone
  ✅ Translate subtitles locally with on-device Vision OCR + MLX AI (zero cloud tracking)
  ✅ Control everything from your wrist with Apple Watch Air Mouse

  No ads. No subscriptions. All data stays strictly on your local network.
- **Carousel 卡片设计**：
  1. `./images/remote_dual_mode_dpad.png` | **Headline**: Control Both Apple TV & Your Browser
  2. `./images/remote_touchpad_55x.png` | **Headline**: 5.5x Mac-Like Trackpad for 4K TV
  3. `./images/remote_video_control.png` | **Headline**: Blind-Control Web Videos & Speeds
  4. `./images/remote_edge_ai_translation.png` | **Headline**: On-Device Edge AI Translation
- **CTA Button**: `Learn More` → `https://www.thltv.com/app/thl-browser`

### FB Post 2｜场景痛点贴：家庭追剧与网课党
- **Headline**: Stop Fighting Your Siri Remote Just to Watch a Web Video on Apple TV
- **Primary Text**:
  Ever tried fast-forwarding a tiny HTML5 video progress bar on your TV screen? Or got stuck on a "slide to verify" login puzzle?
  When you pair **Tanghulu Browser** on your Apple TV with **Tanghulu Smart Remote** on your iPhone, your TV web videos automatically snap into a smooth fullscreen player (supporting AVPlayer, FSPlayer, KSPlayer & VLC) — while your phone displays a dedicated control deck with 10s skip buttons, a precision scrubber, and 0.5x–2.0x speed presets.
  Try both via TestFlight today and upgrade your living room setup in 60 seconds!
- **配图**：`./images/remote_video_control.png` + `./images/browser_video_osd.png`

### FB Post 3｜极客与隐私党贴：本地化 + Watch 联动
- **Headline**: A Disguised Flip Clock TV Browser + Open-Source iPhone & Watch Remote
- **Primary Text**:
  Love privacy? Tanghulu Browser opens as a sleek minimalist flip clock on your Apple TV — keeping your bookmarks & history hidden until you double-click Play/Pause (plus a 30-second background App Lock).
  Pair it with our open-source **Tanghulu Smart Remote** to unlock Apple Watch Digital Crown scrolling, 6-axis gyro Air Mouse navigation, and local `.js` script injection over Wi-Fi.
- **配图**：`./images/browser_home.png` + `./images/watch_air_mouse.png`
