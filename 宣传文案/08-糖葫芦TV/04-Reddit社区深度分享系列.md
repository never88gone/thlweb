# 糖葫芦TV（THLPTV）— Reddit 社区深度分享系列（英文）

> **社区传播准则**：Reddit 对 IPTV 类 App 的合规审核与“只做纯播放器、无任何内置内容、无追踪采集”极为敏感。发帖必须在标题/首段清晰注明 **"Player Only — No Channels/Content Included"**，并突出 Swift 并发网络测速、EPG `.xml.gz` 解析、多解码器切换与 `$3.99` 无订阅买断制。

---

## 一、精准匹配的 4 个目标 Subreddit

| Subreddit | 人群画像 | 切入角度 |
| :--- | :--- | :--- |
| **`r/appletv`** | Apple TV 4K 用户、寻求高颜值原生 tvOS 应用 | 极简折叠抽屉 UI、画中画预览切台、`$3.99` 无订阅一次性买断、无广告零追踪 |
| **`r/tvos`** | tvOS 发烧友、开发者与 TestFlight 尝鲜群体 | TestFlight 免费测试通道 + 探讨 `TVVLCKit` / `AVPlayer` / `FSPlayer` 混用、并发 `HEAD` 探测不误杀机制 |
| **`r/cordcutters`** | 剪线族、合法自建天线/内网流媒体（如 HDHomeRun/本地流）与 EPG 用户 | 重点强调 XMLTV/`.xml.gz` EPG 时间线、时区 Shift 偏移、手动频道绑定与 Zapping 横幅 |
| **`r/HomeServer` / `r/homelab`** | 自托管媒体流、内网组播/IPTV Proxy（如 Threadfin/xTeVe）玩家 | 手机扫码一键推 M3U URL、局域网并发测速删死链、iCloud 同步与零外部服务器隐私架构 |

---

## 二、社区首发 Showcase 贴（适合 `r/appletv` & `r/tvos`）

### Title
> `[App Store / TestFlight] Tanghulu TV (THLPTV) — A clean, ad-free IPTV player for Apple TV ($3.99 one-time, no subscriptions) with concurrent dead-link cleanup, .xml.gz EPG & multi-decoder support`

### Body（配合上传图片：`./images/首页.png`、`./images/播放列表.png`、`./images/浏览EPG.png`、`./images/统计.png`）

Hey `r/appletv`!

*(Quick disclaimer upfront: **Tanghulu TV is strictly a player only—no playlists, channels, or media content are included.**)*

I wanted an IPTV player for Apple TV that actually felt like a native tvOS app instead of an ugly spreadsheet or another overpriced subscription. So I built **Tanghulu TV (THLPTV)**—available as a **$3.99 one-time purchase** on the App Store, with a public TestFlight available if you want to try beta builds first.

Here is what it offers:

**1. Clean Collapsible Drawer & Zero-Typing Import**
* Left navigation drawer (Home, Favorites, EPG Guide, Statistics, Settings) collapses smoothly when you browse your playlists.
* Scan a QR code (`Swifter` LAN server) to push M3U URLs from your phone without fighting the Siri Remote keyboard.
* Optional **PIN code lock** per playlist so family members don't accidentally edit or open restricted groups.

**2. Live Preview Drawer + Borderless Fullscreen + Auto Failover**
* In the playlist view, scroll channels inside a translucent left panel while the active stream plays live behind it. Press Right → Select to enter borderless fullscreen.
* Displays a crisp **Channel Zapping Banner** (channel index, title, and current EPG program) when switching streams.
* If a channel has backup streams (`allStreams`), it automatically fails over and retries up to 3 times on network hiccups.

**3. Concurrent Network Health Detector & 1-Click Dead-Link Purge**
* Tap **"Detect Network"** to run a Swift `withTaskGroup` concurrent check (5 concurrent `HEAD` probes, 5s timeout, 2s slow threshold) showing green/orange/red status indicators and response latency.
* Tap **"Delete Failed"** to strip out confirmed dead links in one click. *(Non-HTTP streams or servers returning `405/501` to `HEAD` are safely marked `Unknown` so working feeds aren't accidentally deleted.)*

**4. Full XMLTV / `.xml.gz` EPG & Manual Channel Binding**
* Supports local or HTTP/HTTPS XMLTV and gzipped `.xml.gz` guides, per-playlist guide scoping, timezone shift adjustments, and fallback retention if a guide refresh fails.
* Includes a **Manual EPG Binding** picker when channel IDs don't auto-match, plus a full grid view and Program Detail cards.

**5. Multi-Core Decoders & Local Watch Stats**
* Switch decoders in IPTV Settings (**TVVLCKit, System AVPlayer, FSPlayer**) depending on your stream formats.
* Built-in **Watch Statistics** dashboard (Today / Weekly / Total watch time + Top Channels), stored **100% locally** (with optional iCloud sync).

**Privacy Promise:**
* Zero ad SDKs, zero analytics/crash-tracking SDKs, zero developer servers.

**Links:**
* **App Store ($3.99 one-time)**: https://apps.apple.com/us/app/糖葫芦tv/id6757523851
* **TestFlight**: https://testflight.apple.com/join/EVsAuvZn
* **Telegram Group**: https://t.me/tanghulutvos

Happy to answer any technical questions or hear feature requests!

---

## 三、技术深潜讨论贴（适合 `r/tvos` / `r/homelab`）

### Title
> `Engineering a fast tvOS IPTV player: why HEAD-based stream probing shouldn't delete 405s, handling .xml.gz EPG fallbacks, and multi-stream failover`

### Body（配合图片：`./images/播放列表.png`、`./images/EPG设置.png`、`./images/IPTV设置.png`）

When building **Tanghulu TV** for tvOS, three real-world edge cases broke naive assumptions pretty quickly—sharing how we solved them in case other media-app devs find it useful:

1. **Stream Health Checking Without False Positives**
   Users love a "Detect Network & Delete Failed" button for large M3U lists, but naive HTTP checks delete working streams! Many streaming CDNs reject `HEAD` requests with `405 Method Not Allowed` or `501`, and some users run non-HTTP streams (RTSP/UDP). In `HSBNetworkDetector`, we run bounded `TaskGroup` concurrency (5 tasks, 5s timeout, 2s slow threshold), explicitly treat non-HTTP schemes and `405/501` responses as `.unknown` rather than `.unavailable`, and only purge confirmed failures.

2. **Defensive EPG Caching & Scoped Binding**
   If an upstream `.xml.gz` EPG URL temporarily returns an empty file or invalid gzip payload, wiping the local guide leaves users staring at blank grids. We validate size/zlib expansion first, refuse to overwrite existing snapshots on empty parses, scope guides per playlist with a global fallback, and expose a manual channel-ID binding store when M3U `tvg-id` tags don't match XMLTV IDs.

3. **Playback Failover Across Decoders & Backup URLs**
   No single tvOS decoder handles every mux/codec cleanly, so we expose `TVVLCKit`, `AVPlayer`, and `FSPlayer` switching in settings, paired with generation-tracked stream failover across `allStreams` and bounded retries (`maxStreamRetries = 3`) so zapping stays responsive without race conditions.

If anyone is running local proxies like Threadfin/xTeVe into Apple TV and wants to test edge cases, feel free to grab the TestFlight (`https://testflight.apple.com/join/EVsAuvZn`) or chime in!

---

## 四、Reddit 发帖避坑与回复话术建议

### 1. 发帖避坑清单（Do's & Don'ts）
- ❌ **绝对不能暗示或回复任何盗版直播源/M3U 获取渠道**：Reddit 多个版块（如 `r/appletv`、`r/cordcutters`）对版权零容忍，一旦讨论具体盗版源站必被永久封禁！务必坚守“纯播放器、面向合法自建流/家庭内网代理/公开合法流”立场。
- ✅ **在首段明示 `$3.99` 一次性买断与免费 TestFlight**：Reddit 极度欢迎透明定价且讨厌“伪免费内购订阅”，把 `$3.99 one-time, no subscriptions` 写在标题或显眼位置非常加分。
- ✅ **主动回应 `HEAD` 测速边界**：向极客用户坦诚解释对 `405/501` 和非 HTTP 协议的保护逻辑，能迅速建立专业口碑。

### 2. 高频评论区回复话术模板

- **Q1：Does this app come with any channels or IPTV lists?**
  > *"No—strictly player only! You bring your own legal M3U/M3U8 playlists (e.g., local homelab/HDHomeRun proxy or public streams) and optional XMLTV/.xml.gz EPG links."*

- **Q2：Why are there both an App Store link ($3.99) and a TestFlight link?**
  > *"The App Store version is the stable one-time purchase ($3.99, no recurring subscription). TestFlight is open for beta testers who want to preview upcoming builds and share bug reports before changes hit production."*

- **Q3：Will "Delete Failed" delete channels that just block HEAD requests?**
  > *"Nope! The detector specifically guards against HTTP 405/501 and non-HTTP URLs by marking them as `Unknown` rather than `Unavailable`, so only confirmed dead/404/unreachable HTTP streams get removed."*
