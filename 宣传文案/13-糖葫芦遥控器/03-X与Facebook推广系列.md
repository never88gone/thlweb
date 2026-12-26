# 13-糖葫芦遥控器 (Tanghulu Smart Remote) — X (Twitter) 与 Facebook 推广系列

> **运营中文导读**：本文件包含面向海外苹果生态用户、极客及效率人群的英文社媒矩阵文案。
> - **X (Twitter)**：1 组 7 条高信息密度 Launch Thread + 4 条单点功能 Feature Spotlight 短推；
> - **Facebook**：1 篇全景 Carousel 轮播长贴 + 3 篇场景化精准广告贴文（含 Headline、Primary Text、配图与 CTA）。
> - **链接说明**：统一引导至官网产品页 / TestFlight 内测申请（`app_id=thl-remote`）或 GitHub 主页 `https://github.com/never88gone/HSBRemoteBrowserTV`，App Store 正式 ID 待上线后替换。

---

## 一、X (Twitter) 推广系列

### 1.1 首发 Launch Thread（7 条推文串联）

#### Tweet 1 / 7 (Hook & Overview)
> **配图**：`./images/appletv_dual_mode_dpad.png`

I got tired of losing my Apple TV remote, fighting laggy D-pads, and installing sketchy background agents just to control my Mac from the couch.

So I built **Tanghulu Smart Remote** — a native Swift/SwiftUI dual-mode remote, 5.5x trackpad, Mac telemetry hub, Apple Watch air mouse & on-device MLX AI assistant.

Here's what it actually does under the hood 🧵👇 #buildinpublic #AppleTV #SwiftUI

---

#### Tweet 2 / 7 (Native Apple TV Companion + Anti-Double-Firing)
> **配图**：`./images/remote_discovery.png`

1/ Native Apple TV Control — no shortcuts, no hacks.

Built directly on Apple's **Companion Link (TCP 49152/49153) & MRP**:
- SRP-6a pairing + X25519 + ChaCha20-Poly1305 encryption
- Concurrent port-knocking (3689, 7000, 49152, 49153) to wake deep-sleeping Apple TVs
- **Anti-double-firing** idempotency so a Wi-Fi hiccup never skips two menu items
- Pure Swift BinaryPlist RTI keyboard (zero pinyin/IME ghost text!)

---

#### Tweet 3 / 7 (5.5x Trackpad & Infinite Recentering)
> **配图**：`./images/touchpad_55x_keyboard.png`

2/ A 5.5x ballistic trackpad made for 4K TV screens.

Ever run out of phone screen while dragging a cursor across a 65" TV?
We built a **1000×1000 virtual recentering algorithm** + 8-step **Quad Ease-Out** 60fps inertia.

Slow drags = pixel-accurate clicks. Fast flicks = effortless cross-screen sweeps. Plus 1–4 finger gestures & pinch-to-zoom.

---

#### Tweet 4 / 7 (Zero-Install macOS AirPlay Control & 1Hz/15FPS Host)
> **配图**：`./images/hardware_telemetry_panel.png`

3/ Control your Mac TWO ways:

- **Zero-Install Mode**: Uses macOS's built-in AirPlay Receiver (port 7000). **0 Mac apps installed, 0 background daemons, 0 Accessibility permissions** — just instant global volume, mute, and media playback.
- **Desktop Host Mode** (ECDSA P-256 TLS): 1Hz CPU/RAM/disk/network telemetry, bidirectional clipboard, Keynote/PPT slides & on-demand **15FPS/720p live screen monitor** with accidental-touch shield!

---

#### Tweet 5 / 7 (On-Device MLX AI & Voice Avatar)
> **配图**：`./images/ai_digital_human_voice.png`

4/ Edge AI that actually stays private — and runs commands.

Run **Qwen1.5-0.5B, SmolLM-135M, or Gemma-2-2B-IT** 100% offline via **MLX-Swift** + Apple Vision OCR for millisecond subtitle translation.

Or sync your desktop's Ollama / DeepSeek / OpenAI / Qwen config over TLS to talk to **"Xiaohulu"**, a real-time voice avatar that adjusts Mac volume or reads live CPU/RAM stats with tap-to-interrupt.

---

#### Tweet 6 / 7 (Apple Watch 4-Way Micro-Controls)
> **配图**：`./images/watch_hardware_hub.png`

5/ Your Apple Watch becomes a standalone TV & Mac controller (<5ms WatchConnectivity sync):

- Tactile D-Pad with color-coded quick actions
- **Digital Crown** stepless web/list scrolling
- **6-axis Air Mouse** (gyro + accelerometer motion gestures)
- Independent media & volume control

No need to even pick up your phone.

---

#### Tweet 7 / 7 (Ecosystem Hub, Privacy & CTA)
> **配图**：`./images/tv_ecosystem_apps.png`

6/ 100% local LAN communication. Zero ads, zero subscriptions, zero cloud telemetry. Dangerous Mac power actions stay locked unless explicitly authorized on desktop.

Join the TestFlight / follow updates:
🌐 Official Website (`/app/thl-remote` -> TestFlight `app_id=thl-remote`)
💻 Project Hub: https://github.com/never88gone/HSBRemoteBrowserTV
📱 App Store: `[待替换为正式 App Store ID]`

RT if your Apple TV remote is currently lost in the couch 😅

---

### 1.2 单功能 Feature Spotlight 短推（4 条）

#### Spotlight 1: Zero-Install macOS Media Control
> **配图**：`./images/desktop_ppt_media_remote.png`

Hate installing background daemons on your Mac just to pause a movie or adjust volume from bed?

Tanghulu Smart Remote talks directly to macOS's native **AirPlay Receiver (port 7000)**.
✅ 0 Mac software installed
✅ 0 Accessibility permissions
✅ Native hardware volume, mute, skip & media controls

Clean engineering > bloatware. #macOS #indiedev #SwiftUI

---

#### Spotlight 2: On-Device MLX + Subtitle OCR Translation
> **配图**：`./images/edge_ai_mlx_models.png`

Watching foreign videos on your TV shouldn't require copying subtitles into a cloud translator.

With **MLX-Swift + Apple Vision**, Tanghulu Smart Remote runs **Qwen1.5-0.5B / SmolLM-135M / Gemma-2-2B-IT** right on your iPhone — translating big-screen text offline in milliseconds, or generating ad-block JS scripts for TV browsers.

100% on-device. Zero data leaves your home Wi-Fi. #EdgeAI #MLX #AppleSilicon

---

#### Spotlight 3: 15FPS On-Demand Screen Monitor & 1Hz Telemetry
> **配图**：`./images/desktop_live_monitor_15fps.png`

Left a build or LLM training running on your Mac?

Check **1Hz CPU, RAM, disk, and network speed** from anywhere in your house — or toggle an **on-demand 15FPS/720p live screen stream** (0 capture overhead when closed) with a View-Only safety shield so you never misclick your IDE.

Built with ECDSA P-256 self-signed TLS & SHA-256 fingerprint pinning. #devtools #macOS

---

#### Spotlight 4: Apple Watch Air Mouse & Digital Crown
> **配图**：`./images/watch_air_mouse.png`

Turn your Apple Watch's Digital Crown into a precision scroll wheel for your TV browser — and its 6-axis gyro into a living-room **Air Mouse**.

Under 5ms sync via WatchConnectivity. Honestly feels like magic on the couch. ⌚📺 #AppleWatch #watchOS #AppleTV

---

## 二、Facebook 推广系列

### 2.1 产品全景 Carousel 长贴（5 张轮播卡片）

- **Primary Text**:
  Tired of juggling 4 different remotes, typing letter-by-letter on your Apple TV, or walking back to your Mac just to adjust the volume?

  Meet **Tanghulu Smart Remote** — an all-in-one native iOS & Apple Watch control hub built for Apple TV, Mac, and living-room big screens.

  ✨ **What makes it different:**
  1. **Native Apple TV Dual-Mode Control**: Encrypted Companion Link + multi-port wake-on-LAN, anti-double-firing D-pad, and instant iPhone keyboard sync (even handles Chinese IME cleanly!).
  2. **5.5x Ballistic Trackpad**: Glide a cursor across a 4K TV as smoothly as on a MacBook, with infinite recentering and 60fps inertial scrolling.
  3. **Zero-Install Mac Control & Live Telemetry**: Adjust Mac volume/playback via built-in AirPlay without installing anything — or pair the Desktop Host for 1Hz CPU/RAM stats, 15FPS screen monitoring, and Keynote/PPT slide control.
  4. **Private On-Device AI & Voice Control**: Run Qwen/Gemma/SmolLM locally via MLX for instant subtitle translation, or speak naturally to the "Xiaohulu" voice avatar to control your computer.
  5. **Apple Watch 4-Way Micro-Control**: D-pad, Digital Crown scrolling, and 6-axis gyro Air Mouse right on your wrist.

  🔒 **100% Local Network. Zero Ads. Zero Subscriptions.**

  👉 Apply for TestFlight on our official website (`app_id=thl-remote`) or explore the technical details on GitHub: https://github.com/never88gone/HSBRemoteBrowserTV
  *(App Store link: `[待替换为正式 App Store ID]`)*

- **Carousel 卡片设置**：
  - **Card 1** (`./images/appletv_dual_mode_dpad.png`) | **Headline**: `One Native Remote for Apple TV & Big Screens` | **Desc**: `Encrypted Companion control, port-knock wake & zero double-clicks.`
  - **Card 2** (`./images/touchpad_55x_keyboard.png`) | **Headline**: `5.5x Ballistic Trackpad + Real-Time Keyboard` | **Desc**: `1000×1000 infinite recentering & 60fps inertial scrolling.`
  - **Card 3** (`./images/hardware_telemetry_panel.png`) | **Headline**: `1Hz Mac Telemetry & 15FPS Screen Monitor` | **Desc**: `Monitor CPU/RAM, sync clipboards & control Keynote slides.`
  - **Card 4** (`./images/ai_digital_human_voice.png`) | **Headline**: `Private Edge AI & Voice Computer Control` | **Desc**: `On-device MLX models + real-time voice avatar assistant.`
  - **Card 5** (`./images/watch_hardware_hub.png`) | **Headline**: `Apple Watch Crown Scroll & 6-Axis Air Mouse` | **Desc**: `Control your living room from your wrist in under 5ms.`
- **CTA Button**: `Learn More` / `Sign Up` (TestFlight)

---

### 2.2 场景化功能广告贴文（3 篇）

#### Ad 1：Apple TV 重度用户痛点篇（D-Pad + 触控板 + 键盘）
- **配图**：`./images/touchpad_55x_keyboard.png`
- **Headline**: `Stop Typing One Letter at a Time on Your Apple TV`
- **Primary Text**:
  Searching on Apple TV with a physical D-pad is painful. And standard remote apps completely fall apart inside TV web browsers.

  **Tanghulu Smart Remote** combines Apple's native encrypted Companion protocol with a **5.5x ballistic trackpad** and atomic real-time keyboard sync.
  - Wake sleeping Apple TVs instantly with multi-port knocking
  - Glide effortlessly across 4K screens with 1–4 finger gestures
  - Eliminate accidental double-presses over shaky Wi-Fi

  No ads, no subscriptions — just native SwiftUI speed. Join the TestFlight via our website (`app_id=thl-remote`).
- **CTA**：`Learn More`

---

#### Ad 2：Mac 办公/极客场景篇（0 安装隔空控制 + 遥测监控）
- **配图**：`./images/desktop_live_monitor_15fps.png`
- **Headline**: `Monitor Your Mac & Control Slides from Your iPhone`
- **Primary Text**:
  Need to check a long compile, adjust Mac volume from the couch, or run a Keynote presentation without carrying a separate clicker?

  **Tanghulu Smart Remote** gives you two clean options:
  🔹 **Zero-Install Mode**: Uses macOS AirPlay Receiver — zero Mac apps or background permissions required.
  🔹 **Desktop Host Mode**: Encrypted TLS pairing for **1Hz CPU/RAM/network telemetry**, **on-demand 15FPS screen preview** (with view-only protection), two-way clipboard sync, and dedicated PPT/Keynote slide controls.

  Your data never leaves your local Wi-Fi. Explore now on GitHub (`HSBRemoteBrowserTV`) or apply for TestFlight!
- **CTA**：`Get Access`

---

#### Ad 3：Apple Watch + AI 语音控制未来感篇
- **配图**：`./images/ai_digital_human_voice.png`
- **Headline**: `Talk to Your Mac. Wave Your Watch. Control Everything.`
- **Primary Text**:
  What if your iPhone ran private AI locally via **Apple MLX**, and your Apple Watch acted as a **6-axis Air Mouse** for your TV?

  With **Tanghulu Smart Remote**, you can:
  🎙️ Ask the "Xiaohulu" voice avatar to lower your Mac's volume or report live CPU/RAM usage
  🌐 Translate big-screen video subtitles offline using on-device Vision OCR + Qwen/Gemma models
  ⌚ Scroll long pages on your TV simply by turning your Apple Watch's Digital Crown

  Built for Apple ecosystem power users. 100% local, zero tracking. Apply for TestFlight today!
- **CTA**：`Sign Up`
