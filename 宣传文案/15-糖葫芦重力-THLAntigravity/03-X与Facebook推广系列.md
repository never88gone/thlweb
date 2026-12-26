# 糖葫芦重力 (THL Antigravity) — X (Twitter) & Facebook 推广系列（英文）

> **中文摘要（方便运营团队查阅）**：
> - **X (Twitter)**：包含 1 组 7 条连贯的 Launch Thread（重点讲述为何做「桌面直连 `agy` CLI + 手机远程桥接」、多 Gemini Pro 会员账号池加密切换、三模局域网发现扫码、三栏 IDE 工作台与跨源历史接力），以及 4 条针对单核心亮点的 Feature Spotlight 推文。
> - **Facebook**：包含 1 篇多图 Carousel 全景介绍长贴 + 3 篇场景化广告贴文（含 Headline、Primary Text、配图指引与 CTA）。
> - **真实链接说明**：所有外链均严格使用仓库真实官方地址 `https://www.thltv.com/` 与 `https://t.me/tanghulutvos`，未编造任何虚假商店 ID。

---

## Part 1: X (Twitter) Launch Thread (7 Tweets)

### Tweet 1/7 — Hook & Product Introduction
**配图**：`./images/app_icon.png`（或 `[待补充实机截图：desktop_workbench_3pane.png]`）

Meet **THL Antigravity (糖葫芦重力)** — a cross-platform desktop workbench & mobile remote console built specifically for **Antigravity CLI (`agy`)**.

Control your local macOS/Windows coding agents from iOS & Android, and seamlessly rotate between multiple Gemini Pro accounts with zero downtime. 🧵👇

---

### Tweet 2/7 — Why Desktop + Mobile Bridge Architecture
**配图**：`[待补充实机截图：pairing_qr_dialog.png]`

Why not run the CLI directly on mobile?
iOS & Android sandboxes block third-party CLI subprocesses, while your repos, MCP servers, and Keychain credentials live on your computer.

THL Antigravity solves this with a dual-mode `AntigravityClient`:
💻 Desktop runs `agy` natively & hosts a local bridge (`:18920`)
📱 Mobile controls it securely over HTTP/WS

---

### Tweet 3/7 — Multi Gemini Pro Account Pool & Smart Switcher
**配图**：`[待补充实机截图：accounts_pool_quota.png]`

Hit a 5-hour or weekly quota cap mid-refactor?

Our built-in **Account Pool** manages multiple Gemini Pro accounts in a local 256-bit encrypted vault (`account_vault_v1.enc` + `600`-perm key):
✅ 1-click quota check (`5h` & `weekly` via `agy usage --json`)
✅ Auto-switch to best account (`0.7 * 5h + 0.3 * weekly`)
✅ Zero-leak remote API: tokens NEVER leave your desktop!

---

### Tweet 4/7 — 3-Mode LAN Discovery & 1-Second QR Pairing
**配图**：`[待补充实机截图：mobile_remote_chat.png]`

No more typing IP addresses or 28-char tokens on a phone keyboard.

Desktop generates a `thlagy://pair` QR code, and mobile discovers hosts via 3 redundant modes:
📡 mDNS / Bonjour (`_thl-agy._tcp`)
📣 UDP Broadcast Beacons (`:18921`)
🔍 Concurrent `/24` HTTP `/health` subnet scan

Scan once, control anywhere on LAN (or over HTTPS/WSS tunnel).

---

### Tweet 5/7 — 3-Pane IDE Workbench & Native macOS Ergonomics
**配图**：`[待补充实机截图：desktop_workbench_3pane.png]`

On wide screens (`>=1060px`), THL Antigravity becomes a full 3-pane IDE console:
📂 Left: CLI/IDE conversation history + file tree with 1-click `@file` insertion
💬 Center: NDJSON stream-json rendering with collapsible tool traces & `SIGINT` abort
🎛️ Right: Open workspace in Antigravity IDE, launch terminal `agy`, preview files (up to 256KB) & manage MCP/plugins/agents.

---

### Tweet 6/7 — macOS & Developer-First Polish
**配图**：`[待补充实机截图：cli_path_settings.png]`

Built with obsessive attention to real desktop pain points:
🌐 Auto-reads macOS `scutil --proxy` so GUI `agy` runs inherit system HTTP/HTTPS proxies
🔋 Disables macOS App Nap so mobile remote sessions never drop
⌨️ Keyboard-first: `⌘N`, `⌘B`, `⌘I`, `⌘L`, IME-safe `Enter` to send
🔄 Cross-source context handoff between CLI & IDE transcripts

---

### Tweet 7/7 — Call to Action
**配图**：`./images/branding_master.jpg`

Available for **macOS, Windows, iOS, and Android** (requiring Antigravity CLI `agy 1.5.25+`).

Explore the THL Studio lineup & early testing access:
🌐 Website: https://www.thltv.com/
💬 Community: https://t.me/tanghulutvos
`[待补充正式 App Store / TestFlight / Release 下载链接]`

---

## Part 2: X (Twitter) Feature Spotlight Tweets

### Spotlight 1 — Quota Management & Security
**配图**：`[待补充实机截图：accounts_pool_quota.png]`

Juggling multiple Gemini Pro accounts with `agy` CLI?

THL Antigravity backs up your macOS Keychain / Windows Credential Manager snapshots into a local 256-bit encrypted vault, inspects `5h` & `weekly` quotas in batch, and switches to the highest-remaining account in 1 click—with automatic rollback if a login is canceled. 🔒

https://www.thltv.com/

---

### Spotlight 2 — Real-Time NDJSON Stream & Slash Commands
**配图**：`[待补充实机截图：mobile_remote_chat.png]`

Reading raw CLI output on a tiny screen is painful.

THL Antigravity decodes `agy --output-format stream-json` line-by-line into collapsible tool-call cards, syntax-highlighted Markdown, and token stats—complete with `/plan`, `/goal`, `/compact`, `/review` presets and a `SIGINT` kill switch. ⚡

---

### Spotlight 3 — Bridge CLI & IDE History
**配图**：`[待补充实机截图：workspace_preview_prompts.png]`

Started a session in Antigravity IDE, want to finish it from your phone via `agy` CLI?

THL Antigravity aggregates `~/.gemini/antigravity/conversations`, CLI DBs, and SQLite FTS transcripts—letting you filter by `CLI` vs `IDE`, resume with cross-source context handoff, and export full prompt timelines as Markdown. 📝

---

### Spotlight 4 — macOS GUI Proxy Passthrough
**配图**：`[待补充实机截图：cli_path_settings.png]`

Classic macOS dev annoyance: `agy` works in your terminal because of shell proxy env vars, then breaks inside GUI `.app` bundles.

THL Antigravity queries `scutil --proxy` before spawning `agy` and injects `http_proxy` / `https_proxy` automatically—plus Security-Scoped Bookmarks for sandbox compatibility. 🛠️

---

## Part 3: Facebook 推广系列

### Post 1 — Product Overview Carousel Ad (产品全景多图贴)
- **配图卡片顺序**：
  - Card 1: `./images/app_icon.png` — *Control Antigravity CLI Anywhere*
  - Card 2: `[待补充实机截图：desktop_workbench_3pane.png]` — *3-Pane Desktop Workbench*
  - Card 3: `[待补充实机截图：accounts_pool_quota.png]` — *Multi Gemini Pro Account Pool*
  - Card 4: `[待补充实机截图：pairing_qr_dialog.png]` — *1-Second QR LAN Pairing*
  - Card 5: `[待补充实机截图：workspace_preview_prompts.png]` — *MCP, Plugins & Prompt Timeline*
- **Headline**: `THL Antigravity — Cross-Platform Console & Mobile Remote for agy CLI`
- **Primary Text**:
  Love building with Antigravity CLI (`agy`), but hate being chained to your desk—or hitting a quota limit mid-flow?

  **THL Antigravity (糖葫芦重力)** turns your macOS or Windows workstation into an always-ready AI dev host that you can control from your iPhone, Android, or another computer.

  🚀 **What’s inside:**
  • **Local-First Bridge**: Your code, MCP servers, and credentials stay 100% on your machine. Your phone simply connects via encrypted local HTTP/WebSocket (`:18920`) with a 28-character Bearer Token.
  • **Multi-Account Pool**: Safely store multiple Gemini Pro OAuth snapshots in a 256-bit encrypted local vault, monitor `5h` & `weekly` quotas, and auto-switch to the highest-capacity account.
  • **3-Mode LAN Discovery**: mDNS + UDP broadcast (`18921`) + concurrent `/24` subnet scan, plus `thlagy://pair` QR scanning.
  • **3-Pane IDE Workbench**: File tree with `@` reference insertion, collapsible NDJSON tool traces, `CMD+N/B/I/L` shortcuts, and 1-click "Open in Antigravity IDE".

  Learn more and join our beta community at https://www.thltv.com/ or https://t.me/tanghulutvos.
- **CTA Button**: `Learn More` → `https://www.thltv.com/`

---

### Post 2 — Scenario Ad: Mobile Remote Control (移动遥控场景贴)
- **配图**：`[待补充实机截图：pairing_qr_dialog.png]`
- **Headline**: `Step Away From Your Desk Without Stopping Your Coding Agent`
- **Primary Text**:
  Stepping out for coffee while your Antigravity agent refactors a module?
  Scan the QR code on your Mac or Windows screen and take your workspace in your pocket. Review tool calls in real time, insert `@file` references, trigger `/review` or `/compact`, or send `SIGINT` to stop a runaway run—all from iOS or Android, with macOS App Nap disabled so your host stays awake.
- **CTA**: `Learn More` → `https://www.thltv.com/`

---

### Post 3 — Scenario Ad: Multi-Account Quota Pool (多会员切换场景贴)
- **配图**：`[待补充实机截图：accounts_pool_quota.png]`
- **Headline**: `Stop Logging Out & Back In Every Time Gemini Pro Quota Drops`
- **Primary Text**:
  Power users running `agy` in `high` or `max` reasoning effort know the pain of hitting a 5-hour cap right in the zone.
  THL Antigravity wraps macOS Keychain & Windows Credential Manager in a serialized, encrypted vault—letting you batch-refresh `5h` and `weekly` quotas across all your Gemini Pro accounts and switch to the highest-remaining account in one tap. Tokens never leave your desktop.
- **CTA**: `Learn More` → `https://www.thltv.com/`

---

### Post 4 — Scenario Ad: Desktop 3-Pane Console & History Handoff (桌面工作台贴)
- **配图**：`[待补充实机截图：desktop_workbench_3pane.png]`
- **Headline**: `Give Antigravity CLI a True 3-Pane Desktop Workbench`
- **Primary Text**:
  Ditch wall-of-text terminal logs. THL Antigravity gives `agy` a native-feeling 3-pane workspace on macOS and Windows: browse project files and jump into Antigravity IDE in one click, inspect MCP servers/plugins/agents, and unify your CLI & IDE conversation history with full Markdown prompt export.
- **CTA**: `Learn More` → `https://www.thltv.com/`
