# 11 - 糖葫芦投送 (THLAirDrop) Reddit 社区深度分享系列

> **中文运营摘要**：Reddit 上开源互传工具（LocalSend）和鸿蒙开发者/用户群体关注度极高。发帖基调必须真诚、客观、致敬开源协议并详述鸿蒙原生 C++ NAPI 工程实践——**严禁虚报尚未全量上线的能力**（如鸿蒙端 Mode A 网页下载分享码与入站全量 TLS 仍在演进中，帖内专注呈现已实测落地的本地发现、传输稳定性、C++ NAPI 架构、PIN 保护与大文件验证成果）。

---

## 一、精准匹配的 Subreddit 矩阵

| Subreddit | 社区属性 | 推荐切入角度 |
| :--- | :--- | :--- |
| **r/HarmonyOS** / **r/Huawei** | 纯血鸿蒙与华为设备海外用户社区 | 填补 HarmonyOS NEXT 与 Mac/Windows/Linux/iOS/Android 之间缺乏 AirDrop 级本地直传工具的空白 |
| **r/localsend** | LocalSend 开源协议核心用户社区 | 介绍专为 HarmonyOS NEXT 从零用 **ArkTS + C++ NAPI** 构建的兼容客户端 `THLAirDrop`，开放 GitHub 源码参考与跨端实测数据 |
| **r/selfhosted** / **r/privacy** | 离线隐私与去云化工具爱好者 | 强调“100% Serverless Local P2P”、无云端服务器、PIN 5 错 60s 封禁与零追踪架构 |
| **r/cpp** / **r/SideProject** | 底层工程与跨端独立项目社区 | 分享“为什么放弃纯上层脚本而在 HarmonyOS NEXT 上用 C++ NAPI + `renameat2` + `ContinuousTask` 做高吞吐局域网传输” |

---

## 二、社区首发 Showcase 贴（适用于 r/HarmonyOS、r/Huawei、r/localsend）

### Title
**I built THLAirDrop — a native HarmonyOS NEXT (ArkTS + C++ NAPI) client compatible with LocalSend for fast, serverless LAN file sharing with Windows/macOS/Linux/iOS/Android**

### Image Attachment
- 主贴图：`./images/home.png` + `./images/send.png`（及 `./images/privacy.png`）

### Post Body
Hey everyone,

If you're using **HarmonyOS NEXT**, you probably know the frustration of sharing original-quality photos, 4K videos, or large archives with **Windows, macOS, Linux, or iOS** devices without cables or cloud compression.

I built **THLAirDrop (糖葫芦投送)**—a native HarmonyOS NEXT client built from scratch with **ArkTS (Stage Model) + a C++ NAPI networking/storage core**, designed to talk natively to **LocalSend** clients across every major desktop and mobile OS.

**Key Capabilities & Engineering Details:**
- **True Native Hybrid Architecture**: ArkUI handles the responsive 120Hz UI (phone & tablet adaptive layouts), while socket I/O and disk writes run on a multi-threaded **C++ NAPI** engine (`entry/src/main/cpp/`) using direct file descriptors and atomic `renameat2(RENAME_NOREPLACE)` commits so big transfers never stutter the UI or corrupt existing files.
- **Cross-Platform Discovery**: Uses standard UDP multicast (`53317`) with real 2-second heartbeats (showing a weak-signal hint after 6s, auto-pruning after 15s, and running a 1.2s `/info` probe before sending). Also supports **Manual IP Scan** and QR link entry when routers/NAT block multicast.
- **Verified Large-File & Background Transfers**: Uses HarmonyOS `DATA_TRANSFER` `ContinuousTask` so transfers survive switching back to the home screen. Tested on physical HarmonyOS hardware ↔ Windows LAN roundtrips:
  - **1 GiB binary file**: ~91–103s (SHA-256 matched)
  - **4K PNG (20.29 MB)**: ~2.25s
  - **1080p MP4 (23.88 MB)**: ~2.67s
- **Per-File Queue & Conflict Controls**: Skip individual files mid-batch (`cancel-file`), retry failed items without re-handshaking, or prioritize urgent files. Supports auto-rename `(1)`, overwrite, or skip-if-identical (size + modified timestamp) plus pre-flight disk capacity checks.
- **Privacy & Brute-Force Guard**: 100% serverless local LAN only (zero cloud servers, zero telemetry). Includes 3-mode Quick Save (Off with 30s timeout / Favorites / On) and optional PIN protection with a **5-strike / 60-second IP lockout** (`429 Retry-After`).
- **History & In-App Preview**: Tracks transfer history with background file-existence checks (graying out deleted files) and built-in read-only preview for images, MP4 videos, and UTF-8 text.

**Links:**
- **Huawei AppGallery**: https://appgallery.huawei.com/app/detail?id=com.never88gone.airdrop
- **GitHub Source (`thlairdrop/`)**: https://github.com/never88gone/localsend_never88gone
- **Website**: https://www.thltv.com/

Happy to hear feedback from both HarmonyOS users and LocalSend regulars—especially around multi-NIC networks or router edge cases!

---

## 三、技术深潜讨论贴（适用于 r/localsend / r/cpp / r/SideProject）

### Title
**Why we chose ArkTS + C++ NAPI with `renameat2(RENAME_NOREPLACE)` and RAII request leases for high-throughput LAN transfers on HarmonyOS NEXT**

### Image Attachment
- 配图：`./images/settings.png` + `./images/history.png`

### Post Body
When building a LocalSend-compatible client natively for **HarmonyOS NEXT (`thlairdrop`)**, we ran into several interesting systems engineering challenges while validating 1 GiB+ LAN transfers between HarmonyOS hardware and Windows:

1. **Offloading I/O from ArkCompiler to C++ NAPI**:
   Handling high-bandwidth TCP streams and multi-file staging in ArkTS introduces GC pauses and string/buffer overhead. Moving the REST server, UDP multicast listener, and disk commit pipeline into C++ (`entry/src/main/cpp/`) keeps the UI fluid at 120Hz while saturating Wi-Fi throughput.
2. **Sandbox filesystem trap (`link` vs `renameat2`)**:
   Our initial atomic commit logic used hard links (`link`) for rename-on-collision—which worked in desktop tests but threw HTTP 500 inside the HarmonyOS app sandbox. Switching to `renameat2(..., RENAME_NOREPLACE)` after `flush` + `mtime` + `fsync` + `close` solved it cleanly and gave us deterministic collision handling (`file(1).ext`).
3. **Protecting long uploads with RAII Request Leases**:
   Idle session sweeps (30-minute cleanup) can accidentally kill slow multi-gigabyte uploads if they only check creation time. We introduced an RAII `request_lifetime` lease under the registry lock so active transfers can never be reaped mid-stream.
4. **Thread-safe PIN Guard (`pin_auth_guard.h`)**:
   Tracks per-IP failures using `steady_clock` under a bounded 2048-entry table (eviction-safe against DoS table flooding): 1–4 failures return `401`, and the 5th triggers a fixed 60-second `429 Retry-After` lockout.

If anyone is porting network utilities to HarmonyOS NEXT NAPI or hacking on LocalSend protocol clients, happy to share code pointers from `localsend_never88gone/thlairdrop`!

---

## 四、Reddit 发帖避坑指南与高频回复话术

### 1. 发帖核心避坑清单
- **在 `r/localsend` 发帖时保持对上游开源生态的尊重**：明确说明这是针对 HarmonyOS NEXT（原 Flutter 在纯血鸿蒙上面临系统能力差异与原生生态需求）打造的 **LocalSend 协议兼容原生客户端**，并附上 GitHub 仓库链接，避免被误会成“抄袭改皮”。
- **不夸大当前版本的加密/模式覆盖边界**：根据工程审计文档 `HARMONY_IMPLEMENTATION_AUDIT.md`，如果开发者问到“鸿蒙端接收端 TLS 状态或 Mode A 网页下载分享端”，**务必诚实回答当前真实工程状态**：*Inbound receiving on HarmonyOS currently runs over HTTP on LAN (with TLS certificate fingerprint verification implemented for outbound HTTPS QR targets), and Mode A web-share hosting on HarmonyOS is on the roadmap—while core LAN file/media/text transfers, 1 GiB roundtrips, PIN 5/60 lockout, and background ContinuousTask are live and verified.* 这种工程师级别的诚实在 Reddit 极度加分！

### 2. 高频评论区回复话术模板
- **Q1: "Can it discover devices on campus/office Wi-Fi or HarmonyOS emulator?"**
  > If UDP multicast (`53317`) is blocked by router AP isolation or an emulator's NAT network, tap the Manual Scan / IP entry in the Send tab (or use the QR link dialog) to connect directly to the target device's LAN IP.
- **Q2: "Does it require HarmonyOS NEXT, or does it run on Android-based HarmonyOS 4?"**
  > `THLAirDrop` (`com.never88gone.airdrop`) is built natively with ArkTS & C++ NAPI for **HarmonyOS NEXT (API 11/12+)**. If you're on HarmonyOS 4 (which supports Android APKs), you can run the standard Android LocalSend client directly!
- **Q3: "What happens if I switch apps during a huge transfer?"**
  > Active transfers register a HarmonyOS `DATA_TRANSFER` `ContinuousTask`. We tested pushing a 256 MiB file after pressing Home to background the app, and it completed cleanly with matching SHA-256.
