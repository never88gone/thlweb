<template>
  <div id="dance-top" class="dance-page">
    <div class="dance-noise" aria-hidden="true"></div>

    <!-- 1. Hero 头部展台 -->
    <section class="dance-hero dance-shell">
      <div class="dance-grid" aria-hidden="true"></div>

      <div class="hero-copy dance-reveal">
        <router-link to="/" class="back-link">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m7-7-7 7 7 7" /></svg>
          {{ pick('返回产品矩阵', 'Back to Products') }}
        </router-link>
        <p class="dance-eyebrow"><span>THL PRODUCT · V1.2.1</span> LIVING ROOM DANCE &amp; BOXING</p>
        <h1 v-if="!isEn">把客厅，<br><em>变成舞池与拳击擂台。</em></h1>
        <h1 v-else>Turn Your Living Room<br><em>Into a Dance Floor &amp; Boxing Ring.</em></h1>
        <p class="hero-lead">
          {{ pick(
            '客厅纯动漫体感舞蹈与立体双轨节奏有氧拳击双模开练！全面支持 Apple TV 与 Android TV 客厅大屏、iPhone 本机独立开练、iPadOS 双栏工作台及 iPhone Duo 外屏单手模式；Apple Watch 在端侧本地毫秒级识别转身与四大拳法（刺拳·直拳·摆拳·勾拳），搭配纯本地运动统计与热力图日历，免费随时开练、暴汗燃脂。',
            'Anime motion dance and stereo dual-lane cardio boxing in one experience! Supporting Apple TV, Android TV, standalone iPhone workouts, iPadOS split workbench, and iPhone Duo outer screen—with millisecond on-device Apple Watch spin & 4-punch detection (Jab, Straight, Hook, Uppercut) and local workout heatmap stats.'
          ) }}
        </p>
        <div class="hero-actions">
          <a
            href="https://apps.apple.com/us/app/%E7%B3%96%E8%91%AB%E8%8A%A6dance/id6803109028"
            target="_blank"
            rel="noopener noreferrer"
            class="dance-button dance-button-appstore"
          >
            <span class="store-apple-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.79 22.05 6.8 20.68 5.96 19.47C4.25 17 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.1 16.67C20.08 16.74 19.67 18.11 18.71 19.5ZM15.97 4.17C16.63 3.37 17.07 2.28 16.95 1C15.85 1.04 14.51 1.73 13.73 2.64C13.07 3.41 12.49 4.52 12.64 5.78C13.87 5.87 15.12 5.17 15.97 4.17Z"/>
              </svg>
            </span>
            {{ pick('App Store 下载', 'App Store') }}
          </a>
          <a
            href="https://testflight.apple.com/join/EvqUqfgC"
            target="_blank"
            rel="noopener noreferrer"
            class="dance-button dance-button-tf"
          >
            <span class="tf-icon" aria-hidden="true">🚀</span>
            {{ pick('TestFlight 公测', 'TestFlight Beta') }}
          </a>
          <a href="#dance-video" class="dance-button dance-button-primary" @click.prevent="scrollToSection('dance-video')">
            <svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3" fill="currentColor"/></svg>
            {{ pick('观看实机演示', 'Watch Demo') }}
          </a>
          <a href="#dance-experience" class="dance-button dance-button-ghost" @click.prevent="scrollToSection('dance-experience')">
            {{ pick('看真实产品界面', 'Explore UI') }}
          </a>
          <router-link to="/privacy/thl-dance" class="dance-button dance-button-text">{{ pick('隐私与数据', 'Privacy & Data') }}</router-link>
        </div>
        <p class="hero-tf-hint">
          <span>{{ pick('* 已正式上线 Apple App Store，并同步支持 TestFlight 公开测试体验！', '* Available now on the Apple App Store and TestFlight public beta!') }}</span>
        </p>
        <div class="hero-meta" :aria-label="pick('糖葫芦Dance 产品构成', 'THLDance Highlights')">
          <span><b>02</b> {{ pick('大体感模式 · 动漫舞蹈 &amp; 有氧拳击', 'Motion Modes · Anime Dance &amp; Boxing') }}</span>
          <span><b>04</b> {{ pick('种拳法识别 · 刺/直/摆/勾拳', 'Punch Types · Jab / Straight / Hook / Uppercut') }}</span>
          <span><b>00</b> {{ pick('门槛 · 免费随时开练', 'Barriers · Free to Play Anytime') }}</span>
        </div>
      </div>

      <div
        ref="stageRef"
        class="hero-stage dance-reveal"
        @pointermove="handlePointerMove"
        @pointerleave="resetParallax"
      >
        <div class="orbit orbit-outer" aria-hidden="true"></div>
        <div class="orbit orbit-inner" aria-hidden="true"></div>
        <div class="pulse-ring" aria-hidden="true"></div>
        <div class="app-orb" :style="parallaxStyle(10)">
          <img :src="danceIcon" :alt="pick('糖葫芦Dance 霓虹舞者产品图标', 'THLDance Neon Dancer App Icon')" width="720" height="720" />
          <div class="app-orb-gloss" aria-hidden="true"></div>
        </div>
        <div class="floating-card score-card" :style="parallaxStyle(22)">
          <span>LIVE SCORE</span>
          <strong>PERFECT</strong>
          <small>+ 19 COMBO · 80.4%</small>
        </div>
        <div class="floating-card motion-card" :style="parallaxStyle(16)">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17c4-8 7-11 16-10M5 10l-1 7 7 1" /></svg>
          <div>
            <b>{{ pick('CoreMotion 本地判定', 'Local CoreMotion Engine') }}</b>
            <span>{{ pick('零网络延迟 · 转身与拳法端侧识别', 'Zero Latency · On-Device Spin & Punch Tracking') }}</span>
          </div>
        </div>
        <div class="beat-bars" aria-hidden="true">
          <span v-for="index in 7" :key="index"></span>
        </div>
      </div>
    </section>

    <!-- 跑马灯特性带 -->
    <div class="signal-strip" :aria-label="pick('糖葫芦Dance 产品特性', 'THLDance Features')">
      <div class="signal-track">
        <template v-for="item in (isEn ? signalItemsEn : signalItems)" :key="item">
          <span>{{ item }}</span><i aria-hidden="true"></i>
        </template>
      </div>
    </div>

    <!-- 2. 实机三端同屏宣传视频专区 -->
    <section id="dance-video" class="dance-section dance-shell">
      <div class="section-heading dance-reveal">
        <p class="dance-eyebrow"><span>PROMO VIDEO</span> {{ pick('实机演示', 'LIVE DEMO') }}</p>
        <h2 v-if="!isEn">三端同屏，<br>真实流程一览。</h2>
        <h2 v-else>Three Screens in Sync.<br>Real Uncut Gameplay.</h2>
        <p>
          {{ pick(
            '全程同一次会话实机录制：从 Apple TV 空曲库冷启动点播、四核心资产高速下载校验入库，到安全佩戴确认、时钟毫秒级同步倒计时，再到 31 秒沉浸舞蹈与最终战报结算——无需想象，亲眼见证客厅舞蹈的流畅体验。',
            'Recorded in a single continuous live session: from cold-start song selection on Apple TV and verified asset downloads, to safety confirmation, millisecond clock sync, 31-second motion gameplay, and full post-round reporting.'
          ) }}
        </p>
      </div>

      <div class="video-showcase-box dance-reveal">
        <div class="tv-video-bezel">
          <div class="video-container">
            <video
              ref="promoVideoRef"
              class="promo-video"
              controls
              playsinline
              preload="metadata"
              :poster="tvosDancing"
            >
              <source :src="promoVideoUrl" type="video/mp4" />
              {{ pick('您的浏览器不支持 HTML5 视频播放。', 'Your browser does not support HTML5 video playback.') }}
            </video>
          </div>
          <div class="tv-stand" aria-hidden="true"></div>
        </div>

        <div class="video-flow-timeline">
          <div
            v-for="(item, idx) in (isEn ? videoFlowStepsEn : videoFlowSteps)"
            :key="idx"
            class="timeline-pill"
          >
            <span class="pill-number">{{ item.step }}</span>
            <div class="pill-info">
              <strong>{{ item.title }}</strong>
              <small>{{ item.desc }}</small>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. 真实大屏界面交互展台（tvOS Experience） -->
    <section id="dance-experience" class="dance-section dance-shell">
      <div class="section-heading dance-reveal">
        <p class="dance-eyebrow"><span>THE EXPERIENCE</span> {{ pick('真实大屏界面', 'TV EXPERIENCE') }}</p>
        <h2 v-if="!isEn">电视是舞台，<br>双模畅跳与出拳。</h2>
        <h2 v-else>The TV Is Your Stage.<br>Dance &amp; Box Live.</h2>
        <p>
          {{ pick(
            '同时支持 Apple TV 与 Android TV 客厅大屏：纯动漫风格舞曲在动态舞台柔光中自然晕染，告别黑边；切换至立体双轨节奏有氧拳击模式，伴随鼓点霓虹靶心与手腕动作指引，实时呈现 Perfect / Good / Miss 击打反馈与连击战报。',
            'Available on both Apple TV and Android TV: anime dance videos shine inside ambient stage glow without harsh black bars, while stereo dual-lane cardio boxing launches beat targets with real-time wrist cues and Perfect / Good / Miss hit feedback.'
          ) }}
        </p>
      </div>

      <!-- TV 阶段交互式切换器 -->
      <div class="stage-tabs-wrapper dance-reveal">
        <div class="stage-tabs" role="tablist" :aria-label="pick('电视界面流程切换', 'TV Stage Switcher')">
          <button
            v-for="stage in tvStageList"
            :key="stage.id"
            class="stage-tab-btn"
            :class="{ active: currentTvStage === stage.id }"
            role="tab"
            :aria-selected="currentTvStage === stage.id"
            @click="currentTvStage = stage.id"
          >
            <span class="tab-index">{{ stage.badge }}</span>
            <span class="tab-title">{{ isEn ? stage.tabNameEn : stage.tabName }}</span>
          </button>
        </div>
      </div>

      <div class="product-showcase dance-reveal">
        <div class="tv-frame">
          <div class="tv-bezel">
            <transition name="fade-screen" mode="out-in">
              <img
                :key="activeTvData.image"
                :src="activeTvData.image"
                :alt="isEn ? activeTvData.altEn : activeTvData.alt"
                width="1920"
                height="1080"
                class="tv-screen-img"
              />
            </transition>
          </div>
          <div class="tv-stand" aria-hidden="true"></div>
        </div>

        <div class="showcase-details">
          <div class="showcase-caption">
            <span class="live-indicator"><i></i> {{ activeTvData.tag }}</span>
            <h3>{{ isEn ? activeTvData.titleEn : activeTvData.title }}</h3>
            <p>{{ isEn ? activeTvData.descEn : activeTvData.desc }}</p>
          </div>

          <!-- 联动手机与手表预览面板 -->
          <div class="companion-preview">
            <div class="companion-header">
              <div class="companion-title-row">
                <span class="phone-device-label">{{ pick('iPhone & Apple Watch 协同', 'iPhone & Apple Watch Sync') }}</span>
                <span class="live-dot-badge"><i aria-hidden="true"></i> {{ pick('实时联动', 'Live Sync') }}</span>
              </div>
              <div class="phone-tabs" role="tablist" :aria-label="pick('iPhone 页面切换', 'Companion View Switcher')">
                <button
                  v-for="tab in companionPhoneTabs"
                  :key="tab.id"
                  class="companion-mini-btn"
                  :class="{ active: currentCompanionTab === tab.id }"
                  @click="currentCompanionTab = tab.id"
                  role="tab"
                  :aria-selected="currentCompanionTab === tab.id"
                >
                  {{ isEn ? tab.labelEn : tab.label }}
                </button>
              </div>
            </div>

            <div class="companion-body">
              <!-- 双设备同屏组合：左边 iPhone，右边 Watch，绝不变形 -->
              <div class="dual-devices-stage">
                <!-- iPhone / iPad 拟物模型 -->
                <div class="phone-mockup-wrap">
                  <div class="phone-frame" :class="{ 'is-tablet': currentCompanionTab === 'ipad' }">
                    <div class="phone-notch" aria-hidden="true"></div>
                    <div class="phone-screen">
                      <transition name="fade-screen" mode="out-in">
                        <img
                          :key="activeCompanionData.image"
                          :src="activeCompanionData.image"
                          :alt="activeCompanionData.alt"
                          class="phone-screen-img"
                          loading="lazy"
                        />
                      </transition>
                    </div>
                  </div>
                  <span class="mockup-label">{{ isEn ? activeCompanionData.tabTitleEn : activeCompanionData.tabTitle }}</span>
                </div>

                <!-- Apple Watch 拟物模型 -->
                <div class="watch-mockup-wrap">
                  <div class="watch-frame">
                    <div class="watch-crown" aria-hidden="true"></div>
                    <div class="watch-screen">
                      <img
                        :src="watchReady"
                        :alt="pick('Apple Watch 腕上待命界面', 'Apple Watch Ready Screen')"
                        class="watch-screen-img"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <span class="mockup-label">{{ pick('Watch · 待命感知', 'Watch · Ready') }}</span>
                </div>
              </div>

              <!-- 协同说明文案（独立容器，绝不挤入设备框内） -->
              <div class="companion-info-card">
                <div class="info-section-item">
                  <strong class="info-title">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M11 18h2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
                    {{ isEn ? activeCompanionData.titleEn : activeCompanionData.title }}
                  </strong>
                  <p>{{ isEn ? activeCompanionData.descEn : activeCompanionData.desc }}</p>
                </div>
                <div class="info-section-item">
                  <strong class="info-title">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 9v3l2 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
                    {{ pick('Apple Watch 腕上待命', 'Apple Watch On-Wrist Ready') }}
                  </strong>
                  <p>{{ pick('本地 CoreMotion 引擎实时就绪，毫秒级感知手腕角速度与加速度，跳动不漏判定。', 'On-device CoreMotion stays ready to capture wrist acceleration and rotation in milliseconds without missing a beat.') }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. 三端协同与设备分工 -->
    <section class="dance-section devices-section dance-shell">
      <div class="section-heading heading-split dance-reveal">
        <div>
          <p class="dance-eyebrow"><span>ONE ROUTINE</span> THREE SCREENS</p>
          <h2 v-if="!isEn">三台设备，<br>一个节拍。</h2>
          <h2 v-else>Three Devices.<br>One Beat.</h2>
        </div>
        <p>{{ pick('每台设备各司其职、协同共振：大屏负责视觉沉浸，手机负责点播与会话控制，手表负责本地毫秒级动作识别。', 'Each device plays to its strengths: TV handles big-screen immersion, iPhone/iPad runs song selection and session control, and Apple Watch executes millisecond local motion detection.') }}</p>
      </div>

      <div class="device-grid">
        <article
          v-for="device in devices"
          :key="device.name"
          class="device-card dance-reveal"
          :class="{ featured: device.featured }"
        >
          <span class="device-number">{{ device.number }}</span>
          <div class="device-icon" v-html="device.icon" aria-hidden="true"></div>
          <h3>{{ device.name }}</h3>
          <p>{{ isEn ? device.descriptionEn : device.description }}</p>
          <ul class="device-bullets">
            <li v-for="(point, pIdx) in (isEn ? device.pointsEn : device.points)" :key="pIdx">{{ point }}</li>
          </ul>
          <span class="device-tag">{{ isEn ? device.tagsEn : device.tags }}</span>
        </article>
      </div>
    </section>

    <!-- 5. 核心特色亮点栅格 -->
    <section class="dance-section dance-shell">
      <div class="section-heading dance-reveal">
        <p class="dance-eyebrow"><span>WHY THLDANCE</span> {{ pick('核心特色', 'FEATURES') }}</p>
        <h2 v-if="!isEn">专为家庭客厅设计的<br>体感舞蹈体验。</h2>
        <h2 v-else>Motion Fitness Built<br>for Your Living Room.</h2>
        <p>{{ pick('汲取原生生态力量，无需复杂配网，随时开启酣畅淋漓的客厅舞会。', 'Powered by native Apple frameworks—no complicated setup, just instant living-room fun.') }}</p>
      </div>

      <div class="features-six-grid">
        <div v-for="(feat, fIdx) in featureHighlights" :key="fIdx" class="feature-box dance-reveal">
          <div class="feature-box-icon" v-html="feat.icon"></div>
          <h4>{{ isEn ? feat.titleEn : feat.title }}</h4>
          <p>{{ isEn ? feat.descEn : feat.desc }}</p>
        </div>
      </div>
    </section>

    <!-- 6. 简单 3 步开跳流程 -->
    <section id="dance-how" class="dance-section dance-shell">
      <div class="section-heading dance-reveal">
        <p class="dance-eyebrow"><span>READY IN 3</span> {{ pick('极简开跳', 'GET STARTED') }}</p>
        <h2 v-if="!isEn">不用繁琐设置，<br>只需选一首歌。</h2>
        <h2 v-else>Zero Setup Friction.<br>Just Pick a Song.</h2>
      </div>

      <div class="steps" role="list">
        <article v-for="step in steps" :key="step.number" class="step dance-reveal" role="listitem">
          <span class="step-index">{{ step.number }}</span>
          <div class="step-line" aria-hidden="true"><i></i></div>
          <h3>{{ isEn ? step.titleEn : step.title }}</h3>
          <p>{{ isEn ? step.descriptionEn : step.description }}</p>
        </article>
      </div>

      <!-- 选曲与设置大屏展示（修复左右高度比例失调问题） -->
      <div class="library-gallery dance-reveal">
        <div class="gallery-card tv-gallery-card">
          <div class="tv-mockup-frame">
            <img :src="tvosCatalog" :alt="pick('糖葫芦Dance Apple TV 舞曲选曲界面', 'THLDance Apple TV Song Catalog')" width="1600" height="900" loading="lazy" />
          </div>
          <div class="gallery-card-caption">
            <span>{{ pick('Apple TV 大屏选曲', 'Apple TV Catalog') }}</span>
            <strong>{{ pick('曲目封面、时长与动作点数清晰展现，随时等待手机点播。', 'High-res covers, durations, and beat counts ready for instant iPhone casting.') }}</strong>
          </div>
        </div>
        <div class="gallery-card phone-gallery-card">
          <div class="gallery-phone-showcase">
            <div class="gallery-phone-mockup">
              <img :src="iphoneSettingsLatest" :alt="pick('糖葫芦Dance iPhone 偏好设置界面', 'THLDance iPhone Preferences')" width="1284" height="2778" loading="lazy" />
            </div>
          </div>
          <div class="gallery-card-caption">
            <span>{{ pick('iPhone 偏好设置', 'iPhone Preferences') }}</span>
            <strong>{{ pick('支持左手/右手佩戴、表冠朝向与动作判定宽容度个性化调节。', 'Customize left/right wrist wear, Digital Crown orientation, and judgment tolerance.') }}</strong>
          </div>
        </div>
      </div>
    </section>

    <!-- 7. 安全与健康使用提示 -->
    <section class="dance-section dance-shell">
      <div class="safety-box dance-reveal">
        <div class="safety-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><line x1="12" y1="8" x2="12" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="16" r="1" fill="currentColor"/></svg>
        </div>
        <div class="safety-content">
          <h3>{{ pick('健康开跳与安全提示', 'Safety & Health Guidelines') }}</h3>
          <p v-if="!isEn">
            • <strong>设备要求</strong>：支持 Apple TV（或 Android TV）与 iPhone + 已配对 Apple Watch 联动开跳，也支持 iPhone 本机独立配合 Apple Watch 开练。<br>
            • <strong>开跳前准备</strong>：开始运动前请确认收紧 Apple Watch 表带，清理周围家具障碍物，保证地面防滑安全。<br>
            • <strong>健康指引</strong>：动作识别仅用于轻松的家庭娱乐反馈，非专业舞蹈教学、姿势纠正或医疗建议，请根据自身体能适度锻炼。
          </p>
          <p v-else>
            • <strong>Requirements</strong>: Supports Apple TV (or Android TV) with iPhone + paired Apple Watch on the same Wi-Fi, or standalone iPhone + Apple Watch workouts.<br>
            • <strong>Before You Start</strong>: Fasten your Apple Watch band securely, clear nearby furniture, and ensure a non-slip floor surface.<br>
            • <strong>Health Notice</strong>: Motion detection is designed purely for home fitness entertainment—not professional coaching or medical advice.
          </p>
        </div>
      </div>
    </section>

    <!-- 8. 底部收尾 -->
    <section class="dance-final dance-shell">
      <div class="final-glow" aria-hidden="true"></div>
      <p class="dance-eyebrow dance-reveal"><span>YOUR ROOM. YOUR RHYTHM.</span></p>
      <h2 v-if="!isEn" class="dance-reveal">舞台已经就位。<br><em>就等你开跳。</em></h2>
      <h2 v-else class="dance-reveal">The Stage Is Set.<br><em>Your Move.</em></h2>
      <div class="final-actions dance-reveal">
        <a
          href="https://apps.apple.com/us/app/%E7%B3%96%E8%91%AB%E8%8A%A6dance/id6803109028"
          target="_blank"
          rel="noopener noreferrer"
          class="dance-button dance-button-appstore"
        >
          <span class="store-apple-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.79 22.05 6.8 20.68 5.96 19.47C4.25 17 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.1 16.67C20.08 16.74 19.67 18.11 18.71 19.5ZM15.97 4.17C16.63 3.37 17.07 2.28 16.95 1C15.85 1.04 14.51 1.73 13.73 2.64C13.07 3.41 12.49 4.52 12.64 5.78C13.87 5.87 15.12 5.17 15.97 4.17Z"/>
            </svg>
          </span>
          {{ pick('App Store 下载', 'App Store') }}
        </a>
        <a
          href="https://testflight.apple.com/join/EvqUqfgC"
          target="_blank"
          rel="noopener noreferrer"
          class="dance-button dance-button-tf"
        >
          <span class="tf-icon" aria-hidden="true">🚀</span>
          {{ pick('加入 TestFlight 公测', 'Join TestFlight') }}
        </a>
        <a href="#dance-video" class="dance-button dance-button-primary" @click.prevent="scrollToSection('dance-video')">
          {{ pick('重温宣传视频', 'Replay Demo') }}
        </a>
        <a href="#dance-top" class="dance-button dance-button-ghost" @click.prevent="scrollToSection('dance-top')">
          {{ pick('回到舞台顶部', 'Back to Top') }}
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m18 15-6-6-6 6" /></svg>
        </a>
      </div>
      <router-link to="/privacy/thl-dance" class="final-privacy-link dance-reveal">{{ pick('查看 糖葫芦Dance 隐私政策', 'View THLDance Privacy Policy') }}</router-link>
    </section>
  </div>
</template>

<script setup>
import { computed, watch, onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from '../i18n'
import danceIcon from '../assets/dance/app-icon.jpg'

// tvOS 截图
import tvosCatalog from '../assets/dance/tvos-catalog.png'
import tvosCountdown from '../assets/dance/tvos-countdown.png'
import tvosDancing from '../assets/dance/tvos-dancing.png'
import tvosMotion from '../assets/dance/tvos-motion.png'
import tvosBoxing from '../assets/dance/tvos-boxing.png'
import tvosSettlement from '../assets/dance/tvos-settlement.png'
import tvosDownloading from '../assets/dance/tvos-downloading.png'

// iOS & iPadOS 截图
import ipadWorkbench from '../assets/dance/ipad-workbench.png'
import iphoneStoreLatest from '../assets/dance/iphone-store-latest.png'
import iphoneDetailLatest from '../assets/dance/iphone-detail-latest.png'
import iphoneSettingsLatest from '../assets/dance/iphone-settings-latest.png'
import iphoneHome from '../assets/dance/iphone-home.png'
import iphoneBoxing from '../assets/dance/iphone-boxing.png'
import iphoneStats from '../assets/dance/iphone-stats.png'
import iphoneStory from '../assets/dance/iphone-story.png'
import iphoneDuoOuter from '../assets/dance/iphone-duo-outer.png'

// Watch 截图
import watchReady from '../assets/dance/watch-ready.jpg'

import './dance-showcase.css'

const { isEn, pick } = useI18n()

const stageRef = ref(null)
const promoVideoRef = ref(null)
const pointer = ref({ x: 0, y: 0 })
let observer
let previousTitle = ''

const promoVideoUrl = `${import.meta.env.BASE_URL}videos/thldance-promo.mp4`

const parallaxStyle = (depth) => ({
  '--dance-shift-x': `${pointer.value.x * depth}px`,
  '--dance-shift-y': `${pointer.value.y * depth}px`
})

const handlePointerMove = (event) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const bounds = stageRef.value?.getBoundingClientRect()
  if (!bounds) return
  pointer.value = {
    x: ((event.clientX - bounds.left) / bounds.width - 0.5) * 2,
    y: ((event.clientY - bounds.top) / bounds.height - 0.5) * 2
  }
}

const resetParallax = () => { pointer.value = { x: 0, y: 0 } }

const scrollToSection = (id) => {
  document.getElementById(id)?.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    block: 'start'
  })
  window.history.replaceState(null, '', `#${id}`)
}

const signalItems = [
  'V1.2.1 · 纯动漫舞曲 & 有氧拳击云端持续上新',
  '全新立体双轨节奏有氧拳击模式',
  '刺拳 · 直拳 · 摆拳 · 勾拳四大拳法识别',
  '支持 Apple TV & Android TV 双大屏端',
  '纯本地运动统计 & 活跃热力图日历',
  '首次启动 4 页故事引导与糖葫芦能量挑战',
  'iPadOS & iPhone Duo 外屏双栏/单手生态',
  'iPhone 本机独立开练 · 随时随地暴汗',
  '科技青绿 (#00F5D4) 液态玻璃全新视觉',
  'APPLE WATCH 端侧毫秒级冲击与拳型判定',
  '支持左手 / 右手自由佩戴与表冠朝向',
  'PERFECT · GOOD · MISS 实时打击反馈'
]

const signalItemsEn = [
  'V1.2.1 · CLOUD-UPDATED ANIME DANCE & BOXING',
  'STEREO DUAL-LANE CARDIO BOXING MODE',
  'JAB · STRAIGHT · HOOK · UPPERCUT DETECTION',
  'APPLE TV & ANDROID TV BIG-SCREEN SUPPORT',
  'LOCAL WORKOUT STATS & HEATMAP CALENDAR',
  '4-PAGE STORY ONBOARDING & ENERGY CHALLENGE',
  'IPADOS SPLIT VIEW & IPHONE DUO OUTER SCREEN',
  'SOLO IPHONE WORKOUTS ANYTIME',
  'CYBER-MINT (#00F5D4) LIQUID GLASS VISUALS',
  'APPLE WATCH ON-DEVICE MILLISECOND TRACKING',
  'LEFT & RIGHT WRIST ORIENTATION SUPPORT',
  'REAL-TIME PERFECT · GOOD · MISS FEEDBACK'
]

// 宣传视频 5 大核心节点
const videoFlowSteps = [
  { step: '01', title: '手机浏览点播', desc: 'iPhone 曲库详情选歌，一键投屏点播' },
  { step: '02', title: '电视极速入库', desc: 'Apple TV 现场下载四资产并完整性校验' },
  { step: '03', title: '腕上安全准备', desc: '时钟毫秒同步与安全佩戴确认' },
  { step: '04', title: '沉浸跳舞判定', desc: '竖屏大屏柔光渲染，实时手腕判定' },
  { step: '05', title: '完整战报结算', desc: '得分、命中率与最高 Combo 全局汇总' }
]

const videoFlowStepsEn = [
  { step: '01', title: 'Pick on iPhone', desc: 'Browse tracks and cast to TV in one tap' },
  { step: '02', title: 'Verified TV Download', desc: 'Apple TV pulls and verifies 4 core assets' },
  { step: '03', title: 'Wrist Safety Ready', desc: 'Millisecond clock sync & strap check' },
  { step: '04', title: 'Immersive Motion Play', desc: 'Ambient glow stage + real-time wrist tracking' },
  { step: '05', title: 'Full Score Report', desc: 'Total score, hit accuracy, and max combo' }
]

// 电视交互展台 6 大阶段
const currentTvStage = ref('boxing')
const tvStageList = [
  { id: 'boxing', badge: '01', tabName: '有氧拳击', tabNameEn: 'Cardio Boxing', image: tvosBoxing, alt: 'Apple TV 立体双轨有氧拳击舞台', altEn: 'Apple TV Cardio Boxing Stage', tag: 'BOXING · DUAL LANE', title: '立体双轨节奏有氧拳击，随鼓点出拳暴汗', titleEn: 'Stereo Dual-Lane Rhythm Cardio Boxing', desc: '全新 L/R 双轨立体靶心跑道搭配实时出拳姿势引导与狂热光效槽，Apple Watch 端侧毫秒级识别刺拳、直拳、摆拳与勾拳四大拳法。', descEn: 'L/R stereo target lanes paired with real-time pose feedback and fever gauge—detecting Jab, Straight, Hook, and Uppercut locally on Apple Watch.' },
  { id: 'dancing', badge: '02', tabName: '动漫跟跳', tabNameEn: 'Anime Dance', image: tvosDancing, alt: 'Apple TV 纯动漫风格舞曲大屏舞台', altEn: 'Apple TV Anime Dance Stage', tag: 'DANCE · ANIME STAGE', title: '纯动漫风格舞曲舞台，手腕姿态实时反馈', titleEn: 'Pure Anime Dance Stage & Live Wrist Feedback', desc: 'V1.2.1 全面焕新纯动漫风格舞曲（《来杯好茶摇一摇·动漫版》等）并由云端持续上新，大屏左下角实时呈现正面/侧面手腕骨架预览与舞力能量条。', descEn: 'Features cloud-updated anime dance tracks with real-time front/side wrist skeleton preview and dance energy bar right on TV.' },
  { id: 'motion', badge: '03', tabName: '古风武术', tabNameEn: 'Kungfu Dance', image: tvosMotion, alt: 'Apple TV 学功夫练武术闪身步舞台', altEn: 'Apple TV Kungfu Dance Stage', tag: 'CHOREOGRAPHY · FLOW', title: '国潮武术编舞，底部时间轴精准卡点', titleEn: 'Guochao Kungfu Choreography & Beat Timeline', desc: '《学功夫练武术·闪身步》等国风曲目配合底部动作提示条，清晰预告下一拍挥手方向，一家老小都能轻松上手。', descEn: 'Traditional-inspired choreography with a bottom action cue bar previewing upcoming wrist movements effortlessly.' },
  { id: 'settlement', badge: '04', tabName: 'SS 战报', tabNameEn: 'SS Report', image: tvosSettlement, alt: 'Apple TV 舞蹈结算 SS 战报', altEn: 'Apple TV Workout SS Settlement', tag: 'REPORT · SUMMARY', title: '跳舞与拳击结束自动生成全维度战报', titleEn: 'Comprehensive Post-Workout SS Report', desc: '清晰汇总总得分、最高连击 Combo、击中率、消耗卡路里与平均心率，并给出 S/SS 级评定。', descEn: 'Review total score, max combo, hit accuracy, calories burned, and average heart rate with S/SS rank evaluation.' },
  { id: 'catalog', badge: '05', tabName: '精选曲库', tabNameEn: 'Catalog', image: tvosCatalog, alt: 'Apple TV 最新舞曲与拳击大屏曲库', altEn: 'Apple TV Published Catalog', tag: 'CATALOG · CLOUD SYNC', title: '大屏双模曲库：动漫舞曲与拳击持续上新全免费', titleEn: 'Big-Screen Dual-Mode Catalog: Cloud-Updated & Free', desc: '清晰区分「拳击」与「舞蹈」标签、难度评级与建议佩戴手腕，支持 Apple TV 与 Android TV 客厅畅玩。', descEn: 'Browse clearly tagged Boxing and Dance tracks with difficulty badges and wrist recommendations on Apple TV & Android TV.' },
  { id: 'downloading', badge: '06', tabName: '同步倒计时', tabNameEn: 'Sync & Download', image: tvosCountdown, alt: 'Apple TV 开练安全确认与倒计时', altEn: 'Apple TV Countdown & Ready Check', tag: 'SYNC · MILLISECOND', title: '四资产高速落盘，毫秒级同步开练倒计时', titleEn: 'Verified Asset Sync & Millisecond Countdown', desc: '点播新曲目后自动下载视频、音轨与动作时间轴并完成校验，随后三端毫秒同步倒计时开跳。', descEn: 'Automatically downloads and verifies video, audio, and motion assets before launching a millisecond-synced countdown.' }
]

const activeTvData = computed(() => {
  return tvStageList.find(item => item.id === currentTvStage.value) || tvStageList[0]
})

// 伴侣设备（iPhone / iPad / Duo 页面切换）
const currentCompanionTab = ref('store')
const companionPhoneTabs = [
  { id: 'store', label: '精选曲库', labelEn: 'Catalog' },
  { id: 'boxing', label: '本机拳击', labelEn: 'Solo Boxing' },
  { id: 'stats', label: '统计热力图', labelEn: 'Stats Heatmap' },
  { id: 'ipad', label: 'iPad 双栏', labelEn: 'iPad Split' },
  { id: 'duo', label: 'Duo 外屏', labelEn: 'Duo Outer' },
  { id: 'story', label: '能量故事', labelEn: 'Story Intro' },
  { id: 'settings', label: '偏好设置', labelEn: 'Settings' },
  { id: 'home', label: '连接中枢', labelEn: 'Hub' }
]

const companionMap = {
  store: {
    image: iphoneStoreLatest,
    alt: 'iPhone 舞曲商店最新正式曲库',
    tabTitle: 'iPhone 曲库',
    tabTitleEn: 'iPhone Catalog',
    title: 'V1.2.1 舞曲商店：纯动漫舞曲与有氧拳击',
    titleEn: 'V1.2.1 Store: Anime Dance & Cardio Boxing',
    desc: '顶部支持「全部 / 舞曲 / 拳击」快捷筛选与「最近使用」排序，纯动漫舞曲与有氧拳击云端曲库持续上新且全免费，曲目反馈入口一目了然。',
    descEn: 'Filter across All / Dance / Boxing with recent sorting, featuring a cloud-updated free anime & boxing catalog plus built-in song feedback.'
  },
  boxing: {
    image: iphoneBoxing,
    alt: 'iPhone 本机四大拳法实时开练',
    tabTitle: '本机拳击',
    tabTitleEn: 'Solo Boxing',
    title: 'iPhone 本机立体双轨拳击开练',
    titleEn: 'Standalone iPhone Dual-Lane Boxing',
    desc: '无需电视，随时随地掏出 iPhone 配合 Apple Watch 即可挥拳！实时识别刺拳、直拳、摆拳、勾拳，Fever 狂热槽带来爽快爆裂打击感。',
    descEn: 'Train anywhere using just iPhone + Apple Watch! Real-time Jab, Straight, Hook, and Uppercut classification with Fever combo energy.'
  },
  stats: {
    image: iphoneStats,
    alt: 'iPhone 纯本地运动统计与热力图日历',
    tabTitle: '运动热力图',
    tabTitleEn: 'Workout Stats',
    title: '纯本地运动统计与月度热力图日历',
    titleEn: '100% Local Workout Stats & Heatmap',
    desc: '自动统计活跃天数、连续打卡 Streak、累计锻炼时长、卡路里与估算减脂克数，并通过月度颜色热力图记录每一次暴汗坚持。数据全存本地，绝不上云。',
    descEn: 'Track active days, streak, total time, calories, and estimated fat loss on a monthly heatmap calendar—stored strictly on-device.'
  },
  ipad: {
    image: ipadWorkbench,
    alt: 'iPadOS 与折叠大屏双栏沉浸工作台',
    tabTitle: 'iPad 双栏',
    tabTitleEn: 'iPad Split View',
    title: 'iPadOS 展开态大屏双栏工作台',
    titleEn: 'iPadOS & Foldable Split-View Workbench',
    desc: '深度适配 iPad 与折叠大屏展开态：左侧浏览完整曲目列表，右侧大图呈现有氧拳击或舞蹈卡点、卡路里消耗与本机/TV 一键开练操作。',
    descEn: 'Built for large displays: browse the full track list on the left while previewing beat counts, calories, and solo or TV launch options on the right.'
  },
  duo: {
    image: iphoneDuoOuter,
    alt: 'iPhone Duo 外屏单手选曲界面',
    tabTitle: 'Duo 外屏',
    tabTitleEn: 'Duo Outer Screen',
    title: 'iPhone Duo 外屏便携单手模式',
    titleEn: 'iPhone Duo Outer-Screen Mode',
    desc: '针对双屏与折叠外屏进行专属紧凑排版优化，侧边悬浮导航栏配合顶部状态显示，单手即可快速浏览点播全部舞曲与拳击课程。',
    descEn: 'Tailored compact layout for outer screens with side-rail navigation for effortless one-handed browsing.'
  },
  story: {
    image: iphoneStory,
    alt: '首次启动 4 页故事引导与糖葫芦能量灯',
    tabTitle: '故事引导',
    tabTitleEn: 'Story Onboarding',
    title: '糖葫芦能量灯 4 页故事引导与挑战闭环',
    titleEn: '4-Page Story Onboarding & Energy Lamp',
    desc: '首次启动即通过 4 页精美动漫故事引导点亮糖葫芦能量灯，开启你的客厅与腕间律动挑战之旅。',
    descEn: 'A 4-page illustrated prologue introduces the Tanghulu Energy Lamp challenge on first launch.'
  },
  detail: {
    image: iphoneDetailLatest,
    alt: 'iPhone 舞曲与拳击详情',
    tabTitle: '单曲详情',
    tabTitleEn: 'Track Detail',
    title: '单曲详情与本机开练',
    titleEn: 'Track Breakdown & Solo Play',
    desc: '查看节拍卡点解析、动作点数与热量消耗预估，一键开启「iPhone 本机独立开练」或「投屏至 Apple TV」。',
    descEn: 'Inspect difficulty stars, beat counts, and calorie estimates—then launch straight on iPhone or cast to TV.'
  },
  settings: {
    image: iphoneSettingsLatest,
    alt: 'iPhone 偏好设置',
    tabTitle: '偏好设置',
    tabTitleEn: 'Preferences',
    title: '左手/右手佩戴与个性化体验',
    titleEn: 'Wrist Side & Calibration Settings',
    desc: '支持左手/右手自由佩戴、数码表冠朝向、体感打分宽容度调校、防误触滑动锁、本地清理缓存与曲目反馈。',
    descEn: 'Tailor left/right wrist wear, Digital Crown direction, hit tolerance, touch-lock protection, and cache cleanup.'
  },
  home: {
    image: iphoneHome,
    alt: 'iPhone 液态玻璃连接中枢',
    tabTitle: '连接中枢',
    tabTitleEn: 'Connection Hub',
    title: '液态玻璃三设备就绪中枢',
    titleEn: 'Liquid Glass 3-Device Connection Hub',
    desc: '全新液态玻璃质感首页：清晰引导电视、手机与手表三端就绪，并一键直达运动统计热力图与快速点播。',
    descEn: 'Fresh liquid-glass home guiding TV, iPhone, and Watch pairing with instant access to workout heatmaps.'
  }
}

const activeCompanionData = computed(() => {
  return companionMap[currentCompanionTab.value] || companionMap.store
})

// 三端设备特性
const devices = [
  {
    number: '01',
    name: 'Apple TV & Android TV',
    tags: '双平台大屏舞台 · 1:1 视觉 · 实时战报',
    tagsEn: 'Apple TV & Android TV · Stage Glow · Live Stats',
    description: '同时适配 Apple TV 与 Android TV 客厅大屏，1:1 还原科技青绿液态玻璃视觉，负责舞曲与拳击双模舞台渲染、节拍轴与 SS 战报。',
    descriptionEn: 'Runs natively on Apple TV and via Flutter on Android TV with 1:1 visual parity—rendering dance stages, boxing lanes, and live combo scoring.',
    points: [
      '纯动漫舞曲自适应动态环境光晕，告别黑边',
      '立体双轨有氧拳击跑道与实时手腕姿态预览',
      '整曲结束生成 S/SS 级星级战报与最高 Combo'
    ],
    pointsEn: [
      'Adaptive ambient stage glow for anime dance videos',
      'Stereo dual-lane boxing targets with live pose cues',
      'End-of-round S/SS ranking and max combo summary'
    ],
    icon: '<svg viewBox="0 0 32 32"><rect x="3" y="5" width="26" height="17" rx="2"/><path d="M11 27h10M16 22v5"/></svg>'
  },
  {
    number: '02',
    name: 'iPhone / iPad / Duo',
    tags: '双栏工作台 · 热力图统计 · 本机开练 · 外屏单手',
    tagsEn: 'Split Workbench · Heatmaps · Solo Mode · Duo Outer',
    featured: true,
    description: 'iPhone 随时本机开练并记录纯本地运动热力图日历；iPad / 折叠屏呈双栏沉浸工作台；iPhone Duo 支持外屏单手极速点播；还可一键投屏至客厅电视。',
    descriptionEn: 'Play solo on iPhone with local heatmap tracking, enjoy split-view on iPad, browse one-handed on iPhone Duo outer screen, or cast to TV.',
    points: [
      '纯本地运动统计面板：活跃天数、连续打卡与月度热力图',
      '首次启动 4 页故事引导与糖葫芦能量挑战闭环',
      '支持 iPadOS 双栏工作台、iPhone Duo 外屏及曲目反馈'
    ],
    pointsEn: [
      'Local workout stats with active streaks & monthly heatmap',
      '4-page story onboarding & Tanghulu Energy Challenge',
      'iPadOS split workbench, iPhone Duo outer UI & feedback'
    ],
    icon: '<svg viewBox="0 0 32 32"><rect x="6" y="2" width="20" height="28" rx="3"/><path d="M12 6h8M14 26h4"/></svg>'
  },
  {
    number: '03',
    name: 'Apple Watch',
    tags: '端侧判定 · 拳法识别 · 触觉反馈',
    tagsEn: 'On-Device Detection · 4 Punches · Taptics',
    description: '内置 CoreMotion 本地识别引擎，直接在手腕端侧识别转身动作与四大拳法，彻底规避网络延迟对时机判断的影响。',
    descriptionEn: 'Runs CoreMotion locally on your wrist to classify spins and 4 boxing punches in milliseconds without network lag.',
    points: [
      '手表端侧 CoreMotion 引擎毫秒级识别挥动与出拳冲击',
      '支持刺拳、直拳、摆拳、勾拳四大拳法端侧分类',
      '击中节拍触发清脆 Taptic 触觉反馈，数据保留在本地'
    ],
    pointsEn: [
      'Local CoreMotion engine detects swing & punch peaks in ms',
      'Classifies Jab, Straight, Hook, and Uppercut punches on-device',
      'Crisp Taptic Engine feedback with all sensor data kept private'
    ],
    icon: '<svg viewBox="0 0 32 32"><rect x="8" y="7" width="16" height="18" rx="5"/><path d="M12 2h8l1 5H11l1-5ZM12 30h8l1-5H11l1 5Z"/></svg>'
  }
]

// 核心优势
const featureHighlights = [
  {
    icon: '<svg viewBox="0 0 24 24"><path d="M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm12 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    title: '纯动漫舞曲 + 立体双轨节奏有氧拳击',
    titleEn: 'Anime Dance + Stereo Rhythm Boxing',
    desc: 'V1.2.1 全面上新纯动漫风格舞曲与立体双轨有氧拳击课程并由后台持续发布，零门槛免费畅玩，兼顾娱乐跟跳与高燃出拳解压。',
    descEn: 'V1.2.1 introduces cloud-updated anime-style dance routines and stereo dual-lane cardio boxing sessions—all free to play.'
  },
  {
    icon: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="m9 12 2 2 4-4" stroke="currentColor" stroke-width="2"/></svg>',
    title: 'Apple Watch 本地动作与四大拳法判定',
    titleEn: 'On-Device Watch Motion & 4-Punch Scoring',
    desc: '直接在手腕本地识别手腕加速度与角速度，毫秒级分类刺拳、直拳、摆拳与勾拳，端侧判定零网络延迟。',
    descEn: 'Processes wrist acceleration and angular velocity locally on Apple Watch with zero cloud lag.'
  },
  {
    icon: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" stroke-width="2"/><line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" stroke-width="2"/><line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" stroke-width="2"/></svg>',
    title: '纯本地运动统计与月度热力图日历',
    titleEn: 'Local Workout Stats & Heatmap Calendar',
    desc: '自动记录活跃天数、连续打卡天数、估算消耗卡路里与减脂克数，并通过月度色阶热力图直观见证坚持。',
    descEn: 'Logs active days, streaks, MET/Watch calories, and estimated fat loss on a local monthly heatmap calendar.'
  },
  {
    icon: '<svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><line x1="8" y1="21" x2="16" y2="21" stroke="currentColor" stroke-width="2"/><line x1="12" y1="17" x2="12" y2="21" stroke="currentColor" stroke-width="2"/></svg>',
    title: 'Apple TV / Android TV / iPad / Duo 全适配',
    titleEn: 'Apple TV, Android TV, iPad & Duo Ready',
    desc: '支持 Apple TV 与 Android TV 客厅双大屏、iPadOS 双栏工作台、iPhone Duo 外屏单手态，全站统一科技青绿液态玻璃美学。',
    descEn: 'Seamless cyber-mint liquid-glass experience across Apple TV, Android TV, iPad split view, and iPhone Duo.'
  },
  {
    icon: '<svg viewBox="0 0 24 24"><path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    title: '左手 / 右手佩戴自由切换与中英双语',
    titleEn: 'Left/Right Wrist & Bilingual Support',
    desc: '支持左手或右手佩戴、表冠朝向自适应及简体中文 / English 实时切换，贴合不同用户的使用习惯。',
    descEn: 'Toggle left or right wrist wear, Digital Crown orientation, and Simplified Chinese / English languages anytime.'
  },
  {
    icon: '<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    title: '隐私优先 · 运动与健康数据不上云',
    titleEn: 'Privacy First · Zero Cloud Upload',
    desc: '手腕运动信号、心率热量与运动统计热力图全部在本地设备处理与存储，无需登录注册，安全无广告。',
    descEn: 'Wrist motion signals, HealthKit samples, and workout heatmaps stay strictly on-device with no ads or login required.'
  }
]

// 开跳步骤
const steps = [
  { number: '01', title: '电视就绪 & 手机选歌', titleEn: 'Open TV & Pick a Track', description: '打开 Apple TV 上的糖葫芦Dance；在 iPhone 上选择心仪舞曲或有氧拳击课程，配置左/右手习惯一键点播。', descriptionEn: 'Open THLDance on Apple TV, pick a dance or boxing workout on iPhone, and tap to cast.' },
  { number: '02', title: '佩戴手表 & 确认安全', titleEn: 'Check Watch & Space', description: '收紧 Apple Watch 表带，清理活动空间，按下确认后 3-2-1 毫秒级时钟同步倒计时。', descriptionEn: 'Fasten your Apple Watch strap, clear surrounding obstacles, and follow the synced 3-2-1 countdown.' },
  { number: '03', title: '挥拳律动 & 结算战报', titleEn: 'Move, Punch & Review', description: '跟随舞步律动或四拳音轨节拍挥动手腕，享受 Perfect 命中与震动打击感，练完即得完整运动战报。', descriptionEn: 'Hit every beat with real-time wrist feedback and celebrate your full workout report at the finish.' }
]

const updateDanceTitle = () => {
  document.title = pick('糖葫芦Dance · 客厅体感舞蹈与有氧拳击 | 糖葫芦', 'THLDance · Living-Room Dance & Rhythm Boxing | THL Studio')
}

watch(isEn, () => {
  updateDanceTitle()
})

onMounted(() => {
  previousTitle = document.title
  updateDanceTitle()
  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    })
  }, { threshold: 0.12 })
  document.querySelectorAll('.dance-reveal').forEach((element) => observer.observe(element))
})

onUnmounted(() => {
  observer?.disconnect()
  document.title = previousTitle
})
</script>
