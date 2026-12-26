# 糖葫芦视力表 (THLHawEye) · X (Twitter) 与 Facebook 推广系列

> **运营中文导读**：
> - **X (Twitter) 板块**：包含 1 组 7 条串联的 **Launch Thread**（聚焦 Apple TV 全屏国标对数视力表、16:9 物理视角校准公式、50mm 银行卡对照尺、Siri Remote 分眼交互、离线隐私承诺及 `THLEyeChartFramework` MIT 开源）+ 3 条单功能 **Feature Spotlight** 短推。
> - **Facebook 板块**：包含 1 篇 **Carousel 多图全景长贴**（面向家庭与 Apple TV 用户）+ 2 篇垂直场景贴文（亲子护眼自查场景、物理尺寸校准与开发者开源场景）。
> - ⚠️ **链接说明**：当前项目已准备 `fastlane` 审核包，正式 App Store ID 尚未回填，外链统一引导至真实 GitHub 仓库 `https://github.com/never88gone/THLHawEye` 与官网 `https://www.thltv.com/`；上线后可替换对应位置为 `[App Store Link]`。

---

## 一、X (Twitter) 首发 Launch Thread（7 条串联推文）

### Tweet 1/7（Hook & 核心产品发布）
> **配图**：`./images/01_fullscreen_chart.png`

Ever tried checking your vision with a random eye chart image on your TV? The size is completely wrong. 📺👀

Meet **THLHawEye** — a native Apple TV full-screen logarithmic eye chart that physically calibrates Tumbling E optotypes to your exact TV size & viewing distance.

Zero ads. 100% offline. Open-source Swift framework included. 🧵👇

---

### Tweet 2/7（全屏双栏标准表设计）
> **配图**：`./images/01_fullscreen_chart.png`

1/ Full-screen 4K/1080p lightbox canvas.

THLHawEye renders all 14 rows from `4.0` (`0.1` / `20/200`) to `5.3` (`2.0` / `20/10`) in a crisp dual-column layout using 5×5 geometric Tumbling E optotypes.

Every row displays its exact calibrated physical millimeter size right on screen — no clutter, no UI chrome stealing space.

---

### Tweet 3/7（物理校准公式 & 50mm 银行卡核验尺）
> **配图**：`./images/05_calibration.png`

2/ Real visual acuity relies on **angular size** (1 arcminute gap at 5.0 / 20/20), not fixed pixels.

Select your 16:9 TV size (`32"` to `120"`) and viewing distance (`1.5m` to `5.0m`).

Not sure if your TV overscans? Hold any standard 54mm bank card against our built-in **50mm on-screen verification ruler** to confirm 1:1 physical accuracy. 💳📏

---

### Tweet 4/7（分眼引导遮眼 & 遥控器单人闭环）
> **配图**：`./images/02_guided_occlusion.png`

3/ Solo screening with just your Siri Remote.

Start **Guided Monocular Exam**: THLHawEye walks you through covering your right eye gently (no pressing!) to test the left eye first, then switches to the right eye.

No second person needed to point at a wall chart.

---

### Tweet 5/7（随机单视标 & 防作弊升级逻辑）
> **配图**：`./images/03_interactive_test.png`

4/ No memorizing rows.

During interactive testing, a single randomized Tumbling E appears inside a high-contrast white card.

Select Up / Right / Down / Left with your Siri Remote — pass **2 correct answers on the same row** to advance automatically to finer acuity levels. 🎮

---

### Tweet 6/7（双眼平衡评估报告 & 100% 离线隐私）
> **配图**：`./images/04_vision_report.png`

5/ Instant **Vision Assessment Summary** + 100% local history.

Get 5-tier screening feedback, binocular disparity check (detecting >0.15 differences between left & right eyes), and eye care tips.

No accounts. No camera access. No cloud sync. Your last 40 local records stay strictly on your Apple TV (`UserDefaults`). 🔒

---

### Tweet 7/7（桌面个性化 & MIT 开源呼吁）
> **配图**：`./images/topshelf_wide.png`

6/ Bonus for tvOS fans & Swift devs:
- Customize 3D Apple TV Home Screen icons & Top Shelf banners via `THLTVTopShelf`
- Bilingual (`en` & `zh-Hans`)
- Core engine **`THLEyeChartFramework`** is open-sourced under the MIT license (SPM & CocoaPods ready)!

Explore & star on GitHub: https://github.com/never88gone/THLHawEye
Studio: https://www.thltv.com/

---

## 二、X (Twitter) 单功能 Feature Spotlight 推文（3 条）

### Spotlight 1｜银行卡 50mm 物理校准尺
> **配图**：`./images/05_calibration.png`

Why is a 50mm red line the smartest feature in our Apple TV eye chart app? 🤔

Because TVs lie about scaling (overscan / picture modes).

Hold a standard 54mm bank card against THLHawEye's 50mm reference ruler on your TV — instant physical verification for `32"`–`120"` screens at `1.5m`–`5.0m`.

GitHub: https://github.com/never88gone/THLHawEye #tvOS #AppleTV #SwiftUI

---

### Spotlight 2｜开源框架 `THLEyeChartFramework`
> **配图**：`./images/icon_preview.png`

Building a health, optometry, or wellness app for Apple TV? 🧑‍💻

We extracted the calibration engine & SwiftUI views from THLHawEye into **`THLEyeChartFramework`** (MIT License, SPM + CocoaPods, tvOS 17+, Swift 5.9).

Includes logarithmic optotype math, physical mm-to-pt scaling & guided monocular flows:
https://github.com/never88gone/THLHawEye #iOSDev #tvOSDev #OpenSource

---

### Spotlight 3｜Apple TV Top Shelf & 3D 图标定制
> **配图**：`./images/settings_desktop.png`

Even a home eye chart app deserves crisp Apple TV home screen polish. ✨

In **THLHawEye**, you can switch between 3D layered App Icons (Default & Deep Sea Cyan) and custom eye-care Top Shelf banners powered by `THLTVTopShelf`.

Zero ads, 100% offline: https://github.com/never88gone/THLHawEye #AppleTV #Design

---

## 三、Facebook 推广系列

### Campaign 1｜产品全景 Carousel 多图长贴
- **Headline**: Turn Your Apple TV Into a Calibrated Home Eye Chart — Zero Ads, 100% Offline
- **Carousel 卡片配图顺序**：
  - Card 1: `./images/01_fullscreen_chart.png` — *Full-Screen 4.0–5.3 Logarithmic Chart*
  - Card 2: `./images/05_calibration.png` — *32"–120" TV & 1.5m–5.0m Distance Calibration*
  - Card 3: `./images/02_guided_occlusion.png` — *Guided Left & Right Eye Screening*
  - Card 4: `./images/03_interactive_test.png` — *Siri Remote Randomized Tumbling E Test*
  - Card 5: `./images/04_vision_report.png` — *Binocular Balance & Local History Report*
- **Primary Text**:
  Want a convenient way to track your family's vision changes between eye doctor visits without sticking paper charts on your living room wall?

  **THLHawEye (糖葫芦视力表)** brings a physically calibrated standard logarithmic visual acuity chart (GB/T 11533-2011) natively to Apple TV:
  ✅ **True Physical Scaling**: Select your TV diagonal (`32"`–`120"`) and couch distance (`1.5m`–`5.0m`), then double-check accuracy with the built-in 50mm on-screen ruler and any standard 54mm bank card.
  ✅ **Guided Solo Screening**: Step-by-step left & right eye cover prompts with randomized Tumbling E directions controlled directly from your Siri Remote.
  ✅ **Instant Summary & Local History**: Displays 5-point, decimal (`0.1`–`2.0`), and Snellen (`20/200`–`20/10`) scores plus left/right balance comparison.
  ✅ **Privacy First**: Runs 100% offline on your Apple TV. No sign-up, no camera access, no ads.

  *Disclaimer: Intended for convenient home vision self-screening and trend tracking only; does not replace professional optometry or ophthalmology diagnosis.*
- **CTA**: `Learn More` -> `https://github.com/never88gone/THLHawEye` (正式上架后替换为 App Store 链接)

---

### Campaign 2｜场景化广告：亲子居家定期自查
- **Headline**: Keep Track of Your Family's Vision Right From the Living Room Couch
- **配图**：`./images/04_vision_report.png`
- **Primary Text**:
  Kids memorize paper eye charts faster than you think — and holding a phone too close never gives a reliable distance check.

  With **THLHawEye** on Apple TV, every test randomizes a single Tumbling E optotype on a bright 4K canvas. Have your kids cover one eye gently and point the direction using the Siri Remote. Two correct answers advance to the next row, and at the end you get a clear binocular balance summary saved locally on your Apple TV.

  Simple, ad-free, and ready whenever you want a quick weekend checkup.
- **CTA**: `Learn More` -> `https://www.thltv.com/`

---

### Campaign 3｜场景化广告：技术极客 & 开源社区
- **Headline**: Open-Source tvOS Eye Chart & Physical Calibration Engine (MIT)
- **配图**：`./images/topshelf_wide.png`
- **Primary Text**:
  We built **THLHawEye** in SwiftUI for tvOS 17+ — and open-sourced its core engine **`THLEyeChartFramework`** on GitHub under the MIT license (supporting Swift Package Manager and CocoaPods).

  Includes exact arcminute visual-angle formulas, physical mm-to-point conversion for 16:9 displays, `50mm` calibration verification, and `THLTVTopShelf` home screen customization. Check out the source code and try it on your Apple TV!
- **CTA**: `View on GitHub` -> `https://github.com/never88gone/THLHawEye`
