# 糖葫芦浏览器 × 糖葫芦遥控器 — Reddit 社区组合分享系列

> **Reddit 社区铁律**：Reddit 极客（尤其是 `r/appletv`、`r/tvos`、`r/LocalLLaMA`）非常厌恶营销话术，极其看重 **真实痛点、透明技术实现（协议/沙盒限制绕过/开源组件）、无遥测隐私承诺**。以下帖子严格以独立开发者分享真实工程作品的口吻撰写。

---

## 一、推荐投放 Subreddit 矩阵

| Subreddit | 定位与偏好 | 切入重点 |
| :--- | :--- | :--- |
| **`r/appletv`** | Apple TV 核心玩家与居家影音极客 | Apple TV 没有 Safari 的真实痛点；双模遥控解决“切应用断联”；4D 过滑块与网页视频接管 |
| **`r/tvos`** / **`r/iOSProgramming`** | 苹果生态开发者 | Objective-C/Swift 混编、Companion Link (`SRP-6a`/`ChaCha20`) + `_thltv._tcp` 双模架构、RTI BinaryPlist 输入法过滤、1000×1000 虚拟触控重置 |
| **`r/LocalLLaMA`** | 端侧离线大模型爱好者 | iPhone 运行 `MLX-Swift` (Qwen1.5-0.5B / SmolLM-135M / Gemma-2-2B) + Apple Vision OCR 为 Apple TV 浏览器提供局域网离线字幕翻译与 JS 脚本生成 |
| **`r/userscripts`** | 脚本自动化极客 | 如何在封闭的 tvOS 沙盒里通过 `:9961` Wi-Fi 上传与遥控器实时注入打造“电视版油猴” |

---

## 二、社区首发 Showcase 贴（推荐发 `r/appletv`）

### Title
> `[Showcase] Since Apple TV has no Safari, I built a tvOS web browser & paired it with an open-source iOS/Watch trackpad + local MLX AI remote (TestFlight, zero tracking)`

### Body
Hey r/appletv,

Like many of you, I’ve been frustrated by how painful it is to open a normal webpage, handle a slide-to-verify CAPTCHA, type non-English search terms, or control web HTML5 videos on Apple TV.

So I built a two-app combo to fix the living-room browsing experience from both sides:

1. **Tanghulu Browser (tvOS)**: A WebKit-based TV browser with a disguised flip-clock standby screen, a 4-mode cursor engine (Click / Scroll / Touch / Drag), a local Wi-Fi JS script injector (`:9961`), and a `VideoFullscreenInterceptor` that hands web videos off to native AVPlayer / FSPlayer / KSPlayer / VLC cores.
2. **Tanghulu Smart Remote (iOS + watchOS — Open Source)**: A dual-mode companion remote that simultaneously connects to Apple TV's native Companion Link / MRP channels *and* the browser's dedicated local TCP channel (`_thltv._tcp`).

**Why using them together changes the experience:**
- **5.5x Ballistics Trackpad with Infinite Recentering**: Uses a `1000×1000` virtual recentering space so your thumb doesn't run out of room on a 4K screen, plus 60fps Quad Ease-Out inertia and pinch-to-zoom.
- **No more CAPTCHA dead-ends**: You can drag sliders smoothly from your phone or switch the browser to Drag/Touch mode for stubborn hover menus and iframes.
- **CJK-safe Keyboard & JS fallback**: Uses a pure-Swift BinaryPlist RTI encoder that strips uncommitted IME composition characters (`markedRange`), and falls back to injecting text/URLs via JS if a web input refuses native keyboard focus.
- **Blind Video Control**: Control web video scrubbing, 10s skips, and 0.5x–2.0x speed directly on your iPhone while the video plays in fullscreen on the TV.
- **On-device AI & Watch Air Mouse**: Runs `MLX-Swift` locally on iPhone (Qwen1.5 / SmolLM / Gemma-2) + Vision OCR for offline subtitle translation, and includes a watchOS app (`< 5ms` WatchConnectivity) with Digital Crown scrolling and a 6-axis gyro Air Mouse.

**Privacy & Links:**
- Zero ads, zero subscriptions, zero analytics SDKs. Everything (bookmarks, scripts, AI inference) stays on your local network.
- Browser TestFlight (tvOS): https://testflight.apple.com/join/WpRhUUyp
- Smart Remote TestFlight (iOS/Watch): https://testflight.apple.com/join/uZz9NZz4
- Smart Remote Source Code (GitHub): https://github.com/never88gone/HSBRemoteBrowserTV

Would love to hear how it behaves on your setup or what annoying websites break on tvOS so we can test them!

- **配图建议（Gallery 顺序）**：
  1. `./images/remote_dual_mode_dpad.png`
  2. `./images/browser_captcha_drag.gif`
  3. `./images/remote_touchpad_55x.png`
  4. `./images/remote_video_control.png`
  5. `./images/remote_edge_ai_mlx.png`

---

## 三、技术深潜贴（推荐发 `r/iOSProgramming` / `r/LocalLLaMA`）

### Title
> `How I solved tvOS web browsing pain: Dual-mode Companion/TCP sockets, 1000×1000 trackpad recentering, and local MLX-Swift inference for TV captions`

### Body
I wanted to share a few interesting engineering problems we ran into while building **Tanghulu Browser (tvOS)** and **Tanghulu Smart Remote (iOS/watchOS, open-source)**:

1. **Keeping system + app controls unified (`DualModeRemoteCoordinator`)**:
   If a remote only speaks to our custom TCP port (`56789` via `_thltv._tcp`), users lose Home/Menu/Volume/Power control. If it only uses Apple's Companion Link (`49152/49153`), it can't move a custom web cursor or fire JS scripts. We merged both into a single state machine (`HSBConnectionStateMachine`) with `SRP-6a + ChaCha20-Poly1305` for Apple TV native control and a bracket-depth JSON stream parser (`HSBJSONMessageParser`) for the browser channel—plus 4-port concurrent knocking (`3689/7000/49152/49153`) to wake sleeping Apple TVs.
2. **Preventing thumb run-out on a phone trackpad (`ModernTouchpadView`)**:
   A 1:1 trackpad on a 6-inch phone feels terrible on a 4K TV. We implemented a `1000×1000` virtual coordinate boundary reset (release -> recenter -> re-press) paired with a 5.5x nonlinear curve and 8-step Quad Ease-Out inertia.
3. **Turning the iPhone into an edge-AI co-processor for tvOS (`HSBMLXLLMEngine`)**:
   Since Apple TV has tight memory constraints (and no need to duplicate heavy models), the iPhone acts as the LAN compute node running `MLX-Swift` (`Qwen1.5-0.5B`, `SmolLM-135M`, `Gemma-2-2B-IT`) + Apple Vision OCR for cached millisecond subtitle translation and generating small webpage DOM scripts that can be pushed straight to the TV browser.

Source for the iOS/watchOS side is open here if anyone wants to inspect the Companion Link / BinaryPlist / MLX integration: https://github.com/never88gone/HSBRemoteBrowserTV
Happy to answer questions about tvOS WebKit quirks (`VideoFullscreenInterceptor`) or `Network.framework` AWDL/Bonjour discovery!

- **配图建议**：`./images/remote_edge_ai_mlx.png`、`./images/remote_browser_control.png`、`./images/browser_script_manager.png`

---

## 四、发帖避坑与互动 FAQ 准备
1. **会被质疑“tvOS 明明不允许 WebKit 吧？”**
   - **真实回复口径**：`UIWebView`/`WKWebView` 在 App Store 审核上对 tvOS 有严格限制，这也是目前糖葫芦浏览器通过 **TestFlight** 提供给极客玩家体验，同时把配套遥控器 `HSBRemoteBrowserTV` 开源在 GitHub 的客观原因——坦诚说明这一点，Reddit 开发者社区反而会非常赞赏与理解。
2. **会被问“为什么要装两个 App，不能只用苹果自带遥控器吗？”**
   - **真实回复口径**：系统自带遥控器（Control Center Remote）仅支持原生焦点导航和基本文本输入，无法驱动网页内虚拟鼠标坐标、双指缩放、四指拖拽滑块、视频倍速面板、端侧 MLX AI 脚本注入，也没有 Apple Watch 陀螺仪飞鼠。
