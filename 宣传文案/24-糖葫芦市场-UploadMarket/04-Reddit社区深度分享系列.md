# 糖葫芦市场 (UploadMarket) — Reddit 社区深度分享系列（英文）

> **运营目标**：面向独立开发者、Flutter 桌面开发者、跨端 App 发布者（尤其是同时面向海外 App Store/Google Play 与国内安卓/鸿蒙渠道的开发者），真诚分享纯 Dart 二进制包解析、本地单机密钥安全及外部协议联动设计。
> **推荐 Subreddit 矩阵**：
> 1. `r/FlutterDev`（聚焦 Flutter Desktop 暗黑玻璃拟态 UI、纯 Dart 解析 AXML/Binary Plist/HAP、`desktop_drop` + `flutter_secure_storage` 实战）
> 2. `r/macapps`（聚焦 Mac App Store 合规纯本地桌面发布工具、`127.0.0.1:4088` 单实例守护与 App Store / Google Play 多渠道管理）
> 3. `r/SideProject` / `r/androiddev` / `r/iOSProgramming`（聚焦解决独立开发者发版多后台切换与被拒重提痛点）

---

## Post 1: Community Showcase (适合 `r/SideProject` / `r/macapps`)

### 建议标题
**I built a local-first desktop app (macOS & Windows) to ship `.ipa`, `.apk`, `.aab`, and `.hap` builds to App Store, Google Play & Chinese Android stores from one place**

### 配图建议
- `[待补充实机截图：publish_center_dropzone.png]`、`[待补充实机截图：dashboard_audit_monitor.png]`、`[待补充实机截图：rejection_fix_terminal.png]`

### 正文内容
Hi everyone,

If you maintain cross-platform apps and distribute across **App Store, Google Play, Huawei AppGallery, Xiaomi, VIVO, and OPPO**, release day usually means opening half a dozen browser tabs, re-uploading screenshots, pasting release notes, and checking review statuses one by one.

I wanted a purely local desktop tool for this—no cloud SaaS holding my Service Account JSON or Apple API keys—so I built **UploadMarket (糖葫芦市场)** in Flutter for **macOS and Windows**.

### Key features built in:
1. **Zero-Dependency Package Parser (`PackageParser`)**: Drag and drop `.apk`, `.aab`, `.ipa`, or HarmonyOS `.hap` files directly onto the app. It parses binary `AndroidManifest.xml` (AXML), XML/Binary `Info.plist`, and `module.json` in pure Dart to auto-extract `packageName`, `versionName`, and `versionCode`, auto-fill your saved app metadata, and block mismatched package IDs.
2. **Multi-Store Official API Adapters + Retry**: Stores your app profiles (name, category, privacy URL, keywords, logo, banner, screenshots, release notes) locally and uploads sequentially by priority using `dio` with retry interceptors (and `xcrun altool` support on macOS for `.ipa`). Honor Open API adapter is also pre-wired in the credentials manager.
3. **Review Tracking & In-App Rejection Fix**: Syncs review states (`Submitted`, `Reviewing`, `Approved`, `Rejected`) right in the Dashboard. If a store rejects your submission, you can view the official rejection reason, edit store metadata, attach an appeal comment, and resubmit straight from the modal—plus inspect live API logs in a built-in terminal dialog.
4. **Sandbox / Mock Mode**: Want to test the whole flow before configuring real store credentials? Toggle Sandbox Mode to simulate chunked uploads, review state transitions, and rejection fixes safely.
5. **OS-Level Credential Security & MAS Compliance**: All API keys/secrets are stored locally via `FlutterSecureStorage` (macOS Keychain / Windows Credentials) with 1-click connection testing. The app has zero self-update or dynamic code download logic so it complies cleanly with Mac App Store rules.
6. **Local CI/CD Automation (`127.0.0.1:4088`)**: Trigger releases from build scripts via `tanghulu://publish?...`, CLI `--upload`, or `POST http://127.0.0.1:4088/api/publish`, with single-instance port forwarding so duplicate windows don't spawn.

More info at https://www.thltv.com/ or Telegram https://t.me/tanghulutvos (`[待补充正式下载链接]`).

Would love to hear how other indie devs manage multi-store releases!

---

## Post 2: Technical Deep Dive (适合 `r/FlutterDev`)

### 建议标题
**Writing a zero-dependency binary parser for `.apk`, `.aab`, `.ipa` (bplist), and `.hap` in pure Dart for our Flutter desktop release manager**

### 正文内容
While building **UploadMarket**, a Flutter desktop app for macOS and Windows that uploads builds to multiple app stores, we didn't want to force users to install `aapt2`, Java, or platform CLI tools just to read a package's version and bundle ID on drop.

So we wrote `PackageParser` in pure Dart on top of `archive`:
* **`.apk` & `.aab`**: Unpacks `AndroidManifest.xml` (or `base/manifest/AndroidManifest.xml` for AAB) and parses the Android Binary XML (AXML) header (`0x00080003`), String Pool Chunk (`0x001C0001`, supporting both UTF-8 and UTF-16LE), and `<manifest>` attributes (`package`, `versionName`, `versionCode`).
* **`.ipa`**: Scans `Payload/*.app/Info.plist`, handling both plain XML plists and Apple's binary `bplist` format (`0x50` string markers + bundle ID fallback matching).
* **`.hap` (HarmonyOS)**: Parses `module.json` for `bundleName`, `versionName`, and `versionCode`.

On the automation side, we also built a single-instance guard on `127.0.0.1:4088`: if the desktop app is already open and a build script invokes `tanghulu://publish?...` or `--upload`, the secondary instance forwards the JSON payload to `/api/publish` on the running instance and exits cleanly.

Happy to discuss AXML parsing quirks or Flutter desktop `desktop_drop` + `flutter_secure_storage` patterns!

---

## Post 3: 发帖避坑指南与评论区 Q&A 回复话术

### 发帖避坑指南
1. **诚实交代适用边界**：当前尚未提供专属定制 App Icon 与公开实机截图（发布前务必补全实际 UI 截图再发 `r/macapps` / `r/SideProject`，Reddit 用户非常看重首图实机界面）。
2. **说明 App Store 与国内商店的平台限制**：明确指出 `.ipa` 物理上传支持 macOS（结合 `xcrun altool` / App Store Connect API），`.apk`/`.aab`/`.hap` 可跨 macOS 与 Windows 上传，避免用户误解可以在 Windows 上直接跑 `xcrun altool`。
3. **强调无云端中转**：在 `r/androiddev` / `r/iOSProgramming` 对上传开发者 API Key 极度敏感，第一时间讲清楚「`FlutterSecureStorage` 本地加密 + 直接请求官方 Open API Endpoint」。

### 常见评论回复话术预设
- **Q1: "Why use a desktop GUI instead of Fastlane?"**
  > **A**: Fastlane is awesome for App Store & Google Play CI, especially if your team loves Ruby. UploadMarket targets indie devs and cross-platform teams who also ship to Chinese Android stores (Huawei AGC, Xiaomi, VIVO, OPPO) and HarmonyOS `.hap`, want a unified GUI to manage screenshots/descriptions across multiple apps, and still want a simple local HTTP/URL trigger (`127.0.0.1:4088`) to hook into build scripts.
- **Q2: "How are my Google Play Service Account JSON and Apple API keys stored?"**
  > **A**: Locally only, via `flutter_secure_storage` (macOS Keychain with `first_unlock` accessibility / Windows encrypted credentials). There is no backend server—requests go straight from your machine to the official store Open APIs.
- **Q3: "Can I try it without setting up store developer credentials first?"**
  > **A**: Yes—there's a built-in **Sandbox Mock Mode** toggle in both Publish Center and App Management so you can test package parsing, chunked upload simulation, review status polling, and in-app rejection fixes with zero credentials.
