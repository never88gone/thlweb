# 糖葫芦市场 (UploadMarket) — X (Twitter) & Facebook 推广系列（英文）

> **中文摘要（方便运营团队查阅）**：
> - **X (Twitter)**：包含 1 组 6 条 Launch Thread（聚焦跨平台发布痛点、多商店 API 适配器矩阵、纯 Dart 四格式包解析、审核状态同步与原地驳回整改闭环、OS Keychain 本地加密与本地 HTTP/URL Scheme CI 联动）+ 3 条单功能 Feature Spotlight 推文。
> - **Facebook**：包含 1 篇多图 Carousel 全景贴 + 3 篇场景化功能贴。
> - **素材说明**：当前仓库仅含工程占位图标 `./images/app_icon_placeholder.png`，所有 UI 截图位已精确标注 `[待补充实机截图]`；外链严格使用官网 `https://www.thltv.com/` 与 `https://t.me/tanghulutvos`。

---

## Part 1: X (Twitter) Launch Thread (6 Tweets)

### Tweet 1/6 — Hook & Product Introduction
**配图**：`[待补充实机截图：publish_center_dropzone.png]`

Shipping an app across **App Store, Google Play, Huawei, Xiaomi, VIVO, and OPPO** shouldn't mean logging into 6 web portals every release.

Meet **UploadMarket (糖葫芦市场)** — a local-first macOS & Windows desktop app that turns multi-store publishing, metadata management, and review fixes into a single workflow. 🧵👇

---

### Tweet 2/6 — Zero-Dependency Package Parsing
**配图**：`[待补充实机截图：app_management_update.png]`

Drag & drop `.ipa`, `.apk`, `.aab`, or HarmonyOS `.hap` directly into the window.

UploadMarket parses binary AXML (`AndroidManifest.xml`), XML/Binary `Info.plist`, and `module.json` in pure Dart—no Android SDK or external CLI tools required. It auto-matches your local app profile and blocks mismatched package IDs before upload. 📦

---

### Tweet 3/6 — Multi-Store Official API Engine & Sandbox Mode
**配图**：`[待补充实机截图：dashboard_audit_monitor.png]`

One metadata form (name, descriptions, privacy URL, logo, banner, screenshots, Release Notes) → serialized, retry-protected uploads to official store APIs:
🍏 App Store (API Key / `xcrun altool`)
🤖 Google Play (Service Account JSON)
🍊 Huawei AGC, Xiaomi, VIVO, OPPO (+ Honor pre-integrated in Credentials)

No API keys yet? Flip on **Sandbox Mock Mode** to test the entire pipeline safely. 🧪

---

### Tweet 4/6 — Audit Tracking & In-App Rejection Fix
**配图**：`[待补充实机截图：rejection_fix_terminal.png]`

Most release tools stop caring once the binary finishes uploading.

UploadMarket syncs official review statuses (`Pending`, `Reviewing`, `Approved`, `Rejected`) right inside the Dashboard. If a store rejects your build, read the official rejection reason, edit metadata + add appeal comments in-app, and resubmit in 1 click. 🔧

---

### Tweet 5/6 — Local-First Security & CI Automation
**配图**：`[待补充实机截图：credentials_vault_test.png]`

Your store credentials NEVER touch a third-party cloud:
🔒 Stored via `FlutterSecureStorage` in **macOS Keychain / Windows Credentials** (with 1-click "Test Connection")
⚡ Trigger uploads directly from your build scripts via `tanghulu://publish?...`, CLI `--upload`, or `POST http://127.0.0.1:4088/api/publish` (with single-instance forwarding).
🍏 Zero self-update code—Mac App Store compliant.

---

### Tweet 6/6 — CTA
**配图**：`./images/app_icon_placeholder.png`（建议替换为正式品牌图后配图）

Built with Flutter for **macOS** and **Windows** by THL Studio.

Follow updates & join the developer community:
🌐 Website: https://www.thltv.com/
💬 Telegram: https://t.me/tanghulutvos
`[待补充正式 Mac App Store / Windows 安装包下载链接]`

---

## Part 2: X (Twitter) Feature Spotlight Tweets

### Spotlight 1 — Pure Dart Binary Package Parser
**配图**：`[待补充实机截图：publish_center_dropzone.png]`

Built a zero-dependency binary parser in Dart for **UploadMarket**:
✅ `.apk` & `.aab` (AXML binary string pool)
✅ `.ipa` (XML & Binary `bplist` Info.plist)
✅ `.hap` (HarmonyOS `module.json`)

Drop a build onto the desktop app and instantly auto-fill your app profile & compatible store checkboxes. ⚡

https://www.thltv.com/

---

### Spotlight 2 — In-App Rejection Fixing
**配图**：`[待补充实机截图：rejection_fix_terminal.png]`

Got a store rejection? Stop hunting through 6 different developer consoles.

UploadMarket pulls the rejection reason into an in-app modal where you can tweak descriptions/privacy URLs, write your reviewer note, and resubmit straight through the store API—plus inspect full API logs in the built-in terminal. 🛠️

---

### Spotlight 3 — Local CI/CD Hook (`127.0.0.1:4088`)
**配图**：`[待补充实机截图：dashboard_audit_monitor.png]`

Hook your local build scripts directly into **UploadMarket**!
Trigger multi-store submissions via:
• `tanghulu://publish?appId=...&filePath=...`
• CLI `--upload --appId ... --markets ...`
• `POST http://127.0.0.1:4088/api/publish`

Single-instance port binding forwards tasks cleanly without spawning duplicate windows. 🚀

---

## Part 3: Facebook 推广系列

### Post 1 — Product Overview Carousel Ad (产品全景多图贴)
- **配图卡片顺序**：
  - Card 1: `[待补充实机截图：publish_center_dropzone.png]` — *Drag & Drop Multi-Store Publishing*
  - Card 2: `[待补充实机截图：app_management_update.png]` — *Centralized App Profiles & Screenshots*
  - Card 3: `[待补充实机截图：dashboard_audit_monitor.png]` — *Real-Time Upload & Review Tracking*
  - Card 4: `[待补充实机截图：rejection_fix_terminal.png]` — *In-App Rejection Fix & API Logs*
  - Card 5: `[待补充实机截图：credentials_vault_test.png]` — *Keychain-Encrypted API Credentials*
- **Headline**: `UploadMarket — Ship Apps to App Store, Google Play & Android Stores From One Desktop App`
- **Primary Text**:
  Building cross-platform apps with Flutter, React Native, or native stacks is fast—until release day hits and you have to upload binaries, screenshots, and release notes across six different store dashboards.

  **UploadMarket (糖葫芦市场)** is a desktop release console for **macOS and Windows** that streamlines multi-market distribution without sending your secrets to any third-party cloud:
  • **Drop-In Package Parsing**: Auto-reads `.ipa`, `.apk`, `.aab`, and `.hap` metadata in pure Dart.
  • **6+ Store API Adapters**: Apple App Store, Google Play, Huawei AGC, Xiaomi, VIVO, OPPO (plus Honor pre-integrated in Credentials).
  • **Review Sync & Rejection Fix**: Track review statuses, read API terminal logs, and fix rejected metadata in-app.
  • **Keychain-Backed Security**: Credentials stay encrypted in macOS Keychain / Windows Credentials.
  • **Sandbox Mode & Local Automation**: Test safely with Mock Mode, or trigger uploads from build scripts via `127.0.0.1:4088`.

  Learn more at https://www.thltv.com/ or join https://t.me/tanghulutvos.
- **CTA**: `Learn More` → `https://www.thltv.com/`

---

### Post 2 — Scenario Ad: Rejection & Audit Tracking (审核追踪与驳回整改贴)
- **配图**：`[待补充实机截图：rejection_fix_terminal.png]`
- **Headline**: `Track App Reviews & Fix Rejections Without Opening 6 Browser Tabs`
- **Primary Text**:
  Never miss why a build got rejected. UploadMarket polls official store review statuses right on your desktop dashboard, shows the exact rejection reason, and lets you update metadata, add an appeal note, and resubmit via API in one place.
- **CTA**: `Learn More` → `https://www.thltv.com/`

---

### Post 3 — Scenario Ad: Privacy & Local Automation (本地安全与脚本联动贴)
- **配图**：`[待补充实机截图：credentials_vault_test.png]`
- **Headline**: `Keep Your Store API Keys Local — Not on a Cloud Release SaaS`
- **Primary Text**:
  Don't hand over your Apple API keys or Google Play Service Account JSON to cloud uploaders. UploadMarket runs 100% locally on macOS and Windows, locks credentials inside your OS Keychain/Keystore, and lets your local build scripts trigger automated releases via `tanghulu://publish` or `http://127.0.0.1:4088/api/publish`.
- **CTA**: `Learn More` → `https://www.thltv.com/`
