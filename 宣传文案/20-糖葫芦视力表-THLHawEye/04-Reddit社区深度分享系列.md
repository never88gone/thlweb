# 糖葫芦视力表 (THLHawEye) · Reddit 社区深度分享系列

> **传播策略**：Reddit 社区极度反感营销腔和硬广，极其看重**真实工程细节、数学原理透明度、开源精神（MIT）与严格的本地隐私边界**。以下针对 4 个高匹配 Subreddit 定制发帖内容与合规话术。

---

## 一、精准匹配的 Subreddit 矩阵

| Subreddit | 社区属性 | 切入角度 |
| :--- | :--- | :--- |
| **`r/appletv`** | Apple TV 用户大本营 | 分享一个零广告、纯离线、支持 4K 全屏与物理银行卡校准的 tvOS 原生视力表工具，以及 Top Shelf 定制体验 |
| **`r/SwiftUI`** | SwiftUI / Apple 生态开发者 | 分享 MIT 开源的 `THLEyeChartFramework`（SPM/CocoaPods），探讨 tvOS Focus Engine 防死锁侧栏布局与矢量 5×5 视标绘制 |
| **`r/iOSProgramming`** | 苹果平台底层工程与开源讨论 | 深入剖析如何依据 `GB/T 11533-2011` 视角公式将弧分角换算到 16:9 TV 物理毫米与 `1080pt` 逻辑坐标，以及为何加入 50mm 实体参考尺 |
| **`r/opensource`** | 开源软件与工具爱好者 | Showcase 一款从端到端无追踪、MIT 开源、解决家庭实际痛点的 tvOS 应用与框架 |

---

## 二、社区首发 Showcase 贴（主推 `r/appletv`）

### Title
I built an open-source, physically calibrated logarithmic eye chart app for Apple TV (zero ads, 100% offline, includes a 50mm bank-card calibration ruler)

### 配图建议
- 主图：`./images/01_fullscreen_chart.png`
- 副图（多图帖可附）：`./images/05_calibration.png`、`./images/03_interactive_test.png`、`./images/04_vision_report.png`

### Body
Hey `r/appletv`,

Whenever someone wants to check their vision at home, displaying a random eye chart JPEG on a TV doesn't actually work — optotype sizes depend on angular arcminutes relative to your physical screen height and viewing distance, not fixed pixels.

So I built **THLHawEye** (糖葫芦视力表), a native SwiftUI app for tvOS 17+ that turns your living room TV into a calibrated visual acuity lightbox — and open-sourced the core engine (**`THLEyeChartFramework`**) under the MIT license.

**What it does:**
- **Full-Screen Dual-Column Chart (`4.0` to `5.3` / `0.1` to `2.0` / `20/200` to `20/10`)**: Displays all 14 rows of crisp 5×5 geometric Tumbling E optotypes on a distraction-free white canvas, with the calibrated physical millimeter size printed beside each row.
- **TV Size & Distance Calibration**: Supports 10 common 16:9 TV sizes (`32"` to `120"`) and 7 viewing distances (`1.5m` to `5.0m`, defaulting to a typical `65" @ 3.0m` living room setup).
- **50mm On-Screen Verification Ruler**: Because TVs sometimes apply overscan or subtle picture scaling, the Calibration tab draws a 50mm reference bar on screen so you can hold a standard 54mm bank/ID card directly against your TV to verify physical scaling accuracy.
- **Solo Guided Monocular Exam**: Step-by-step prompts guide you to cover one eye gently at a time, then display randomized single Tumbling E characters so you can answer Up/Right/Down/Left using the Siri Remote (2 correct answers on the same row advances to the next level).
- **Binocular Balance Summary & Local History**: Outputs a 5-tier screening summary, compares left vs. right eye disparity, and saves up to 40 local records strictly inside Apple TV `UserDefaults`.
- **Home Screen Polish**: Includes `THLTVTopShelf` integration for switching 3D App Icons and Top Shelf banners, plus full English & Simplified Chinese localization.

**Privacy & Disclaimer:**
- **100% offline**: No login, no analytics SDKs, no camera access, and no health data ever leaves your Apple TV.
- **Not a medical device**: This is meant for convenient home vision screening and tracking changes over time; it does not replace an optometrist or ophthalmologist exam.

**GitHub (App + MIT Framework):** https://github.com/never88gone/THLHawEye

Would love feedback from fellow Apple TV owners — especially on how the `50mm` card calibration feels on your TV!

---

## 三、技术深潜讨论贴（主推 `r/SwiftUI` / `r/iOSProgramming`）

### Title
[Open Source] Calculating true physical millimeter optotypes on 16:9 Apple TV screens + managing tvOS Focus Engine without trapping navigation (`THLEyeChartFramework`)

### 配图建议
- `./images/05_calibration.png`、`./images/settings_desktop.png`

### Body
Hey everyone,

I just open-sourced **`THLEyeChartFramework`** (MIT, Swift 5.9, tvOS 17+, available via SPM and CocoaPods) alongside my Apple TV eye chart app **THLHawEye**. Sharing a couple of engineering details in case anyone is building physically-scaled UI or custom sidebars on tvOS:

**1. Physical mm-to-point math on 16:9 tvOS canvases (`EyeChartCalibrationEngine`)**
Instead of hardcoding font sizes, optotype height follows the standard logarithmic visual angle formula (`GB/T 11533-2011`, where `5.0` / `20/20` corresponds to a 1-arcminute gap, making the 5×5 E optotype 5 arcminutes tall):
- `visualAngleArcMin = 5.0 * pow(10.0, 5.0 - fivePoint)`
- `optotypeSizeMm = 2.0 * viewingDistanceMm * tan(angleRadians / 2.0)`
- Physical 16:9 screen height is derived from diagonal inches (`diagonalMm * 9 / sqrt(16^2 + 9^2)`), then mapped onto tvOS's logical `1080.0` pt vertical coordinate space (`mmPerPoint`).
- If a user picks a viewing distance so close that the `5.0` row drops below `4.5 pt` (where 1080p/4K subpixel readability breaks down), `calibrationAdvisory` automatically warns them to step back beyond `2.5m`.

**2. Zero-chrome full-screen chart + tvOS Focus Engine sidebar**
For an eye chart, a persistent sidebar wastes horizontal real estate. In `EyeChartRootView`, the sidebar collapses into a tiny top-left capsule when testing, giving 100% of the canvas to the 14-row chart. Moving focus to the left edge or hitting Menu (`onMoveCommand` / `onExitCommand`) smoothly restores focus back into the sidebar without focus deadlocks.

**3. 50mm sanity-check ruler**
Even with exact math, real-world TVs sometimes enable overscan or non-1:1 aspect modes. Rendering a `50.0 / mmPerPt` bar lets users verify physical accuracy with a 54mm credit card in 5 seconds.

Repo & Podspec: https://github.com/never88gone/THLHawEye  
Happy to answer questions or take PRs!

---

## 四、Reddit 发帖避坑与回复话术建议

### 1. 发帖避坑清单
1. **严格保留免责声明**：Reddit 上健康/医疗相关工具极易被质疑“误导用户替代配镜”，正文与评论区必须明确强调这是 **home self-screening & trend reference**，非医疗器械。
2. **明确说明目前状态**：如果暂未贴 App Store 正式购买链接，直接写明 GitHub 开源源码可本地 `xcodegen generate && pod install` 运行即可，避免发占位链接被版主判定 Spam。
3. **勿夸大像素精度**：遇到硬件发烧友问“1080p 下 5.0 排只有 ~5.8pt 够渲染 5×5 网格吗？”，坦诚回答引擎已内置 `< 4.5pt` 预警边界，并且建议大屏 + `3.0m` 以上距离以获得更充足的物理像素采样（在 4K 渲染管线下 `5.8pt` = `11.6px`）。

### 2. 高频评论区回复话术模板
- **Q: "Can a TV actually render the 5.0 or 5.3 line accurately at 3 meters?"**
  > Great question! That's actually why `EyeChartCalibrationEngine` includes a `calibrationAdvisory` guard: on a `65"` TV at `3.0m`, the `5.0` row is `4.4 mm` (`~5.8 pt`, or ~11.6 physical pixels on a 4K panel), which is crisp enough for 5×5 strokes, while `5.3` (`2.2 mm`) naturally approaches physical display pixel limits at closer distances. Stepping back to `4.0m–5.0m` or using a larger screen gives noticeably cleaner sub-5.0 rendering, and the app warns you automatically if `5.0` drops below `4.5 pt`.
- **Q: "Does it track anything or need an account?"**
  > Zero accounts, zero analytics, and zero network tracking. Your TV size, distance, and up to 40 local screening records live strictly in `UserDefaults` on your Apple TV, and you can verify everything in the open-source Swift code on GitHub.
- **Q: "Why Tumbling E instead of Snellen letters?"**
  > Tumbling E works across all ages and languages — kids who don't know the Latin alphabet yet can still point Up/Down/Left/Right with the Siri Remote, and it maps cleanly to a uniform 5×5 geometric grid (`GB/T 11533-2011`).
