# 14-糖葫芦时钟 (THL Clock) — Reddit 社区深度分享系列

> **Reddit 投放核心准则**：绝不发干巴巴的硬广！重点向 `r/appletv`、`r/tvOS`、`r/OLED`、`r/pomodoro`、`r/SwiftUI` 的玩家坦诚分享“我为什么给 Apple TV 做了一个本地零联网、带原生画中画悬浮窗和 OLED 防烧屏的大屏时钟”，并提供真实 TestFlight 链接 `https://testflight.apple.com/join/4VgyBs2n`。

---

## 一、精确匹配 Subreddit 清单

| Subreddit | 人群属性 | 适合发帖类型 | 切入重点与版规提醒 |
| :--- | :--- | :--- | :--- |
| **r/appletv** | Apple TV 客厅用户 | TestFlight Showcase / 实用工具分享 | 直击 Apple TV 主屏幕没时钟、原生屏保不显示实时时间与白噪音切后台中断的痛点；附带 TestFlight 免费入口 |
| **r/SwiftUI** | Apple 生态原生开发者 | 技术实现分享（tvOS PiP + Focus Engine） | 重点拆解 tvOS `AVPictureInPictureController` + `AVPlayerLooper` 悬浮时钟实现、以及 `TabView` 下方隐形 `dockRouter` 解决焦点穿透的技巧 |
| **r/OLED_Gaming** / **r/OLED** | OLED 电视/显示器玩家 | 纯黑艺术屏保 + 防烧屏讨论 | 展示 `Solar System`、`Minimal Ring` 纯黑对比度，坦诚说明静态/秒跳分离渲染与微像素周期位移机制 |
| **r/pomodoro** | 专注与时间管理人群 | 远离手机的大屏工作流分享 | 分享“把番茄钟放到客厅/书房大电视 + 自动联动雨声白噪音 + 后台保活”戒掉手机分心的经验 |

---

## 二、社区首发 Showcase 贴（适用于 r/appletv）

### 标题
`I built a free TestFlight app for Apple TV: 16 aesthetic clocks, background rain/fireplace audio, Pomodoro, Geek hardware monitor & a native PiP clock that stays on the tvOS Home Screen`

### 推荐配图
- 主图：`./images/promo_03_pip_floating_clock.png`
- 附图：`./images/promo_01_aesthetic_clocks.png`、`./images/promo_05_geek_hardware_monitor.png`

### 正文内容（英文）
Hey r/appletv,

I wanted to share a native tvOS app I've been building called **THL Clock (THLDYTV)** — currently open on public **TestFlight**: https://testflight.apple.com/join/4VgyBs2n

I originally made this for my own living room because of three tiny annoyances with Apple TV:
1. There's no persistent clock when you're sitting on the tvOS Home Screen.
2. Leaving a gorgeous full-screen clock on an OLED TV makes you paranoid about burn-in, and I wanted something nicer than a static white clock.
3. If you play ambient rain/fireplace audio on TV and hit the Home button, the sound cuts off immediately.

### What's inside (100% SwiftUI + Combine, zero network calls):
- **16 Built-in Watch Faces**: Flip Clock, Solar System (Kepler-style orbits on pure black), Bauhaus Analog, Cyber Neon, Dot Matrix, Retro LCD, Dynamic Gradient, Minimal Ring, Word Matrix, Binary, Hex Color, Typography, Wave, Glitch, Minimal Digital, and Geek Console. Swipe horizontally with Siri Remote to switch.
- **Native Picture-in-Picture Floating Clock**: Uses `AVPictureInPictureController` so you can toggle PiP, press Home on your Siri Remote, and keep a compact floating clock (plus your active Pomodoro countdown!) pinned in the corner of the tvOS Home Screen or over other apps.
- **Background Ambient Soundscapes**: Gentle Rain, Campfire Hearth, Ocean Waves, and Zen Pendulum. Uses `AVAudioSession (.playback, options: [.mixWithOthers])` + `MPNowPlayingInfoCenter` — so it keeps playing even when you return to the Home Screen, supports 15/30/45/60m sleep timers, and responds to Siri Remote Play/Pause.
- **Big-Screen Pomodoro Flow**: 25m Focus / 5m Break loop with a high-contrast progress ring. Starting a Focus session automatically turns on Gentle Rain if no soundscape is currently playing.
- **Geek Hardware Console**: Calls local Mach kernel APIs (`host_statistics` / `host_statistics64`) to show live Apple TV CPU %, memory usage, disk space, network ↓/↑ KB/s, and system uptime.
- **OLED Burn-in Mitigation**: Micro-pixel periodic shifting + decoupled static background / 1-second tick layers to keep GPU load and thermals minimal.

### Privacy & Cost
- **Completely offline**: Zero external servers, zero analytics, zero ads, no account login required.
- Free to join on **TestFlight** (tvOS 15.0+): https://testflight.apple.com/join/4VgyBs2n *(App Store release ID pending)*

Would love to hear which watch faces you like best or any tvOS Siri Remote focus quirks you run into!

---

## 三、技术深潜讨论贴（适用于 r/SwiftUI）

### 标题
`How I implemented a tvOS Home Screen Floating PiP Clock, Focus Engine Dock Router, and 1Hz Mach Hardware Telemetry in SwiftUI`

### 推荐配图
- `./images/promo_03_pip_floating_clock.png`、`./images/clock_geek_dashboard.png`

### 正文内容（英文）
Hey fellow SwiftUI/tvOS devs! Wanted to share three tvOS-specific engineering patterns we used in **THL Clock (`THLClockFramework`)** that solved frustrating platform edge cases:

1. **Keeping a Clock Floating Over the tvOS Home Screen via `AVPictureInPictureController`**:
   Since tvOS doesn't allow arbitrary system overlays outside your app, `ClockPiPManager` prepares a lightweight muted local loop asset (`AVQueuePlayer` + `AVPlayerLooper`) attached to a 1x1 `0.01`-opacity host view, and feeds live clock/Pomodoro state into the PiP presentation. When the user hits Home, `AVPictureInPictureController` cleanly promotes it to a persistent corner window across the tvOS Home Screen and other apps.

2. **Fixing Siri Remote `TabView` Down-Swipe Focus Routing (`dockRouter`)**:
   On tvOS, swiping down from a top `TabView` tab bar into a floating bottom Dock often gets swallowed or jumps unpredictably if the center clock canvas has no focusable elements. We placed an invisible 8pt-tall `.focusable(true)` catch bar (`dockRouter`) right above `ClockDockControlView` that immediately forwards focus via `@FocusState` to `.dock` whenever triggered.

3. **Real-Time Apple TV Telemetry Without Private APIs**:
   `SystemMonitorEngine` samples `HOST_CPU_LOAD_INFO` (`host_statistics`), `HOST_VM_INFO64` (`host_statistics64`), `ProcessInfo.processInfo.systemUptime`, and `volumeAvailableCapacityKey` at 1Hz, giving users an authentic live hardware console while keeping the app 100% App Store compliant.

Public TestFlight if you want to poke at the UX on a real Apple TV: https://testflight.apple.com/join/4VgyBs2n — happy to share code snippets or discuss tvOS Focus Engine quirks!

---

## 四、Reddit 发帖避坑与高频回复话术

### 4.1 避坑指南
1. **关于 OLED 防烧屏**：千万不要夸大成“100% 绝对永不烧屏”，要客观表述为 *burn-in mitigation via micro-pixel shifting and true-black OLED backgrounds*（通过微像素位移与纯黑背景降低烧屏风险），极客最认可诚实的工程表述。
2. **关于画中画（PiP）**：坦诚说明这是通过系统合规的 `AVPictureInPictureController` 实现，因此**完全符合 App Store 审核规范**，且如果此时在别的 App 里播放全屏视频，系统级 PiP 行为遵循 tvOS 原生优先级。

### 4.2 高频回复话术（英文）
- **Q1: Does the PiP clock stay visible while watching Netflix/YouTube, or does video playback replace PiP?**
  > *Reply*: It uses Apple's official `AVPictureInPictureController`, so it stays pinned cleanly on the tvOS Home Screen and inside non-video apps (Settings, Photos, Music, App Store, etc.). If another app starts its own system video player or PiP session, tvOS handles the single PiP slot according to standard system rules.

- **Q2: Can I customize Pomodoro duration (e.g., 50/10 instead of 25/5)?**
  > *Reply*: Right now `ClockPomodoroManager` defaults to the classic 25-minute Focus / 5-minute Break cadence, and we're tracking custom interval presets as a top community request for an upcoming build!

- **Q3: Does it collect any telemetry from the Geek Console?**
  > *Reply*: Zero! The app has no external server communication at all — everything stays strictly on your Apple TV.
