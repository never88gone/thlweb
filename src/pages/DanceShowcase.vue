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
        <p class="dance-eyebrow"><span>THL PRODUCT</span> LIVING ROOM DANCE & BOXING</p>
        <h1 v-if="!isEn">把客厅，<br><em>变成舞池与拳击擂台。</em></h1>
        <h1 v-else>Turn Your Living Room<br><em>Into a Dance Floor & Boxing Ring.</em></h1>
        <p class="hero-lead">
          {{ pick(
            '客厅体感舞蹈与全新节奏有氧拳击双模开练！Apple TV 呈现大屏视觉与立体柔光，iPhone 智能连接与掌上点播，Apple Watch 在端侧本地毫秒级识别转身与四大拳法（刺拳·直拳·摆拳·勾拳）。无需繁琐配网与专业场地，免费随时开练，暴汗燃脂玩得尽兴。',
            'Dance and rhythm cardio boxing in one living-room experience! Apple TV delivers stunning big-screen stage glow, iPhone serves as your instant song hub, and Apple Watch detects spins plus 4 classic punches (Jab, Straight, Hook, Uppercut) locally in milliseconds.'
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
          <span><b>02</b> {{ pick('大体感模式 · 舞蹈 & 有氧拳击', 'Motion Modes · Dance & Rhythm Boxing') }}</span>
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
        <h2 v-if="!isEn">电视是舞台，<br>你是玩家。</h2>
        <h2 v-else>The TV Is Your Stage.<br>You Are the Player.</h2>
        <p>
          {{ pick(
            '竖屏舞蹈视频在大屏上居中呈现，动态舞台柔光向两侧自然晕染，告别突兀黑边。大屏实时同步目标动作提示、手腕运动方向与 Perfect / Good / Miss 击中反馈。',
            'Vertical dance videos stay centered while dynamic ambient stage glow fills the sides—eliminating harsh black bars while displaying real-time wrist cues and Perfect / Good / Miss hit feedback.'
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
              <img :src="iphoneSettings" :alt="pick('糖葫芦Dance iPhone 偏好设置界面', 'THLDance iPhone Preferences')" width="1284" height="2778" loading="lazy" />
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
            • <strong>设备要求</strong>：完整体验需要 Apple TV、iPhone 以及已与 iPhone 配对的 Apple Watch，建议三台设备连接同一局域网 Wi-Fi。<br>
            • <strong>开跳前准备</strong>：开始运动前请确认收紧 Apple Watch 表带，清理周围家具障碍物，保证地面防滑安全。<br>
            • <strong>健康指引</strong>：动作识别仅用于轻松的家庭娱乐反馈，非专业舞蹈教学、姿势纠正或医疗建议，请根据自身体能适度锻炼。
          </p>
          <p v-else>
            • <strong>Requirements</strong>: Full multi-screen experience requires Apple TV, iPhone, and a paired Apple Watch on the same Wi-Fi network.<br>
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
import tvosReady from '../assets/dance/tvos-ready.png'
import tvosDancing from '../assets/dance/tvos-dancing.png'
import tvosMotion from '../assets/dance/tvos-motion.png'
import tvosSettlement from '../assets/dance/tvos-settlement.png'
import tvosDownloading from '../assets/dance/tvos-downloading.png'

// iOS & iPadOS 截图
import ipadWorkbench from '../assets/dance/ipad-workbench.png'
import iphoneStoreLatest from '../assets/dance/iphone-store-latest.png'
import iphoneDetailLatest from '../assets/dance/iphone-detail-latest.png'
import iphoneSettingsLatest from '../assets/dance/iphone-settings-latest.png'
import iphoneHome from '../assets/dance/iphone-home.png'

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
  '全新节奏有氧拳击模式',
  '刺拳 · 直拳 · 摆拳 · 勾拳四大拳法识别',
  'iPadOS & 折叠屏大屏双栏沉浸工作台',
  'iPhone 本机独立开练 · 随时随地暴汗',
  '科技青绿全新高保真品牌视觉',
  '体感舞蹈 & 有氧拳击双模式随心切换',
  'APPLE TV 大屏沉浸舞台',
  'IPHONE 智能连接与点播中枢',
  'APPLE WATCH 端侧毫秒级冲击与拳型判定',
  '支持左手 / 右手自由佩戴与表冠朝向',
  'PERFECT · GOOD · MISS 实时打击反馈',
  '全维度击中战报与连击激励'
]

const signalItemsEn = [
  'RHYTHM CARDIO BOXING MODE',
  'JAB · STRAIGHT · HOOK · UPPERCUT DETECTION',
  'IPADOS & FOLDABLE SPLIT-VIEW WORKBENCH',
  'SOLO IPHONE WORKOUTS ANYTIME',
  'FRESH CYBER-MINT VISUAL IDENTITY',
  'DANCE & BOXING DUAL MODES',
  'APPLE TV BIG-SCREEN STAGE',
  'IPHONE SMART CONTROLLER',
  'APPLE WATCH ON-DEVICE MILLISECOND TRACKING',
  'LEFT & RIGHT WRIST ORIENTATION SUPPORT',
  'REAL-TIME PERFECT · GOOD · MISS FEEDBACK',
  'COMBO STREAKS & FULL POST-ROUND STATS'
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

// 电视交互展台 5 大阶段
const currentTvStage = ref('dancing')
const tvStageList = [
  { id: 'dancing', badge: '01', tabName: '沉浸跟跳', tabNameEn: 'Dance Stage', image: tvosDancing, alt: 'Apple TV 跳舞跟跳界面', altEn: 'Apple TV Dance Gameplay', tag: 'GAMEPLAY · STAGE', title: '竖屏舞蹈完整呈现，大屏柔光自然补边', titleEn: 'Full Vertical Dance With Ambient Stage Glow', desc: '专业舞者视频居中保留完整动作幅度，动态舞台氛围色彩晕染大屏两侧，实时连击与命中指示清晰可见。', descEn: 'Vertical video stays centered with full motion visibility while ambient stage glow fills both sides of your 4K TV.' },
  { id: 'motion', badge: '02', tabName: '动作判定', tabNameEn: 'Hit Feedback', image: tvosMotion, alt: 'Apple TV 动作反馈与判定界面', altEn: 'Apple TV Motion Feedback', tag: 'JUDGEMENT · PRECISION', title: '手腕动作指引与实时 Perfect 命中', titleEn: 'Live Wrist Guides & Instant PERFECT Hits', desc: '大屏动态展示手腕目标动作方向；Apple Watch 在本地毫秒级识别动作轨迹，命中节拍给予震撼 Perfect 反馈。', descEn: 'On-screen motion cues sync with local Apple Watch CoreMotion detection for instant PERFECT hit feedback.' },
  { id: 'settlement', badge: '03', tabName: '战报结算', tabNameEn: 'Score Report', image: tvosSettlement, alt: 'Apple TV 战报结算页面', altEn: 'Apple TV Workout Settlement', tag: 'REPORT · SUMMARY', title: '跳舞结束自动生成全维度战报', titleEn: 'Comprehensive Post-Workout Report', desc: '展示加权击中率、最高连击 Combo、综合等级评定（S/A/B）与消耗热量，每一次舞动都有清晰见证。', descEn: 'Review weighted hit accuracy, max combo, final rank (S/A/B), and calories burned after every session.' },
  { id: 'catalog', badge: '04', tabName: '精选曲库', tabNameEn: 'Catalog', image: tvosCatalog, alt: 'Apple TV 舞曲精选曲库', altEn: 'Apple TV Song Catalog', tag: 'CATALOG · LIBRARY', title: '大屏精美展示曲库与单曲详情', titleEn: 'Big-Screen Curated Song Catalog', desc: '展示高清海报封面、时长和动作点数，等待同一 Wi-Fi 下的 iPhone 快速点播。', descEn: 'Explore crisp posters, track duration, and move counts while waiting for iPhone selection on your LAN.' },
  { id: 'ready', badge: '05', tabName: '安全确认', tabNameEn: 'Safety Check', image: tvosReady, alt: 'Apple TV 开跳安全确认', altEn: 'Apple TV Safety Confirmation', tag: 'SAFETY · READY', title: '安全开跳提醒与佩戴指引', titleEn: 'Pre-Workout Safety & Strap Check', desc: '提醒用户收紧表带、清理周边家具，倒计时结束后即刻点亮舞台。', descEn: 'Reminds players to tighten their Watch band and clear floor space before the countdown begins.' },
  { id: 'downloading', badge: '06', tabName: '极速下载', tabNameEn: 'Fast Sync', image: tvosDownloading, alt: 'Apple TV 下载舞曲资源', altEn: 'Apple TV Asset Download', tag: 'DOWNLOAD · VERIFIED', title: '手机点播，电视四资产极速落盘', titleEn: 'Cast From Phone, Cache Fast on TV', desc: '点播新曲目后电视自动下载视频、音轨与动作轨迹文件，校验完整性并秒级准备就绪。', descEn: 'Apple TV fetches video, audio, and motion timeline assets with SHA256 verification in seconds.' }
]

const activeTvData = computed(() => {
  return tvStageList.find(item => item.id === currentTvStage.value) || tvStageList[0]
})

// 伴侣设备（iPhone / iPad 页面切换）
const currentCompanionTab = ref('ipad')
const companionPhoneTabs = [
  { id: 'ipad', label: 'iPad 双栏工作台', labelEn: 'iPad Split View' },
  { id: 'store', label: '精选曲库', labelEn: 'Catalog' },
  { id: 'detail', label: '单曲详情', labelEn: 'Details' },
  { id: 'settings', label: '偏好设置', labelEn: 'Settings' },
  { id: 'home', label: '连接中枢', labelEn: 'Hub' }
]

const companionMap = {
  ipad: {
    image: ipadWorkbench,
    alt: 'iPadOS 与折叠大屏双栏沉浸工作台',
    tabTitle: 'iPad 双栏工作台',
    tabTitleEn: 'iPad Split Workbench',
    title: 'iPadOS 展开态大屏双栏工作台',
    titleEn: 'iPadOS & Foldable Split-View Workbench',
    desc: '深度适配 iPad 与折叠大屏展开态：左侧浏览完整曲目列表，右侧大图呈现有氧拳击或舞蹈卡点、卡路里消耗与「在 iPhone 本机开练」操作，科技青绿高保真视觉一览无余。',
    descEn: 'Built for large displays: browse the full track list on the left while previewing beat counts, calories, and solo or TV launch options on the right.'
  },
  store: {
    image: iphoneStoreLatest,
    alt: 'iPhone 掌上选曲曲库',
    tabTitle: 'iPhone 曲库',
    tabTitleEn: 'iPhone Catalog',
    title: 'iPhone 掌上选曲曲库',
    titleEn: 'Pocket Song & Workout Catalog',
    desc: '科技青绿与柔光毛玻璃背景，霓虹有氧拳击与木兰舞蹈多模式精美卡片分类呈现，单手轻盈浏览。',
    descEn: 'Cyber-mint glass cards let you browse both rhythm boxing and dance routines effortlessly with one hand.'
  },
  detail: {
    image: iphoneDetailLatest,
    alt: 'iPhone 舞曲与拳击详情',
    tabTitle: '单曲详情',
    tabTitleEn: 'Track Detail',
    title: '单曲详情与本机开练',
    titleEn: 'Track Breakdown & Solo Play',
    desc: '3D 霓虹拳击手套封面、节拍卡点解析与热量消耗预估，一键开启「iPhone 本机独立开练」或「投屏至 Apple TV」。',
    descEn: 'Inspect difficulty stars, beat counts, and calorie estimates—then launch straight on iPhone or cast to Apple TV.'
  },
  settings: {
    image: iphoneSettingsLatest,
    alt: 'iPhone 偏好设置',
    tabTitle: '偏好设置',
    tabTitleEn: 'Preferences',
    title: '左手/右手佩戴与个性化体验',
    titleEn: 'Wrist Side & Calibration Settings',
    desc: '支持左手/右手自由佩戴、数码表冠朝向、体感打分宽容度调校、防误触滑动锁与屏幕常亮，贴合个人运动习惯。',
    descEn: 'Tailor left/right wrist wear, Digital Crown direction, hit tolerance, and screen-lock protection.'
  },
  home: {
    image: iphoneHome,
    alt: 'iPhone 连接中枢',
    tabTitle: '连接中枢',
    tabTitleEn: 'Connection Hub',
    title: '极简局域网连接与播控中枢',
    titleEn: 'Instant LAN Discovery & Playback Hub',
    desc: '自动搜索并秒级连入附近 Apple TV 房间，控制舞曲开跳、暂停与重试。',
    descEn: 'Discover nearby Apple TVs automatically over Wi-Fi and manage start, pause, and retry controls.'
  }
}

const activeCompanionData = computed(() => {
  return companionMap[currentCompanionTab.value] || companionMap.store
})

// 三端设备特性
const devices = [
  {
    number: '01',
    name: 'Apple TV',
    tags: '大屏舞台 · 视频渲染 · 实时战报',
    tagsEn: 'Big-Screen Stage · Video Glow · Live Stats',
    description: '负责舞曲播放、竖屏视频自适应补边、节拍时间轴与实时得分，把客厅的每一寸屏幕都变成震撼舞台。',
    descriptionEn: 'Handles big-screen rendering, adaptive glow framing, beat timelines, and live combo scoring across your living-room TV.',
    points: [
      '竖屏舞蹈自适应动态环境光晕',
      '大屏同步展示目标手腕动作方向',
      '整曲跳完生成星级战报与最高 Combo'
    ],
    pointsEn: [
      'Adaptive ambient stage glow for vertical dance videos',
      'Real-time wrist motion cues synchronized to the beat',
      'End-of-round star ranking and max combo summary'
    ],
    icon: '<svg viewBox="0 0 32 32"><rect x="3" y="5" width="26" height="17" rx="2"/><path d="M11 27h10M16 22v5"/></svg>'
  },
  {
    number: '02',
    name: 'iPhone / iPad',
    tags: '双栏工作台 · 本机开练 · 智能播控 · 个性化',
    tagsEn: 'Split Workbench · Solo Mode · Casting · Settings',
    featured: true,
    description: 'iPhone 单手轻盈选曲与本机开练；iPad / 折叠屏展开态深度呈现双栏沉浸工作台，左侧选曲右侧详情一体掌控，更可随时一键点播投屏至 Apple TV。',
    descriptionEn: 'Browse and play solo on iPhone or enjoy a full split-view workbench on iPad—and cast any workout to Apple TV in one tap.',
    points: [
      '支持 iPadOS & 折叠大屏展开态专属双栏工作台',
      '支持「iPhone 本机独立开练」，摆脱电视硬件限制',
      '支持左手或右手佩戴习惯、表冠朝向与防误触锁定'
    ],
    pointsEn: [
      'Dedicated iPadOS & unfolded dual-column workbench',
      'Standalone iPhone workout mode with no TV required',
      'Wrist preference, crown orientation, and touch-lock controls'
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
    title: '双模式开练 · 自由舞蹈与节奏有氧拳击',
    titleEn: 'Dual Modes · Motion Dance & Rhythm Boxing',
    desc: '不仅能在客厅跟随大屏舞者律动跟跳，还能随时开启全新有氧拳击，伴随动感鼓点尽情挥拳暴汗。',
    descEn: 'Switch effortlessly between follow-along dance stages and high-energy rhythm boxing lanes.'
  },
  {
    icon: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="m9 12 2 2 4-4" stroke="currentColor" stroke-width="2"/></svg>',
    title: 'Apple Watch 本地动作与拳法判定',
    titleEn: 'On-Device Watch Motion & Punch Scoring',
    desc: '直接在手腕本地识别手腕加速度与角速度，毫秒级分类刺拳、直拳、摆拳与勾拳，端侧判定零网络延迟。',
    descEn: 'Processes wrist acceleration and angular velocity locally on Apple Watch with zero cloud lag.'
  },
  {
    icon: '<svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><line x1="8" y1="21" x2="16" y2="21" stroke="currentColor" stroke-width="2"/><line x1="12" y1="17" x2="12" y2="21" stroke="currentColor" stroke-width="2"/></svg>',
    title: '多形态设备适配 · iPad 双栏工作台与手机单手掌上模式',
    titleEn: 'Adaptive Layouts · iPad Workbench & Phone UI',
    desc: '大屏采用 iPadOS 双栏深度适配，选曲与详情无缝同屏呈现；小屏单手轻快掌控；无论是电视大屏、平板还是手机，皆享有极具质感的统一科技青绿视觉。',
    descEn: 'Split-view catalog on iPad, effortless one-hand control on iPhone, and unified cyber-mint visuals across all screens.'
  },
  {
    icon: '<svg viewBox="0 0 24 24"><path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    title: '支持左手 / 右手自由佩戴',
    titleEn: 'Left or Right Wrist Support',
    desc: '习惯左手或右手？在手机设置中轻松切换，表冠朝向与拳法判定算法自动适配，贴合你的自然习惯。',
    descEn: 'Toggle left or right wrist wear and Digital Crown orientation so punch detection adapts naturally to you.'
  },
  {
    icon: '<svg viewBox="0 0 24 24"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    title: '实时打击反馈与击中连击',
    titleEn: 'Live Hit Feedback & Combo Streaks',
    desc: '屏幕实时显示 Perfect、Good、Miss 与连续连击 Combo。命中节拍更有手腕震动激励，越练越带劲。',
    descEn: 'Instant Perfect, Good, and Miss popups paired with rhythmic wrist haptics keep your energy high.'
  },
  {
    icon: '<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    title: '隐私优先 · 数据不上云',
    titleEn: 'Privacy First · Zero Cloud Upload',
    desc: '手腕运动信号与健康体感数据全部在本地设备处理闭环，无需上传云端，隐私与安全尽在掌握。',
    descEn: 'Wrist motion signals and HealthKit workout data stay strictly on your local devices.'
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
