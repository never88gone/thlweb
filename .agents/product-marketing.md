# Product Marketing Context

**Document version:** v2
**Last updated:** 2026-12-30

## Product Overview
**One-liner:** Native software and an in-house media engine for living-room TVs, macOS desktops, Apple Watch wearables, and cross-device LAN workflows—built with zero ad SDKs and local-first privacy.
**What it does:** Wuhan Mingyan Information Technology Co., Ltd. (deployed on Aliyun / `myit2017.cn`) and THL Studio / 糖葫芦工作室 (deployed on Cloudflare / `thltv.com`) develop and distribute native applications and developer SDKs across Apple TV, Android TV, macOS, iOS, iPadOS, Apple Watch, Android, Flutter, and HarmonyOS NEXT. Offerings span living-room motion fitness (THLDance), macOS system tools (THLNTFS, THLShot, THLMoji), big-screen media & web utilities (THL Reel / THLWebPlayer, THLBrowser, THLTV, THLScreen, THLPDF, THLPlay, THLDYTV, THLRemote), local-first wearables/P2P tools (THLCultivate, THLSend), and the cross-platform **THLPlayer** FFmpeg 9.0.2 media engine SDK.
**Product category:** Multi-platform native utility, private cinema player & embedded media playback engine suite
**Product type:** Native Desktop, Mobile, TV, Wearable Applications & Developer SDK (App Store / TestFlight / GitHub Releases / Direct Commercial Support)
**Business model:** Mix of free/open-source-backed apps (THLDance free catalog, THLSend, THLNTFS TestFlight beta, THL Reel / Ghosten Player APK & TestFlight betas), paid App Store apps (e.g. THLTV, THLScreen, THLBrowser, THLShot, THLMoji, THLPDF, THLPlay), and direct commercial/custom support for THLPlayer SDK (`support@thltv.com`).

## Target Audience
**Target companies / users:** Consumers and prosumers in the Apple, Android TV, and HarmonyOS ecosystems; Mac power users; Apple TV living-room users; home fitness enthusiasts with Apple Watch.
**Decision-makers:** Individual end users (B2C) and Apple-ecosystem enthusiasts.
**Primary use case:** Solving real daily friction on living-room TVs (web video control, IPTV, AirPlay/DLNA casting, home motion workouts) and macOS/mobile workflows (App Sandbox NTFS read/write without disabling SIP, screenshot pinning & offline OCR, local Markdown publishing).
**Jobs to be done:**
- Turn a living-room Apple TV or Android TV into a responsive motion fitness stage, IPTV cinema, PDF reader, or automated web video player.
- Read and write external NTFS drives on macOS 15.4+ safely inside App Sandbox without disabling SIP or installing kernel extensions.
- Mount SMB/WebDAV/Emby/Jellyfin/cloud drives on Apple TV or Android TV without typing passwords on a TV remote (QR credential setup) and play HDR/Dolby Vision media locally with subtitles, danmaku, and PiP.
- Embed an FFmpeg 9.0.2 + Metal/VideoToolbox/MediaCodec playback engine into iOS, tvOS, macOS, Android, or Flutter apps with low binary delta (~8–11 MB on iOS/tvOS App Store).
- Capture, pin, scroll-stitch, and offline-OCR screenshots or write print-grade Markdown notes locally without cloud lock-in.
- Transfer files across HarmonyOS NEXT, macOS, Windows, iOS, and Android on LAN with zero mobile data.

## Problems & Pain Points
**Core problem:** Existing TV browsers, casting receivers, and macOS NTFS/screenshot tools are either bloated with ads/trackers, require risky kernel extensions / disabling SIP, or rely on laggy cloud servers.
**Why alternatives fall short:**
- Generic tvOS browsers lack smooth cursor/drag control for web video players and slider verification.
- Legacy macOS NTFS drivers rely on deprecated KEXTs or require disabling System Integrity Protection (SIP).
- Cloud fitness and AI companion apps upload personal motion, HealthKit, or prompt data to remote servers.
**What it costs them:** Wasted time fighting TV remotes, macOS stability/security risks, unexpected subscription paywalls, and privacy exposure.

## Competitive Landscape
**Direct:** Legacy macOS NTFS drivers (Paragon/Tuxera), third-party IPTV/AirPlay apps, cloud fitness games.
**Secondary:** Manual file conversion, Web video screen mirroring from laptop, general-purpose screenshot apps.
**Indirect:** Accepting read-only NTFS drives or switching hardware ecosystems.

## Differentiation
**Key differentiators:**
- **Native system engineering:** Pure Rust + Apple FSKit for sandboxed NTFS (macOS 15.4+); AVSampleBufferDisplayLayer 60fps AirPlay receiving; CoreMotion + MLX-Swift edge inference; **THLPlayer** (FFmpeg 9.0.2 + VideoToolbox + Metal HDR/Dolby Vision zero-copy + MediaCodec + Flutter Texture plugin).
- **Local-first living-room cinema (`THL Reel / THLWebPlayer`):** Native `libsmb2` discovery with phone-QR SMB credential entry, TMDB/Douban/NFO/`.js` scrapers, IPTV/EPG, real-time danmaku, open JSON subscriptions with live multi-line speed sorting, and cross-platform PiP.
- **Privacy enforced in architecture:** Zero third-party ad SDKs or telemetry trackers across the portfolio; THLDance motion/HealthKit stays on-device; THLCultivate LLM runs 100% offline; THLShot OCR runs locally via Apple Vision.
- **Dual deployment brand architecture:** Aliyun build presents Wuhan Mingyan Information Technology Co., Ltd. (`myit2017.cn`, ICP registered); Cloudflare/default build presents THL Studio (`thltv.com`).
**Why customers choose us:** Native speed, clean interfaces without forced account registration, honest pricing/free access, and direct TestFlight public betas.

## Objections
| Objection | Response |
|-----------|----------|
| Does THLNTFS require disabling macOS SIP or kernel extensions? | No. THLNTFS uses Apple's native FSKit user-space framework on macOS 15.4+ with a pure Rust NTFS engine inside App Sandbox. |
| Do your fitness and AI apps upload my health or sensor data to the cloud? | No. THLDance processes wrist motion and HealthKit metrics locally on Apple Watch/iPhone, and THLCultivate runs its LLM offline on-device. |
| Do I need an Apple TV to try THLDance? | No. THLDance V1.2.1 supports standalone iPhone + Apple Watch workouts anywhere, plus both Apple TV and Android TV for big-screen living-room play. |
| Why does the TestFlight form ask for an Order ID? | Paid App Store apps verify purchase before issuing private TestFlight invites; apps with open public betas (THLDance, THLBrowser, THLNTFS, THL Reel) provide direct public join links without filling out the form. |
| Does THL Reel host or require a backend server for my videos? | No. THL Reel connects directly from your device to SMB, WebDAV, Emby, Jellyfin, Aliyun Drive, Quark Drive, OpenList, or local folders. Credentials stay in local device storage. |
| How much does THLPlayer add to an iOS/tvOS app bundle? | About 8–11 MB on the App Store (`arm64` download) and ~20–25 MB uncompressed locally, including FFmpeg 9.0.2, `libass`, `dav1d`, OpenSSL, and compiled Metal shaders. |

**Anti-persona:** Users looking for enterprise cloud SaaS team workspaces, server-hosted multi-user dashboards, or ad-supported pirated streaming content.

## Customer Language
**Words to use:** Native, sandboxed, zero ads, on-device, local-first, Apple FSKit, CoreMotion, 60fps hardware decoding, no SIP disabling, App Store, TestFlight.
**Words to avoid:** "One-stop", "empower", "revolutionize", "unlock the power of", "seamless synergy", "unparalleled", "endless possibilities", and unverified statistics or fabricated testimonials.

## Brand Values
**1. Keep user data on the user's device.**
*Costs us:* We give up ad monetization, behavioral analytics, and cloud user-profiling revenue.
**2. Respect OS security boundaries.**
*Costs us:* Supporting Apple FSKit (macOS 15.4+) and App Sandbox limits compatibility with older macOS releases and requires deeper Rust/Swift engineering instead of legacy KEXT shortcuts.
**3. Never force account walls for local tools.**
*Costs us:* Lower lock-in and no centralized CRM email list from casual app users.

**Where each one is enforced:**
1. Published per-app privacy policies in `src/pages/PrivacyDetail.vue` and `src/i18n/privacyEn.js` (e.g., THLDance V1.0.0 policy verified by `scripts/verify-thldance.mjs`).
2. `THLNTFS` pure FSKit + App Sandbox architecture documented in `src/components/NtfsReadme.vue` and verified by `scripts/verify-thlntfs.mjs`.

## Brand Voice
| Attribute | Means | Doesn't mean | Example line |
|-----------|-------|--------------|--------------|
| Direct & Concrete | Name exact APIs, platforms, and what happens | Abstract hype or vague adjectives | "基于 Apple FSKit 与纯 Rust 引擎，在 App Sandbox 内读写 NTFS 磁盘，免关闭 SIP。" |
| Calm & Honest | State exact scope, OS minimums, and pricing | Hiding constraints or exaggerating metrics | "简体中文、繁体中文和英文的本机 OCR；翻译调用 macOS Translation。" |
| Dual-Context Fluent | Enterprise clarity on Aliyun; indie craft on CF | Mixing ICP/company details inconsistently | Aliyun: 武汉铭研信息技术有限公司 / CF: THL Studio |

**Terms we own:** 糖葫芦 (THL Studio), 武汉铭研信息技术有限公司, 墨记雅卡, 端侧判定, 纯沙盒免 SIP.
**Never use (and why):** Fabricated user counts, fake 5-star reviews, or claims of "end-to-end encryption" on local LAN channels where it is not implemented.

## Proof Points
**Metrics (Verifiable from codebase):**
- 14 public dual-site entries plus 2 Cloudflare-only entries (`thl-dytv`, `thl-haw`) across Apple TV, Android TV, macOS, iOS, iPadOS, Apple Watch, Android, Flutter, and HarmonyOS NEXT
- `THL Reel / THLWebPlayer v1.0.1`: ~15 MB Android APK (Android 6.0+), separate Phone & TV packages, 3 Apple TV TestFlight public links (`Real`, `Mi`, `See`), GitHub Releases & Web Demo
- `THLPlayer v0.0.1`: FFmpeg 9.0.2 core, ~8–11 MB iOS/tvOS App Store download delta, tvOS 18.0 regression 78/78 passed, iPhone 18 Pro regression 35/35 passed, AAC low-latency median 161 ms (44.1 kHz) / 180 ms (48 kHz), macOS 30-min long-GOP seek median 0.850s
- THLDance V1.2.1+: Cloud-updated free anime dance tracks + rhythm cardio boxing workouts
- Public TestFlight open betas available for THLDance, THLBrowser, THLNTFS, and THL Reel (`thl-webplayer`); App Store direct links for released titles

## Goals
**Business goal:** Convert website visitors into App Store installs, public TestFlight beta testers, and verified early-access applicants while establishing corporate credibility for Wuhan Mingyan Information Technology Co., Ltd.
**Conversion action:**
1. Click through to specific App detail pages (`/app/:appid`) and App Store / direct TestFlight beta links.
2. Submit purchase-verified TestFlight applications (`/testflight`) or contact support (`hsb@myit2017.cn` / `support@thltv.com`).

## Learnings
*Decisions and tested lessons. Newest first.*
| Date | Learning | Evidence | Applies to | Status |
|------|----------|----------|------------|--------|
| | | | | |

## Changelog
- v2 (2026-12-30) — Added **糖葫芦 Reel (`thl-webplayer`, v1.0.1)** and **THLPlayer (`thl-player`, v0.0.1)** dual-site entries, verified SDK metrics, and QR SMB / local-first cinema positioning.
- v1 (2026-12-30) — Initial context auto-drafted from THLWeb and THLDance repositories.
