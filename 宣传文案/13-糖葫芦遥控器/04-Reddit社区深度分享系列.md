# 13-糖葫芦遥控器 (Tanghulu Smart Remote) — Reddit 社区深度分享系列

> **Reddit 投放核心准则**：严格禁止营销硬广腔调（如“Revolutionary! Download now!”），必须站在**独立开发者/工程技术分享**的立场，坦诚交代底层协议（SRP-6a、ChaCha20-Poly1305、Companion Link、AirPlay Port 7000、ECDSA P-256、MLX-Swift）、隐私边界（100% 本地 LAN、无广告无内购无遥测）以及为何做出某些架构取舍，诚恳接受社区极客的技术交流与反馈。

---

## 一、精确匹配 Subreddit 清单

| Subreddit | 人群属性 | 适合发帖类型 | 发帖规则与注意事项 |
| :--- | :--- | :--- | :--- |
| **r/appletv** | Apple TV 重度用户与极客 | Showcase / 解决痛点经验帖 | 周末或特定时段允许自我推广（需加 `[Self-Promotion]` 或遵循版规），重点讲清 Companion 原生直连、端口敲门唤醒、防重发与 RTI 键盘 |
| **r/SwiftUI** | iOS / macOS / watchOS 原生开发者 | 技术架构分享 + 协议拆解 | 极客开发者最关心技术实现：纯 Swift `0x80 UID` BinaryPlist、Bracket-depth JSON 流解析、`1000×1000` 触控板重置、MLX-Swift 集成 |
| **r/macapps** | macOS 效率软件爱好者 | 零侵入隔空控 Mac + 桌面宿主工具分享 | **重点强调零追踪、无订阅**，以及「AirPlay 端口 7000 免装软件方案」和「高危电源操作默认锁定」的安全设计 |
| **r/AppleWatch** | Apple Watch 深度玩家 | 手表四大微操展示帖 | 重点展示 Digital Crown 滚屏与 6 轴体感飞鼠（Air Mouse），搭配 `watch_dpad.png` / `watch_air_mouse.png` |
| **r/LocalLLaMA** | 本地大模型与端侧 AI 玩家 | 端侧 MLX + Ollama TLS 同步分享 | 重点讲 iPhone 本地跑 `Qwen1.5-0.5B` / `SmolLM-135M` / `Gemma-2-2B-IT` + 桌面 Ollama 参数经 TLS 同步至手机语音执行本地工具调用 |

---

## 二、社区首发 Showcase 贴（适用于 r/appletv & r/macapps）

### 标题备选
- **r/appletv**: `I built a native SwiftUI dual-mode remote for Apple TV (Companion Link + 5.5x trackpad + Watch Air Mouse + on-device MLX translation) — 100% local, no ads/subs`
- **r/macapps**: `I built a remote that controls Mac volume/media with ZERO Mac software installed (via AirPlay port 7000), plus optional TLS host for 1Hz telemetry & 15FPS live view`

### 推荐配图
- 主图：`./images/appletv_dual_mode_dpad.png`
- 附图：`./images/hardware_telemetry_panel.png` / `./images/edge_ai_mlx_models.png`

### 正文内容（英文）
Hey everyone,

I'm an indie Apple-ecosystem developer, and I wanted to share **Tanghulu Smart Remote** — a project I originally built because I was frustrated by three specific problems in my own living room:
1. Standard Apple TV remotes (physical or software) are awful for controlling cursor-heavy TV browsers or typing non-ASCII text.
2. Shaky Wi-Fi often causes D-pad double-firing, and deep-sleeping Apple TVs sometimes ignore single-port wake packets.
3. Most "control your Mac from iPhone" apps force you to install an always-running daemon with Accessibility & Screen Recording permissions just to pause a video or change volume.

So I engineered a dual-mode native app (iOS 17+, watchOS 10+) around a clean protocol split:

### 1. Native Apple TV Control (No Shortcuts/Hacks)
- **Companion Link (TCP 49152/49153) & MRP**: Implemented SRP-6a pairing, X25519 session resumption, and ChaCha20-Poly1305 frame encryption directly in Swift.
- **Multi-port Concurrent Wake**: Fires concurrent port-knocking across `3689`, `7000`, `49152`, and `49153` alongside WoL magic packets to reliably wake sleeping Apple TVs.
- **Anti-Double-Firing & RTI IME Guard**: Added idempotent command routing to kill accidental double-taps, plus a pure Swift BinaryPlist (`0x80 UID`) RTI keyboard encoder that uses atomic `textToAssert: ""` updates and filters `markedRange` so Chinese/Japanese IME composition text doesn't leak onto the TV screen.

### 2. Zero-Install Mac Control (and Optional Desktop Host)
- **Zero-Install Mode**: Connects directly to macOS's built-in **AirPlay Receiver (port 7000)**. Zero Mac apps, zero daemons, zero Accessibility permissions required — gives you global system volume, mute, play/pause, and track skipping.
- **Optional Desktop Host**: If you actually want deep control, you can pair the desktop host via QR/6-digit PIN over **ECDSA P-256 self-signed TLS (with SHA-256 fingerprint verification)**. It gives you a 1Hz hardware telemetry dashboard (CPU/RAM/disk/net/active window), two-way clipboard sync, Keynote/PPT slide buttons, and an on-demand **15FPS/720p screen monitor** (zero screen-capture overhead when you're not on the monitor tab, plus a view-only lock to prevent misclicks). Dangerous actions like shutdown/reboot are locked by default unless explicitly toggled on the desktop.

### 3. On-Device Edge AI (MLX-Swift) & Apple Watch
- **Local AI**: Runs quantized models like `Qwen1.5-0.5B`, `SmolLM-135M`, or `Gemma-2-2B-IT` locally via MLX-Swift + Apple Vision OCR for subtitle translation — or syncs your desktop's Ollama/DeepSeek/OpenAI config over TLS so a voice avatar can execute safe Mac controls (volume, telemetry queries, app launch).
- **Apple Watch Companion**: Independent 4-tab watch app (`<5ms` WatchConnectivity sync) with tactile D-Pad, **Digital Crown** stepless scrolling, **6-axis gyro/accelerometer Air Mouse**, and standalone media/volume controls.

### Privacy & Business Model
- **100% local LAN communication** (Bonjour/mDNS & AWDL via `Network.framework`). Nothing hits an external server.
- **No ads, no IAPs, no subscriptions, no analytics/telemetry.**

I'm currently wrapping up App Store review pipelines (`[App Store ID TBD]`) and opening TestFlight access via our site (`app_id=thl-remote`) / repo: https://github.com/never88gone/HSBRemoteBrowserTV

Would genuinely love feedback from r/appletv and r/macapps folks — especially around edge cases with multi-Apple TV households or macOS AirPlay Receiver quirks!

---

## 三、技术深潜讨论贴（适用于 r/SwiftUI & r/LocalLLaMA）

### 标题备选
- **r/SwiftUI**: `Lessons learned writing a pure Swift Companion Link + BinaryPlist RTI encoder + 1000x1000 infinite-recentering trackpad`
- **r/LocalLLaMA**: `Running MLX-Swift (Qwen1.5/SmolLM/Gemma2) on iPhone + syncing desktop Ollama config over TLS to voice-control a Mac`

### 推荐配图
- `./images/edge_ai_mlx_models.png`、`./images/touchpad_55x_keyboard.png`

### 正文内容（英文）
Sharing a few architectural notes from building **Tanghulu Smart Remote** (`DualModeRemoteCoordinator`), in case anyone here is working on local network protocols, custom SwiftUI touchpads, or on-device MLX tool-calling:

1. **Bracket-Depth JSON Stream Parser (`HSBJSONMessageParser`)**:
   When streaming high-frequency cursor pan events (`5.5x` ballistic multiplier) over TCP/AWDL to a TV browser, naive newline splitting broke whenever payloads spanned packets or contained escaped characters. Writing a lightweight bracket-depth state machine that respects string quotes and immediately discards malformed leading garbage bytes completely eliminated socket deadlocks.

2. **`1000×1000` Virtual Space Infinite Recentering + 8-Step Quad Ease-Out**:
   Controlling a 4K TV cursor from a small iPhone screen hits physical edges constantly. Mapping touches into a `1000×1000` virtual coordinate space that transparently emits *release → center-warp → re-press* on boundary contact lets you pan infinitely in one direction without lifting your thumb. On finger-up, an 8-step quadratic ease-out curve runs at 60fps for smooth inertia.

3. **Pure Swift RTI `0x80 UID` BinaryPlist & IME Filtering**:
   Apple's RemoteTextInput (`_tiC`) expects `0x80` UID types inside BinaryPlist payloads that `PropertyListSerialization` doesn't trivially construct for custom keyed archives. Building a minimal Swift encoder + filtering out `UITextInput.markedTextRange` before dispatching kept Chinese/multi-byte input completely flicker-free.

4. **Hybrid Edge AI (`MLX-Swift` + Desktop Ollama Sync)**:
   Rather than forcing users to download 1GB+ models onto an iPhone just to parse simple intent commands, we split inference into three tiers:
   - Built-in lightweight intent engine + Apple Translation API (0 extra download)
   - On-device MLX models (`Qwen1.5-0.5B`, `SmolLM-135M`, `Gemma-2-2B-IT`) for fully offline translation & JS generation
   - Optional **TLS-synced desktop LLM config** (Ollama/DeepSeek/OpenAI/Qwen) — you configure your endpoint once on Mac, and the paired iPhone executes voice commands against local telemetry/media endpoints without typing API keys on mobile.

Repo / docs: https://github.com/never88gone/HSBRemoteBrowserTV — happy to answer questions about Apple's Companion protocol, `Network.framework` AWDL discovery, or MLX-Swift memory footprint!

---

## 四、Reddit 发帖避坑与高频回复话术库

### 4.1 避坑清单
1. **不要隐藏身份**：明确说明自己是作者（*I built this*），不要假装路人推荐；
2. **明确标注测试/开源/免费状态**：Reddit 用户对“假装免费实则付费墙”极度敏感，一定要写清目前无广告、无内购、无订阅；
3. **直面技术细节质疑**：若被问到“如何唤醒睡眠 Apple TV”或“如何免装软件控 Mac”，直接贴出端口列表（3689/7000/49152/49153）与 AirPlay Receiver 机制。

### 4.2 高频评论回复话术（英文）
- **Q1: Does controlling Mac via AirPlay really require zero permissions? What are the limitations?**
  > *Reply*: Yes, for the zero-install mode, it connects directly to macOS's native AirPlay Receiver on TCP port 7000, so you don't install any helper app or grant Accessibility/Screen Recording. The trade-off is scope: zero-install covers global system volume, mute, play/pause, skip forward/back, and track switching. If you want cursor trackpad, 1Hz CPU/RAM telemetry, clipboard sync, or the 15FPS screen preview, that's where the optional TLS-encrypted Desktop Host comes in.

- **Q2: Is it open source or proprietary? How do I try it?**
  > *Reply*: The app itself is proprietary (the repo hosts project docs, architecture notes, and Fastlane/test setups), and we're sharing TestFlight builds via our site (`app_id=thl-remote`) while finalizing the App Store release. No ads, no subscriptions, and zero external telemetry!

- **Q3: How much RAM does MLX-Swift use on an iPhone?**
  > *Reply*: `SmolLM-135M` is super light for quick tests, and `Qwen1.5-0.5B` runs comfortably on modern iPhones (iPhone 13/14/15/16 series). If you're on an older/lower-RAM device or don't want local weights taking up storage, you can toggle on iOS's built-in Apple Translation framework or offload inference to your local Mac's Ollama via the encrypted desktop sync.
