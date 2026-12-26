# 糖葫芦干杯 (THLBLBL) — Reddit 社区深度分享系列

> **Subreddit 精准匹配矩阵**：
> 1. `r/appletv`（核心客厅 Apple TV 用户，关注 tvOS 原生 UI、4K/HDR、UPnP 投屏与遥控器焦点体验）
> 2. `r/iOSProgramming`（Apple 生态开发者，关注 `tvOS 26 UIGlassEffect`、UIKit/SwiftUI 混编、`AVAssetResourceLoaderDelegate` 拦截 MPEG-DASH SIDX、以及 `THLPlayer` Metal/FFmpeg 架构）
> 3. `r/SwiftUI`（部分组件使用 SwiftUI + `UIHostingController` 如 `THLPlayerStatusView`、`THLSettingsCardView`，适合讨论跨 UIKit/SwiftUI 焦点集成）
>
> **合规定位**：所有帖子开篇明确标注非商业开源技术交流定位，不附带违规引导，技术细节 100% 源自真实代码。

---

## 一、 社区首发 Showcase 贴（推荐发往 `r/appletv`）

**Title**:
`[Showcase] THLBLBL — A native tvOS client adopting Apple's Liquid Glass (UIGlassEffect), custom Metal/FFmpeg THLPlayer for 4K/HDR, active CDN speed probing, and Brotli live danmaku`

**Body**:
Hey r/appletv!

We've been building **THLBLBL (糖葫芦干杯)**, a dedicated third-party streaming & danmaku exploration client built natively in Swift for **Apple TV (tvOS 16.0+, with `tvOS 26` `UIGlassEffect` support)**.

*(Quick disclaimer: This is strictly a non-commercial, open technical exploration project for living-room media experiences. All content copyrights belong to the original platform and creators.)*

**What makes it feel truly native on Apple TV:**
1. **Liquid Glass & Cinematic Spatial Transitions (`THLColor` + `THLCinematicTransition`)**:
   - Uses system `UIGlassEffect` on supported tvOS releases (graceful `UIBlurEffect` fallback on earlier versions) layered over a subtle optical radial glow backdrop (`AtmosphereBackgroundView`).
   - Spring-damped spatial depth presentation (`0.40s` present / `0.28s` dismiss) and parallax focus cards (`BLMotionCollectionViewCell`) tuned specifically for Siri Remote swipes.
2. **Dual Playback Stack (`THLPlayerCore` + MPEG-DASH `AVPlayer` Bridge)**:
   - Custom **THLPlayer** (Metal + FFmpeg hardware passthrough, fast-start options, separate video/audio stream sync, and fast memory seek caching).
   - Custom `BilibiliVideoResourceLoaderDelegate` intercepting `bilibili://` URLs to parse MPEG-DASH manifests and SIDX segment indexes on the fly, backed by `MediaRangeDownloader`.
3. **Active Pre-Roll CDN Probing (`CDNDiagnostics`)**:
   - Static CDN rankings are unreliable. Before playback starts, `CDNDiagnostics` runs a quick **256KB sequential range test** across candidate hosts (avoiding concurrent bandwidth distortion), selects the fastest server in a few hundred milliseconds, and automatically pushes PCDN hosts to the bottom.
4. **4K Danmaku + Modular Player Plugins**:
   - Protobuf video danmaku + **WebSocket + Brotli-decompressed** live danmaku with 60s deduplication.
   - `CommonPlayerViewController` plugin bus: `MaskViewPlugin` (person anti-blocking masks), `SponsorSkipPlugin` (SponsorBlock auto/manual skip), `SpeedChangerPlugin` (0.5x–2.0x with pitch correction), and a live `DebugPlugin`.
5. **Living-Room Quality of Life**:
   - **Guest Mode**: Browse feeds, rankings, and live rooms immediately without hitting a login wall.
   - **Multi-Account Switcher (`AccountManager`)**: Store isolated cookies/tokens so family members can switch profiles in one click.
   - **UPnP DMR** receiver for casting from mobile apps, plus customizable TabBar ordering.

**Screenshots & Branding Assets:**
- Hot Feed & Liquid Glass Top Pill Bar (`./images/01_Home_HotFeed.jpg`)
- Video Detail & Actions (`./images/02_Detail_VideoOverview.jpg`)
- Fullscreen Danmaku Playback (`./images/03_Player_DanmakuFullscreen.png`)
- Top Shelf Wide Artwork (`./images/05_Brand_TopShelfWide.png`)

We distribute unsigned IPA builds (via CI/GitHub Releases) for sideloading/Xcode builds and discuss architecture improvements in our Telegram group: https://t.me/tanghulutvos (`support@thltv.com`).

Would love to hear how other tvOS enthusiasts handle Siri Remote ergonomics and DASH buffering on Apple TV!

---

## 二、 技术深潜讨论贴（推荐发往 `r/iOSProgramming`）

**Title**:
`Lessons from building a tvOS 4K player: Intercepting MPEG-DASH SIDX via AVAssetResourceLoaderDelegate, sequential 256KB CDN probing, and mixing UIKit UIGlassEffect with SwiftUI overlays`

**Body**:
Hi r/iOSProgramming,

Sharing three concrete architectural patterns from **THLBLBL**, our Swift/UIKit + SwiftUI tvOS media client, that solved real pain points when pushing 4K DASH streams and high-density overlays on Apple TV:

1. **Sequential vs. Concurrent CDN Probing (`CDNDiagnostics.swift`)**
   When a streaming API returns multiple CDN mirror URLs, firing concurrent range requests to benchmark them causes them to compete for the user's uplink/downlink and skews results. Instead, we run a **sequential 256KB `Range: bytes=0-262143` probe** with a tight 3s request timeout at pre-roll, separating `setupTime` (DNS + TCP + TLS + TTFB) from `transferTime` to compute real Mbps and demote PCDN hosts.
2. **MPEG-DASH on `AVPlayer` + Fallback to Metal/FFmpeg (`THLPlayerCore`)**
   `AVPlayer` doesn't consume raw split-stream DASH manifests natively out of the box. We intercept a custom `bilibili://` scheme inside `BilibiliVideoResourceLoaderDelegate`, parse SIDX byte ranges (`SidxParseUtil`), and serve segments through `MediaRangeDownloader` + `MediaBytePipe`. Alongside that, `THLPlayerCore` wraps our FFmpeg/Metal renderer with independent first-frame-decoded / first-frame-rendered instrumentation.
3. **Unobtrusive tvOS Info Overlay (`THLPlayerInfoOverlayView`)**
   Big full-screen modal sheets break immersion. We built a **1720×310pt** bottom glass island using `UIGlassEffect` + explicit `UIFocusGuide` anchors across 4 tabs (Video Info, Episodes, Creator Videos, Related), keeping **71% of the upper video canvas completely clear** while allowing smooth D-pad navigation.

*(Project screenshots: `./images/01_Home_HotFeed.jpg`, `./images/03_Player_DanmakuFullscreen.png`)*

Happy to share details on `UIGlassEffect` fallbacks on pre-tvOS 26 devices, Brotli WebSocket framing (`LiveDanMuProvider`), or `CommonPlayerPlugin` design!

---

## 三、 发帖避坑指南与高赞回复话术建议

### 1. Reddit 发帖避坑清单
- **明确分发形式与免责边界**：不要声称已在 App Store 上架；清晰说明是通过 Xcode 自编译或 unsigned IPA（GitHub Releases）分发，并保留开源非商业声明。
- **在 `r/iOSProgramming` 突出工程细节而非功能推销**：Reddit 工程师最喜欢看“为什么选择顺序 256KB Range 测速而不是并发测速”、“如何用 `UIFocusGuide` 防止 tvOS 焦点丢锁”这类硬核干货。
- **截图真实性**：`./images/01_Home_HotFeed.jpg`、`./images/02_Detail_VideoOverview.jpg`、`./images/03_Player_DanmakuFullscreen.png` 均为真实界面，可直接贴图；遇到尚未截图的子页面不要虚构画面。

### 2. 高频质疑与专业回复话术

- **Q1: "Why use UIKit (`UICollectionViewDiffableDataSource`) instead of pure SwiftUI for tvOS?"**
  > "Great question! On tvOS, complex nested feeds, marquee title scrolling on focus (`BLMotionCollectionViewCell`), custom `UIFocusGuide` routing in the 1720×310pt bottom player island, and `THLCinematicTransition` spatial depth animations are still much more predictable in UIKit. Meanwhile, we embed SwiftUI components via `UIHostingController` for modular HUDs like `THLPlayerStatusView` and `THLSettingsCardView`."

- **Q2: "Doesn't sequential CDN probing delay video startup?"**
  > "Good catch—we actually tuned two separate sample sizes in `CDNDiagnostics.swift`! Manual diagnostics in the menu fetch 2MB per host for stable graphs, while pre-roll startup uses a tiny **256KB** probe with a 3-second cap. On a decent connection that finishes in a couple hundred milliseconds—far cheaper than getting stuck buffering for 10 seconds on an overloaded PCDN node."

- **Q3: "Is an Apple Developer account required to install it?"**
  > "Yes, since it's distributed as source / unsigned IPA builds for Apple TV rather than the official App Store, you'll either build via Xcode/Fastlane (`fastlane build_unsign_ipa`) or sign with your own developer certificate. Feel free to drop by our Telegram group (`@tanghulutvos`) if you run into signing questions!"
