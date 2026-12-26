# THLHosts — Reddit 社区深度分享系列（英文）

> **运营目标**：面向苹果生态高级用户、网络工程师与安全审计极客，以工程严谨度（Apple TN3120/TN3134 数据面合规、字节守恒、真 TCP/吞吐测速、Keychain 鉴权 Local API、幂等回滚）建立专业信任。
> **推荐 Subreddit 矩阵**：
> 1. `r/macapps`（macOS 原生双模架构、4大分类14模块 HIG、`NSStatusItem` 单图标设计、独立弹出抓包窗口、异常断网自动恢复）
> 2. `r/appletv`（原生 tvOS 网络规则分流、测速与实时抓包工具展示，稀缺度极高）
> 3. `r/iOSProgramming` / `r/SwiftUI`（聚焦 SwiftUI + AppKit + Network Extension 跨 macOS/iOS/tvOS 架构与 `AccessibilityIdentifiers` + XCUITest + Maestro 双轨测试体系）
> 4. `r/networking` / `r/privacy`（聚焦严格数据面边界区分、拒绝猜测进程归属、HAR 脱敏、无假样本真实诊断与零默认遥测）

---

## Post 1: Community Showcase (适合 `r/macapps` / `r/networking`)

### 建议标题
**We built THLHosts — a local-first, native SwiftUI/Network Extension traffic manager, rule router, and HTTP/DNS debugger for macOS, iOS, and Apple TV**

### 配图建议
- 附图展示：`./images/ios_01_dashboard.png`、`./images/ios_traffic_detail_overview.png`、`./images/ios_rule_simulator.png`、`./images/tvos_02_traffic_live.png`（发 macOS 贴时注明目前公开截图为 iOS/tvOS 实机图，`[待补充 macOS 桌面端实机截图]`）

### 正文内容
Hi r/macapps,

We wanted a single, native Apple-ecosystem tool where we could manage proxy nodes, explainable routing rules, Hosts/DNS overrides, JavaScript rewrites, and traffic inspection—without juggling three separate apps or leaking private subscription links to online converters.

So we built **THLHosts** (`com.never88gone.thlhosts`) using **SwiftUI + AppKit + Apple Network Extension + lwIP**, targeting **macOS 14+ (Apple Silicon priority), iOS, and tvOS**.

### What makes it engineering-first (and different from typical wrappers)
1. **No Black-Box Routing & Zero Cross-Host Leakage**:
   * Supports 27+ rule dimensions (`DOMAIN*`, `IP-CIDR*`, `GEOIP`, `IP-ASN`, case-sensitive wildcard `PROCESS-NAME`, `USER-AGENT`, `URL-REGEX`, port ranges, `SUBNET` SSID/BSSID, `AND/OR/NOT`, `RULE-SET`, `SCRIPT`, `FINAL`).
   * Includes a live **Rule Simulator** that tests any URL in ~190 μs and shows the exact matched rule and policy.
   * For plaintext HTTP/1.x over keep-alive/pipeline connections, every request is re-evaluated individually against the frozen rule snapshot—subsequent requests to a different Host never leak out through the first Host's outbound connection.
2. **Honest Data Planes & Verifiable Process Attribution**:
   * Explicitly separates System HTTP/HTTPS/SOCKS Proxy sessions, Transparent Proxy TCP/UDP flows, and VIF/Packet Tunnel raw IP packets (following Apple TN3120/TN3134 guidance).
   * In sandboxed builds, it never fakes process attribution via `lsof` or User-Agent guessing—if the data plane doesn't provide a verifiable owner, it honestly labels it "Unknown Process" and explains why.
   * UDP/53 DNS transactions are paired individually (by TxID, QNAME, QTYPE, QCLASS) with strict bidirectional byte conservation across Flat / Domain / App / Protocol views.
3. **Dual-Mode Traffic Inspector & Clean Exports**:
   * Inspect DNS/TCP/TTFB timing breakdowns, Headers / JSON / Raw / Hex views, and copy **cURL** in one click.
   * On macOS, pop out a standalone `1080×720` `TrafficInspectorWindowController` window (`⌘D`) with millisecond-sync back to the main window.
   * HAR 1.2 exports automatically redact `Authorization`, `Cookie`, and `Set-Cookie`; raw captures export as standard PCAP/PCAPNG.
4. **Native Multi-Format Subscriptions & Protocol Matrix**:
   * Locally parses **Clash Verge/Meta YAML** (incl. VLESS Reality), **Shadowrocket Base64**, **V2rayN Base64**, and **Surge INI** concurrently via `DispatchGroup`.
   * Supports HTTP/2 CONNECT, SOCKS5, SS2022, VMess, Trojan, TUIC, Hysteria 2, MASQUE, AnyTLS, Trust Tunnel, SSH, WireGuard, Tailscale, plus explicit compatibility notices for proprietary protocols.
5. **Local-First Security & Crash Recovery**:
   * Start/stop is transactional: if the app or extension crashes, the next launch detects stale proxy/VIF state and restores system networking automatically.
   * Optional Local API (`127.0.0.1:6170`) is **OFF by default**, secured with a 32-byte Keychain key, constant-time auth comparison, and rate limiting (`429`), paired with a signed `thlhosts-cli` outputting strict JSON.
   * Zero default traffic upload or telemetry.

Website & channels: https://www.thltv.com/ | Telegram: https://t.me/tanghulutvos (`[待补充正式下载 / TestFlight 链接]`)

Would love feedback from folks who live inside macOS network tools!

---

## Post 2: Apple TV (tvOS) Niche Showcase (适合 `r/appletv`)

### 建议标题
**We brought a full native network router, rule simulator, and live traffic inspector to Apple TV (tvOS)**

### 配图建议
- `./images/tvos_01_dashboard.png`
- `./images/tvos_02_traffic_live.png`

### 正文内容
Most network utilities ignore tvOS or treat it as an afterthought. As part of building **THLHosts**, we designed a full native **tvOS (`THLHosts-tvOS`)** interface tailored for Siri Remote focus navigation on the big screen.

You can switch outbound modes (Rule / Global Proxy / Direct), run concurrent speed tests across nodes, inspect Hosts & DNS resolutions, test routing rules in the simulator, and monitor live captured traffic flows directly from your Apple TV.

Check out the project ecosystem at https://www.thltv.com/ or join our community at https://t.me/tanghulutvos.

---

## Post 3: Engineering & Testing Architecture Deep Dive (适合 `r/SwiftUI` / `r/iOSProgramming`)

### 建议标题
**How we built a dual-track UI automation suite (XCUITest + Maestro) and strict AppKit/SwiftUI single-window contracts for a 14-module macOS/iOS/tvOS network app**

### 正文内容
A few architectural notes from building **THLHosts** across macOS, iOS, and tvOS:

1. **Single-Instance & Single-Window Enforcement on macOS**:
   * We paired App Group `fcntl` cross-process file locking with a strict single-window policy: `⌘N` never spawns duplicate main windows, `⌘,` reuses the settings tab inside the main `NavigationSplitView`, and only `TrafficInspectorWindowController` (`1080×720`, `isReleasedWhenClosed = false` with `orderOut` on close + disconnected-display frame recovery) is allowed as a detachable singleton window.
   * The Menu Bar uses a single `NSStatusItem` (never parallel `MenuBarExtra` or jittering arrow text in the bar itself).
2. **Zero-Flicker 3-State Theme (`auto` / `light` / `dark`)**:
   * `UserDefaults` `"appThemeMode"` is read synchronously inside `applicationWillFinishLaunching` to configure `NSApp.appearance` before the first `NSWindow` renders, eliminating light-to-dark FOUC, while `effectiveAppearanceDidChangeNotification` uses a 50ms debounce.
3. **Real Diagnostics Only (No Fake Ping/Speeds)**:
   * Latency probes use real TCP 3-way handshakes (explicitly labeled "TCP Latency", never mislabeled as ICMP). Throughput tests stream bounded `Range` GET / POST payloads over user-supplied HTTPS endpoints and compute MiB/s from monotonic wall-clock time.
4. **Dual-Track UI Testing**:
   * Native `XCUITest` (`THLHostsNavigationUITests` for 14/17 macOS modules & `THLHostsIOSNavigationUITests` for iOS) + declarative **Maestro** flows (`run_all_ios.yaml`), driven by a single `AccessibilityIdentifiers` source of truth and `UIAutomationScenarioDriver` launch flags.

Happy to share details on Network Extension sandboxing, `JavaScriptCore` `$httpClient` timeouts, or `NavigationSplitView` state management!

---

## Post 4: 发帖避坑指南与评论区 Q&A 回复话术

### 发帖避坑指南
1. **切勿宣称“完全破解/支持某竞品闭源私有协议”**：PRD 中已明确约定，对于 Snell、Ponte、Smart Group 等专有能力，必须坦诚说明“采用公开规范、自有实现或合法兼容迁移策略”，在 `r/networking` / `r/macapps` 这样严谨说明会赢得极高尊重。
2. **不要拿“截图存在”吹嘘功能已完成**：强调工程对真实链路、字节守恒、异常回滚的重视，符合极客社区价值观。
3. **明确区分平台截图**：当前公开图文包含 iOS 实机与 tvOS 大屏截图，若在 `r/macapps` 发帖时如实说明 macOS 桌面截屏即将补齐，避免被质疑“图不对题”。

### 常见评论回复话术预设
- **Q1: "Is this a Surge clone? How do you handle proprietary protocols like Snell?"**
  > **A**: It targets functional parity for Surge-style workflows (including importing/round-tripping standard Surge INI configs), without copying any proprietary code, UI assets, or closed protocols. For proprietary protocols without public specs like Snell, we provide transparent compatibility/migration handling rather than claiming native closed-protocol equivalence.
- **Q2: "Does HTTPS MITM decrypt everything automatically?"**
  > **A**: No. The MITM domain list is empty by default. Decryption only happens on domains you explicitly add after generating and trusting the local RSA-2048 Root CA in `System.keychain`. Otherwise, Traffic Inspector only shows connection metadata and visible SNI.
- **Q3: "What happens if the app crashes while Enhanced Mode / System Proxy is active?"**
  > **A**: Proxy/VIF activation is transactional with an idempotent rollback path. If the app terminates abnormally, the next launch checks for leftover system proxy or VIF routes and automatically restores your network settings.
