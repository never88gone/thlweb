# 糖葫芦重力 (THL Antigravity) — Reddit 社区深度分享系列（英文）

> **运营目标**：以独立开发者真诚分享工程架构与痛点解决思路的口吻切入 Reddit 技术社区，严禁硬广腔调。
> **推荐 Subreddit 矩阵**：
> 1. `r/FlutterDev`（聚焦跨平台架构、`AntigravityClient` 双模抽象、Desktop/Mobile 响应式三栏工作台、mDNS+UDP+子网三模发现实现）
> 2. `r/macapps`（聚焦 macOS `.app` GUI `scutil --proxy` 代理透传、Security-Scoped Bookmarks 双模式沙盒适配、禁用 App Nap 防休眠、快捷键工作流）
> 3. `r/vibecoding` 或 `r/LocalLLaMA` / `r/GeminiAI`（聚焦用手机遥控桌面 AI Coding CLI `agy`、多 Gemini Pro 会员账号池 `5h`/`weekly` 额度监控与切换）
> 4. `r/selfhosted`（聚焦纯本地局域网 HTTP/WebSocket 桥接、零云端中转、28 位高熵 Bearer Token 与零泄密脱敏设计）

---

## Post 1: Community Showcase (适合 `r/macapps` / `r/vibecoding` / `r/GeminiAI`)

### 建议标题
**I built a cross-platform desktop workbench & mobile remote controller for Antigravity CLI (`agy`) — with an encrypted multi-account Gemini Pro switcher**

### 配图建议
- 主图：`./images/app_icon.png` + `[待补充实机截图：desktop_workbench_3pane.png]`
- 副图：`[待补充实机截图：accounts_pool_quota.png]`、`[待补充实机截图：pairing_qr_dialog.png]`

### 正文内容
Hey everyone,

I spend a lot of time running Google's **Antigravity CLI (`agy`)** for coding tasks, and two daily annoyances kept pushing me to build a wrapper/controller for it:

1. **You can't take `agy` with you to the couch.** iOS and Android sandboxes don't let you spawn local dev toolchains, and your actual repos, MCP servers, and Keychain OAuth tokens are all sitting on your Mac or Windows machine.
2. **Quota management across multiple Gemini Pro accounts was tedious.** When a 5-hour window (`5h`) or weekly cap ran dry, I had to manually clear credentials and re-auth in a browser—with no quick way to check which account still had capacity left.

So I built **THL Antigravity (糖葫芦重力)** in Flutter for **macOS, Windows, iOS, and Android**.

### How it works (100% Local-First)
* **Desktop直连 / Host Mode (`DesktopCliEngine`)**: On macOS and Windows, the app spawns `agy -p <prompt> --output-format stream-json` directly against your local workspace, decoding `init`, `step_update` (thinking, tool calls, deltas), and `result` events into collapsible tool trace cards. You can also abort mid-run with `SIGINT`.
* **Built-in LAN Bridge (`HostBridgeServer`)**: The desktop app spins up a local HTTP + WebSocket server on port `:18920` secured by a 28-character random Bearer Token. Your phone scans a `thlagy://pair?...` QR code and drives your desktop workspace remotely.
* **3-Mode LAN Discovery**: Because mDNS (`_thl-agy._tcp`) alone can be flaky on multi-NIC setups or certain routers, the mobile client combines **mDNS + UDP broadcast beacons (`:18921`) + concurrent `/24` HTTP `/health` subnet scanning** (without exposing tokens during discovery).
* **Encrypted Multi-Account Pool (`CredentialVault`)**: It backs up your active OAuth snapshot from macOS Keychain (`service="gemini", account="antigravity"`) or Windows Credential Manager into a local `account_vault_v1.enc` encrypted with a random Nonce + SHA-256 keystream using a `600`-permission 256-bit `.vault_key`. You can add accounts via `agy acp --login` (with automatic rollback if canceled), batch-check `5h` and `weekly` quotas via `agy usage --json`, or 1-click **"Switch to Best Account"** (`0.7 * 5h + 0.3 * weekly`).
* **Zero-Leak Remote Protocol**: Even when you switch accounts from your iPhone, the desktop host only sends sanitized metadata (`email`, `label`, `tier`, `quota`) over the LAN—**OAuth tokens never touch the network**.

### Desktop Ergonomics I Added for Myself
* **3-Pane IDE Layout (`>=1060px`)**: Left dock for unified CLI + IDE conversation history and file tree (with 1-click `@file` insertion); center stream; right inspector for 256KB read-only code preview, prompt timeline/Markdown export, `agy mcp/plugin/agents` inspection, `agy remote-control` daemon controls, and 1-click "Open in Antigravity IDE".
* **macOS GUI Proxy Fix**: Packaged `.app` bundles don't inherit terminal proxy env vars, so it runs `scutil --proxy` and injects `http_proxy` / `https_proxy` before spawning `agy`.
* **No App Nap**: Calls `ProcessInfo.beginActivity` on macOS so your phone doesn't lose connection when you step away.

Website & early info: https://www.thltv.com/ | Telegram: https://t.me/tanghulutvos (`[待补充正式下载 / TestFlight 链接]`)

Happy to answer any questions about the architecture, Keychain handling, or NDJSON streaming!

---

## Post 2: Technical Deep Dive (适合 `r/FlutterDev` / `r/selfhosted`)

### 建议标题
**Architecture notes: Building a unified `AntigravityClient` in Flutter for local macOS/Windows CLI execution + 3-mode LAN mobile remote control**

### 正文内容
Sharing a few engineering lessons from building **THL Antigravity**, a Flutter app that runs on both desktop (as a local CLI host + IDE-style workbench) and mobile (as a remote controller over LAN/tunnel).

### 1. One Interface, Two Implementations (`AntigravityClient`)
Instead of writing separate business logic for desktop and mobile, all screens (`ChatScreen`, `AccountsScreen`, `WorkspaceScreen`) talk to a single abstract `AntigravityClient` interface:
* On desktop (`DesktopCliEngine`), it executes `agy` directly as a subprocess, parses `stream-json` NDJSON lines, and simultaneously exposes those capabilities over `HostBridgeServer` (`:18920` HTTP REST + `/ws`).
* On mobile (`RemoteBridgeClient`), it binds to the exact same state layer (`AppController`, `ChatSessionState`, `AccountPoolState`) over WebSocket + REST. Even a second desktop can act as a remote client.

### 2. Why mDNS Alone Wasn't Enough for LAN Discovery
In testing across home mesh routers, corporate Wi-Fi, and macOS/iOS simulators, mDNS (`nsd` on `_thl-agy._tcp`) occasionally failed to resolve. We layered `DiscoveryService` into three parallel strategies:
1. **mDNS / Bonjour** for standard zero-conf discovery.
2. **UDP Broadcast Responder/Scanner (`18921`)** where desktops emit periodic beacons and reply to subnet discovery packets.
3. **Concurrent HTTP `/24` Subnet Scanner** probing `/health` (which returns only hostname/platform/version, never the Bearer Token).
Pairing is handled via a `thlagy://pair?host=...&port=18920&token=...` QR code (`qr_flutter` + `mobile_scanner`).

### 3. Handling macOS Sandbox vs. Direct DMG Builds
To support both direct DMG distribution and Mac App Store sandboxing (`AppStore.entitlements`), we implemented `MacosBookmarkService` using Security-Scoped Bookmarks so user-selected CLI directories (`~/.local/bin`, `/opt/homebrew/bin`, etc.) persist across launches. For GUI proxy compatibility, `CliEnvironmentService` parses `scutil --proxy` before running `agy`.

### 4. Keeping the Codebase Clean
We enforced a strict rule across `lib/`: one class per file, under 500 lines per file (currently all files are <= 485 lines), and a single source of truth for static colors (`AppColors`) to support dark/light themes cleanly.

Curious how other Flutter desktop devs handle subprocess management, IME-safe `Enter` key bindings (`composing.isValid` checks), and Keychain credential isolation!

---

## Post 3: 发帖避坑指南与评论区 Q&A 回复话术

### 发帖避坑指南
1. **严守社区自荐规则**：`r/macapps`、`r/FlutterDev` 通常规定周末或带 `[Self-Promotion]` / `Showcase` Flair 发帖，发帖前务必阅读版规；不要在标题使用夸大词汇（如 "Best ever", "Revolutionary"），保持工程复盘口吻。
2. **透明说明前提条件**：第一时间坦诚告知用户它需要宿主机安装 Antigravity CLI (`agy 1.5.25+`)，不是独立自带大模型权重的 App。
3. **切勿虚构链接**：如果 TestFlight 或 GitHub Release 尚未公开上架，明确标注当前提供官网信息 (`https://www.thltv.com/`) 与内测社群 (`https://t.me/tanghulutvos`)。

### 常见评论回复话术预设
- **Q1: "Does this send my Google OAuth tokens or source code to your servers?"**
  > **A**: Never. There is no cloud backend at all. All OAuth snapshots stay encrypted locally in `account_vault_v1.enc` (with a `600`-permission 256-bit key), and even when using the mobile app to switch accounts on your desktop, `AccountProfile.toPublicJson()` strips all credentials—tokens never leave your host machine.
- **Q2: "Can I use this outside my home Wi-Fi?"**
  > **A**: Yes. The bridge server runs on HTTP/WebSocket locally (`:18920`), so if you expose it through a VPN (like Tailscale/WireGuard) or reverse proxy with TLS, just toggle **"Enable HTTPS / WSS"** in the host connection dialog.
- **Q3: "What happens if I cancel halfway through adding a new Gemini Pro account?"**
  > **A**: `DesktopAccountService.loginNewAccount()` backs up your current Keychain / Credential Manager snapshot before clearing it for `agy acp --login`. If you cancel or auth fails, it automatically rolls back and restores your previous active account.
