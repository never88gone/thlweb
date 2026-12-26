# 05 - 糖葫芦享屏 (THLPlay) Reddit 社区深度分享系列

> **中文运营摘要**：Reddit 用户极度反感营销硬广，青睐**架构透明、解决真实痛点、不上传隐私、尊重开源与平台协议**的开发者真诚分享。以下精选 4 个高匹配 Subreddit，提供 ① 社区首发 Showcase 贴、② 工程架构深潜贴（适合技术向板块）以及 ③ 避坑与互动回复指南。

---

## 一、精准匹配的 Subreddit 矩阵

| Subreddit | 社区属性 | 推荐切入角度 |
| :--- | :--- | :--- |
| **r/appletv** | Apple TV 玩家与家庭影音重度用户 | 第三方无广告 DLNA + AirPlay 接收、Stats for Nerds、遥控器防误触退出、60fps 硬件渲染 |
| **r/SideProject** / **r/indiedev** | 独立开发者与产品发布社区 | 跨 iOS/tvOS/macOS/Android/HarmonyOS 打造 C/C++ + 原生 UI 投屏接收端的全过程 |
| **r/iOSProgramming** / **r/swift** | Apple 生态技术开发社区 | 为什么放弃 BSD Socket 转向 `NWListenerBridge` (`Network.framework`)，以及 `AudioQueue` 128 槽位缓冲实现细节 |
| **r/AndroidTV** / **r/hometheater** | 智能电视与跨生态家庭影院社区 | 让安卓电视/平板原生丝滑接收 iPhone/Mac 的 AirPlay 镜像与无损音频，零广告纯本地 |

---

## 二、社区首发 Showcase 贴（适用于 r/appletv、r/AndroidTV、r/SideProject）

### Title
**I built THLPlay — an ad-free, 60fps AirPlay & DLNA receiver across iOS, tvOS, macOS, Android & HarmonyOS (100% local LAN, built-in Stats for Nerds & live screen annotation)**

### Image Attachment
- 主贴附带展示图：`./images/duo_all_screens_showcase.png`（或 `./images/home_tvos.png` + `./images/duo_06_dlna_player.png`）

### Post Body
Hey everyone,

I’m an independent developer from THL Studio. Over the past year, I got frustrated with existing wireless casting/mirroring receiver apps—most of them are either bloated with startup ads, drop connections randomly on newer iOS/tvOS versions, or treat video playback like a black box with zero diagnostics.

So I built **THLPlay (糖葫芦享屏)**, a cross-platform wireless receiver designed to run cleanly on **Apple TV, iPhone, iPad, Mac, Android/Android TV, and HarmonyOS**.

**What it actually does under the hood:**
- **Dual-Protocol Engine (AirPlay + DLNA/UPnP)**: Accepts both AirPlay screen mirroring / RAOP audio and DLNA media casting. If a DLNA video is pushed while you're screen mirroring, the dispatcher pauses mirroring, plays the video cleanly, keeps the AirPlay session alive in the background, and resumes mirroring once playback ends.
- **Modern Apple Networking (`NWListenerBridge`)**: Instead of fighting iOS/tvOS sandbox restrictions with legacy BSD sockets for incoming TCP connections, I wrote a bridge on top of Apple's `Network.framework` (`NWListener`), which significantly improved LAN discovery and connection stability.
- **Hardware-Accelerated Video + 16-Level Audio Buffer**: Uses `AVSampleBufferDisplayLayer` on Apple (and `MediaCodec` on Android) for 60fps rendering, paired with an `AudioQueue Services` renderer pre-allocated with 128 × 16KB buffers and a 16-level prefill threshold to prevent Wi-Fi jitter crackles.
- **Stats for Nerds (DLNA Player)**: Tap the stats icon to view live physical resolution, stream quality, codec (H.264/HEVC), protocol, DRM relay status, real-time bitrate, and buffered seconds.
- **Live Doodle Overlay & Recording (iOS/macOS)**: Need to highlight something during a presentation or lesson? Toggle the annotation bar to draw freehand curves, rectangles, or text in 5 colors, and optionally record the session as an MP4 directly to Photos.
- **Anti-Misclick TV Safeguard**: On TV platforms, pressing Back once shows a 3-second confirmation bar instead of abruptly killing your stream.

**Privacy Promise:**
There are **zero ads**, **zero analytics/tracking SDKs**, and **no cloud relay servers**. All discovery (mDNS/SSDP) and media packets stay strictly inside your local Wi-Fi network.

**Links:**
- App Store (iOS / iPadOS / tvOS / macOS): https://apps.apple.com/us/app/%E7%B3%96%E8%91%AB%E8%8A%A6%E4%BA%AB%E5%B1%8F/id6764002086
- Google Play: https://play.google.com/store/apps/details?id=com.never88gone.airpaly.THLAirPlayApp
- Huawei AppGallery: https://appgallery.huawei.com/app/detail?id=com.never88gone.airpaly.THLAirPlayApp
- TestFlight Beta: https://testflight.apple.com/join/YUS31axK
- Website: https://www.thltv.com/

Happy to answer any technical questions about `Network.framework`, AirPlay/RAOP timing, or cross-platform rendering!

---

## 三、技术深潜讨论贴（适用于 r/iOSProgramming / r/swift）

### Title
**Bypassing iOS/tvOS BSD socket quirks for an AirPlay/DLNA receiver using NWListenerBridge + 128-buffer AudioQueue architecture**

### Image Attachment
- 配图：`./images/duo_06_dlna_player.png`（展示透明化的底层流媒体指标）及 `./images/duo_07_doodle_board.png`

### Post Body
When building a local LAN AirPlay & DLNA receiver in Swift + C (`THLAirPlay_Core`), two platform-specific issues caused the biggest headaches:

**1. Inbound TCP socket acceptance under modern iOS/tvOS sandboxes**
Traditional C-based RTSP/HTTP servers bind standard BSD sockets (`socket`/`bind`/`listen`). On newer iOS/tvOS releases, local network permissions and background/foreground transitions frequently break incoming connections or cause inconsistent Bonjour discovery.

To fix this without rewriting the entire C core protocol parser, we implemented `NWListenerBridge` in Objective-C:
- `NWListener` (from Apple's `Network.framework`) listens on the target port and handles OS-level local network handshakes cleanly.
- Whenever a new connection arrives, the bridge extracts the accepted underlying socket file descriptor and hands `(socketFd, remoteIP, localIP)` straight back to the C protocol stack.
- On multi-NIC setups, interface priority is ordered (`Ethernet > 5GHz Wi-Fi > 2.4GHz Wi-Fi`) and hot-reloaded whenever the user renames the receiver.

**2. Eliminating RAOP audio crackles and stale packet collisions**
Wi-Fi jitter kills real-time audio. In `AudioRenderer.swift`, we moved to `AudioToolbox`'s `AudioQueue Services` on a dedicated `.userInteractive` serial queue with:
- A pre-allocated pool of `128` buffers (`16384` bytes each).
- A prefill gate (`kMinPrefill = 15`, starting playback on the 16th packet) to absorb network bursts.
- A `streamGeneration` counter incremented on every reset/interruption so late packets from a torn-down session are discarded instead of corrupting the new queue.
- Full `AVAudioSession.interruptionNotification` handling under `.playback` / `.moviePlayback`.

If anyone here has tackled AirPlay/RAOP audio drift or `NWListener` fd extraction in Swift/Obj-C, I’d love to compare notes on how you handled edge cases!

---

## 四、Reddit 发帖避坑指南与高频回复话术

### 1. 发帖核心避坑清单
- **绝对不要使用营销腔**（如“Revolutionary”“Best app ever”“Limited offer”），保持“Builder sharing technical choices”的谦逊与坦诚。
- **遵守各版规的 Self-Promotion 比例与时间窗**：例如 `r/appletv` 与 `r/iOSProgramming` 经常规定周六/周日允许 App 推广（Saturday/Sunday Showoff），发帖前务必确认版块 Sidebar 规则。
- **不要隐藏商业化属性**：如果有人问定价，坦诚说明当前版本 `forceAllUsersPro` 阶段全功能开放体验，未来会有可选的 Pro 订阅/买断支持（月/年/终身），但基础本地传输无广告无追踪。
- **清晰区分自家的另一款产品「糖葫芦投屏 (Tanghulu TV)」**：如果老用户提到 `id6756602456`，解释清楚：*Tanghulu TV (`id6756602456`) is focused on a minimalist Apple TV clock standby + DLNA + no-app-needed QR HTTP browser casting, whereas THLPlay (`id6764002086`) is our full cross-platform AirPlay Mirroring + lossless audio + doodle/recording receiver.*

### 2. 高频评论区回复话术模板
- **Q1: "Why does it need Local Network permission on iOS?"**
  > Great question! Because THLPlay acts as a local AirPlay/DLNA receiver on your Wi-Fi without any cloud servers, iOS requires Local Network permission so Bonjour/mDNS and SSDP can advertise the receiver and accept inbound streams directly from your other devices. Zero data leaves your router.
- **Q2: "Does AirPlay mirroring work without installing anything on my iPhone/Mac?"**
  > Yes! Your iPhone, iPad, or Mac uses Apple's built-in Control Center Screen Mirroring natively. You only install THLPlay on the **receiving** device (your Apple TV, Android TV, spare iPad, HarmonyOS tablet, etc.).
- **Q3: "Why can't my phone discover the receiver on hotel/campus Wi-Fi?"**
  > Public and enterprise Wi-Fi networks often enable **AP Isolation (Client Isolation)**, which blocks device-to-device multicast/TCP packets on the same SSID. Creating a personal hotspot or using a travel router fixes this immediately.
