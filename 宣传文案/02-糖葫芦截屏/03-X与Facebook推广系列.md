# 糖葫芦截屏 (Thlshot) — X (Twitter) 与 Facebook 推广系列

> **运营中文导读**：本文件为英文海外社媒推广矩阵，面向 macOS 全球独立开发者、设计师与效率工具用户群。
> - **X (Twitter)**：包含 1 套 7 条连载的 **Launch Thread（产品首发深度串推）** + 4 条单功能 **Feature Spotlight** 短推；强调 ScreenCaptureKit、1px 微调、图钉二次切图、后台 CGEvent 长拼图、Apple Vision/Translation 纯端侧离线隐私。
> - **Facebook**：包含 1 篇 **Carousel 多图全景长贴** + 3 篇面向设计师/开发者/隐私办公人群的场景化广告贴文（含 Headline、Primary Text、CTA 与配图指引）。
> - **链接核实声明**：官网组件中的 Mac App Store `id6740000000` 为占位链接，所有海外推文均引导至真实官网 `https://www.thltv.com/app/thl-shot` 及 TestFlight 申请页面 `https://www.thltv.com/testflight?app_id=thl-shot`，待正式上架后替换为真实 App Store ID。

---

## Part 1: X (Twitter) Launch Thread & Feature Spotlights

### 🧵 Launch Thread (7-Tweet Series)

**Tweet 1/7 — Hook & Positioning**
> 📸 Meet **Thlshot** — a native-feeling, pixel-accurate screenshot, pin-to-screen, scrolling capture & offline OCR tool built for **macOS 15+**.
>
> Zero accounts. Zero cloud uploads. Zero bloat. Just instant visual clarity right from your menu bar.
>
> A quick thread on what makes it different 🧵👇
>
> 🖼️ *Attach:* `./images/01-smart-capture.png`

**Tweet 2/7 — Pixel Loupe & 1px Keyboard Precision**
> 1/ Tired of missing a selection edge by 2 pixels or opening a separate color picker?
>
> Press `⌥ + ⌘ + A` to freeze your display via Apple `ScreenCaptureKit` (full mixed-DPI Retina fidelity):
> • 160×160 **4x pixel loupe** with crosshair
> • Instant **HEX** (`C`) & **RGB** (`Shift+C`) color copy
> • `Arrow keys` for **1px** nudging (`Shift` = 10px, `Alt` = resize)
> • `Space` to pan selection mid-drag
>
> 🖼️ *Attach:* `./images/01-smart-capture.png`

**Tweet 3/7 — Complete Annotation Suite & Lag-Free Mosaic**
> 2/ Annotate without ever leaving your keyboard:
>
> Single-key tools: `R` Rect · `E` Ellipse · `A` Arrow · `P` Pen · `M` 12px Mosaic · `T` Text (double-click to re-edit!) · `B` Auto-increment Badges (1, 2, 3...) · `G` Emoji.
>
> Plus a dedicated hardware-isolated brush cursor for zero-lag mosaic masking and a 50-step Undo/Redo stack.
>
> 🖼️ *Attach:* `./images/01-smart-capture.png`

**Tweet 4/7 — Pin Window & Re-Crop Workflow**
> 3/ Reference code, designs, or docs side-by-side without `Cmd+Tab` fatigue.
>
> Hit `T` to pin any selection as an always-on-top floating panel:
> • Scroll wheel zooms **50%–300%** anchored right under your cursor
> • Retina `scaleFactor` locked 1:1 across displays
> • Opacity slider + right-click quick actions
> • **Pin Lock Re-Crop**: lock a pin and capture *with* it on screen to compose comparison shots!
>
> 🖼️ *Attach:* `./images/02-pin-window.png`

**Tweet 5/7 — Smooth Scroll Capture via Background CGEvent**
> 4/ Long documentation, terminal logs, or full web pages?
>
> Thlshot's Scrolling Capture uses native CoreGraphics (`CGEventPostToPid`) to forward scroll events directly into the target background window PID—no window switching needed.
>
> Paired with `Enter` manual frame backup and smart overlap stitching, long shots stay crisp and seam-free.
>
> 🖼️ *Attach:* `./images/03-scroll-capture.png`

**Tweet 6/7 — 100% On-Device Apple Vision OCR & Translation**
> 5/ Need text out of an image or screenshot of a dark terminal?
>
> Thlshot runs **Apple Vision OCR** (Simplified Chinese, Traditional Chinese & English) 100% locally on your Mac—with automatic color-inversion retry if dark-mode text is missed.
>
> Paired with macOS 15+ native **Apple Translation** for offline translation. Your screen never touches our servers.
>
> 🖼️ *Attach:* `./images/04-offline-ocr.png`

**Tweet 7/7 — Native Preferences & Call to Action**
> 6/ Built to stay quiet in your menu bar until you need it:
> • Custom global shortcuts & launch at startup
> • Smart auto-naming (`Screenshot_yyyyMMdd_HHmmss.png`)
> • Lossless PNG clipboard + macOS Share sheet
> • No account, no ad SDKs, no cloud telemetry
>
> Join the TestFlight beta or explore more:
> 🔗 https://www.thltv.com/app/thl-shot
> 🚀 TestFlight: https://www.thltv.com/testflight?app_id=thl-shot
> `[待替换为正式商店链接，或前往官网申请 TestFlight]`
>
> 🖼️ *Attach:* `./images/05-preferences.png`

---

### ✨ Feature Spotlight Tweets (Single-Post Drops)

#### Spotlight 1: For UI Designers & Frontend Devs
> Why open 2 separate apps just to grab a pixel and its HEX code? 🎨
>
> With **Thlshot** on macOS 15+:
> 1. `⌥ + ⌘ + A`
> 2. Hover with the 4x pixel grid loupe
> 3. Hit `C` for HEX or `Shift+C` for RGB
> 4. Nudge any selection by **1px** with arrow keys
>
> Clean, fast, native feel.
> 👉 https://www.thltv.com/app/thl-shot
>
> 🖼️ *Attach:* `./images/01-smart-capture.png`

#### Spotlight 2: Pin-to-Screen + Re-Crop
> My favorite tiny productivity hack on macOS:
>
> Pin two UI states onto your desktop with `T`, adjust opacity to compare alignment, lock the pin, and **re-crop both pins together with arrows** into a single annotated comparison image. 📌
>
> Try **Thlshot** in TestFlight: https://www.thltv.com/testflight?app_id=thl-shot
>
> 🖼️ *Attach:* `./images/02-pin-window.png`

#### Spotlight 3: Privacy-First Offline OCR
> Friendly reminder: you shouldn't have to upload sensitive internal screenshots to a random cloud API just to copy text from an image. 🛡️
>
> **Thlshot** uses Apple Vision + macOS Translation strictly on-device—including automatic inverted-color retry for dark-mode terminals.
>
> 0 accounts. 0 cloud uploads.
> 👉 https://www.thltv.com/app/thl-shot
>
> 🖼️ *Attach:* `./images/04-offline-ocr.png`

#### Spotlight 4: Scrolling Capture Without Window Switching
> Long code reviews and sprawling web specs shouldn't require 6 manual screenshots.
>
> Thlshot sends scroll events directly to the underlying window PID while keeping your capture frame locked in place—auto-stitching every frame cleanly. 📜
>
> 👉 https://www.thltv.com/app/thl-shot
>
> 🖼️ *Attach:* `./images/03-scroll-capture.png`

---

## Part 2: Facebook Campaign Series

### 📘 Post 1: Product Panorama Carousel Ad (5 Slides)

- **Campaign Objective**: Product Awareness & TestFlight Signups
- **Carousel Card Sequence**:
  1. `./images/01-smart-capture.png` — *Slide 1 Headline*: **Pixel-Accurate Capture & 4x Loupe**
  2. `./images/02-pin-window.png` — *Slide 2 Headline*: **Always-on-Top Pins & Re-Crop Mode**
  3. `./images/03-scroll-capture.png` — *Slide 3 Headline*: **Seamless Scrolling Long Screenshots**
  4. `./images/04-offline-ocr.png` — *Slide 4 Headline*: **100% On-Device Apple Vision OCR**
  5. `./images/05-preferences.png` — *Slide 5 Headline*: **Zero Accounts · Pure macOS Native**
- **Primary Text**:
  > Built for macOS 15+, **Thlshot** replaces clunky multi-app screenshot workflows with one fast, privacy-first menu bar companion.
  >
  > Whether you're inspecting UI pixels at 4x zoom, pinning reference specs onto your screen, stitching long documentation, or extracting text completely offline—everything stays local on your Mac.
  >
  > ✅ `⌥ + ⌘ + A` instant ScreenCaptureKit freeze & smart window snap
  > ✅ 1px arrow-key nudging, HEX/RGB color picker, & 12px mosaic brush
  > ✅ Floating pins with cursor-anchored 50%–300% zoom & pin-lock re-crop
  > ✅ On-device Apple Vision OCR (EN / Simplified & Traditional ZH) + macOS Translation
  > ✅ Zero accounts, zero ad SDKs, zero cloud uploads
  >
  > 👉 Explore Thlshot & request TestFlight access: https://www.thltv.com/app/thl-shot
  > `[待替换为正式商店链接，或前往官网申请 TestFlight]`
- **Call to Action (CTA)**: **Learn More** → `https://www.thltv.com/testflight?app_id=thl-shot`

---

### 📘 Post 2: Scenario Ad — Designers & Frontend Engineers

- **Image**: `./images/01-smart-capture.png`
- **Headline**: **4x Pixel Loupe + 1px Nudging + Instant HEX/RGB Copy**
- **Primary Text**:
  > Still juggling macOS built-in screenshots and a separate color meter?
  >
  > With **Thlshot**, press `⌥ + ⌘ + A` to freeze your Retina display at native pixel density. Hover with the 160×160 4x pixel grid loupe, press `C` to copy HEX (`Shift+C` for RGB), fine-tune your selection by 1px with arrow keys, or drop auto-numbered badges (`1, 2, 3...`) for instant design QA feedback.
  >
  > Built with ScreenCaptureKit for macOS 15+.
- **CTA**: **Sign Up / Get Beta** → `https://www.thltv.com/testflight?app_id=thl-shot`

---

### 📘 Post 3: Scenario Ad — Knowledge Workers & Multitaskers

- **Image**: `./images/02-pin-window.png`
- **Headline**: **Stop `Cmd+Tab`-ing. Pin Any Reference Right on Top.**
- **Primary Text**:
  > Comparing two dashboards, referencing API docs, or double-checking numbers across spreadsheets?
  >
  > Press `T` in **Thlshot** to pin your capture directly onto your desktop. Scroll to zoom smoothly from 50% to 300% right under your cursor, adjust window opacity to overlay layouts, or lock the pin and capture *with* it to assemble multi-image feedback in seconds.
- **CTA**: **Learn More** → `https://www.thltv.com/app/thl-shot`

---

### 📘 Post 4: Scenario Ad — Privacy-Conscious Professionals

- **Image**: `./images/04-offline-ocr.png`
- **Headline**: **Offline OCR & Translation That Never Leaves Your Mac**
- **Primary Text**:
  > Need to grab text from a locked PDF, video slide, or dark-mode terminal without sending company screenshots to third-party servers?
  >
  > **Thlshot** runs Apple Vision OCR locally on Apple Silicon / macOS 15+ (with automatic color-inversion retry for dark backgrounds) and bridges directly into macOS native Translation.
  >
  > No accounts. No trackers. No cloud servers. Just your Mac doing the work.
- **CTA**: **Learn More** → `https://www.thltv.com/privacy/thl-shot`
