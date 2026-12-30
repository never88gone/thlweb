<template>
  <div class="home-page">

    <!-- Ambient Hero Background Orbs -->
    <div class="hero-ambience" aria-hidden="true">
      <div class="ambience-orb orb-1"></div>
      <div class="ambience-orb orb-2"></div>
      <div class="ambience-grid-overlay"></div>
    </div>

    <!-- Hero Section -->
    <header class="hero-section">
      <div class="badge reveal">
        <span class="badge-pulse-dot"></span>
        <span>
          {{ isAliyun
            ? pick('武汉铭研信息技术有限公司 · 原生多端软件研发', 'Wuhan Mingyan IT · Native Multi-Platform Software')
            : pick('糖葫芦工作室 · Apple / Android TV / 鸿蒙原生应用', 'THL Studio · Native TV, Mac & Wearable Apps')
          }}
        </span>
      </div>

      <h1 class="display-title reveal" style="transition-delay: 0.1s">
        {{ isAliyun
          ? pick('把原生工具做进客厅大屏、', 'Native Software for Your')
          : pick('不弹广告、不传云端的', 'Zero-Ad, Local-First Apps')
        }} <br/>
        <span class="gradient-text">
          {{ isAliyun
            ? pick('Mac 桌面与腕间手表。', 'Living Room, Mac & Wrist.')
            : pick('客厅与桌面原生工具。', 'for TV, Mac & Watch.')
          }}
        </span>
      </h1>

      <p class="hero-subtitle reveal" style="transition-delay: 0.2s">
        {{ isAliyun
          ? pick(
              '深耕 Apple TV、Android TV、macOS、Apple Watch 与 HarmonyOS NEXT 原生应用研发，持续迭代发布客厅互动、系统级存储工具、桌面效率与端侧离线 AI 软件。各应用完整功能介绍、实机界面与获取方式请进入应用详情页查看。',
              'Native software engineered across Apple TV, Android TV, macOS, Apple Watch, and HarmonyOS NEXT—continuously updated across living-room motion, system storage tools, desktop productivity, and on-device AI. Visit our App Directory for individual product details.'
            )
          : pick(
              '专注打造不弹广告、数据留存本地的全场景原生工具，覆盖 Apple TV、Android TV、macOS、Apple Watch 与 HarmonyOS NEXT。应用与功能持续更新上新，具体产品介绍、下载链接与隐私说明请进入应用详情页查看。',
              'Crafting zero-ad, local-first native apps across Apple TV, Android TV, macOS, Apple Watch, and HarmonyOS NEXT. Our lineup evolves continuously—explore full details, screenshots, and download links on each app page.'
            )
        }}
      </p>

      <div class="hero-actions reveal" style="transition-delay: 0.3s">
        <router-link to="/apps" class="btn-primary">
          <span>{{ pick('浏览应用详情', 'Explore App Details') }}</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </router-link>
        <router-link to="/testflight" class="btn-secondary">
          <span>{{ pick('申请 TestFlight 内测', 'Apply for TestFlight') }}</span>
        </router-link>
      </div>

      <!-- Ecosystem Device Badges -->
      <div class="ecosystem-strip reveal" style="transition-delay: 0.4s">
        <span class="strip-label">{{ pick('原生适配系统：', 'Native support for:') }}</span>
        <div class="device-chips">
          <span class="device-chip">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.92-2.85-.9.04-2 .6-2.65 1.35-.58.67-1.08 1.74-.95 2.77 1 .08 2.06-.52 2.68-1.27z"/></svg>
            Apple TV 4K
          </span>
          <span class="device-chip">macOS</span>
          <span class="device-chip">iPhone</span>
          <span class="device-chip">Apple Watch</span>
          <span class="device-chip">iPadOS</span>
          <span class="device-chip">Android TV</span>
          <span class="device-chip">HarmonyOS NEXT</span>
        </div>
      </div>
    </header>

    <!-- Verifiable Proof Strip -->
    <section class="stats-section reveal">
      <div class="stat-item">
        <div class="stat-icon-wrapper">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
        </div>
        <span class="stat-value">{{ pick('持续更新', 'Always Evolving') }}</span>
        <span class="stat-label">{{ pick('原生应用持续上新与迭代 · 详细说明见详情页', 'New Apps & Features Shipped Regularly') }}</span>
      </div>
      <div class="stat-divider"></div>
      <div class="stat-item">
        <div class="stat-icon-wrapper">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
        </div>
        <span class="stat-value">{{ pick('全端原生', 'Multi-Platform') }}</span>
        <span class="stat-label">{{ pick('覆盖大屏电视、桌面、移动与可穿戴系统生态', 'Native Across TV, Desktop, Mobile & Watch') }}</span>
      </div>
      <div class="stat-divider"></div>
      <div class="stat-item">
        <div class="stat-icon-wrapper">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        </div>
        <span class="stat-value">{{ pick('0 广告追踪', '0 Ad Trackers') }}</span>
        <span class="stat-label">{{ pick('不接第三方广告 SDK · 体感与文档留存本地', 'No Third-Party Ad SDKs · Local-First Data') }}</span>
      </div>
    </section>

    <!-- Focus Areas (Link to App Directory & Detail Pages) -->
    <section id="directions" class="directions-section">
      <div class="section-header reveal">
        <div class="section-eyebrow">CONTINUOUSLY UPDATED · APP CATEGORIES</div>
        <h2 class="display-text">{{ pick('核心研发方向', 'Core Focus Areas') }}</h2>
        <p>{{ pick('我们按使用场景持续打磨并发布新应用，所有具体应用的功能介绍、实机截图与获取链接均置于对应详情页。', 'We continuously build and ship apps across living-room, desktop, wearable, and LAN scenarios. Open any category to browse individual app details.') }}</p>
      </div>

      <div class="directions-grid">
        <router-link
          v-for="(area, index) in focusAreas"
          :key="area.category"
          :to="`/apps?category=${area.category}`"
          class="glass-card direction-card reveal"
          :style="{ transitionDelay: (0.06 * (index + 1)) + 's' }"
        >
          <div class="direction-badge">{{ area.platforms }}</div>
          <h3 class="display-text">{{ isEn ? area.titleEn : area.title }}</h3>
          <p>{{ isEn ? area.descEn : area.desc }}</p>
          <span class="direction-link">
            {{ pick('查看该领域应用详情', 'Explore Apps') }}
            <svg class="arrow-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </span>
        </router-link>
      </div>

      <div class="directions-cta reveal">
        <router-link to="/apps" class="btn-primary">
          <span>{{ pick('进入应用中心查看全部详情', 'Open App Directory & Details') }}</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </router-link>
      </div>
    </section>

    <!-- Features Section (Concrete Engineering Guarantees) -->
    <section class="features-section">
      <div class="section-header reveal">
        <h2 class="display-text">{{ pick('底层架构与隐私原则', 'Engineering & Privacy Guarantees') }}</h2>
        <p>{{ pick('所有承诺均有对应的系统框架或公开隐私策略支撑，不靠口号，直接看实现。', 'Every guarantee maps to real OS frameworks and published privacy commitments.') }}</p>
      </div>

      <div class="features-grid">
        <div class="feature-card glass-card reveal">
          <div class="feature-icon-box icon-performance">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
            </svg>
          </div>
          <h3>{{ pick('硬件级原生引擎', 'Hardware-Accelerated Engines') }}</h3>
          <p>{{ pick('深度结合 Apple FSKit / Rust 系统存储引擎、AVSampleBufferDisplayLayer 高帧率音视频硬件渲染与高采样交互映射。', 'Powered by user-space FSKit + Rust storage engines, AVSampleBufferDisplayLayer hardware video pipelines, and low-latency input mapping.') }}</p>
        </div>

        <div class="feature-card glass-card reveal">
          <div class="feature-icon-box icon-privacy">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              <polyline points="9 12 11 14 15 10"></polyline>
            </svg>
          </div>
          <h3>{{ pick('端侧闭环 · 数据不上云', 'On-Device Processing Only') }}</h3>
          <p>{{ pick('可穿戴传感器动作与健康数据、离线大模型推理及 Apple Vision 本地识别均在设备本地计算，绝无第三方广告追踪。', 'Wearable motion & health metrics, offline AI inference, and Apple Vision OCR all execute locally with zero third-party ad SDKs.') }}</p>
        </div>

        <div class="feature-card glass-card reveal">
          <div class="feature-icon-box icon-design">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
          </div>
          <h3>{{ pick('遵循系统沙盒规范', 'App Sandbox Compliant') }}</h3>
          <p>{{ pick('系统级桌面与磁盘工具严格遵循用户态扩展框架与 App Sandbox 规范，不写入内核扩展（KEXT），无需关闭系统完整性保护。', 'System utilities run strictly inside user-space frameworks and App Sandbox—no legacy KEXTs and no disabling system security.') }}</p>
        </div>

        <div class="feature-card glass-card reveal">
          <div class="feature-icon-box icon-ecosystem">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="18" cy="5" r="3"></circle>
              <circle cx="6" cy="12" r="3"></circle>
              <circle cx="18" cy="19" r="3"></circle>
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
            </svg>
          </div>
          <h3>{{ pick('免登录局域网多端协同', 'Account-Free LAN Synergy') }}</h3>
          <p>{{ pick('通过 Bonjour / mDNS 自动发现、DLNA / HTTP 扫码投屏与 P2P 传输协议，在同 Wi-Fi 下完成跨设备直连，无需注册云账号。', 'Bonjour discovery, DLNA/HTTP QR casting, and LAN P2P protocols connect TV, phone, watch, and desktop on local Wi-Fi without cloud accounts.') }}</p>
        </div>
      </div>
    </section>

    <!-- Objection Handling FAQ -->
    <section class="faq-section reveal">
      <div class="section-header">
        <h2 class="display-text">{{ pick('常见疑问与快速解答', 'Frequently Asked Questions') }}</h2>
        <p>{{ pick('安装、系统兼容性、隐私边界与 TestFlight 获取方式说明。', 'Clear answers on compatibility, system security, privacy boundaries, and beta access.') }}</p>
      </div>
      <div class="faq-list">
        <div
          v-for="(item, idx) in faqItems"
          :key="idx"
          class="faq-item glass-card"
          :class="{ open: openFaqIndex === idx }"
        >
          <button
            type="button"
            class="faq-question"
            @click="openFaqIndex = openFaqIndex === idx ? -1 : idx"
            :aria-expanded="openFaqIndex === idx"
          >
            <span>{{ isEn ? item.qEn : item.q }}</span>
            <svg class="faq-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>
          <div v-show="openFaqIndex === idx" class="faq-answer">
            <p>{{ isEn ? item.aEn : item.a }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Studio Mission / Company Introduction -->
    <section class="mission-section reveal">
      <div class="mission-card glass-card">
        <div class="mission-content">
          <div class="mission-badge">
            {{ isAliyun ? 'COMPANY PROFILE · MINGYAN TECH' : 'INDEPENDENT CRAFT · THL STUDIO' }}
          </div>
          <h2 class="display-text">
            {{ isAliyun
              ? pick('关于武汉铭研信息技术有限公司', 'About Wuhan Mingyan Information Tech')
              : pick('为专注与热爱而造', 'Built for Focus and Craft')
            }}
          </h2>
          <p>
            {{ isAliyun
              ? pick(
                  '武汉铭研信息技术有限公司是一家专注于原生智能终端应用与系统级软件研发的科技公司。我们深耕 Apple 生态（tvOS / macOS / iOS / iPadOS / watchOS）、Android TV 与 HarmonyOS NEXT 跨端架构，具备从 Apple FSKit / Rust 存储引擎、底层音视频硬解与 AirPlay/DLNA 投屏协议栈，到端侧 CoreMotion 体感算法与 MLX 本地大模型推理的全栈自研能力。',
                  'Wuhan Mingyan Information Technology Co., Ltd. is a software engineering company dedicated to native smart-terminal apps and system-level tooling across Apple (tvOS, macOS, iOS, iPadOS, watchOS), Android TV, and HarmonyOS NEXT—spanning FSKit/Rust file systems, low-latency media casting, CoreMotion fitness recognition, and on-device MLX AI.'
                )
              : pick(
                  '在喧嚣杂乱的互联网时代，糖葫芦工作室（THL Studio）始终坚守原生工程的质感与克制。我们拒绝繁复的强制注册与恼人的弹窗广告，持续打磨能在您的客厅电视、办公桌面、折叠平板与腕间设备上安静流畅运行的纯粹工具。',
                  'In an increasingly noisy software world, THL Studio stays true to native craft and restraint. We say no to mandatory sign-ups and intrusive pop-up ads—crafting pure, quiet tools that run effortlessly on your living-room TV, desktop, tablet, and wrist.'
                )
            }}
          </p>

          <div class="company-pillars">
            <div class="pillar-item">
              <strong>{{ pick('客厅大屏生态', 'Living-Room TVs') }}</strong>
              <span>{{ pick('Apple TV & Android TV 体感、流媒体与浏览器交互', 'Apple TV & Android TV motion, IPTV, and web engines') }}</span>
            </div>
            <div class="pillar-item">
              <strong>{{ pick('macOS 系统与效率', 'macOS Systems') }}</strong>
              <span>{{ pick('Apple FSKit / Rust 沙盒读写、极速截图标注与排版', 'Apple FSKit/Rust NTFS, instant capture, and writing suites') }}</span>
            </div>
            <div class="pillar-item">
              <strong>{{ pick('端侧智能与穿戴', 'On-Device AI & Watch') }}</strong>
              <span>{{ pick('CoreMotion 本地判定、MLX 离线大模型与 Vision OCR', 'CoreMotion tracking, local MLX LLMs, and Vision OCR') }}</span>
            </div>
            <div class="pillar-item">
              <strong>{{ pick('跨端无感互联', 'Cross-Device Flow') }}</strong>
              <span>{{ pick('AirPlay / DLNA 投屏接收、120Hz 触控与 P2P 互传', 'AirPlay/DLNA casting, 120Hz trackpad, and P2P transfer') }}</span>
            </div>
          </div>

          <div class="mission-actions">
            <router-link to="/testflight" class="btn-primary">{{ pick('加入早期体验计划', 'Join Early Beta') }}</router-link>
            <a v-if="isAliyun" href="mailto:hsb@myit2017.cn" class="btn-secondary">{{ pick('商务与技术支持：hsb@myit2017.cn', 'Contact: hsb@myit2017.cn') }}</a>
            <a v-else href="https://t.me/tanghulutvos" target="_blank" rel="noopener noreferrer" class="btn-secondary">{{ pick('交流社群', 'Community') }}</a>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useI18n } from '../i18n';

const { isEn, pick } = useI18n();
const isAliyun = import.meta.env.VITE_APP_PLATFORM === 'aliyun';

const openFaqIndex = ref(0);

const focusAreas = [
  {
    category: 'tvos',
    platforms: 'APPLE TV · ANDROID TV',
    title: '客厅大屏互动与影音',
    titleEn: 'Living-Room TV & Motion',
    desc: '围绕遥控交互、高清流媒体、大屏体感互动与无感无线投屏持续打造原生大屏体验，详细功能见对应应用详情页。',
    descEn: 'Continuously shipping native big-screen apps for remote interaction, streaming, motion fitness, and low-latency casting.'
  },
  {
    category: 'macos',
    platforms: 'MACOS · IPADOS',
    title: 'Mac 系统工程与桌面效率',
    titleEn: 'macOS System & Productivity',
    desc: '涵盖基于 Apple FSKit / Rust 的系统级存储工具、像素级图像标注与排版写作套件，持续适配新系统特性。',
    descEn: 'System-level FSKit/Rust storage tools, pixel-accurate screen annotation, and writing suites built natively for Apple silicon.'
  },
  {
    category: 'watch',
    platforms: 'APPLE WATCH · IPHONE',
    title: '可穿戴传感与端侧智能',
    titleEn: 'Wearables & On-Device AI',
    desc: '深度整合 HealthKit 运动数据、CoreMotion 动作识别与离线端侧 AI 推理，所有个人健康与交互数据留存本地。',
    descEn: 'Combining HealthKit telemetry, CoreMotion gesture detection, and offline local AI inference with zero cloud tracking.'
  },
  {
    category: 'connect',
    platforms: 'CROSS-DEVICE · LAN P2P',
    title: '免账号局域网多端协同',
    titleEn: 'Account-Free LAN Synergy',
    desc: '基于 Bonjour、DLNA 与局域网 P2P 传输协议实现电视、手机、桌面与手表之间的跨平台极速连接。',
    descEn: 'Bonjour, DLNA, and local P2P protocols connecting TV, desktop, phone, and wearable devices seamlessly on Wi-Fi.'
  }
];

const faqItems = [
  {
    q: '在哪里查看各款应用的详细介绍、截图和下载方式？',
    qEn: 'Where can I view details, screenshots, and downloads for each app?',
    a: '旗下产品会持续更新与扩充，首页仅展示品牌能力方向与技术原则。请点击顶部或页面的“应用介绍”进入应用中心，再点击任意应用前往其独立详情页查看完整介绍、兼容性、隐私政策和下载/公测入口。',
    aEn: 'Our app lineup is updated continuously, so the homepage focuses on core capabilities and privacy principles. Visit the Apps directory to open any individual app page for full details, screenshots, and download links.'
  },
  {
    q: '系统工具会要求关闭系统的完整性保护（SIP）或修改内核吗？',
    qEn: 'Do system tools require disabling System Integrity Protection (SIP)?',
    a: '不需要。桌面端系统级应用严格基于 Apple 原生用户态扩展框架（如 FSKit）与 App Sandbox 规范开发，不安装第三方内核扩展（KEXT），也无需用户关闭系统安全保护。',
    aEn: 'No. Our system utilities rely strictly on official user-space frameworks such as Apple FSKit and App Sandbox—no third-party KEXTs and no disabling SIP.'
  },
  {
    q: '运动健康、AI 对话与本地文档数据会上传到服务器吗？',
    qEn: 'Is my motion, health, AI, or document data uploaded to the cloud?',
    a: '不会。可穿戴动作与 HealthKit 指标、端侧大模型推理以及 Vision OCR 文本识别均在设备本地处理与存储，所有原生应用均未接入第三方广告追踪 SDK。具体权限边界也可在各应用隐私政策页查阅。',
    aEn: 'No. Wearable motion and HealthKit metrics, offline AI inference, and Vision OCR run strictly on-device with zero third-party ad tracking SDKs. Full details are documented on each app’s privacy page.'
  },
  {
    q: '如何体验公测版本或申请 TestFlight 内测资格？',
    qEn: 'How can I join public betas or apply for TestFlight access?',
    a: '开放公测的应用可在各自详情页及 TestFlight 申请页面直接免审加入；已购或内测期应用可通过“内测申请”页面提交购买订单凭证，审核通过后系统将发送邀请邮件。',
    aEn: 'Apps with open betas provide direct join links on their detail pages and the TestFlight page. Verified buyers can submit an order receipt on the TestFlight page for an email invite.'
  }
];

let observer;

onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});

onUnmounted(() => {
  if (observer) {
    observer.disconnect();
  }
});
</script>

<style scoped>
.home-page {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
}

/* 优雅的环境光晕背景 */
.hero-ambience {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 1000px;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
}

.ambience-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
  opacity: 0.45;
  will-change: transform;
}

.orb-1 {
  width: 550px;
  height: 550px;
  top: -120px;
  left: 10%;
  background: radial-gradient(circle, rgba(255, 78, 80, 0.35) 0%, rgba(249, 115, 22, 0.15) 70%, transparent 100%);
  animation: float-orb-1 18s ease-in-out infinite alternate;
}

.orb-2 {
  width: 650px;
  height: 650px;
  top: 100px;
  right: 5%;
  background: radial-gradient(circle, rgba(249, 212, 35, 0.25) 0%, rgba(234, 88, 12, 0.1) 70%, transparent 100%);
  animation: float-orb-2 22s ease-in-out infinite alternate;
}

@keyframes float-orb-1 {
  0% { transform: translate(0, 0) scale(1); }
  100% { transform: translate(40px, 60px) scale(1.1); }
}

@keyframes float-orb-2 {
  0% { transform: translate(0, 0) scale(1); }
  100% { transform: translate(-50px, -40px) scale(0.92); }
}

.ambience-grid-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: radial-gradient(rgba(255, 230, 200, 0.04) 1px, transparent 1px);
  background-size: 36px 36px;
  mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 80%);
  -webkit-mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 80%);
}

/* Hero Section */
.hero-section {
  min-height: 85vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 6rem 5% 4rem;
  position: relative;
  z-index: 1;
  max-width: var(--container-max-width);
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  background: rgba(249, 115, 22, 0.08);
  padding: 0.5rem 1.4rem;
  border-radius: 100px;
  font-size: 0.88rem;
  font-weight: 500;
  color: #ffedd5;
  border: 1px solid rgba(249, 115, 22, 0.28);
  margin-bottom: 2.2rem;
  backdrop-filter: blur(12px);
  box-shadow: 0 4px 20px rgba(249, 115, 22, 0.12);
}

.badge-pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #f97316;
  box-shadow: 0 0 10px #f97316;
  animation: pulse-dot 2s infinite;
}

@keyframes pulse-dot {
  0% { transform: scale(0.95); opacity: 0.7; }
  50% { transform: scale(1.25); opacity: 1; box-shadow: 0 0 16px #f97316; }
  100% { transform: scale(0.95); opacity: 0.7; }
}

.display-title {
  font-size: clamp(3rem, 7.5vw, 5.5rem);
  font-weight: 800;
  line-height: 1.12;
  margin-bottom: 2rem;
  letter-spacing: -0.04em;
}

.hero-subtitle {
  font-size: 1.25rem;
  color: var(--text-secondary);
  max-width: 760px;
  margin-bottom: 3rem;
  line-height: 1.8;
}

.hero-actions {
  display: flex;
  gap: 1.2rem;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
}

.hero-text-link {
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 0.92rem;
  font-weight: 500;
  padding: 0.6rem 0.8rem;
  transition: var(--transition-base);
}

.hero-text-link:hover {
  color: #ffedd5;
}

.btn-secondary {
  padding: 0.85rem 2.2rem;
  border-radius: 100px;
  background: rgba(255, 255, 255, 0.05);
  color: white;
  font-weight: 600;
  font-size: 0.95rem;
  border: 1px solid rgba(255, 230, 200, 0.12);
  cursor: pointer;
  transition: var(--transition-base);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  backdrop-filter: blur(12px);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(255, 230, 200, 0.25);
  transform: translateY(-2px);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.3);
}

/* Ecosystem Devices Bar */
.ecosystem-strip {
  margin-top: 4.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
  padding: 0.75rem 1.6rem;
  background: rgba(255, 255, 255, 0.025);
  border: 1px solid rgba(255, 230, 200, 0.06);
  border-radius: 100px;
  backdrop-filter: blur(16px);
}

.strip-label {
  font-size: 0.82rem;
  color: var(--text-muted);
}

.device-chips {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
  justify-content: center;
}

.device-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.3rem 0.8rem;
  border-radius: 100px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 230, 200, 0.08);
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--text-secondary);
  transition: var(--transition-base);
}

.device-chip:hover {
  color: white;
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(249, 115, 22, 0.3);
}

/* Stats Section */
.stats-section {
  width: 90%;
  max-width: var(--container-max-width);
  display: grid;
  grid-template-columns: 1fr auto 1fr auto 1fr;
  align-items: center;
  margin-bottom: 7rem;
  padding: 2.8rem 4%;
  background: linear-gradient(135deg, rgba(32, 28, 26, 0.55), rgba(18, 15, 14, 0.65));
  border-radius: 32px;
  border: 1px solid rgba(255, 230, 200, 0.08);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(20px);
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.5rem;
}

.stat-icon-wrapper {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: rgba(249, 115, 22, 0.1);
  border: 1px solid rgba(249, 115, 22, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent-blue);
  margin-bottom: 0.3rem;
}

.stat-value {
  font-size: 2.2rem;
  font-weight: 800;
  font-family: 'Outfit', sans-serif;
  color: white;
  letter-spacing: -0.02em;
}

.stat-label {
  font-size: 0.95rem;
  color: var(--text-secondary);
}

.stat-divider {
  width: 1px;
  height: 55px;
  background: rgba(255, 230, 200, 0.08);
}

/* Focus Directions Grid */
.directions-section {
  width: 100%;
  max-width: var(--container-max-width);
  padding: 2rem 5% 6.5rem;
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.section-eyebrow {
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  color: var(--accent-blue);
  margin-bottom: 0.8rem;
}

.section-header h2 {
  font-size: 3.2rem;
  margin-bottom: 1rem;
  letter-spacing: -0.03em;
}

.section-header p {
  color: var(--text-secondary);
  font-size: 1.15rem;
  max-width: 680px;
  margin: 0 auto;
  line-height: 1.75;
}

.directions-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
}

.direction-card {
  padding: 2.5rem 2.2rem;
  border-radius: 26px;
  background: linear-gradient(135deg, rgba(32, 28, 26, 0.55), rgba(18, 15, 14, 0.72));
  border: 1px solid rgba(255, 230, 200, 0.09);
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  transition: var(--transition-slow);
  text-decoration: none;
}

.direction-card:hover {
  transform: translateY(-6px);
  border-color: rgba(249, 115, 22, 0.42);
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.48);
}

.direction-badge {
  align-self: flex-start;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  padding: 0.28rem 0.75rem;
  border-radius: 100px;
  background: rgba(249, 115, 22, 0.12);
  border: 1px solid rgba(249, 115, 22, 0.28);
  color: #fed7aa;
}

.direction-card h3 {
  font-size: 1.75rem;
  letter-spacing: -0.02em;
  color: var(--text-primary);
}

.direction-card p {
  color: var(--text-secondary);
  font-size: 0.98rem;
  line-height: 1.75;
  margin: 0;
  flex: 1;
}

.direction-link {
  margin-top: 0.6rem;
  color: var(--accent-blue);
  font-weight: 600;
  font-size: 0.95rem;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  transition: var(--transition-base);
}

.arrow-icon {
  transition: transform 0.25s ease;
}

.direction-card:hover .direction-link {
  color: white;
}

.direction-card:hover .arrow-icon {
  transform: translateX(5px);
}

.directions-cta {
  margin-top: 3rem;
  display: flex;
  justify-content: center;
}

/* Features Section */
.features-section {
  width: 100%;
  max-width: var(--container-max-width);
  padding: 6rem 5% 7rem;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
}

.feature-card {
  padding: 2.5rem 2rem;
  background: linear-gradient(135deg, rgba(32, 28, 26, 0.5), rgba(18, 15, 14, 0.6));
  border-radius: 24px;
  border: 1px solid rgba(255, 230, 200, 0.08);
  transition: var(--transition-slow);
}

.feature-card:hover {
  transform: translateY(-8px);
  background: linear-gradient(135deg, rgba(42, 36, 33, 0.65), rgba(24, 20, 18, 0.8));
  border-color: rgba(249, 115, 22, 0.35);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
}

.feature-icon-box {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.8rem;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.3);
}

.icon-performance {
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.2), rgba(249, 115, 22, 0.25));
  border: 1px solid rgba(249, 115, 22, 0.4);
  color: #fb923c;
}

.icon-privacy {
  background: linear-gradient(135deg, rgba(34, 197, 94, 0.2), rgba(16, 185, 129, 0.25));
  border: 1px solid rgba(34, 197, 94, 0.4);
  color: #4ade80;
}

.icon-design {
  background: linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(236, 72, 153, 0.25));
  border: 1px solid rgba(168, 85, 247, 0.4);
  color: #c084fc;
}

.icon-ecosystem {
  background: linear-gradient(135deg, rgba(14, 165, 233, 0.2), rgba(59, 130, 246, 0.25));
  border: 1px solid rgba(14, 165, 233, 0.4);
  color: #38bdf8;
}

.feature-card h3 {
  font-size: 1.45rem;
  margin-bottom: 0.9rem;
  letter-spacing: -0.02em;
}

.feature-card p {
  color: var(--text-secondary);
  font-size: 0.94rem;
  line-height: 1.7;
}

/* FAQ Section */
.faq-section {
  width: 100%;
  max-width: 960px;
  padding: 0 5% 6.5rem;
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.faq-item {
  border-radius: 20px;
  border: 1px solid rgba(255, 230, 200, 0.08);
  background: rgba(26, 22, 20, 0.55);
  overflow: hidden;
  transition: border-color 0.25s ease;
}

.faq-item.open {
  border-color: rgba(249, 115, 22, 0.35);
}

.faq-question {
  width: 100%;
  background: transparent;
  border: none;
  padding: 1.35rem 1.6rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  color: var(--text-primary);
  font-family: inherit;
  font-size: 1.05rem;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
}

.faq-chevron {
  flex-shrink: 0;
  color: var(--accent-blue);
  transition: transform 0.25s ease;
}

.faq-item.open .faq-chevron {
  transform: rotate(180deg);
}

.faq-answer {
  padding: 0 1.6rem 1.4rem;
  color: var(--text-secondary);
  font-size: 0.95rem;
  line-height: 1.75;
}

.faq-answer p {
  margin: 0;
}

/* Mission Section */
.mission-section {
  width: 100%;
  max-width: var(--container-max-width);
  padding: 0 5% 8rem;
}

.mission-card {
  padding: 4.5rem 5%;
  border-radius: 36px;
  background: linear-gradient(135deg, rgba(42, 28, 22, 0.45) 0%, rgba(18, 14, 16, 0.85) 100%);
  border: 1px solid rgba(249, 115, 22, 0.2);
  text-align: center;
  position: relative;
  overflow: hidden;
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.5);
}

.mission-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 60%;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(249, 115, 22, 0.6), transparent);
}

.mission-badge {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--accent-blue);
  margin-bottom: 1.2rem;
}

.mission-content h2 {
  font-size: clamp(2rem, 4vw, 3.2rem);
  margin-bottom: 1.5rem;
  letter-spacing: -0.03em;
}

.mission-content p {
  color: var(--text-secondary);
  font-size: 1.15rem;
  max-width: 820px;
  margin: 0 auto 2.5rem;
  line-height: 1.85;
}

.company-pillars {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
  margin: 0 auto 2.8rem;
  max-width: 960px;
  text-align: left;
}

.pillar-item {
  padding: 1.15rem 1.2rem;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid rgba(255, 230, 200, 0.08);
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.pillar-item strong {
  font-size: 0.95rem;
  color: #ffedd5;
}

.pillar-item span {
  font-size: 0.82rem;
  color: var(--text-secondary);
  line-height: 1.55;
}

@media (max-width: 900px) {
  .company-pillars {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 560px) {
  .company-pillars {
    grid-template-columns: 1fr;
  }
}

.mission-actions {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
}

/* Responsive */
@media (max-width: 1200px) {
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 1024px) {
  .directions-grid {
    grid-template-columns: 1fr;
  }
  .stats-section {
    grid-template-columns: 1fr;
    gap: 2.5rem;
    padding: 2.5rem 2rem;
  }
  .stat-divider {
    width: 60px;
    height: 1px;
    margin: 0 auto;
  }
}

@media (max-width: 768px) {
  .hero-section {
    min-height: auto;
    padding: 4rem 1.5rem 3rem;
  }
  .display-title {
    font-size: 2.35rem;
    margin-bottom: 1.5rem;
  }
  .hero-subtitle {
    font-size: 1rem;
    margin-bottom: 2rem;
  }
  .hero-actions {
    flex-direction: column;
    width: 100%;
    align-items: stretch;
  }
  .btn-primary, .btn-secondary {
    width: 100%;
    justify-content: center;
  }
  .ecosystem-strip {
    margin-top: 3rem;
    border-radius: 20px;
    padding: 1rem;
  }
  
  .directions-section {
    padding: 2rem 1.5rem 4rem;
  }
  .section-header h2 {
    font-size: 2.2rem;
  }
  .section-header p {
    font-size: 0.98rem;
  }
  .direction-card {
    padding: 1.8rem 1.5rem;
  }
  
  .features-section {
    padding: 3rem 1.5rem 5rem;
  }
  .features-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  .feature-card {
    padding: 1.8rem 1.5rem;
  }
  .mission-section {
    padding: 0 1.5rem 5rem;
  }
  .mission-card {
    padding: 3rem 1.5rem;
  }
  .mission-actions {
    flex-direction: column;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ambience-orb, .badge-pulse-dot { animation: none; }
}
</style>
