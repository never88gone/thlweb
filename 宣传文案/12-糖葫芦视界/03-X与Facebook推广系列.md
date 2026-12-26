# 糖葫芦视界 (THLDYTV) · X (Twitter) & Facebook 推广系列

> **运营中文导读**：本文件包含两大部分（全英文撰写）：
> 1. **X (Twitter) Launch Thread（7 条串联） + 4 条单功能 Feature Spotlight 推文**：主打「专为 Apple TV (tvOS) & Android TV 重新发明的大屏短视频/直播终端，拥有动态毛玻璃补边、FFmpeg 9.0 + Metal 自研内核热切换、60fps `CADisplayLink` 弹幕引擎与 16 款极客时钟/Top Shelf」。
> 2. **Facebook 推广系列**：1 篇全景 Carousel 长贴 + 3 篇场景化广告贴文，精确标注 Android TV Google Play 正式/测试链接，以及 Apple TV (tvOS) 官网 TestFlight 申请入口。

---

## Part 1: X (Twitter) Campaign

### A. Launch Thread (7-Tweet Series)

**Tweet 1/7 (Hook + Overview)**
A TV app shouldn't just be a stretched phone screen with giant ugly black bars. 📺✨

Meet **THLDYTV (糖葫芦视界)**: a ground-up big-screen streaming & live entertainment client built natively for **Apple TV (tvOS)** and **Android TV**—with zero-wait pre-buffering, 60fps danmaku & dual-engine playback. 🧵👇

📎 Image: `./images/video_play.jpg`

---

**Tweet 2/7 (Dynamic Ambient Frosted-Glass Framing)**
Vertical video on a 65-inch 4K TV usually looks awkward.
THLDYTV samples the dominant color palette of every video frame in real time and diffuses a smooth **ambient frosted-glass glow** on both sides—keeping full vertical framing with zero harsh black bars. 🎨

📎 Image: `./images/video_play.jpg`

---

**Tweet 3/7 (Dual Playback Engines: AVPlayer + Custom FFmpeg 9.0 / Metal)**
On tvOS, you're never locked into one decoder:
Switch seamlessly inside Settings between Apple's native **AVPlayer** and our custom **THLPlayer** built on **FFmpeg 9.0 + Apple Metal** (paired with `KTVHTTPCache` smart pre-buffering & H.265 1080P switching). ⚡️🎬

📎 Image: `./images/remote_controller.jpg`

---

**Tweet 4/7 (True 60fps Hardware-Composited Danmaku + Live Search)**
Live comments shouldn't lag your stream.
Our v1.1.3 danmaku engine uses a pure-Swift track scheduler (`DanmakuTrackScheduler`) + `CADisplayLink` + pre-rasterized `CATransform3D` layers for locked **60fps** motion—with 7 customization controls (opacity, font size, speed, screen area, frosted cards). 💬🔥

📎 Image: `./images/live_danmaku.jpg`

---

**Tweet 5/7 (Built for Remote Control Navigation)**
D-pad & Siri Remote first:
- Search **Videos OR Live Streamers** (live rooms pinned on top!)
- Read nested comment threads comfortably from the couch
- Multi-account QR login & creator profile browsing
- Smart auto-evicting cache manager so your 32GB TV never fills up 🧹

📎 Image: `./images/comments_reply.jpg`

---

**Tweet 6/7 (Bonus Living Room Art: 16 Geek Clocks, Ambient Sound & 17 Top Shelves)**
When you're not watching videos, turn your TV into a living room centerpiece:
🖥️ **16 Big-Screen Clocks** (Geek Console with live CPU/RAM/Disk/Network, Binary, Cyber Neon, Flip Clock)
🌧️ Background white noise + floating **Picture-in-Picture** mini clock
🎨 **17 3D App Icons & Top Shelf banners** on tvOS!

📎 Image: `./images/clock_geek_console.png`

---

**Tweet 7/7 (Call to Action)**
Upgrade your Apple TV or Android TV living room experience today!

🤖 Android TV (Google Play): https://play.google.com/store/apps/details?id=com.never88gone.thldytv
🧪 Android TV Testing: https://play.google.com/apps/testing/com.never88gone.thldytv
🍎 Apple TV (tvOS): Apply for TestFlight beta via our official site (`thl-dytv`)!

📎 Image: `./images/logo.png`

---

### B. Feature Spotlight Tweets (4 Standalone Posts)

**Spotlight 1: Custom FFmpeg 9.0 + Metal Engine on tvOS**
Most Apple TV apps only wrap `AVPlayer`.
THLDYTV lets you hot-switch in Settings to **THLPlayer**—our custom player powered by **FFmpeg 9.0 & Apple Metal**—for resilient buffering and smooth H.265 1080P playback on tvOS 15+. 🎬⚡️

📎 Image: `./images/settings_video_control.jpg`

---

**Spotlight 2: Locked 60fps Danmaku Without SwiftUI Layout Thrash**
We eliminated SwiftUI `ForEach` layout thrashing in our tvOS danmaku overlay by moving to `DanmakuTrackScheduler` + pre-rasterized `CALayer` textures driven by a 60fps `CADisplayLink`.
Zero overlap, zero frame drops—even during packed livestreams. 💬

📎 Image: `./images/live_danmaku.jpg`

---

**Spotlight 3: Turn Your Idle 4K TV Into a Geek Telemetry Clock**
Why leave your TV dark?
Switch THLDYTV to **Geek Console** mode to display a crisp clock surrounded by real-time local **CPU usage, RAM, Disk storage & Network I/O** graphs—or switch to Binary, Cyber Neon & Minimalist modes with background rain/fireplace white noise. 🖥️⌚️

📎 Image: `./images/clock_geek_console.png`

---

**Spotlight 4: Smart Cache Cap for 32GB/64GB TV Boxes**
TV storage is precious. Set a custom local cache limit in THLDYTV, and our background housekeeper silently evicts the oldest video fragments once you hit the cap—keeping instant playback fast without bloating your TV. 🧹📺

📎 Image: `./images/settings_general.jpg`

---

## Part 2: Facebook Promotion Series

### 1. Product Panorama Carousel Post (5-Slide Showcase)

- **Campaign Objective**: App Installs (Android TV) & TestFlight Leads (Apple TV)
- **Primary Text**:
  Stop squinting at tiny phone screens or casting vertical videos with huge black bars on your living room TV!

  Meet **THLDYTV (糖葫芦视界)** — an immersive big-screen short video, livestreaming & ambient clock app crafted natively for **Apple TV (tvOS)** and **Android TV**.

  ✨ **Dynamic Frosted-Glass Edge Glow**: Automatically blends each video's color palette across your 16:9 TV—goodbye black bars.
  ⚡ **Zero-Wait Dual Playback Engine**: Smart background pre-buffering + instant switching between native system player and custom **FFmpeg 9.0 + Metal** `THLPlayer` (tvOS).
  💬 **60fps Customizable Danmaku & Live Search**: Tune opacity, speed, frosted cards, and search active livestreams right from your remote.
  🕰️ **16 Geek Clock Screensavers + White Noise**: Transform your idle TV into a Cyber Neon, Binary, or live Geek Console dashboard.

  Get it on Google Play for Android TV, or request an Apple TV TestFlight invite on our official website! 👇
- **Carousel Slides**:
  1. **Slide 1 (`./images/video_play.jpg`)**:
     - *Headline*: Zero Black Bars on Your 4K TV
     - *Description*: Real-time color-matched frosted-glass framing for vertical videos.
  2. **Slide 2 (`./images/remote_controller.jpg`)**:
     - *Headline*: Built for Your TV Remote
     - *Description*: Instant 1080P H.265 switching, bookmarks, comments & creator profiles.
  3. **Slide 3 (`./images/live_danmaku.jpg`)**:
     - *Headline*: Butter-Smooth 60fps Live Danmaku
     - *Description*: Customize frosted cards, transparency, font size & display area.
  4. **Slide 4 (`./images/clock_geek_console.png`)**:
     - *Headline*: Bonus: 16 Geek TV Clock Themes
     - *Description*: Real-time Geek Console, Binary & Cyber Neon + ambient white noise.
  5. **Slide 5 (`./images/comments_reply.jpg`)**:
     - *Headline*: Full Big-Screen Social Experience
     - *Description*: Nested comments, multi-account QR login & follow feeds on your couch.
- **CTA Button**: `Get on Google Play` → `https://play.google.com/store/apps/details?id=com.never88gone.thldytv` (Apple TV users: apply for TestFlight via THLWeb `/testflight?app_id=thl-dytv`)

---

### 2. Scenario Ad Post #1: Android TV & Google TV Users
- **Headline**: Upgrade Your Android TV With Zero-Wait Short Video & Live Streaming 📺
- **Primary Text**:
  Built with **Jetpack Compose for TV** and **ExoPlayer**, THLDYTV gives Android TV users crisp D-pad focus navigation, smart pre-buffering, nested comments, and creator profiles without clunky mobile ports. Download free on Google Play!
- **Image**: `./images/video_play.jpg`
- **CTA**: `Install on Google Play` → `https://play.google.com/store/apps/details?id=com.never88gone.thldytv`

---

### 3. Scenario Ad Post #2: Apple TV Setup & Tech Enthusiasts
- **Headline**: FFmpeg 9.0 + Metal Playback & 60fps Danmaku on Apple TV 🚀
- **Primary Text**:
  Looking for an Apple TV app that respects tvOS Focus Engine, lets you toggle between `AVPlayer` and a custom Metal-accelerated `THLPlayer`, and even gives you **17 3D App Icons & Top Shelf banners**? Apply for our tvOS TestFlight beta today!
- **Image**: `./images/live_danmaku.jpg`
- **CTA**: `Learn More` → THLWeb TestFlight Application (`/testflight?app_id=thl-dytv`)

---

### 4. Scenario Ad Post #3: Home Office & Living Room Aesthetics
- **Headline**: Turn Your Idle TV Into a Live Geek Dashboard & Ambient Clock 🖥️🌧️
- **Primary Text**:
  When you're working from home or winding down at night, switch THLDYTV into **Clock & Ambient Focus** mode: choose from Geek Console (live CPU/RAM/Disk/Network), Binary, Cyber Neon, or Minimalist Digital—paired with seamless rain & fireplace white noise and a floating PiP clock.
- **Image**: `./images/clock_geek_console.png`
- **CTA**: `Get App` → Google Play / Official Website
