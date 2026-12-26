# 14-糖葫芦时钟 (THL Clock) — X (Twitter) 与 Facebook 推广系列

> **运营中文导读**：本文件面向海外 Apple TV 用户、家居桌搭爱好者、Pomodoro 效率人群与极客群体。
> - **真实链接**：TestFlight 公测直达 `https://testflight.apple.com/join/4VgyBs2n`；App Store 正式 ID 待上架后补充 (`[待替换为正式 App Store ID]`)。
> - **内容结构**：X (Twitter) 1 组 6 条 Launch Thread + 4 条单功能 Feature Spotlight；Facebook 1 篇全景 Carousel 长贴 + 3 篇场景化广告贴文。

---

## 一、X (Twitter) 推广系列

### 1.1 首发 Launch Thread（6 条推文串联）

#### Tweet 1 / 6 (Hook & Vision)
> **配图**：`./images/promo_01_aesthetic_clocks.png`

Your 65" OLED TV spends 90% of the day as a giant black rectangle.

So I built **THL Clock (THLDYTV)** for Apple TV — turning your living-room screen into:
🕰️ 16 handcrafted SwiftUI clock faces
🌧️ Background ambient soundscapes
🍅 Big-screen Pomodoro flow
🖼️ Native PiP floating clock over the tvOS Home Screen
📊 Live geek hardware telemetry

Try the public TestFlight 👇🧵 #AppleTV #tvOS #SwiftUI #buildinpublic

---

#### Tweet 2 / 6 (16 Aesthetic Clock Faces + OLED Protection)
> **配图**：`./images/clock_solar_system.png`

1/ 16 distinct themes tuned for living rooms & desks — swipe smoothly with Siri Remote:

- Flip Clock, Classic Analog, Retro LCD, Minimal Ring
- Solar System (live planetary orbits on true OLED black)
- Cyber Neon, Dot Matrix, Dynamic Gradient, Word Matrix, Binary & Hex Color

Plus **micro-pixel shifting** & decoupled static/1s redraws to prevent OLED burn-in and keep thermals whisper-quiet.

---

#### Tweet 3 / 6 (Native Picture-in-Picture Floating Clock!)
> **配图**：`./images/promo_03_pip_floating_clock.png`

2/ Ever wish Apple TV showed the time *on* the Home Screen or inside other apps?

THL Clock uses Apple's native **`AVPictureInPictureController`** so you can pin a compact floating clock — complete with live **Pomodoro countdown** — in the corner of your TV while browsing the tvOS Home Screen or switching apps!

---

#### Tweet 4 / 6 (Background Ambient Soundscapes + Now Playing)
> **配图**：`./images/promo_02_ambient_focus_audio.png`

3/ Built-in Ambient Focus Soundscapes:
- Gentle Rain 🌧️
- Campfire Hearth 🔥
- Ocean Waves 🌊
- Zen Pendulum 🕰️

Configured with `AVAudioSession (.playback, .mixWithOthers)` + `MPNowPlayingInfoCenter`: press Home on Siri Remote and the audio keeps playing seamlessly in the background — with 15/30/45/60m sleep timers and play/pause right from your remote.

---

#### Tweet 5 / 6 (Big-Screen Pomodoro + Geek Hardware Console)
> **配图**：`./images/promo_05_geek_hardware_monitor.png`

4/ Two more power features built for focus & curiosity:

🍅 **Big-Screen Pomodoro**: 25m focus / 5m break ring that automatically starts Gentle Rain if no sound is playing — no phone distractions!
📊 **Geek Console**: Real-time 1Hz Mach kernel telemetry for Apple TV CPU %, memory usage, disk space, live network ↑↓ KB/s & system uptime.

---

#### Tweet 6 / 6 (Privacy & TestFlight CTA)
> **配图**：`./images/promo_04_pomodoro_focus_flow.png`

5/ 100% offline & private. Zero external servers, zero analytics, zero tracking.

Grab it right now on Apple TV via public **TestFlight**:
🔗 https://testflight.apple.com/join/4VgyBs2n
📱 App Store: `[待替换为正式 App Store ID]`

Which clock face would you keep on your living-room TV? Let me know!

---

### 1.2 单功能 Feature Spotlight 短推（4 条）

#### Spotlight 1: Native PiP Clock on tvOS Home Screen
> **配图**：`./images/promo_03_pip_floating_clock.png`

Annoyed that Apple TV doesn't have a persistent clock on the Home Screen?

In **THL Clock**, hit "Start PiP" and press Home. Your current time + active Pomodoro timer stays pinned cleanly via Apple's native `AVPictureInPictureController`.

Try it free on TestFlight: https://testflight.apple.com/join/4VgyBs2n #AppleTV #tvOS #indiedev

---

#### Spotlight 2: Geek Console for Apple TV
> **配图**：`./images/clock_geek_dashboard.png`

Ever wanted to see your Apple TV's real-time CPU %, RAM usage, disk capacity, live network throughput (KB/s), and system uptime on your 4K TV?

Meet the **Geek Console** watch face inside THL Clock — powered by local Mach `host_statistics` with zero external calls.

TestFlight: https://testflight.apple.com/join/4VgyBs2n #AppleTV #SysMonitor

---

#### Spotlight 3: Big-Screen Pomodoro That Auto-Plays Rain
> **配图**：`./images/promo_04_pomodoro_focus_flow.png`

Stop picking up your phone to check your Pomodoro timer (and accidentally scrolling for 20 minutes).

Put a 25-minute Focus Flow ring on your TV with **THL Clock**. Hit Start and it even auto-plays Gentle Rain soundscape if nothing is playing.

Public TestFlight: https://testflight.apple.com/join/4VgyBs2n #Pomodoro #DeepWork

---

#### Spotlight 4: Background Soundscapes That Survive the Home Button
> **配图**：`./images/promo_02_ambient_focus_audio.png`

Rain, Campfire, Ocean Waves, or Zen Pendulum — with **15/30/45/60m sleep timers**, **Now Playing** remote controls, and true **background audio playback** when you leave the app on Apple TV.

TestFlight: https://testflight.apple.com/join/4VgyBs2n #WhiteNoise #tvOS

---

## 二、Facebook 推广系列

### 2.1 产品全景 Carousel 长贴（5 张轮播卡片）

- **Primary Text**:
  Turn your Apple TV into a stunning living-room timepiece, ambient sound studio, and distraction-free Pomodoro workstation!

  **THL Clock (THLDYTV)** is built natively in SwiftUI for tvOS 15+ and gives your big screen something genuinely useful and calming to do when you're not watching movies:

  🕰️ **16 Handcrafted Clock Faces**: Retro Flip Clock, Solar System Orbits, Bauhaus Analog, Cyber Neon, Dot Matrix, Retro LCD, Dynamic Gradient, Word Matrix & more — protected by OLED pixel-shifting!
  🌧️ **Background Ambient Soundscapes**: Gentle Rain, Campfire Hearth, Ocean Waves & Zen Pendulum with sleep timers (15–60 min) and true background playback even on the tvOS Home Screen.
  🖼️ **Native PiP Floating Clock**: Pin a compact clock & Pomodoro countdown window right over your Apple TV Home Screen and other apps.
  🍅 **Big-Screen Pomodoro Focus**: 25m focus / 5m break cycles with auto-linked rain audio to help you lock into flow without touching your phone.
  📊 **Geek Hardware Console**: Monitor your Apple TV's live CPU, RAM, storage, network speed & uptime at a glance.

  🔒 100% offline. Zero ads. Zero data collection.

  👉 Join the free public TestFlight today: https://testflight.apple.com/join/4VgyBs2n
  *(App Store link: `[待替换为正式 App Store ID]`)*

- **Carousel 卡片设置**：
  - **Card 1** (`./images/promo_01_aesthetic_clocks.png`) | **Headline**: `16 Artistic Clock Faces for Apple TV` | **Desc**: `Flip Clock, Solar Orbit, Neon, Analog & OLED burn-in protection.`
  - **Card 2** (`./images/promo_02_ambient_focus_audio.png`) | **Headline**: `4 Relaxing Soundscapes + Background Play` | **Desc**: `Rain, Campfire, Ocean & Pendulum with 15–60m sleep timers.`
  - **Card 3** (`./images/promo_03_pip_floating_clock.png`) | **Headline**: `Floating PiP Clock Over tvOS Home Screen` | **Desc**: `Keep time & Pomodoro timer visible across apps.`
  - **Card 4** (`./images/promo_04_pomodoro_focus_flow.png`) | **Headline**: `Distraction-Free Big-Screen Pomodoro` | **Desc**: `25m/5m flow cycles with auto-linked rain audio.`
  - **Card 5** (`./images/promo_05_geek_hardware_monitor.png`) | **Headline**: `Real-Time Apple TV Hardware Monitor` | **Desc**: `Live CPU, memory, disk, network KB/s & uptime.`
- **CTA Button**: `Download` / `Sign Up` (`https://testflight.apple.com/join/4VgyBs2n`)

---

### 2.2 场景化功能广告贴文（3 篇）

#### Ad 1：家居美学 + OLED 保护场景
- **配图**：`./images/clock_solar_system.png`
- **Headline**: `Turn Your Idle TV Into Living Room Art`
- **Primary Text**:
  Why leave a giant black screen sitting in your living room?

  With **THL Clock** for Apple TV, swipe through 16 gorgeous watch faces — from a classic Mechanical Flip Clock and Bauhaus Analog to Solar System Orbits on pure OLED black. Built with smart micro-pixel shifting to protect OLED panels and ultra-low power redraws.

  Try it free on Apple TV via TestFlight: https://testflight.apple.com/join/4VgyBs2n
- **CTA**：`Get Access`

---

#### Ad 2：居家办公 / 番茄工作法 + 白噪音场景
- **配图**：`./images/promo_04_pomodoro_focus_flow.png`
- **Headline**: `Stop Checking Your Phone for the Timer`
- **Primary Text**:
  Checking a Pomodoro timer on your phone usually ends in 15 minutes of doomscrolling.

  Put a crisp **25-minute Focus Flow** ring on your Apple TV with **THL Clock**. It even auto-plays Gentle Rain soundscapes when you start focusing — and stays floating in a PiP corner window if you switch apps!

  Join the free TestFlight: https://testflight.apple.com/join/4VgyBs2n
- **CTA**：`Try Now`

---

#### Ad 3：Apple TV 极客 + 画中画悬浮功能场景
- **配图**：`./images/promo_03_pip_floating_clock.png`
- **Headline**: `Finally: A Persistent PiP Clock on Apple TV`
- **Primary Text**:
  Ever wanted to see the time right on your Apple TV Home Screen — or keep an eye on your Apple TV's live CPU, RAM, and network speeds?

  **THL Clock** brings native `AVPictureInPictureController` floating clocks, background ambient audio, and a full Geek Hardware Console to tvOS 15+. 100% local, zero tracking.

  Install via TestFlight: https://testflight.apple.com/join/4VgyBs2n
- **CTA**：`Learn More`
