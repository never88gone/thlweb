# 糖葫芦PDF（TVPDF）— Reddit 社区深度分享系列（英文）

> **社区传播准则**：突出“原生 tvOS 应用解决实际物理痛点（替代丑陋低清的 AirPlay 镜像）”、“自研 Swift SMB2/SMB3 客户端”、“CoreGraphics 矢量渲染”、“乐谱/漫画双页与自动翻页”以及“彻底零数据采集（Privacy.md）”。

---

## 一、精准匹配的 4 个目标 Subreddit

| Subreddit | 人群画像 | 切入角度 |
| :--- | :--- | :--- |
| **`r/appletv`** | Apple TV 4K 用户、用电视展示家庭资料/教程/PDF 的玩家 | 为什么用原生的 `CGPDFDocument` + 二维码上传比 AirPlay 投屏好 10 倍；支持双页模式、护眼模式与自动翻页 |
| **`r/homelab` / `r/selfhosted`** | NAS、Mac 服务器、局域网文件共享爱好者 | 纯 Swift 自研 SMB2/SMB3 客户端（NTLM 认证 + DCE/RPC 共享枚举 + 主机自动发现 + 星标收藏） |
| **`r/tvos`** | tvOS 生态与独立应用开发探索者 | 探讨在没有 `PDFKit` 完整开箱体验的 tvOS 上，用 `CGPDFDocument` + `UIScrollView` `indirect` touch 实现翻页与缩放分离的工程细节 |
| **`r/piano` / `r/musicians`（或 `r/comicbooks`）** | 客厅看大屏乐谱练习者 / 漫画双页阅读党 | **Two-Up 双页并排 + 3 档自动翻页（1.5s/3s/5s）+ 暖纸 Sepia 护眼模式 + 遥控翻页无缝体验** |

---

## 二、社区首发 Showcase 贴（适合 `r/appletv` & `r/tvos`）

### Title
> `[App Store / TestFlight] Tanghulu PDF (TVPDF) — Native Apple TV PDF reader with SMB2/SMB3 NAS support, QR phone/iCloud upload, Two-Up widescreen view, Dark/Sepia modes & auto page-turn`

### Body（配合上传图片：`./images/PDF的展示.png`、`./images/浏览.png`、`./images/上传PDF.png`、`./images/设置.png`）

Hey `r/appletv`!

Whenever I wanted to pull up a PDF manual, sheet music, floor plan, or presentation on my 4K TV, AirPlay mirroring was always frustrating—awkward aspect ratios, compression artifacts when zooming in, and private iPhone notifications popping up on the living room screen.

So I built **Tanghulu PDF (TVPDF)**—a native **tvOS** PDF viewer designed around Siri Remote ergonomics and local network storage.

Here's what's built in:

**1. Three Frictionless Ways to Open PDFs**
* **Native SMB2/SMB3 Client**: Automatically discovers Macs and NAS boxes on your LAN (supports NTLM auth, DCE/RPC share enumeration, custom ports, and starring favorite servers).
* **QR Code Upload & URL Casting**: Tap *Upload PDF* to spin up a lightweight local HTTP server (`Swifter` on port `9961` with automatic port-conflict fallback). Scan the QR code from your phone to upload a local/iCloud `.pdf` file or push a direct PDF URL—saved right into local TV storage for offline access.
* **Local Files Drawer**: Keeps your uploaded docs organized offline.

**2. Crisp `CGPDFDocument` Vector Rendering & Remote Ergonomics**
* **4 Display Modes**: Single Page, Single Page Continuous, **Two Pages (Two-Up)** for widescreen side-by-side reading, and Two Pages Continuous.
* **Zoom & Navigation**: Double-tap `Select` to cycle *Fit-Height → Fit-Width → 2x Zoom* (plus `1.0x–5.0x` touch-surface zoom & pan). Left/Right switches pages with a `0.22s` push transition; a bottom page-count pill HUD fades out cleanly after `2.5s`.
* **Thumbnail Bar**: Press `Menu` to pop up a `450pt` visual thumbnail strip to jump straight to any page.

**3. Eye-Care & Hands-Free Reading**
* Press `Play/Pause` inside any document to open Settings: toggle true **Dark Mode**, warm **Sepia Paper Mode**, custom **Brightness**, and **Auto-Scroll** (`Slow 5.0s`, `Medium 3.0s`, `Fast 1.5s`—automatically stops at the last page).

**4. Smart History & Cross-Screen Drawing**
* Automatically remembers your exact page index (`PDFHistoryManager`) so reopening a 300-page manual drops you right back where you stopped.
* Also includes a built-in `pdf_draw` canvas layer for real-time annotations from our companion iOS remote app!

**Privacy:**
* Zero data collection of any kind, zero analytics/ad SDKs, and zero external servers.

**Links:**
* **App Store**: https://apps.apple.com/us/app/糖葫芦pdf/id6757695178
* **TestFlight**: https://testflight.apple.com/join/4kqbe61s
* **Telegram Group**: https://t.me/tanghulutvos

Would love to hear how you use PDFs on a big screen (sheet music? homelab diagrams? presentations?) and what features would make it even better!

---

## 三、技术深潜讨论贴（适合 `r/tvos` / `r/homelab`）

### Title
> `Building a native SMB2/SMB3 client + CGPDFDocument viewer on tvOS: decoupling Siri Remote D-pad page turns from UIScrollView touch panning`

### Body（配合图片：`./images/浏览.png`、`./images/连接服务器.png`、`./images/PDF操作指南.png`）

tvOS doesn't ship with `PDFKit` in the same turnkey way iOS/macOS does, nor does it have a built-in Files app for mounting SMB shares directly inside third-party apps. While building **Tanghulu PDF (TVPDF)**, two engineering problems stood out:

1. **Decoupling D-Pad Page Turns from `UIScrollView` Panning on Siri Remote**
   If you drop a `UIScrollView` on tvOS to allow zooming (`1.0x–5.0x`) and panning a large blueprint, the scroll view happily steals focus and hijacks directional presses—breaking clean Left/Right page turning.
   Our solution in `PDFViewerViewController`: restrict `scrollView.panGestureRecognizer.allowedTouchTypes` strictly to `[UITouch.TouchType.indirect]` (the touch surface only) and keep focus on the parent view controller so `pressesBegan` cleanly intercepts D-pad arrows for instant `0.22s` `CATransition` page flips, while double-tapping `Select` cycles Fit-Height / Fit-Width / 2x Zoom.

2. **Writing a Self-Contained Swift SMB2/SMB3 Stack (`HSBSmb`)**
   To let users browse Synology/Mac/Linux shares directly from the couch, we implemented the SMB2/3 wire protocol in Swift (`HSBSMBNegotiate`, `HSBSMBSessionSetup` with NTLM crypto, `HSBSMBTreeConnect`, `HSBSMBNetShareEnum` via DCE/RPC, and `HSBSMBQueryDirectory`), paired with Bonjour/LAN host discovery and local credential storage.
   For quick ad-hoc files from an iPhone, an embedded `Swifter` HTTP endpoint handles multipart `.pdf` uploads and URL pushes via QR code—retrying with a randomized port offset if the default `9961` port is busy.

Happy to swap notes with anyone else building SMB clients or custom document renderers on tvOS!

---

## 四、Reddit 发帖避坑与回复话术建议

### 1. 发帖避坑清单（Do's & Don'ts）
- ❌ **避免只放一个链接没有任何技术/使用细节**：“Check out my PDF app” 这种水帖在 `r/appletv` 和 `r/homelab` 几乎必踩或被删。要写出真实使用场景（如看乐谱自动翻页、NAS 直连不用 AirPlay 压缩、支持双页）。
- ✅ **在 `r/homelab` 明确说出 SMB2/SMB3 + NTLM 细节**：Homelab 玩家最关心安全协议版本（是否支持 SMB2/3 而不依赖不安全的 SMBv1）及凭证是否上传云端（强调仅存本地沙盒）。
- ✅ **坦诚标注仅支持 PDF 阅读的主定位**：虽然 SMB 模块能浏览并打开视频等其他文件，但本 App 主打核心为 PDF 阅读工作站，聚焦核心卖点最容易转化精准用户。

### 2. 高频评论区回复话术模板

- **Q1：Does this support SMBv2/SMBv3, or does it require turning on insecure SMBv1?**
  > *"It uses a native Swift SMB2/SMB3 client (`HSBSMBConnection` / `HSBSMBSession` with NTLM authentication and signing support)—no SMBv1 required! It works out of the box with modern macOS File Sharing, Synology/QNAP/UGREEN NAS boxes, and Samba."*

- **Q2：Can I upload files without connecting to a NAS?**
  > *"Yes! Go to 'Upload PDF', scan the QR code with your phone on the same Wi-Fi, and you can either upload a `.pdf` file straight from your iPhone/iCloud Drive or paste a remote PDF URL. Uploaded files are saved in the app's Local Files drawer for offline reading."*

- **Q3：How does it handle dark rooms? White PDFs on a 65" OLED are blinding.**
  > *"Press Play/Pause while reading any PDF to open Settings—you can turn on Dark Mode (page-level dark inversion), Sepia Paper Mode (warm paper tint), and also lower the in-app Brightness slider independently of your TV settings."*
