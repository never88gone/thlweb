# 糖葫芦Dance (THLDance) · Reddit 社区深度分享系列

> **传播策略说明**：Reddit 用户对营销硬广极度反感，但极其欢迎真诚的开发者 Showcase、清晰的技术架构拆解（尤其是端侧 CoreMotion 算法、无摄像头隐私方案、tvOS/watchOS 低延迟协同），以及真实的测试邀请。以下全英文文案针对 4 个核心 Subreddit 量身定制。

---

## 一、精准匹配的 Subreddit 矩阵

| Subreddit | 社区调性 | 切入角度 |
| :--- | :--- | :--- |
| **`r/AppleWatch`** | 极客穿戴用户，热衷发掘除计步/睡眠外真正发挥手表传感器价值的 App | 60Hz `CoreMotion` 本地识别刺/直/摆/勾四拳法 + `<=20ms` Taptic 反馈 + 左/右手表冠校准 |
| **`r/appletv`** | Apple TV 客厅娱乐/家庭影院用户，常抱怨 tvOS 生态缺乏高质量互动体感应用 | 免买 Switch/游戏机，用 Siri Remote + iPhone 点播 + Apple TV 大屏舞台柔光补边（无黑边） |
| **`r/iOSProgramming` / `r/SwiftUI`** | 苹果生态开发者，对工程架构、端侧算法、多端 TCP 同步协议感兴趣 | 技术深潜：如何解决跨网络传感器延迟（`0x36` 谱面预注入端侧判定）、`consumer-assets-v2` SHA256 冷启动、`BoxingImpactDetector` |
| **`r/homefitness` / `r/FitnessApps`** | 寻找趣味居家有氧替代方案的用户，关注真实燃脂、防作弊与隐私安全 | 无摄像头隐私零上传、音游化节奏有氧拳击 + 舞蹈跟跳、出差可脱机在 iPhone 本机开练 |

---

## 二、社区首发 Showcase 贴（主推 `r/AppleWatch` & `r/appletv`）

### Post Title
**I built an Apple TV + Watch motion dance & rhythm boxing game so you don't need a console or living room camera (60Hz on-device CoreMotion, free on App Store)**

### Body Copy
Hey everyone,

I’m an indie developer who wanted a Just Dance / Fitness Boxing style workout in my living room using only the Apple gear I already had—without buying another console, without strapping a camera in front of my couch, and without paying to just try a quick session.

So I built **THLDance (糖葫芦Dance)**, which just hit **v1.1.1** on the App Store (plus an open TestFlight).

**How the 3-screen setup works:**
- **Apple TV** acts as the stage: renders follow-along vertical dance videos with dynamic ambient color-bleed sidebars (so there are no harsh black bars on a 16:9 TV), or a dual-track neon rhythm runway for Aerobic Boxing.
- **iPhone / iPad** acts as the jukebox & controller: auto-discovers your Apple TV on the same Wi-Fi, lets you browse tracks and configure preferences, or run **Standalone Mode directly on iPhone** if you don't have an Apple TV nearby.
- **Apple Watch** does all the heavy lifting locally: runs **60Hz CoreMotion** sampling right on your wrist to score dance segments and classify 4 boxing punches (**Jab, Straight, Hook, Uppercut**) with `<=20ms` Taptic Engine feedback.

**Why I put motion classification on the Watch instead of streaming sensors over Wi-Fi:**
Early prototypes streamed raw accelerometer packets over the LAN, and any tiny Wi-Fi jitter made rhythm hits feel terrible. In the current architecture, the chart (`notes` + thresholds) is injected into the Watch session upfront (`0x36` packet), and `BoxingImpactDetector` + `BoxingPunchClassifier` run 100% locally on the Watch—triggering instant wrist haptics and sending back judge results (`Perfect / Good / Miss`).

**Privacy & Ergonomics:**
- Zero cameras. No motion/health data is uploaded to any cloud server.
- Supports **Left / Right wrist**, **Digital Crown orientation**, adjustable hit tolerance, and a sweat-proof swipe lock.
- Pre-session safety prompt reminds you to tighten your watch band and clear coffee tables before the 3-2-1 countdown.

**Links (Free to try, no login walls to explore):**
- App Store: https://apps.apple.com/us/app/%E7%B3%96%E8%91%AB%E8%8A%A6dance/id6803109028
- TestFlight Public Beta: https://testflight.apple.com/join/EvqUqfgC

Would genuinely love feedback from folks here—especially on wrist detection accuracy for left-handed wearers or if you test the standalone iPhone boxing mode!

📎 **Attached Screenshots (for Reddit image gallery)**:
1. `./images/tvos-motion.png` (Apple TV real-time `PERFECT` judgement & wrist skeleton trajectory)
2. `./images/ipad-workbench.png` (iPadOS dual-column workbench showing Boxing & Dance tracks)
3. `./images/tvos-settlement.png` (Post-workout SS battle report)
4. `./images/watch-ready.jpg` & `./images/iphone-settings-latest.png` (Watch ready screen + Left/Right wrist & Crown settings)

---

## 三、技术深潜讨论贴（主推 `r/iOSProgramming`）

### Post Title
**How we eliminated Wi-Fi sensor lag in an Apple Watch + Apple TV rhythm boxing app (60Hz CoreMotion, 0x31/0x36 LAN packets & sub-1.5s asset cold-starts)**

### Body Copy
When building **THLDance** (a multi-device fitness app across `iOS`, `iPadOS`, `tvOS`, and `watchOS`), our biggest engineering headache was rhythm latency and asset loading on Apple TV. Sharing a few architectural choices that solved them in v1.1.1:

**1. Moving Judgement to the Edge (watchOS) instead of Streaming IMU Data**
Streaming 60Hz `CMDeviceMotion` frames from Apple Watch → iPhone → Apple TV introduces variable jitter, which breaks rhythm games. Instead:
- Before the 3-2-1 countdown, the Watch receives the boxing chart payload (Command `0x36`) containing `timestampMs`, `hand`, `punchType`, `windowMs: 350`, `impactThreshold: 1.25`, and `jerkThreshold: 5.0`.
- `BoxingImpactDetector` monitors acceleration impact & jerk, with a `>= 220ms` same-hand cooldown to prevent wrist-shaking exploits.
- `BoxingPunchClassifier` classifies **Jab / Straight / Hook / Uppercut** from local angular velocity & acceleration vectors, firing Taptic feedback in `<= 20ms`.

**2. `consumer-assets-v2` Video-Free Bundles for <= 1.5s tvOS Cold Starts**
For Aerobic Boxing tracks, Apple TV doesn't need to download heavy MP4 files. When iPhone sends a LAN TCP `DemandDancePacket` (`0x31`), tvOS fetches a 4-file bundle (`audio.m4a`, `boxing-notes.json`, `lesson.json`, `thumbnail.jpg` from Cloudflare R2), verifies SHA256 hashes against the manifest, and stages the dual-track `BoxingStageViewController` in under 1.5 seconds.

**3. Multi-Environment Isolation & Automated Flow Verification**
We keep `THLDance_iOS` / `THLDanceApp` / `THLDance_Watch` strictly separated from `_Dev` targets via separate Plists and gateways, with Python-driven E2E regression scripts checking batch judge delivery and Watch receipt reconciliation—zero `if DEBUG` backdoors in production code.

Happy to dive into the `CoreMotion` kinematics tuning, `WatchConnectivity` / LAN TCP handoff, or tvOS dual-track rendering details if anyone is building multi-screen Apple apps!

📎 **Attached Screenshots**:
1. `./images/tvos-downloading.png` (tvOS 4-asset download & SHA256 verification)
2. `./images/tvos-motion.png` (Live skeleton energy & amplitude `1.60g` overlay)
3. `./images/iphone-home.png` (3-step LAN discovery hub)

---

## 四、发帖避坑与评论区回复话术建议

### 1. 发帖合规避坑（Anti-Spam Checklist）
- **先看版规**：`r/AppleWatch` 通常允许开发者在特定时间（如周末 Self-Promotion Sunday）或以“Show & Tell”形式发帖，发帖前务必确认当天是否允许推广；`r/appletv` 对新原生 tvOS App 非常宽容，但忌讳标题党。
- **严禁刷赞或直接甩购买链接**：强调“Free to start / No camera / Indie built”，把技术原理和真实踩坑放在正文前面，链接放在文末。
- **不要隐藏多账号行为**：用主开发者账号真诚回复每一条技术提问。

### 2. 高频质疑与标准回复话术（Templates）

- **Q1: "Can you cheat by just shaking your wrist on the couch?"**
  > Great question—we hit that exact issue during early testing! We enforce both an impact threshold (`1.25`) and a jerk threshold (`5.0`), plus a `>=220ms` same-hand cooldown and directional angular velocity checks in `BoxingPunchClassifier` for Jabs/Hooks/Uppercuts. Rapid random shaking gets rejected or misses the beat window.

- **Q2: "Do I have to own an Apple TV to use it?"**
  > Nope! You can run the exact same Dance & Boxing sessions using just **iPhone (or iPad) + Apple Watch** via the "Train on iPhone" mode. Apple TV is optional for the big-screen living room stage.

- **Q3: "Why not use the iPhone camera for full-body tracking like Vision/ARKit?"**
  > Two reasons: privacy and living-room lighting/space. Many people don't want a camera pointing at their living room (or don't have space to stand 3 meters back from a tripod). Wrist-based CoreMotion works in the dark, in tight bedrooms, and keeps all biometric signals locally on-device.

- **Q4: "Does it work if I wear my Apple Watch on my right wrist?"**
  > Yes! Go to Settings on the iPhone app—you can toggle both **Left / Right wrist** and **Digital Crown orientation (Up / Down)**, and the motion classifier adjusts the coordinate frame automatically.
