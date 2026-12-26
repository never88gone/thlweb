# THLHosts — X (Twitter) & Facebook 推广系列（英文）

> **中文摘要（方便运营团队查阅）**：
> - **X (Twitter)**：包含 1 组 8 条连贯的 Launch Thread（展示 macOS 14+ / iOS / tvOS 原生三端网络管理与调试能力、多协议与订阅兼容、27+ 维规则与微秒模拟器、双模抓包详情、Hosts/DNS 探测、Root CA/JS 沙盒、隐私安全架构），以及 4 条单功能 Feature Spotlight 推文。
> - **Facebook**：包含 1 篇多图 Carousel 长贴 + 3 篇针对开发者/进阶网络用户/Apple TV 客厅场景的广告贴文。
> - **图片与链接核实**：全部采用真实复制至 `./images/` 的 iOS 与 tvOS 截图及官方 `app_icon.png`，macOS 桌面端截图标注 `[待补充 macOS 桌面端实机截图]`；所有链接严格使用 `https://www.thltv.com/` 与 `https://t.me/tanghulutvos`。

---

## Part 1: X (Twitter) Launch Thread (8 Tweets)

### Tweet 1/8 — Hook & Apple Ecosystem Intro
**配图**：`./images/ios_01_dashboard.png`

Meet **THLHosts** — a native, rule-centric network traffic manager, proxy console, and protocol debugger built for **macOS 14+, iOS, and Apple TV (tvOS)**.

Visually inspect every connection, explain every routing rule in microseconds, and debug HTTP/DNS without leaking your data to third-party servers. 🧵👇

---

### Tweet 2/8 — Native Multi-Format Subscriptions & Protocol Matrix
**配图**：`./images/ios_subscriptions_management.png`

Stop pasting private subscription links into random online converters.

THLHosts natively parses & refreshes concurrently (`DispatchGroup`):
📦 Clash Verge / Clash Meta (YAML, incl. VLESS Reality & `xtls-rprx-vision`)
🚀 Shadowrocket (Base64)
⚡ V2rayN / V2Ray (Base64)
📄 Surge INI (round-trip lossless)

Supporting HTTP/2, SOCKS5, SS2022, VMess, Trojan, TUIC, Hysteria 2, WireGuard, Tailscale & more.

---

### Tweet 3/8 — Explainable Routing & Microsecond Rule Simulator
**配图**：`./images/ios_rule_simulator.png`

Ever wonder *why* a request went DIRECT instead of PROXY?

THLHosts supports 27+ rule dimensions (`PROCESS-NAME`, `USER-AGENT`, `DEST-PORT` ranges, `GEOIP`, `ASN`, `SUBNET`, `AND/OR/NOT`, `RULE-SET`)—plus a **live Rule Simulator** that evaluates any URL in **~190 μs** and tells you the exact line matched.

And yes: different Hosts inside the same HTTP/1.x keep-alive connection are re-evaluated per transaction with zero cross-route leakage!

---

### Tweet 4/8 — Built-in Open-Source RuleSets (8 Presets)
**配图**：`./images/ios_05_open_rulesets.png`

Don't want to write rules from scratch?

THLHosts ships with 8 curated open-source RuleSets (1,840+ rules, incl. ACL4SSR BanAD, ChinaDomain, ProxyLite, LAN private ranges) with 1-click batch updates and per-set policy overrides (`DIRECT` / `REJECT` / `PROXY`).

---

### Tweet 5/8 — Deep Traffic Inspector & Detachable macOS Window
**配图**：`./images/ios_traffic_detail_overview.png`（副图可选 `./images/ios_traffic_request_headers.png`）

Debug like a pro across all your Apple devices:
🔍 Flat / Domain / App / Protocol views
⏱️ DNS / TCP / TTFB timing breakdown & byte-conserved UDP/53 DNS pairing
📄 Headers / JSON / Raw / Hex views + 1-click **cURL** copy
🔒 Auto-sanitized HAR 1.2 & standard PCAP/PCAPNG export

On macOS, pop out a standalone `1080×720` Traffic Inspector window (`⌘D`) with millisecond-sync back to the main window.

---

### Tweet 6/8 — Hosts, Sub-Millisecond DNS & Controlled MITM / JS
**配图**：`./images/ios_hosts_dns_lookup.png`

Developer utilities built right into the core:
🌐 Static Hosts + batch editor + built-in **DNS Lookup** (DoH / DoH3 / DoQ / DoT / Fake-IP)
🔐 Explicit-consent HTTPS MITM (empty domain list by default, 10-year RSA-2048 Root CA)
🧩 Hot-swappable `.sgmodule` modules & JavaScriptCore sandbox (`$httpClient` with 5s timeout guard)

---

### Tweet 7/8 — Apple TV (tvOS) & macOS Pro Ergonomics
**配图**：`./images/tvos_02_traffic_live.png`

Yes, **even Apple TV (tvOS)** gets a full native dashboard & live traffic capture UI.

On macOS:
• Single-icon `NSStatusItem` Menu Bar with live per-process speeds & `⌘C` Copy Terminal Proxy Command
• Default-OFF Local HTTP API (`127.0.0.1:6170`) w/ 32-byte Keychain key + `thlhosts-cli` (JSON)
• Idempotent network rollback on crash or failure—never leave your Mac offline.

---

### Tweet 8/8 — CTA
**配图**：`./images/app_icon.png`

Local-first. Zero default telemetry. Built with SwiftUI, AppKit & Apple Network Extension.

Follow THLHosts updates & early beta access:
🌐 Website: https://www.thltv.com/
💬 Telegram: https://t.me/tanghulutvos
`[待补充正式 App Store / TestFlight / DMG 下载链接]`

---

## Part 2: X (Twitter) Feature Spotlight Tweets

### Spotlight 1 — Speed & Node Selection
**配图**：`./images/ios_02_nodes_speed.png`

Latency-aware routing without guesswork.
THLHosts tests your proxy nodes concurrently across Trojan, Hysteria 2, VMess, VLESS Reality, and SS2022—supporting `Select`, `URL-Test`, `Fallback`, `Load-Balance`, `Smart`, and `Subnet` policy groups with loop detection and clear switch reasons. ⚡

https://www.thltv.com/

---

### Spotlight 2 — Traffic Request Headers & cURL
**配图**：`./images/ios_traffic_request_headers.png`

Inspecting API calls on iPhone or Mac shouldn't require juggling three apps.
THLHosts gives you Headers, formatted JSON, Raw payload, and Hex dump right inside the Traffic Inspector—plus 1-tap cURL export and credential-sanitized HAR 1.2 exports. 🔍

---

### Spotlight 3 — Rule Simulator
**配图**：`./images/ios_rule_simulator.png`

Stop guessing why traffic routed the wrong way.
Test any URL in THLHosts' live **Rule Simulator** and see the exact `#RULE-SET` match and outbound policy in ~190 microseconds—covering 27+ rule types including `PROCESS-NAME` and `USER-AGENT`. 🎯

---

### Spotlight 4 — Apple TV (tvOS) Live Traffic Capture
**配图**：`./images/tvos_01_dashboard.png`

Running a network utility natively on **Apple TV 4K**?
THLHosts brings real-time traffic inspection, rule-based routing, Hosts mapping, and node speed testing straight to tvOS with full Siri Remote focus navigation. 📺⚡

---

## Part 3: Facebook 推广系列

### Post 1 — Product Overview Carousel Ad (产品全景多图贴)
- **配图卡片顺序**：
  - Card 1: `./images/ios_01_dashboard.png` — *All-in-One Apple Network Console*
  - Card 2: `./images/ios_02_nodes_speed.png` — *Multi-Protocol Nodes & Concurrent Speed Test*
  - Card 3: `./images/ios_03_traffic_inspector.png` — *Real-Time Traffic & DNS Inspector*
  - Card 4: `./images/ios_rule_simulator.png` — *Microsecond Explainable Rule Simulator*
  - Card 5: `./images/ios_hosts_dns_lookup.png` — *Hosts Editor & Live DNS Lookup*
  - Card 6: `./images/tvos_02_traffic_live.png` — *Native macOS, iOS & Apple TV Support*
- **Headline**: `THLHosts — Visual Rule Routing, Proxy & Deep Packet/HTTP Inspector for Apple Devices`
- **Primary Text**:
  Developers and network power users shouldn't have to juggle hand-edited `/etc/hosts`, opaque proxy clients, and conflicting packet sniffers.

  **THLHosts** brings proxy management, explainable routing rules, DNS/Hosts tools, JS request rewriting, and real-time traffic inspection into one local-first native app across **macOS 14+, iOS, and Apple TV (tvOS)**.

  🚀 **Key Highlights:**
  • **Multi-Client Subscription Compatibility**: Natively parse Clash Meta (YAML), Shadowrocket (Base64), V2rayN (Base64), and Surge INI without third-party cloud converters.
  • **27+ Routing Rules & Live Simulator**: Route by domain, IP, GeoIP/ASN, `PROCESS-NAME`, `USER-AGENT`, or `SUBNET`—and verify matches in under 200 microseconds.
  • **Deep Traffic Inspector**: View DNS/TCP/TTFB breakdowns, Headers/JSON/Raw/Hex, copy cURL in one click, and export credential-redacted HAR or standard PCAP/PCAPNG.
  • **Rock-Solid Safety**: Atomic start/stop with automatic network rollback on crash, Keychain-secured Local API (`127.0.0.1:6170`), and zero default telemetry.

  Explore THLHosts at https://www.thltv.com/ or join https://t.me/tanghulutvos.
- **CTA**: `Learn More` → `https://www.thltv.com/`

---

### Post 2 — Scenario Ad: Developers & API Debugging (开发者调试场景)
- **配图**：`./images/ios_traffic_detail_overview.png`
- **Headline**: `See Which Process Sent Every Request, Which Rule Matched & Why`
- **Primary Text**:
  Debugging APIs or tracking down rogue background calls?
  THLHosts correlates your process name, matched routing rule, final outbound node, and exact DNS/TCP/TTFB timings in one clean view—with built-in Hosts mapping, JavaScriptCore `$httpClient` rewrites, and a detachable `1080×720` macOS inspector window (`⌘D`).
- **CTA**: `Learn More` → `https://www.thltv.com/`

---

### Post 3 — Scenario Ad: Multi-Subscription & RuleSets (多协议与规则集场景)
- **配图**：`./images/ios_05_open_rulesets.png`
- **Headline**: `Import Clash, Shadowrocket & V2Ray Subscriptions Natively — No Online Converters`
- **Primary Text**:
  Keep your private subscription URLs off third-party conversion websites. THLHosts natively decodes Clash Meta YAML, Shadowrocket, V2rayN, and Surge configurations locally, pairs them with 8 built-in open-source RuleSets (1,840+ rules), and runs concurrent speed tests across Trojan, Hysteria 2, VLESS Reality, WireGuard, and more.
- **CTA**: `Learn More` → `https://www.thltv.com/`

---

### Post 4 — Scenario Ad: Apple TV & Cross-Device Ecosystem (tvOS 大屏生态场景)
- **配图**：`./images/tvos_01_dashboard.png`
- **Headline**: `Full Network Control & Live Traffic Inspection on Apple TV (tvOS)`
- **Primary Text**:
  Built natively for macOS, iPhone, AND Apple TV 4K. Manage outbound modes, test node latency, edit Hosts entries, and inspect live network flows right on your living room screen with THLHosts.
- **CTA**: `Learn More` → `https://www.thltv.com/`
