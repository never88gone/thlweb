# 05 - 糖葫芦享屏 (THLPlay) X (Twitter) 与 Facebook 推广系列

> **中文运营摘要（方便团队查阅）**：
> - **X (Twitter)**：包含 1 套 7 条连载的 **Launch Thread（产品发布长推）**，从“厌倦充满广告和断连的投屏接收端”切入，依次揭晓 `NWListenerBridge` 网络层、`AVSampleBufferDisplayLayer` 60fps 硬件渲染、`AudioQueue` 16 级音频缓冲、Stats for Nerds 极客看板、实时涂鸦录屏以及跨 Apple/Android/HarmonyOS 生态支持；另附 **4 条单功能 Feature Spotlight 推文**。
> - **Facebook**：包含 1 篇 **产品全景 Carousel 长贴** + **3 篇场景化广告贴文**（客厅影音场景、会议教学批注场景、跨生态极客场景），均附带 Headline、Primary Text、配图指引与 CTA。

---

## Part 1：X (Twitter) 首发 Launch Thread（7 条连载）

### Tweet 1/7 (Hook + 官网/商店发布宣言)
**配图**：`./images/duo_all_screens_showcase.png`

Tired of bloated AirPlay/DLNA receiver apps filled with intrusive ads, random disconnects, and audio crackles?

Meet **THLPlay (糖葫芦享屏)** — a native, ad-free, high-performance wireless mirroring & streaming receiver built for **iOS, iPadOS, tvOS, macOS, Android & HarmonyOS**.

Here’s how we engineered it from the ground up 🧵👇

---

### Tweet 2/7 (Modern Network Stack: NWListenerBridge)
**配图**：`./images/duo_01_main_ready.png`

1/ First problem we solved: *"Why can't my phone find the TV on the same Wi-Fi?"*

Old receivers rely on legacy BSD sockets that struggle under modern iOS/tvOS sandbox rules.

We built **NWListenerBridge** on top of Apple's native `Network.framework` + prioritized NIC binding (Ethernet > 5GHz > 2.4GHz). Result: instant discovery & rock-solid local sessions.

---

### Tweet 3/7 (60fps Hardware Video + 16-Level Audio Buffer)
**配图**：`./images/stream_tvos.png`

2/ Smooth 60fps video & crackle-free audio:

• **Video**: Direct hardware rendering via `AVSampleBufferDisplayLayer` (Apple) and `MediaCodec` (Android).
• **Audio**: Custom `AudioQueue Services` engine with 128 pre-allocated 16KB buffers & 16-level prefill pooling + `streamGeneration` isolation to completely eliminate pops and drift.

---

### Tweet 4/7 (Dual Protocol: AirPlay + DLNA + Auto-Dispatch)
**配图**：`./images/duo_06_dlna_player.png`

3/ Why choose between Screen Mirroring and DLNA?

THLPlay handles both **AirPlay Mirroring** and **DLNA / UPnP DMR** natively.

Push a 4K video via DLNA while mirroring—our dispatcher pauses mirroring, plays the stream in full screen, keeps the AirPlay session alive, and resumes seamlessly when your video ends.

---

### Tweet 5/7 (Stats for Nerds & Picture-in-Picture)
**配图**：`./images/duo_05_mirroring_active.png`

4/ Built for power users & multitaskers:

📊 **Stats for Nerds**: Inspect real-time physical resolution, codec (H.264/HEVC), protocol, live bitrate, and buffer duration in seconds.
🪟 **System PiP**: Pop any mirrored screen into a floating Picture-in-Picture window on iOS/iPadOS/macOS while you work.

---

### Tweet 6/7 (Live Doodle Board & Screen Recording)
**配图**：`./images/duo_07_doodle_board.png`

5/ Turn any received screen into an interactive whiteboard:

During mirroring, trigger the **Doodle Overlay** to draw smooth freehand strokes, highlight boxes, or drop text annotations in 5 high-contrast colors & 4 line weights—and record the whole session straight to Photos as an MP4! ✍️📹

---

### Tweet 7/7 (Privacy & Download CTA)
**配图**：`./images/home_tvos.png`

6/ Zero ads. Zero tracking. 100% local LAN transmission—nothing ever touches a cloud server.

Get **THLPlay** today:
 App Store: https://apps.apple.com/us/app/%E7%B3%96%E8%91%AB%E8%8A%A6%E4%BA%AB%E5%B1%8F/id6764002086
🤖 Google Play: https://play.google.com/store/apps/details?id=com.never88gone.airpaly.THLAirPlayApp
📱 Huawei AppGallery: https://appgallery.huawei.com/app/detail?id=com.never88gone.airpaly.THLAirPlayApp
🚀 TestFlight: https://testflight.apple.com/join/YUS31axK

---

## Part 2：X (Twitter) 单功能 Feature Spotlight 推文（4 条）

### Spotlight 1：NWListenerBridge & 抗掉线
**配图**：`./images/duo_02_device_name.png`
> Multi-room wireless displays shouldn't feel like guesswork.
>
> With **THLPlay**, rename any receiver on the fly (hot-reloads mDNS/SSDP with zero restart) and rely on Apple's `Network.framework` (`NWListenerBridge`) for reliable device discovery across your LAN.
>
> Available on iOS, tvOS, macOS, Android & HarmonyOS: https://www.thltv.com/

### Spotlight 2：16 级音频缓冲
**配图**：`./images/stream_ios.png`
> Audio crackles ruin wireless screen mirroring.
>
> Inside **THLPlay**, our `AudioQueue` renderer maintains a pool of 128 × 16KB buffers with a 16-level prefill threshold and generation isolation—giving you crisp, synchronized audio over Wi-Fi without jitter.
>
> Try it on App Store: https://apps.apple.com/us/app/%E7%B3%96%E8%91%AB%E8%8A%A6%E4%BA%AB%E5%B1%8F/id6764002086

### Spotlight 3：极客数据看板 (Stats for Nerds)
**配图**：`./images/duo_06_dlna_player.png`
> Stop guessing whether your cast is actually streaming in 4K.
>
> Tap the stats icon in **THLPlay's** DLNA player to open **Stats for Nerds**: live physical resolution, codec, bitrate, protocol, DRM status, and buffer seconds—100% transparent. 🔍📊

### Spotlight 4：实时涂鸦批注与录屏
**配图**：`./images/duo_07_doodle_board.png`
> Teaching, reviewing designs, or presenting slides over AirPlay?
>
> **THLPlay** lets you annotate directly on top of incoming mirrored screens (freehand, rectangles, text in 5 colors) and hit Record to save the annotated session right to your camera roll. 🎬

---

## Part 3：Facebook 推广系列

### 1. 产品全景 Carousel 长贴（Multi-Card Showcase）
- **Headline**: THLPlay: Ad-Free 60fps AirPlay & DLNA Receiver Across All Your Screens
- **CTA Button**: Download Now / Learn More (`https://www.thltv.com/`)
- **Carousel 卡片配图建议**：
  - Card 1: `./images/home_tvos.png` — *Instant Ready Dashboard on Apple TV*
  - Card 2: `./images/stream_tvos.png` — *60fps Hardware-Accelerated Mirroring*
  - Card 3: `./images/duo_05_mirroring_active.png` — *Rotate, Zoom, PiP & Quick Controls*
  - Card 4: `./images/duo_06_dlna_player.png` — *DLNA 4K Player with Stats for Nerds*
  - Card 5: `./images/duo_07_doodle_board.png` — *Live Whiteboard Annotations & Recording*
- **Primary Text**:
  Looking for a clean, reliable way to mirror your iPhone, iPad, or Mac to a TV, secondary tablet, Android device, or HarmonyOS screen—without annoying ads or constant drops?

  Meet **THLPlay (糖葫芦享屏)**, engineered for effortless local wireless casting:
  ✅ **Dual-Protocol Engine**: Native AirPlay Screen Mirroring + RAOP Audio + DLNA / UPnP DMR.
  ✅ **60fps Hardware Acceleration**: Powered by `AVSampleBufferDisplayLayer` (Apple) and `MediaCodec` (Android) for ultra-low latency.
  ✅ **Crackle-Free Audio**: 16-level `AudioQueue` prefill buffer architecture keeps sound smooth and synced.
  ✅ **Rock-Solid Discovery**: Modern `NWListenerBridge` networking cuts out connection failures.
  ✅ **Built-in Whiteboard & Recorder**: Draw, box, type notes, and record MP4 sessions right on the receiver screen.
  ✅ **100% Local & Private**: Zero cloud servers, zero tracking, zero ads.

  Download on App Store, Google Play, or Huawei AppGallery today!

---

### 2. 场景化功能广告贴文 A：客厅大屏与极客影音（Living Room & Home Theater）
- **配图**：`./images/stream_tvos.png`
- **Headline**: Upgrade Your Living Room TV Into a 60fps Ad-Free Wireless Display
- **CTA**: Get It on App Store (`https://apps.apple.com/us/app/%E7%B3%96%E8%91%AB%E8%8A%A6%E4%BA%AB%E5%B1%8F/id6764002086`)
- **Primary Text**:
  Turn your Apple TV or Android TV into a lag-free wireless cinema. Whether you're mirroring mobile games at 60fps or casting 4K movies via DLNA with real-time **Stats for Nerds**, THLPlay delivers pure local speed—with an anti-accidental-exit safeguard on your TV remote so nothing interrupts movie night.

---

### 3. 场景化功能广告贴文 B：商务会议与网课协同（Meetings & Teaching）
- **配图**：`./images/duo_07_doodle_board.png`
- **Headline**: Annotate & Record Any Mirrored Screen Live — No Extra Apps Needed
- **CTA**: Try THLPlay Today (`https://www.thltv.com/`)
- **Primary Text**:
  Reviewing UI designs or teaching remotely? With **THLPlay**, your receiving screen becomes a live interactive canvas. Sketch freehand lines, draw highlight boxes, type quick text callouts in 5 high-contrast colors, and hit **Record** to export an MP4 straight to your Photos library.

---

### 4. 场景化功能广告贴文 C：跨生态与旧设备复活（Cross-Platform & Second Screen）
- **配图**：`./images/duo_05_mirroring_active.png`
- **Headline**: Give Your Old Tablet or Android Device Native AirPlay Mirroring
- **CTA**: Download Cross-Platform (`https://play.google.com/store/apps/details?id=com.never88gone.airpaly.THLAirPlayApp`)
- **Primary Text**:
  Have an iPhone or Mac, plus an Android tablet, HarmonyOS device, or spare iPad? Install **THLPlay** and turn any screen into a crisp AirPlay & DLNA receiver with Picture-in-Picture support, custom room naming, and zero cloud lag.
