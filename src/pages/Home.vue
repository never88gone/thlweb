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
              `${products.length} 款原生应用覆盖 Apple TV、Android TV、macOS 与 HarmonyOS NEXT：客厅动漫体感舞蹈拳击、Apple FSKit 免关 SIP 读写 NTFS 硬盘、4x 像素放大镜截屏贴图，以及端侧离线 AI。`,
              `${products.length} native apps across Apple TV, Android TV, macOS, and HarmonyOS NEXT—including anime motion dance & boxing, sandboxed FSKit NTFS read/write, 4x pixel screenshot pinning, and on-device AI.`
            )
          : pick(
              `${products.length} 款原生应用覆盖 Apple TV、Android TV、macOS、Apple Watch 与 HarmonyOS NEXT：客厅体感舞蹈拳击、FSKit 原生 NTFS 读写、像素级截屏贴图与低延迟无线投屏，装上就能用。`,
              `${products.length} native apps across Apple TV, Android TV, macOS, Apple Watch, and HarmonyOS NEXT—motion fitness, FSKit NTFS read/write, pixel-accurate screenshot pinning, and low-latency wireless casting.`
            )
        }}
      </p>

      <div class="hero-actions reveal" style="transition-delay: 0.3s">
        <a href="#products" class="btn-primary">
          <span>{{ pick(`浏览 ${products.length} 款原生应用`, `Browse ${products.length} Native Apps`) }}</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>
        </a>
        <router-link to="/app/thl-dance" class="btn-secondary">
          <span>{{ pick('免费开练 糖葫芦Dance', 'Try THLDance Free') }}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </router-link>
        <router-link to="/testflight" class="hero-text-link">
          {{ pick('申请 TestFlight 内测 →', 'Apply for TestFlight →') }}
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
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
        </div>
        <span class="stat-value">{{ products.length }} {{ pick('款应用', 'Native Apps') }}</span>
        <span class="stat-label">{{ pick('覆盖 7 大终端系统 · 持续迭代维护', 'Across 7 OS Platforms · Actively Maintained') }}</span>
      </div>
      <div class="stat-divider"></div>
      <div class="stat-item">
        <div class="stat-icon-wrapper">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
        </div>
        <span class="stat-value">{{ pick('3 款开放公测', '3 Open Betas') }}</span>
        <span class="stat-label">{{ pick('糖葫芦Dance · 糖葫芦浏览器 · THLNTFS 免审直达', 'THLDance · THLBrowser · THLNTFS Direct Join') }}</span>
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

    <!-- Products Grid -->
    <section id="products" class="products-grid">
      <div class="section-header reveal">
        <h2 class="display-text">{{ pick('全系原生产品矩阵', 'Native Product Matrix') }}</h2>
        <p>{{ pick('按场景筛选，点击任一产品卡片查看实机界面、获取链接与隐私说明。', 'Filter by device or workflow, and open any card for screenshots, App Store/TestFlight links, and privacy policies.') }}</p>

        <!-- Category Filter Tabs -->
        <div class="category-tabs">
          <button
            v-for="tab in filterTabs"
            :key="tab.key"
            class="tab-btn"
            :class="{ active: currentCategory === tab.key }"
            @click="setCategory(tab.key)"
          >
            <span>{{ isEn ? tab.labelEn : tab.label }}</span>
            <span class="tab-count">{{ getTabCount(tab.key) }}</span>
          </button>
        </div>
      </div>
      
      <div class="grid-container">
        <router-link
          v-for="(prod, index) in filteredProducts"
          :key="prod.id"
          :to="prod.id === 'thl-dance' ? '/app/thl-dance' : `/app/${prod.id}`"
          class="glass-card product-card reveal active"
          :class="{ 'dance-product-card': prod.id === 'thl-dance' }"
          :style="{ transitionDelay: (0.05 + (index % 4) * 0.06) + 's' }"
        >
          <div class="card-image" :class="prod.bg">
            <div v-if="prod.id === 'thl-dance'" class="dance-card-orbit" aria-hidden="true"></div>
            <img loading="lazy" :src="prod.img" :alt="isEn ? prod.nameEn : prod.name" class="hero-image" />
            <span v-if="prod.id === 'thl-dance'" class="dance-card-label">APPLE TV · ANDROID TV · IPHONE · WATCH</span>
            <span v-if="prod.badge" class="product-badge-flag">{{ isEn ? prod.badgeEn : prod.badge }}</span>
          </div>

          <div class="card-content">
            <!-- Platform Pills -->
            <div class="platform-row">
              <span v-for="plat in prod.platforms" :key="plat" class="platform-pill">
                {{ plat }}
              </span>
            </div>

            <h3 class="display-text">{{ isEn ? prod.nameEn : prod.name }}</h3>
            
            <p>{{ isEn ? prod.descEn : prod.desc }}</p>

            <!-- Feature Tags -->
            <div class="tags-container" v-if="prod.tags && prod.tags.length">
              <span v-for="tag in (isEn ? prod.tagsEn : prod.tags)" :key="tag" class="feature-tag">
                # {{ tag }}
              </span>
            </div>

            <div class="card-footer-action">
              <span class="view-details">
                {{ pick('查看详情与获取', 'Details & Download') }}
                <svg class="arrow-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </span>
              <span v-if="prod.accessLabel" class="access-pill">
                {{ isEn ? prod.accessLabelEn : prod.accessLabel }}
              </span>
            </div>
          </div>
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
          <p>{{ pick('基于 Apple FSKit + 纯 Rust 构建 NTFS 读写，AVSampleBufferDisplayLayer 支撑 60fps AirPlay 投屏，Remote 触控采样达 120Hz。', 'Pure Rust + Apple FSKit for NTFS storage, AVSampleBufferDisplayLayer for 60fps AirPlay mirroring, and 120Hz remote trackpad input.') }}</p>
        </div>

        <div class="feature-card glass-card reveal">
          <div class="feature-icon-box icon-privacy">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              <polyline points="9 12 11 14 15 10"></polyline>
            </svg>
          </div>
          <h3>{{ pick('端侧闭环 · 数据不上云', 'On-Device Processing Only') }}</h3>
          <p>{{ pick('糖葫芦Dance 的腕部运动与 HealthKit、糖葫芦修仙的 GGUF 大模型及糖葫芦截屏的 Vision OCR 均在设备本地计算，绝无第三方广告追踪。', 'THLDance motion & HealthKit, THLCultivate GGUF AI, and THLShot Apple Vision OCR all run locally with zero third-party ad SDKs.') }}</p>
        </div>

        <div class="feature-card glass-card reveal">
          <div class="feature-icon-box icon-design">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
          </div>
          <h3>{{ pick('遵循系统沙盒，免关 SIP', 'App Sandbox Compliant') }}</h3>
          <p>{{ pick('THLNTFS 运行于 macOS 15.4+ 用户态 FSKit 扩展与 App Sandbox 内，不写入内核扩展（KEXT），无需用户关闭系统完整性保护（SIP）。', 'THLNTFS operates inside macOS 15.4+ user-space FSKit and App Sandbox—no legacy KEXTs and no disabling SIP.') }}</p>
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
          <p>{{ pick('通过 Bonjour / mDNS 自动发现、DLNA / HTTP 扫码投屏与 LocalSend P2P 协议，在同 Wi-Fi 下完成跨设备直连，无需注册云账号。', 'Bonjour discovery, DLNA/HTTP QR casting, and LocalSend P2P connect TV, phone, watch, and desktop on local Wi-Fi without accounts.') }}</p>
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
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue';
import { useI18n } from '../i18n';

const { isEn, pick } = useI18n();
const isAliyun = import.meta.env.VITE_APP_PLATFORM === 'aliyun';

const baseProducts = [
  {
    id: 'thl-dance',
    name: '糖葫芦Dance',
    nameEn: 'THLDance',
    desc: '把客厅变成舞池与燃脂拳击擂台（V1.2.1）。纯动漫风格舞曲与立体双轨节奏有氧拳击云端曲库持续上新且全免费，覆盖 Apple TV、Android TV、iPhone、iPadOS 与 Apple Watch 本地端侧动作判定，支持本机运动热力图日历与 4 页故事引导。',
    descEn: 'Turn your living room into an anime dance stage and cardio boxing ring (V1.2.1). Features a cloud-updated free catalog of anime dance & rhythm boxing workouts across Apple TV, Android TV, iPhone, iPadOS, and on-device Apple Watch tracking with local workout heatmaps.',
    img: new URL('../assets/dance/app-icon.jpg', import.meta.url).href,
    bg: 'bg-gradient-dance',
    platforms: ['Apple TV', 'Android TV', 'iPhone', 'iPadOS', 'Apple Watch'],
    categories: ['tvos', 'watch'],
    tags: ['纯动漫舞曲 & 拳击', '运动统计热力图', 'CoreMotion 本地判定', '多端大屏联动'],
    tagsEn: ['Anime Dance & Boxing', 'Workout Heatmaps', 'Local CoreMotion', 'TV & Mobile Sync'],
    badge: 'V1.2.1 双模',
    badgeEn: 'V1.2.1 Dual',
    accessLabel: 'App Store 免费 · 公测开放',
    accessLabelEn: 'Free on App Store & Beta'
  },
  {
    id: 'thl-shot',
    name: '糖葫芦截屏',
    nameEn: 'THLShot',
    desc: '专为 macOS 打造的原生极速截图标注与长图拼接利器，支持智能吸附、置顶贴图与离线 OCR。',
    descEn: 'Native macOS screenshot, annotation, and scrolling capture tool with smart window snapping, pinned floating windows, and offline Apple Vision OCR.',
    img: new URL('../assets/shot/logo.png', import.meta.url).href,
    bg: 'bg-gradient-shot',
    platforms: ['macOS'],
    categories: ['macos'],
    tags: ['像素级吸附', '桌面置顶贴图', '端侧离线 OCR', '平滑长拼图'],
    tagsEn: ['Pixel Snapping', 'Pin to Desktop', 'Offline OCR', 'Scroll Capture'],
    badge: 'Mac 精品',
    badgeEn: 'Mac Pick',
    accessLabel: '详情与内测申请',
    accessLabelEn: 'Details & Beta'
  },
  {
    id: 'thl-ntfs',
    name: 'THLNTFS',
    nameEn: 'THLNTFS',
    desc: '基于 Apple FSKit 与纯 Rust 引擎的 macOS 原生 NTFS 外置磁盘读写工具，100% App Sandbox 合规，免关闭 SIP。',
    descEn: 'Native macOS NTFS read/write driver powered by Apple FSKit and pure Rust. 100% App Sandbox compliant—no SIP disabling or kernel extensions needed.',
    img: new URL('../assets/ntfs/logo.png', import.meta.url).href,
    bg: 'bg-gradient-ntfs',
    platforms: ['macOS'],
    categories: ['macos'],
    tags: ['Apple FSKit', '纯 Rust 引擎', '纯沙盒免 SIP', 'IOKit 吞吐监控'],
    tagsEn: ['Apple FSKit', 'Pure Rust Engine', 'Sandboxed / No SIP', 'IOKit Telemetry'],
    badge: 'Mac 新品',
    badgeEn: 'Mac New',
    accessLabel: 'TestFlight 公测直达',
    accessLabelEn: 'Open TestFlight Beta'
  },
  {
    id: 'thl-markdown',
    name: '糖葫芦墨记',
    nameEn: 'THLMoji (Tanghulu Notes)',
    desc: '落笔生墨，文以载道。融合东方文人雅致与现代异构渲染技术的高性能 Markdown 写作与排版套件。',
    descEn: 'High-performance Markdown writing and publishing suite blending Eastern literary aesthetics with knowledge cards, interactive mind boards, and dual-track exports.',
    img: new URL('../assets/markdown/logo.png', import.meta.url).href,
    bg: 'bg-gradient-markdown',
    platforms: ['macOS', 'iPadOS'],
    categories: ['macos'],
    tags: ['独创墨记雅卡', '思维脉络看板', '双轨出版级导出'],
    tagsEn: ['Knowledge Cards', 'Mind Board', 'Print-Grade Export'],
    badge: '文人雅致',
    badgeEn: 'Editorial',
    accessLabel: '详情与内测申请',
    accessLabelEn: 'Details & Beta'
  },
  {
    id: 'thl-play',
    name: '糖葫芦享屏',
    nameEn: 'THLPlay',
    desc: '旗舰级 AirPlay 接收方案。支持高清镜像与无损音频，适配全系 Apple 生态。',
    descEn: 'High-performance AirPlay & DLNA receiver built for the Apple ecosystem and cross-platform displays, featuring 60fps mirroring and lossless audio.',
    img: new URL('../assets/play/logo.png', import.meta.url).href,
    bg: 'bg-gradient-indigo',
    platforms: ['Apple TV', 'macOS', 'iOS'],
    categories: ['tvos', 'macos', 'connect'],
    tags: ['原生 AirPlay 接收', '60fps 硬件加速', '16级音频缓冲'],
    tagsEn: ['AirPlay Receiver', '60fps HW Accel', '16-Stage Audio Buffer'],
    accessLabel: 'App Store 可用',
    accessLabelEn: 'On App Store'
  },
  {
    id: 'thl-browser',
    name: '糖葫芦浏览器',
    nameEn: 'THLBrowser',
    desc: '快如闪电的高效浏览体验，保护隐私安全的现代网络入口。针对大屏与遥控深度适配。',
    descEn: 'Fast, privacy-first web browser built for Apple TV with 4D remote cursor controls, video fullscreen interception, and local JS script injection.',
    img: new URL('../assets/thlbrowser.png', import.meta.url).href,
    bg: 'bg-gradient-blue',
    platforms: ['Apple TV'],
    categories: ['tvos'],
    tags: ['全能播放控制器', '多维遥控交互', '本地脚本注入'],
    tagsEn: ['Media Controller', '4D Remote Engine', 'Local JS Injection'],
    accessLabel: 'TestFlight 公测直达',
    accessLabelEn: 'Open TestFlight Beta'
  },
  {
    id: 'thl-screen',
    name: '糖葫芦投屏',
    nameEn: 'THLScreen',
    desc: '无缝的无线屏幕投射工具。让您的移动设备可即时共享媒体到大屏。',
    descEn: 'Effortless wireless media casting to Apple TV with minimalist clock standby, native DLNA streaming, and browser-based QR HTTP casting.',
    img: new URL('../assets/thlairplay.png', import.meta.url).href,
    bg: 'bg-gradient-purple',
    platforms: ['Apple TV'],
    categories: ['tvos', 'connect'],
    tags: ['原生 DLNA 推流', '免 App 网页直投', '极简时钟待机'],
    tagsEn: ['Native DLNA', 'App-Free HTTP Cast', 'Clock Standby'],
    accessLabel: 'App Store $0.99',
    accessLabelEn: 'App Store $0.99'
  },
  {
    id: 'thl-tv',
    name: '糖葫芦TV',
    nameEn: 'THLTV',
    desc: '高端奢华的 IPTV 流媒体播放器，支持完备的频道管理。',
    descEn: 'Sleek Apple TV IPTV player featuring collapsible channel drawers, smart playlist health checks, full EPG guide decoding, and borderless cinema playback.',
    img: new URL('../assets/thltv.jpg', import.meta.url).href,
    bg: 'bg-gradient-orange',
    platforms: ['Apple TV'],
    categories: ['tvos'],
    tags: ['IPTV 奢华大屏', 'EPG 节目单解码', '无边框沉浸影音舱'],
    tagsEn: ['IPTV Big Screen', 'EPG Decoding', 'Borderless Cinema'],
    accessLabel: 'App Store $3.99 买断',
    accessLabelEn: 'App Store $3.99'
  },
  {
    id: 'thl-pdf',
    name: '糖葫芦PDF',
    nameEn: 'THLPDF',
    desc: '功能强大且直观的文档解决利器。支持本地及 SMB 跨网协议，满足严苛的大屏阅读场景。',
    descEn: 'Powerful big-screen PDF reader for Apple TV & iOS with native SMB server mounting, instant phone-to-TV wireless push, and smart reading history.',
    img: new URL('../assets/thlpdf.jpg', import.meta.url).href,
    bg: 'bg-gradient-green',
    platforms: ['Apple TV', 'iOS'],
    categories: ['tvos'],
    tags: ['局域网 SMB 挂载', '隔空无线直推', '智能阅读足迹'],
    tagsEn: ['LAN SMB Mount', 'Wireless Push', 'Reading Sync'],
    accessLabel: 'App Store 可用',
    accessLabelEn: 'On App Store'
  },
  {
    id: 'thl-watch',
    name: '糖葫芦修仙',
    nameEn: 'THLCultivate',
    desc: '将日常运动转化为真气修行，数字洞府随身运转。内置纯本地离线端侧 AI 戒灵墨老与天降机缘。',
    descEn: 'Gamified Xianxia fitness RPG for Apple Watch & iPhone. Convert daily steps and calories into Qi energy with an 100% offline local AI companion.',
    img: new URL('../assets/watch/xiuxian_logo.jpg', import.meta.url).href,
    bg: 'bg-gradient-cyan',
    platforms: ['Apple Watch', 'iPhone', 'iPhone Duo'],
    categories: ['watch'],
    tags: ['HealthKit 灵气转化', '纯本地离线 AI', '天降机缘盲盒', '洞府大盘'],
    tagsEn: ['HealthKit to Qi', '100% Offline AI', 'Fortune Chests', 'Watch Dashboard'],
    accessLabel: 'App Store 可用',
    accessLabelEn: 'On App Store'
  },
  {
    id: 'thl-send',
    name: '糖葫芦投送',
    nameEn: 'THLSend',
    desc: '基于 LocalSend 鸿蒙 Next 局域网点对点互传工具，零流量，安全极速。',
    descEn: 'Native HarmonyOS NEXT LAN peer-to-peer file and text transfer app compatible with the open-source LocalSend protocol—fast, private, zero mobile data.',
    img: new URL('../assets/thlsend.png', import.meta.url).href,
    bg: 'bg-gradient-teal',
    platforms: ['HarmonyOS NEXT', 'Cross-Platform'],
    categories: ['connect'],
    tags: ['ArkUI 原生动效', 'P2P 局域网直连', '全平台客户端互通'],
    tagsEn: ['Native ArkUI', 'P2P LAN Transfer', 'Cross-Platform Sync'],
    accessLabel: '详情与内测申请',
    accessLabelEn: 'Details & Beta'
  },
  {
    id: 'thl-dytv',
    name: '糖葫芦视界',
    nameEn: 'THLDYTV',
    desc: '专为 Apple TV 打造的第三方流媒体客户端，提供沉浸式大屏刷视频体验。',
    descEn: 'Immersive short-video streaming client built for Apple TV & Android TV with zero-wait pre-buffering, ambient blurred framing, and multi-device sync.',
    img: new URL('../assets/dytv/logo.png', import.meta.url).href,
    bg: 'bg-gradient-pink',
    platforms: ['Apple TV'],
    categories: ['tvos'],
    tags: ['Apple TV 焦点引擎', '零等待无感预缓冲', '多端算法同步'],
    tagsEn: ['tvOS Focus Engine', 'Zero-Wait Preload', 'Account Sync'],
    accessLabel: '详情与内测申请',
    accessLabelEn: 'Details & Beta'
  },
  {
    id: 'thl-remote',
    name: '糖葫芦遥控器',
    nameEn: 'THLRemote',
    desc: '基于端侧大模型与实时计算机视觉构建的多屏互动引擎与万能遥控。',
    descEn: 'Dual-mode smart remote and edge-AI hub for Apple TV, macOS, and Apple Watch featuring a 120Hz 5.5x trackpad and on-device MLX OCR translation.',
    img: new URL('../assets/remote/logo.png', import.meta.url).href,
    bg: 'bg-gradient-orange',
    platforms: ['Apple TV', 'iOS'],
    categories: ['tvos', 'connect'],
    tags: ['MLX-Swift 端侧推理', '毫秒级视频 OCR', '120Hz 丝滑触控'],
    tagsEn: ['MLX-Swift Edge AI', 'Millisecond OCR', '120Hz Trackpad'],
    accessLabel: '详情与内测申请',
    accessLabelEn: 'Details & Beta'
  }
];

const products = isAliyun ? baseProducts.filter(p => p.id !== 'thl-dytv') : baseProducts;

// 分类筛选配置
const currentCategory = ref('all');
const openFaqIndex = ref(0);

const faqItems = [
  {
    q: 'THLNTFS 需要关闭 Mac 的系统完整性保护（SIP）吗？',
    qEn: 'Does THLNTFS require disabling macOS SIP?',
    a: '不需要。THLNTFS 基于 macOS 15.4+ 原生 Apple FSKit 用户态框架与纯 Rust NTFS 引擎构建，完整运行于 App Sandbox 内，不安装第三方内核扩展（KEXT），也无需关闭 SIP。',
    aEn: 'No. THLNTFS uses Apple’s native user-space FSKit framework on macOS 15.4+ and a pure Rust NTFS engine inside App Sandbox—no KEXTs and no disabling SIP.'
  },
  {
    q: '运动健康、AI 对话和文档数据会上传到服务器吗？',
    qEn: 'Is my motion, health, AI, or document data uploaded to the cloud?',
    a: '不会。糖葫芦Dance 的腕部 CoreMotion 与 HealthKit 数据仅在本地设备处理，不上传至内容服务；糖葫芦修仙的 GGUF 大模型、糖葫芦截屏的 Apple Vision OCR、糖葫芦墨记文档均 100% 在本地运行与存储，所有产品均未接入广告追踪 SDK。',
    aEn: 'No. THLDance keeps wrist motion and HealthKit metrics local; THLCultivate LLM, THLShot Vision OCR, and THLMoji documents all run strictly on-device with zero ad tracking SDKs.'
  },
  {
    q: '没有 Apple TV 可以使用 糖葫芦Dance 吗？是否收费？',
    qEn: 'Can I use THLDance without an Apple TV, and is it free?',
    a: '可以且免费。V1.2.1 云端发布的纯动漫舞曲与节奏有氧拳击课程全部免费开放并持续上新；除了 Apple TV 与 Android TV 客厅大屏外，还支持使用 iPhone + Apple Watch 随时随地本机独立开练。',
    aEn: 'Yes, and it is free. All cloud-updated anime dance tracks and rhythm boxing sessions in V1.2.1 are free. You can train standalone on iPhone + Apple Watch or cast to Apple TV / Android TV.'
  },
  {
    q: 'TestFlight 公开测试与内测申请表单有什么区别？',
    qEn: 'What is the difference between open TestFlight links and the request form?',
    a: '糖葫芦Dance、糖葫芦浏览器与 THLNTFS 目前开放免审 TestFlight 公测链接，在产品详情页即可一键加入；其余 App Store 付费买断或内测应用可通过“申请 TestFlight 内测”页面提交订单凭证，审核后发送邀请邮件。',
    aEn: 'THLDance, THLBrowser, and THLNTFS offer direct public TestFlight join links on their product pages. Paid App Store apps accept order-verified TestFlight requests via the beta application form.'
  }
];

const filterTabs = [
  { key: 'all', label: '全部生态', labelEn: 'All Apps' },
  { key: 'tvos', label: 'Apple TV 大屏', labelEn: 'Apple TV' },
  { key: 'macos', label: 'Mac 生产力', labelEn: 'Mac Productivity' },
  { key: 'watch', label: '穿戴与健康', labelEn: 'Watch & Health' },
  { key: 'connect', label: '跨端互联', labelEn: 'Cross-Device' }
];

const getTabCount = (key) => {
  if (key === 'all') return products.length;
  return products.filter(p => p.categories && p.categories.includes(key)).length;
};

const setCategory = (key) => {
  currentCategory.value = key;
  nextTick(() => {
    // 重新对新出现的 DOM 元素绑定 IntersectionObserver
    if (observer) {
      document.querySelectorAll('.reveal:not(.active)').forEach(el => observer.observe(el));
    }
  });
};

const filteredProducts = computed(() => {
  if (currentCategory.value === 'all') {
    return products;
  }
  return products.filter(p => p.categories && p.categories.includes(currentCategory.value));
});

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

/* Products Grid */
.products-grid {
  width: 100%;
  max-width: var(--container-max-width);
  padding: 3rem 5% 7rem;
}

.section-header {
  text-align: center;
  margin-bottom: 4.5rem;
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
  max-width: 600px;
  margin: 0 auto;
}

/* Category Tabs */
.category-tabs {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.6rem;
  margin-top: 2.5rem;
  flex-wrap: wrap;
}

.tab-btn {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 230, 200, 0.08);
  color: var(--text-secondary);
  padding: 0.55rem 1.2rem;
  border-radius: 100px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: var(--transition-base);
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  backdrop-filter: blur(12px);
}

.tab-count {
  font-size: 0.75rem;
  padding: 0.1rem 0.45rem;
  border-radius: 100px;
  background: rgba(255, 255, 255, 0.08);
  color: var(--text-muted);
}

.tab-btn:hover {
  background: rgba(255, 255, 255, 0.08);
  color: white;
  border-color: rgba(255, 230, 200, 0.18);
}

.tab-btn.active {
  background: var(--accent-gradient);
  color: white;
  border-color: transparent;
  box-shadow: 0 4px 16px rgba(255, 78, 80, 0.3);
}

.tab-btn.active .tab-count {
  background: rgba(255, 255, 255, 0.25);
  color: white;
}

.grid-container {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2.5rem;
}

.product-card {
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
  position: relative;
  border-radius: 28px;
  transition: var(--transition-slow);
}

.card-image {
  height: 270px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.product-badge-flag {
  position: absolute;
  top: 18px;
  right: 18px;
  background: rgba(0, 0, 0, 0.65);
  border: 1px solid rgba(255, 230, 200, 0.2);
  color: #ffedd5;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 0.25rem 0.7rem;
  border-radius: 100px;
  backdrop-filter: blur(10px);
  letter-spacing: 0.05em;
  z-index: 4;
}

.hero-image {
  width: 135px;
  height: 135px;
  border-radius: 30px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55);
  transition: var(--transition-slow);
  object-fit: cover;
}

.product-card:hover .hero-image {
  transform: scale(1.08) translateY(-4px) rotate(2deg);
}

.bg-gradient-blue { background: radial-gradient(circle at 50% 50%, #ff5e62 0%, #3a1c1c 65%, #0d0b0a 100%); }
.bg-gradient-purple { background: radial-gradient(circle at 50% 50%, #7c3aed 0%, #311042 60%, #0d0b0a 100%); }
.bg-gradient-orange { background: radial-gradient(circle at 50% 50%, #ea580c 0%, #431407 60%, #0d0b0a 100%); }
.bg-gradient-green { background: radial-gradient(circle at 50% 50%, #16a34a 0%, #062f1e 60%, #0d0b0a 100%); }
.bg-gradient-cyan { background: radial-gradient(circle at 50% 50%, #a855f7 0%, #3b0764 65%, #0d0b0a 100%); }
.bg-gradient-indigo { background: radial-gradient(circle at 50% 50%, #f59e0b 0%, #3e2504 65%, #0d0b0a 100%); }
.bg-gradient-teal { background: radial-gradient(circle at 50% 50%, #06b6d4 0%, #083344 65%, #0d0b0a 100%); }
.bg-gradient-pink { background: radial-gradient(circle at 50% 50%, #ec4899 0%, #4c1d95 65%, #0d0b0a 100%); }
.bg-gradient-markdown { background: radial-gradient(circle at 50% 50%, #8b5cf6 0%, #2e1065 65%, #0d0b0a 100%); }
.bg-gradient-shot { background: radial-gradient(circle at 50% 50%, #0284c7 0%, #0c4a6e 65%, #0d0b0a 100%); }
.bg-gradient-ntfs { background: radial-gradient(circle at 50% 50%, #2563eb 0%, #172554 65%, #0d0b0a 100%); }
.bg-gradient-dance {
  overflow: hidden;
  background:
    radial-gradient(circle at 70% 25%, rgba(53, 241, 210, 0.34), transparent 28%),
    radial-gradient(circle at 42% 60%, #7c3aed 0%, #3b0b5c 46%, #0d0716 78%);
}

.dance-product-card {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: 1.08fr 0.92fr;
  border-color: rgba(139, 92, 246, 0.35);
  box-shadow: 0 24px 60px rgba(59, 11, 92, 0.25);
}

.dance-product-card .card-image { min-height: 400px; }
.dance-product-card .hero-image {
  position: relative;
  z-index: 2;
  width: 190px;
  height: 190px;
  border-radius: 50px;
  box-shadow: 0 30px 80px rgba(20, 3, 35, 0.68), 0 0 50px rgba(255, 63, 127, 0.25);
}

.dance-product-card .card-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: linear-gradient(135deg, rgba(30, 12, 43, 0.92), rgba(15, 10, 22, 0.98));
}

.dance-product-card .card-content h3 {
  font-size: clamp(2.4rem, 4.5vw, 3.8rem);
  color: transparent;
  background: linear-gradient(120deg, #ffffff, #d9c5ff 44%, #ff5c95);
  background-clip: text;
  -webkit-background-clip: text;
}

.dance-product-card .view-details { color: #35f1d2; }
.dance-card-orbit {
  position: absolute;
  width: 300px;
  height: 300px;
  border: 1px solid rgba(53, 241, 210, 0.42);
  border-radius: 50%;
  box-shadow: inset 0 0 55px rgba(139, 92, 246, 0.15);
  animation: home-dance-orbit 14s linear infinite;
}

.dance-card-orbit::after {
  content: '';
  position: absolute;
  top: 24px;
  left: 58px;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #35f1d2;
  box-shadow: 0 0 16px #35f1d2;
}

.dance-card-label {
  position: absolute;
  z-index: 3;
  bottom: 24px;
  left: 28px;
  color: #bafef1;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
}

@keyframes home-dance-orbit { to { transform: rotate(360deg); } }

.card-content {
  padding: 2.8rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.platform-row {
  display: flex;
  gap: 0.4rem;
  margin-bottom: 0.85rem;
  flex-wrap: wrap;
}

.platform-pill {
  font-size: 0.72rem;
  font-weight: 600;
  padding: 0.2rem 0.6rem;
  border-radius: 100px;
  background: rgba(255, 230, 200, 0.06);
  border: 1px solid rgba(255, 230, 200, 0.1);
  color: var(--accent-cyan);
}

.card-content h3 {
  font-size: 2.1rem;
  margin-bottom: 0.8rem;
  letter-spacing: -0.02em;
}

.card-content p {
  color: var(--text-secondary);
  margin-bottom: 1.5rem;
  line-height: 1.75;
  font-size: 1rem;
}

.tags-container {
  display: flex;
  gap: 0.45rem;
  flex-wrap: wrap;
  margin-bottom: 2rem;
}

.feature-tag {
  font-size: 0.75rem;
  color: var(--text-muted);
  background: rgba(255, 255, 255, 0.03);
  padding: 0.2rem 0.55rem;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.card-footer-action {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.8rem;
  flex-wrap: wrap;
}

.access-pill {
  font-size: 0.74rem;
  font-weight: 600;
  padding: 0.28rem 0.72rem;
  border-radius: 100px;
  background: rgba(249, 115, 22, 0.12);
  border: 1px solid rgba(249, 115, 22, 0.28);
  color: #fed7aa;
}

.view-details {
  color: var(--accent-blue);
  font-weight: 600;
  font-size: 0.95rem;
  transition: var(--transition-base);
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

.arrow-icon {
  transition: transform 0.25s ease;
}

.product-card:hover .view-details {
  color: white;
}

.product-card:hover .arrow-icon {
  transform: translateX(5px);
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
  .grid-container {
    grid-template-columns: 1fr;
  }
  .dance-product-card {
    grid-column: auto;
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
  
  .products-grid {
    padding: 3rem 1.5rem 4rem;
  }
  .section-header h2 {
    font-size: 2.2rem;
  }
  .section-header p {
    font-size: 0.98rem;
  }
  .category-tabs {
    gap: 0.4rem;
  }
  .tab-btn {
    font-size: 0.8rem;
    padding: 0.45rem 0.9rem;
  }
  
  .card-image {
    height: 190px;
  }
  .dance-product-card .card-image { min-height: 270px; }
  .dance-product-card .hero-image { width: 130px; height: 130px; border-radius: 36px; }
  .dance-card-orbit { width: 220px; height: 220px; }
  .hero-image {
    width: 100px;
    height: 100px;
    border-radius: 22px;
  }
  .card-content {
    padding: 1.8rem 1.5rem;
  }
  .card-content h3 {
    font-size: 1.6rem;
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
  .dance-card-orbit, .ambience-orb, .badge-pulse-dot { animation: none; }
}
</style>
