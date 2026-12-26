# 糖葫芦TV（THLPTV）— X (Twitter) 与 Facebook 推广系列（英文）

> **中文运营导读**：
> - **核心卖点提炼**：专为 Apple TV (tvOS) 打造的高颜值、零广告、一次性买断（`$3.99`）IPTV 播放平台。主打 **抽屉式极简交互与画中画列表预览**、**5 并发网络自检与一键删除失效频道**、**XMLTV/`.xml.gz` EPG 电子节目单与手动绑定**、**多解码器支持（TVVLCKit / AVPlayer / FSPlayer）+ 多线路 3 次自动重试**、**本地观影时长统计大盘**、**纯播放器合规且零追踪 SDK**。
> - **真实跳转链接**：App Store (`https://apps.apple.com/us/app/糖葫芦tv/id6757523851`)；TestFlight (`https://testflight.apple.com/join/EVsAuvZn`)；Telegram (`https://t.me/tanghulutvos`)。

---

## Part 1｜X (Twitter) Launch Thread（7 条串联推文）

### Tweet 1/7（Hook & Positioning）
> **配图**：`./images/banner_1920x720.jpg`

Most IPTV apps on Apple TV look like 2010 spreadsheets—cluttered menus, dead links everywhere, and endless subscriptions.

Meet **Tanghulu TV (THLPTV)**: a native, artful IPTV player crafted specifically for **Apple TV (tvOS)**. 📺✨

$3.99 one-time purchase. Zero ads. Zero tracking. Here's what's inside 🧵👇

---

### Tweet 2/7（Collapsible Drawer & QR Upload + PIN Lock）
> **配图**：`./images/首页.png`

1/ **Sleek Collapsible Drawer & Zero-Typing Setup** 📲

No more typing 100-character M3U URLs with the Siri Remote:
• Scan a QR code to push playlists from your phone over LAN
• Lock sensitive playlists with a **custom PIN**
• Sidebar collapses smoothly when you browse your cards (`./images/首页展开.png` shows full-width mode!)

---

### Tweet 3/7（Live Picture-in-Side Preview & Borderless Cinema）
> **配图**：`./images/播放列表.png`

2/ **Frosted-Glass Live Preview & Zapping Banner** 🎬

Scroll through channels on the translucent left drawer while the active stream plays live behind it.

Tap Right → Select to jump straight into borderless fullscreen playback—complete with a sleek channel-zapping HUD banner and automatic failover across backup streams (up to 3 smart retries).

---

### Tweet 4/7（Concurrent Speed Check & 1-Click Dead-Link Purge）
> **配图**：`./images/播放列表.png`

3/ **Concurrent Stream Health Check & 1-Click Cleanup** 🧹⚡

Massive playlist full of dead streams?

Hit **"Detect Network"** to run concurrent `HEAD` probes (5-at-a-time, 5s timeout, 2s slow threshold) with color-coded status dots—then click **"Delete Failed"** to purge every broken URL in one tap!

*(Non-HTTP & HEAD-restricted streams stay safe as "Unknown".)*

---

### Tweet 5/7（XMLTV & .xml.gz EPG Timeline + Manual Binding）
> **配图**：`./images/浏览EPG.png`

4/ **Full EPG Guide with `.xml.gz` & Manual Channel Binding** 🗓️

Turn raw guide feeds into a crisp TV timeline grid:
• Supports local & HTTP/HTTPS **XMLTV** and compressed **`.xml.gz`**
• Scoped per-playlist guides + timezone shift adjustment
• **Manual EPG channel binding** when auto-matching misses—plus rich Program Detail cards

---

### Tweet 6/7（Multi-Decoder Engine & Watch Statistics）
> **配图**：`./images/统计.png`

5/ **Multi-Engine Decoding & Local Watch Analytics** 📊⚙️

Pick the decoder that fits your streams in IPTV Settings (**TVVLCKit / System AVPlayer / FSPlayer**).

Plus a sleek **Watch Statistics** dashboard showing Today, This Week, Total viewing time & your Top Watched Channels—stored 100% locally on your Apple TV.

---

### Tweet 7/7（Privacy Guarantee & Store CTA）
> **配图**：`./images/视频播放.png`

6/ **Player Only. Your Data Stays Yours.** 🔒

• Provides the player engine only—no bundled content
• Zero ad SDKs, zero analytics/crash SDKs, zero developer servers
• $3.99 one-time purchase on the App Store (or try the beta on TestFlight!)

App Store: https://apps.apple.com/us/app/糖葫芦tv/id6757523851
TestFlight: https://testflight.apple.com/join/EVsAuvZn

---

## Part 2｜X (Twitter) Feature Spotlight 单推文（4 条）

### Spotlight 1｜1-Click Dead Channel Cleanup
> **配图**：`./images/播放列表.png`

Imported a 2,000-channel M3U playlist and half the links are dead? 😩

**Tanghulu TV** runs concurrent network health checks (`withTaskGroup`, 5s timeout) and lets you wipe out every broken stream with a single **"Delete Failed"** click.

$3.99 one-time on Apple TV: https://apps.apple.com/us/app/糖葫芦tv/id6757523851 #AppleTV #IPTV #tvOS

---

### Spotlight 2｜EPG Grid & Manual Binding
> **配图**：`./images/浏览EPG.png`

A great IPTV player needs a great TV guide.

**Tanghulu TV** natively parses **XMLTV & `.xml.gz`** EPG sources, supports per-playlist guide scopes & time-shift offsets, and even lets you **manually bind channels** when IDs don't match automatically.

App Store: https://apps.apple.com/us/app/糖葫芦tv/id6757523851 #tvOS #CordCutting

---

### Spotlight 3｜QR Code Playlist Upload & PIN Lock
> **配图**：`./images/添加频道.png`

Typing long `.m3u8` URLs on an Apple TV remote is torture.

With **Tanghulu TV**, scan a QR code to upload playlists right from your phone—and optionally protect any playlist with a **PIN code** for family peace of mind.

Download on App Store ($3.99): https://apps.apple.com/us/app/糖葫芦tv/id6757523851 #AppleTV

---

### Spotlight 4｜Watch Stats & Multi-Player Core
> **配图**：`./images/统计.png`

Track your Today / Weekly / All-Time watch hours and Top Channels locally—and switch between **TVVLCKit, System Player, and FSPlayer** decoders anytime in IPTV Settings.

Zero ads, zero subscriptions, $3.99 one-time on tvOS:
https://apps.apple.com/us/app/糖葫芦tv/id6757523851

---

## Part 3｜Facebook 推广系列（1 篇 Carousel 长贴 + 3 篇场景广告贴文）

### Post 1｜Product Panorama Carousel Post（产品全景轮播长贴）
- **Carousel 卡片配图顺序**：
  - Card 1: `./images/首页.png` — *An Artful IPTV Experience Built for Apple TV*
  - Card 2: `./images/播放列表.png` — *Live Preview, Network Health Check & 1-Tap Dead Link Cleanup*
  - Card 3: `./images/浏览EPG.png` — *Native XMLTV & .xml.gz EPG Timeline Guide*
  - Card 4: `./images/视频播放.png` — *Borderless Fullscreen Playback with Backup Stream Failover*
  - Card 5: `./images/统计.png` — *Local Watch Statistics & Top Channels Dashboard*
- **Headline**: `Tanghulu TV — Luxury, Ad-Free IPTV Player for Apple TV ($3.99 One-Time)`
- **Primary Text**:
  Say goodbye to clunky IPTV spreadsheets and overpriced monthly subscriptions. **Tanghulu TV (THLPTV)** brings native Apple TV design, blazing performance, and smart playlist management to your living room.

  ✨ **Why Apple TV users love Tanghulu TV:**
  • **QR Code Playlist Import & PIN Lock**: Push M3U/M3U8 URLs straight from your phone and lock individual playlists with a PIN.
  • **Concurrent Network Check & 1-Click Purge**: Automatically test channel availability and delete dead links in seconds—without deleting non-HTTP streams.
  • **Rich EPG Program Guide**: Supports XMLTV and `.xml.gz` feeds, timezone shift adjustments, per-playlist scoping, and manual channel binding.
  • **Multi-Core Decoder & Auto Failover**: Powered by `TVVLCKit`, System `AVPlayer`, and `FSPlayer`, with automatic switching across backup streams and up to 3 smart retries.
  • **100% Private & Player-Only**: We provide the player only (no content). Zero ads, zero tracking SDKs, zero servers.

  Get it once for **$3.99** on the App Store—or test early builds via TestFlight!
- **CTA Button**: `Download on App Store` → `https://apps.apple.com/us/app/糖葫芦tv/id6757523851`

---

### Post 2｜Scenario Ad — Playlist Pain & Dead Links（死链清理痛点场景）
- **配图**：`./images/播放列表.png`
- **Headline**: `Clean Up Thousands of Dead IPTV Links in Seconds`
- **Primary Text**:
  Nothing ruins live TV night faster than clicking through five dead channels in a row.

  **Tanghulu TV** includes a built-in concurrent **Network Health Detector** right inside your playlist view. Spot fast, slow, and offline streams at a glance with color indicators—then hit **"Delete Failed"** to keep only working channels. Plus, browse channels on a sleek frosted drawer while your current stream keeps playing live!

  One-time $3.99 purchase. No subscriptions.
- **CTA**: `Get Tanghulu TV` → `https://apps.apple.com/us/app/糖葫芦tv/id6757523851`

---

### Post 3｜Scenario Ad — EPG & True Cable-Box Experience（客厅 EPG 电视体验场景）
- **配图**：`./images/浏览EPG.png`（辅图 `./images/EPG详情.png`）
- **Headline**: `A Real Living-Room TV Guide for Your Apple TV Streams`
- **Primary Text**:
  Turn raw playlists into an intuitive, cable-grade program guide. **Tanghulu TV** natively decodes **XMLTV and `.xml.gz`** guides, lets you adjust time-shift offsets, and supports **manual channel binding** so every channel shows what's on now and up next—complete with rich program detail cards and a frosted zapping banner when you switch channels.

  Try it on Apple TV today!
- **CTA**: `Shop Now ($3.99)` → `https://apps.apple.com/us/app/糖葫芦tv/id6757523851`

---

### Post 4｜Scenario Ad — Privacy & Multi-Decoder发烧友场景
- **配图**：`./images/IPTV设置.png`（辅图 `./images/统计.png`）
- **Headline**: `No Ads. No Tracking. Just Pure Multi-Core Playback on tvOS.`
- **Primary Text**:
  Tired of IPTV apps bloated with ads, accounts, and background telemetry?

  **Tanghulu TV** contains **zero ad or analytics SDKs** and runs no external servers. Choose between **TVVLCKit, System Player, and FSPlayer** decoders, sync smoothly with iCloud, check your local Watch Statistics dashboard, and protect playlists with PIN codes.

  Available on the tvOS App Store ($3.99 one-time) and TestFlight.
- **CTA**: `Learn More` → `https://apps.apple.com/us/app/糖葫芦tv/id6757523851`
