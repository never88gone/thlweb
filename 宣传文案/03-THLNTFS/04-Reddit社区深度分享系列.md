# THLNTFS — Reddit 社区深度分享系列

> **运营中文导读**：THLNTFS 是天生最适合在 Reddit 爆火的产品！因为 **「Apple FSKit (macOS 15.4+) + 纯 Rust 用户态 NTFS 引擎 + 100% App Sandbox + 免闭 SIP + 开源」** 直接精准命中 `r/macapps`、`r/rust`、`r/macOS` 三大高活跃社区的核心技术兴奋点。以下提供可直接发布的高质量英文帖子与专业技术回复策略。

---

## 一、精准 Subreddit 匹配矩阵

| Subreddit | 受众画像 | 切入角度 |
| :--- | :--- | :--- |
| **r/macapps** | Mac 实用工具发烧友（对 NTFS 痛点极深，常讨论 Paragon / Tuxera / Mounty / macFUSE） | 首发 Showcase：免闭 SIP、零 KEXT、TestFlight 免费公测、真实 IOKit 监控、菜单栏助手、App Sandbox 合规 |
| **r/rust** | Rust 开发者与系统编程工程师 | 技术深潜复盘：用纯 Rust（`rust-fs-ntfs` / `rust-fs-core`）实现用户态 NTFS 驱动对接 Apple FSKit（MFT、B-Tree `$INDEX_ALLOCATION`、`$LogFile` 回放与只读降级、2,048 槽位 LRU 缓存） |
| **r/macOS** | 关注 Apple 系统新特性与稳定性的 Mac 用户 | 科普 macOS 15.4+ 的 FSKit 如何终结传统 NTFS 方案关闭 SIP 与 KEXT 崩溃时代，解答 Disk Utility 对 MBR `0x07` 显示 ExFAT 的机制 |
| **r/opensource** *(可选)* | 开源软件社区 | 强调 Apache-2.0 / MIT 开源生态、透明的 `PrivacyInfo.xcprivacy` 与零遥测 |

---

## 二、帖子 01：社区首发 Showcase 贴（主推 r/macapps 与 r/macOS）

### Title
`[TestFlight & Open Source] THLNTFS — Native NTFS read/write on macOS 15.4+ using Apple FSKit + a pure Rust engine (100% App Sandbox, no disabling SIP, no KEXTs)`

### Body
Hey r/macapps!

For years, getting reliable NTFS read/write on macOS meant either paying for kernel-level drivers, installing `macFUSE`, or booting into Recovery Mode to weaken system security / disable SIP.

With Apple introducing user-space **FSKit** support in **macOS 15.4+**, I built **THLNTFS** — a fully **App Sandbox-compliant**, open-source NTFS read/write and disk management app powered by **Apple FSKit** and a **pure Rust** filesystem engine (`rust-fs-ntfs`).

🖼️ **Screenshots**
- Main Console (Partition Map, Capacity & Live IOKit Throughput): `./images/01-main.png`
- Menu Bar Popover Assistant: `./images/02-popover.png`
- Engine & Data Protection Policy: `./images/03-engine.png`
- General & Auto-Mount Settings: `./images/04-general.png`
- Sandbox Self-Check & Open-Source Licenses: `./images/05-about.png`

#### Key Highlights
1. **No KEXTs, No Disabling SIP, No Root Daemons**:
   - The filesystem extension (`THLNTFSFileSystem.appex`) runs strictly in user space inside the Apple App Sandbox. No kernel panics on OS updates.
2. **Pure Rust Engine + Safety Fallbacks**:
   - Supports MFT parsing, `$INDEX_ALLOCATION` B-Tree directory indexing, and dynamic cluster chain expansion for large files.
   - Includes a **2,048-slot (~8 MiB) user-space LRU block cache** and forces dirty-block & journal sync on delete, rename, and safe eject.
   - **`$LogFile` Replay & Read-Only Protection**: Automatically replays clean journals on mount—and if it detects a Windows Fast Startup hibernation lock or serious metadata inconsistency, it **falls back to read-only** to protect your drive from corruption.
3. **Real Hardware Telemetry (Zero Simulated Stats)**:
   - Queries **IOKit (`IOBlockStorageDriver`)** and **DiskArbitration** directly for MBR/GPT partition layouts, device nodes (`/dev/disk...`), capacity, and live read/write throughput (MB/s).
4. **Menu Bar Assistant & Sandbox-Compliant Disk Tools**:
   - One-click **Reveal in Finder** and **Safe Eject** right from the menu bar, plus optional auto-mount, notifications, and auto-open in Finder.
   - Volume renaming and `.metadata_never_index` (Spotlight toggle) use standard `NSOpenPanel` user authorization + security-scoped bookmarks; Erase & First Aid hand off directly to Apple's Disk Utility.
5. **100% Local & Privacy-First**:
   - Zero accounts, zero ads, zero analytics/telemetry SDKs. Compliant with `PrivacyInfo.xcprivacy`.

#### Setup Note (Important!)
1. Requires **macOS 15.4 or later**.
2. After launching THLNTFS for the first time, enable the extension in **System Settings → General → Login Items & Extensions → File System Extensions**.
3. Plug in your NTFS drive (if it was already mounted read-only beforehand, eject and re-plug it once).
*(Trivia: If Disk Utility briefly shows "ExFAT" for an MBR drive, that's because MBR uses `0x07` (`Windows_NTFS`) for both NTFS and exFAT—the actual mounted volume is handled as standard NTFS by THLNTFS.)*

#### Links
- **TestFlight Public Beta**: https://testflight.apple.com/join/M4m7u1uJ
- **GitHub Repository**: https://github.com/never88gone/thlntfs
- **Website & Privacy Policy**: https://www.thltv.com/app/thl-ntfs | https://www.thltv.com/privacy/thl-ntfs

I'd love feedback from anyone testing on macOS 15.4+ — especially edge cases with large file transfers, mixed MBR/GPT external SSDs, or dual-boot Windows drives!

---

## 三、帖子 02：技术深潜贴（主推 r/rust）

### Title
`Building a sandboxed macOS NTFS driver in pure Rust + Apple FSKit (macOS 15.4+)`

### Body
Hey r/rust!

I wanted to share a project we've been building: **THLNTFS** — a user-space NTFS filesystem extension for **macOS 15.4+** written in **pure Rust** (`rust-fs-ntfs` / `rust-fs-core`) running inside Apple's **FSKit** (`App Sandbox`).

- GitHub: https://github.com/never88gone/thlntfs
- TestFlight (macOS 15.4+): https://testflight.apple.com/join/M4m7u1uJ
- Engine Architecture View: `./images/03-engine.png` | Open-Source Crates View: `./images/05-about.png`

#### Why FSKit + Rust?
Until macOS 15.4, writing a third-party filesystem driver on macOS practically forced you into kernel space (KEXTs) or out-of-tree FUSE layers requiring weakened SIP policies. Apple's **FSKit** finally lets an `.appex` extension implement filesystem operations strictly in a sandboxed user-space process.

Using Rust for the filesystem core (`rust-fs-ntfs`, `rust-fs-core`, `libc`, `log` — all Apache-2.0 / MIT) gave us memory safety while parsing untrusted on-disk binary structures like:
- **MFT records & attributes**
- **`$INDEX_ALLOCATION` B-Tree directory indexing**
- **Dynamic cluster chain expansion** for large sequential writes

#### Engineering Decisions for Data Integrity
1. **Fixed User-Space LRU Block Cache (`2,048` slots / ~8 MiB)**:
   We wanted predictable memory overhead inside the sandboxed `.appex` while still keeping random metadata reads/writes snappy.
2. **`$LogFile` Replay + Protective Read-Only Fallback**:
   Dual-boot Windows users frequently leave an NTFS volume dirty via Fast Startup / hibernation. On mount, the engine attempts safe `$LogFile` replay; if a hibernation lock or severe metadata inconsistency is detected, it automatically downgrades the mount to read-only rather than risking silent volume corruption.
3. **Forced Flush on Metadata Ops & Unmount**:
   Deletes, renames, and safe unmounts explicitly flush dirty cache blocks and journal state back to physical sectors before returning success.

#### Telemetry & AppKit Side
On the host app side (`./images/01-main.png`), we intentionally avoided fake indicators—device topology comes from `DiskArbitration` and live MB/s read/write rates come straight from `IOKit` (`IOBlockStorageDriver`).

Would love any feedback from fellow Rustaceans who have experimented with filesystems, block caches, or FFI into Apple frameworks!

---

## 四、Reddit 发帖避坑与高赞回复话术指南

### ⚠️ 发帖避坑准则
1. **系统版本必须放最显眼处**：FSKit 挂载第三方文件系统在 macOS 15.4 才成熟可用，务必写明 `macOS 15.4+`，避免 macOS 14/15.0 用户踩坑。
2. **如实说明首次配置步骤**：很多用户安装完没去「系统设置 → 登录项与扩展 → 文件系统扩展」打勾，就以为软件不工作，提前把路径写清楚能减少 80% 误解。
3. **不吹嘘“比原生 APFS 更快”**：用户态 FSKit + 沙盒设计的核心卖点是 **安全、免闭 SIP、零 KEXT、稳定读写**，诚实客观反而赢来高赞。

### 💬 常见灵魂拷问回复模板

- **Q1: "Why does Disk Utility say my NTFS drive is ExFAT?"**
  > Good catch — that's actually a macOS Disk Utility quirk! On MBR partition tables, both NTFS and exFAT share partition type `0x07` (`Windows_NTFS`). When Disk Utility doesn't find a built-in filesystem bundle in the protected system directory, it falls back to displaying ExFAT. Once THLNTFS's FSKit extension is enabled and you re-plug the drive, it mounts and reads/writes cleanly as real NTFS.

- **Q2: "What happens if my Windows drive wasn't shut down cleanly (Fast Startup / Hibernation)?"**
  > By design, THLNTFS checks and safely replays `$LogFile` on mount. If it detects a Windows hibernation lock or serious metadata inconsistency, it **automatically downgrades the mount to read-only** rather than forcing a risky write that could corrupt your partition. To write to it safely, boot into Windows and do a full Restart (or disable Fast Startup) / run `chkdsk`.

- **Q3: "Is it really Mac App Store Sandbox compliant? How do you rename volumes or touch Spotlight files?"**
  > Yes! Both the main app and `THLNTFSFileSystem.appex` run inside App Sandbox (`PrivacyInfo.xcprivacy` included). We never request Full Disk Access or root elevation. Only when you explicitly click rename or toggle `.metadata_never_index` do we open a standard macOS `NSOpenPanel` so you grant access to that specific volume directory via a security-scoped bookmark. Formatting and First Aid hand off directly to Apple's built-in Disk Utility.
