# THLNTFS — X (Twitter) 与 Facebook 推广系列

> **运营中文导读**：本文件为海外社媒（X / Facebook）英文推广矩阵。**THLNTFS 最大的海外传播爆点是「macOS 15.4+ Apple FSKit + 纯 Rust 引擎 + 免关闭 SIP + 100% App Sandbox + 开源透明」**，在海外开发者与 Apple Silicon 用户群中极易引发自然转发。
> - **真实链接已核实**：TestFlight `https://testflight.apple.com/join/M4m7u1uJ`、GitHub `https://github.com/never88gone/thlntfs`、官网 `https://www.thltv.com/app/thl-ntfs`。

---

## Part 1: X (Twitter) Launch Thread & Feature Spotlights

### 🧵 Launch Thread (7-Tweet Series)

**Tweet 1/7 — Hook & Big News**
> 💾 Native NTFS read/write on macOS without disabling SIP or installing scary kernel extensions (KEXTs) is finally real.
>
> Meet **THLNTFS** — built on **Apple FSKit** (macOS 15.4+) and a **pure Rust** filesystem engine (`rust-fs-ntfs`), running 100% inside the **App Sandbox**.
>
> Public TestFlight & GitHub repo are live 🧵👇
>
> 🖼️ *Attach:* `./images/01-main.png`

**Tweet 2/7 — Why FSKit + Pure Rust Matters**
> 1/ For years, NTFS on Mac meant either:
> ❌ Rebooting into Recovery to disable SIP / weaken security
> ❌ Installing legacy KEXTs that risk Kernel Panics on every macOS update
>
> THLNTFS runs `THLNTFSFileSystem.appex` strictly in **user space via Apple FSKit**—paired with a memory-safe **pure Rust** NTFS driver. Zero KEXTs. Zero root privilege escalation.
>
> 🖼️ *Attach:* `./images/03-engine.png`

**Tweet 3/7 — Under the Hood: Data Safety First**
> 2/ Speed is nothing if your drive gets corrupted. Inside the Rust engine:
> • Full MFT parsing & `$INDEX_ALLOCATION` B-Tree directory indexing
> • Dynamic cluster chain expansion for large files
> • **2,048-slot (~8 MiB) user-space LRU block cache**
> • **`$LogFile` safe replay & read-only fallback**: detects Windows Fast Startup hibernation locks or metadata inconsistencies and downgrades to read-only automatically!
>
> 🖼️ *Attach:* `./images/03-engine.png`

**Tweet 4/7 — Real Hardware Telemetry (Zero Fake Metrics)**
> 3/ No fake progress bars. THLNTFS queries **IOKit (`IOBlockStorageDriver`)** and **DiskArbitration** directly for:
> • Real MBR / GPT physical partition map
> • Exact device node (`/dev/disk...`) & bus interface
> • Live read & write throughput in **MB/s** with idle/active telemetry
> • Forced dirty-block & journal flush on safe eject
>
> 🖼️ *Attach:* `./images/01-main.png`

**Tweet 5/7 — Menu Bar Popover & Plug-and-Play Automation**
> 4/ Set it once, forget it:
> • Lightweight menu bar assistant for instant **Reveal in Finder** & **Safe Eject**
> • Optional launch at login, auto-mount NTFS drives in R/W mode, system banner notifications, and auto-open in Finder
>
> Plug in your drive and it works like native storage.
>
> 🖼️ *Attach:* `./images/02-popover.png` (and `./images/04-general.png`)

**Tweet 6/7 — 100% App Sandbox & Open Source Transparency**
> 5/ Built to meet strict Mac App Store Sandbox rules:
> • Volume renaming & Spotlight toggle (`.metadata_never_index`) use standard `NSOpenPanel` user folder authorization
> • Erase & First Aid hand off safely to Apple Disk Utility
> • Zero telemetry, zero accounts, zero ad SDKs (`PrivacyInfo.xcprivacy` compliant)
> • Open-source Rust stack (`Apache-2.0 / MIT`)
>
> 🖼️ *Attach:* `./images/05-about.png`

**Tweet 7/7 — Try TestFlight & Star on GitHub**
> 6/ Running **macOS 15.4 or later**? Try **THLNTFS** today!
>
> 🚀 Join TestFlight: https://testflight.apple.com/join/M4m7u1uJ
> 💻 GitHub Repo: https://github.com/never88gone/thlntfs
> 🌐 Website: https://www.thltv.com/app/thl-ntfs
>
> *(First-time tip: enable THLNTFS in System Settings → General → Login Items & Extensions → File System Extensions!)*
>
> 🖼️ *Attach:* `./images/05-about.png`

---

### ✨ Feature Spotlight Tweets

#### Spotlight 1: Rust + Apple FSKit Hook (Developer & Rust Audience)
> Writing a macOS filesystem extension in **pure Rust** on top of **Apple's FSKit** (`macOS 15.4+`):
> 🦀 `rust-fs-ntfs` + `rust-fs-core` (Apache-2.0 / MIT)
> 🛡️ 100% App Sandbox — no KEXTs, no disabling SIP
> 🔒 `$LogFile` replay + automatic read-only protection on hibernation locks
>
> Check out the repo & TestFlight:
> https://github.com/never88gone/thlntfs
> https://testflight.apple.com/join/M4m7u1uJ
>
> 🖼️ *Attach:* `./images/03-engine.png`

#### Spotlight 2: Menu Bar Convenience
> Plugged in a Windows NTFS drive on your Mac?
>
> With **THLNTFS**, your menu bar assistant lets you check driver readiness, reveal the volume in Finder, or force-flush & safely eject in one click—no kernel hacks required on macOS 15.4+. 💾
>
> 🚀 TestFlight: https://testflight.apple.com/join/M4m7u1uJ
>
> 🖼️ *Attach:* `./images/02-popover.png`

#### Spotlight 3: IOKit Real Throughput
> Ever wonder whether your external NTFS SSD is actually writing or sitting idle?
>
> **THLNTFS** pulls live `IOBlockStorageDriver` throughput directly from **IOKit** alongside real MBR/GPT partition layouts from **DiskArbitration**. Zero simulated metrics. ⚡
>
> 👉 https://www.thltv.com/app/thl-ntfs
>
> 🖼️ *Attach:* `./images/01-main.png`

#### Spotlight 4: Quick Setup Tip (MBR `0x07` Trivia)
> Quick macOS tip for dual-booters: if Disk Utility ever labels your MBR NTFS drive as "ExFAT", don't panic—both share MBR type `0x07 (Windows_NTFS)`!
>
> **THLNTFS** handles the real NTFS filesystem safely in user space via FSKit + Rust.
>
> Try the beta: https://testflight.apple.com/join/M4m7u1uJ
>
> 🖼️ *Attach:* `./images/04-general.png`

---

## Part 2: Facebook Campaign Series

### 📘 Post 1: Product Panorama Carousel Ad (5 Slides)

- **Campaign Objective**: Beta Installs (TestFlight) & Open-Source Community Growth
- **Carousel Slides**:
  1. `./images/01-main.png` — *Headline*: **Native NTFS Read/Write on macOS 15.4+**
  2. `./images/03-engine.png` — *Headline*: **Apple FSKit + Pure Rust Safety Engine**
  3. `./images/02-popover.png` — *Headline*: **1-Click Menu Bar Mount & Safe Eject**
  4. `./images/04-general.png` — *Headline*: **Auto-Mount & Finder Integration**
  5. `./images/05-about.png` — *Headline*: **100% App Sandbox · Zero KEXT · Open Source**
- **Primary Text**:
  > Stop disabling macOS System Integrity Protection (SIP) or risking kernel panics just to write to a Windows NTFS drive.
  >
  > **THLNTFS** is built natively for **macOS 15.4+** using **Apple's user-space FSKit** and a **pure Rust** NTFS driver (`rust-fs-ntfs`). Everything runs cleanly inside the **App Sandbox**—zero kernel extensions, zero root escalation, zero ads or cloud tracking.
  >
  > ✅ **Safe by Design**: `$LogFile` journal replay & automatic read-only fallback when Windows Fast Startup locks are detected
  > ✅ **Real Hardware Telemetry**: Live IOKit MB/s read/write rates & DiskArbitration MBR/GPT partition map
  > ✅ **Effortless Workflow**: Lightweight menu bar popover, auto-mount, Finder integration & Spotlight index control
  > ✅ **Transparent & Open Source**: Built on Apache-2.0 / MIT Rust crates
  >
  > 🚀 Join the free Public TestFlight: https://testflight.apple.com/join/M4m7u1uJ
  > 💻 Explore GitHub: https://github.com/never88gone/thlntfs
- **Call to Action (CTA)**: **Download / Join Beta** → `https://testflight.apple.com/join/M4m7u1uJ`

---

### 📘 Post 2: Scenario Ad — Security-Conscious Mac Users

- **Image**: `./images/05-about.png`
- **Headline**: **Read & Write NTFS Without Disabling SIP**
- **Primary Text**:
  > Most third-party NTFS drivers for Mac rely on outdated kernel extensions or ask you to weaken your Mac's security in Recovery Mode.
  >
  > **THLNTFS** takes advantage of **Apple FSKit** on **macOS 15.4+** so your NTFS driver runs strictly in a sandboxed user-space extension—backed by a memory-safe Rust engine and a zero-telemetry privacy policy.
  >
  > Test it on your Mac today via TestFlight!
- **CTA**: **Try TestFlight** → `https://testflight.apple.com/join/M4m7u1uJ`

---

### 📘 Post 3: Scenario Ad — Creators, Video Editors & Dual-Booters

- **Image**: `./images/01-main.png`
- **Headline**: **Live IOKit Throughput & Corruption-Safe Eject for NTFS Drives**
- **Primary Text**:
  > Moving gigabytes of footage between Windows and Mac?
  >
  > **THLNTFS** gives you real-time IOKit read/write throughput (MB/s), physical MBR/GPT partition maps, forced dirty-block flushing on eject, and automatic read-only protection if Windows left a hibernation lock behind.
  >
  > Open-source and available now on TestFlight for macOS 15.4+.
- **CTA**: **Learn More** → `https://www.thltv.com/app/thl-ntfs`
