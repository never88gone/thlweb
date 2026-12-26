# 11 - 糖葫芦投送 (THLAirDrop) X (Twitter) 与 Facebook 推广系列

> **中文运营摘要（方便团队查阅）**：
> - **海外核心定位**：**THLAirDrop (糖葫芦投送)** —— **HarmonyOS NEXT Native P2P File & Text Transfer Client**, 100% compatible with the open-source **LocalSend** ecosystem across Windows, macOS, Linux, iOS, and Android.
> - **X (Twitter)**：6 条连载 Launch Thread（涵盖 HarmonyOS NEXT ArkTS + C++ NAPI 架构、LocalSend 跨平台互通、1GiB 大文件实测与后台保活、防爆破 PIN 码与原子重命名保护、零服务器隐私承诺）+ 3 条单功能 Spotlight 推文。
> - **Facebook**：1 篇全景 Carousel 贴 + 3 篇场景化广告（鸿蒙与 Mac/PC 无缝传大文件、纯单机零云端隐私、智能队列与快速保存）。

---

## Part 1：X (Twitter) 首发 Launch Thread（6 条连载）

### Tweet 1/6 (Hook + 鸿蒙原生定位)
**配图**：`./images/home.png`

AirDrop only works inside Apple’s walled garden. What if you're on **HarmonyOS NEXT** and need fast, lossless file transfers with **Windows, macOS, Linux, iOS, or Android**?

Meet **THLAirDrop (糖葫芦投送)** — a native HarmonyOS NEXT P2P transfer app compatible with the **LocalSend** protocol.

Zero cloud. Zero cables. Zero data limits. 🧵👇

---

### Tweet 2/6 (ArkTS + C++ NAPI Hybrid Performance)
**配图**：`./images/send.png`

1/ **Native ArkUI + C++ NAPI Hybrid Engine**

Instead of choking the UI thread on large transfers, we offloaded socket I/O and disk writes to a **multi-threaded C++ NAPI backend** with `renameat2(RENAME_NOREPLACE)` atomic commits.

Real device LAN benchmark:
• **1 GiB file**: ~91–103s (SHA-256 verified)
• **4K PNG (20 MB)**: ~2.2s
• **1080p MP4 (24 MB)**: ~2.6s

---

### Tweet 3/6 (Background Reliability & Smart Discovery)
**配图**：`./images/history.png`

2/ **Built for Real-World Networks & Background Tasks**

• **ContinuousTask (`DATA_TRANSFER`)**: Press Home and switch apps—256 MiB+ transfers keep running cleanly in the background.
• **Live Presence**: 2s UDP heartbeats, 6s weak-signal warning, 15s auto-cleanup, plus a 1.2s pre-send probe.
• **Fallback**: Manual IP scan (port `53317`) & QR link input when routers block multicast.

---

### Tweet 4/6 (Security: Quick Save, 30s Timeout & PIN Brute-Force Guard)
**配图**：`./images/settings.png`

3/ **Smart Protection on Public Wi-Fi**

• **3-Mode Quick Save**: Off (30s confirmation countdown), Favorites, or On.
• **PIN Guard**: Enable a PIN code with built-in brute-force protection—**5 wrong attempts trigger a 60s IP lockout** (`429 Retry-After`).
• **Collision Safety**: Auto-rename `(1)`, overwrite, or skip identical files safely.

---

### Tweet 5/6 (100% Serverless Local Privacy)
**配图**：`./images/privacy.png`

4/ **Pure Serverless P2P Privacy**

No accounts. No external relay servers. No telemetry.

Every file, photo, and text snippet travels directly between your physical devices over your local Wi-Fi—and stays off the cloud forever.

---

### Tweet 6/6 (Huawei AppGallery & GitHub CTA)
**配图**：`./images/thlsend.png`

5/ **Get THLAirDrop Today**

Send files, media, or clipboard text effortlessly between HarmonyOS NEXT and every desktop/mobile OS running LocalSend.

📱 Huawei AppGallery: https://appgallery.huawei.com/app/detail?id=com.never88gone.airdrop
💻 GitHub Repo: https://github.com/never88gone/localsend_never88gone
🌐 Website: https://www.thltv.com/

---

## Part 2：X (Twitter) 单功能 Feature Spotlight 推文（3 条）

### Spotlight 1：ArkTS + C++ NAPI 1 GiB 大文件实测
**配图**：`./images/home.png`
> Moving 1 GiB files between **HarmonyOS NEXT** and **Windows / macOS** shouldn't require a USB cable.
>
> **THLAirDrop** pairs declarative **ArkUI** with a multi-threaded **C++ NAPI** engine (`renameat2` atomic commits + `DATA_TRANSFER` background ContinuousTask) for verified, full-speed LAN transfers. ⚡️

### Spotlight 2：全平台 LocalSend 互通 + 手动扫描穿墙
**配图**：`./images/send.png`
> Files, media, or quick text snippets—send across **HarmonyOS, Windows, macOS, Linux, iOS & Android** over port `53317`.
>
> Router blocking UDP multicast? **THLAirDrop** includes Manual IP Scan + QR link input so your devices still connect directly. 📡

### Spotlight 3：PIN 码 5 次错误封禁 60 秒 + 传输历史预览
**配图**：`./images/settings.png`
> Public Wi-Fi doesn't have to be risky.
>
> **THLAirDrop** gives you a 30-second receive confirmation countdown, PIN protection with **5-strike / 60-second IP lockout**, and a built-in transfer history viewer with image, MP4 & UTF-8 text preview. 🔒

---

## Part 3：Facebook 推广系列

### 1. 产品全景 Carousel 长贴（Multi-Card Showcase）
- **Headline**: THLAirDrop: Native HarmonyOS NEXT Local File Sharing Compatible With All Platforms
- **CTA Button**: Download on AppGallery (`https://appgallery.huawei.com/app/detail?id=com.never88gone.airdrop`)
- **Carousel 卡片配图建议**：
  - Card 1: `./images/home.png` — *Clean HarmonyOS Native Receive Hub*
  - Card 2: `./images/send.png` — *Send Files, Media & Text Across Any OS*
  - Card 3: `./images/settings.png` — *Custom Port, Alias & PIN Brute-Force Lockout*
  - Card 4: `./images/history.png` — *Timeline History & Built-in File Preview*
  - Card 5: `./images/privacy.png` — *100% Serverless Local P2P Privacy*
- **Primary Text**:
  Bridge the gap between **HarmonyOS NEXT** and every computer or phone you own—without cables, cloud uploads, or mobile data!

  **THLAirDrop (糖葫芦投送)** implements the open **LocalSend** protocol natively using **ArkTS + C++ NAPI**:
  ⚡ **Cross-Platform Freedom**: Transfer seamlessly with Windows, macOS, Linux, iOS, and Android clients.
  📦 **Large-File Ready**: Offloaded C++ socket & disk engine handles 1 GiB+ transfers and stays alive in the background via HarmonyOS `ContinuousTask`.
  🛡️ **Privacy & Security**: 100% offline LAN P2P, Quick Save modes, 30s timeout protection, and 5-attempt PIN lockout.
  📂 **Smart History**: Track every transfer, detect missing files automatically, and preview photos, videos, or text right inside the app.

  Download from Huawei AppGallery today!

---

### 2. 场景化广告贴文 A：跨系统极速传输（HarmonyOS ↔ Mac/Windows）
- **配图**：`./images/send.png`
- **Headline**: Share 4K Photos & 1 GiB Files From HarmonyOS to Mac & PC — No Cables Needed
- **CTA**: Get on AppGallery (`https://appgallery.huawei.com/app/detail?id=com.never88gone.airdrop`)
- **Primary Text**:
  Tired of compressing videos through chat apps or hunting for USB drives? **THLAirDrop** connects your HarmonyOS NEXT phone or tablet directly to Windows, macOS, Linux, iOS, and Android over Wi-Fi at full local network speed.

---

### 3. 场景化广告贴文 B：纯本地零云端隐私（Serverless Privacy）
- **配图**：`./images/privacy.png`
- **Headline**: Pure Offline Local Sharing — Your Files Never Touch Any Cloud Server
- **CTA**: Learn More (`https://www.thltv.com/`)
- **Primary Text**:
  Sending contracts, financial sheets, or personal photos? **THLAirDrop** runs 100% serverlessly on your local Wi-Fi—with zero accounts, zero tracking, and PIN protection that locks out brute-force attempts after 5 wrong tries.

---

### 4. 场景化广告贴文 C：后台保活与精细历史管理（Background & History）
- **配图**：`./images/history.png`
- **Headline**: Reliable Background Transfers + Built-In Media & History Manager
- **CTA**: Download Now (`https://appgallery.huawei.com/app/detail?id=com.never88gone.airdrop`)
- **Primary Text**:
  Switch apps mid-transfer without breaking your upload. Powered by HarmonyOS `DATA_TRANSFER` background tasks, per-file queue controls (skip, retry, prioritize), and an intelligent transfer history log with built-in image, MP4, and text previews.
