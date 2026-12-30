<template>
  <div class="app-detail-page">
    <div class="bg-glow"></div>
    
    <div v-if="loading" class="loader">
      <div class="spinner"></div>
    </div>
    
    <div v-else-if="error" class="error-panel glass-card reveal active">
      <h3>{{ pick('加载错误', 'Loading Error') }}</h3>
      <p>{{ error }}</p>
      <router-link to="/" class="btn-primary mt-4">{{ pick('返回主页', 'Back to Home') }}</router-link>
    </div>

    <div v-else class="detail-container">
      <!-- App Header Section -->
      <section class="app-hero">
        <!-- Breadcrumb & Back Link -->
        <div class="nav-breadcrumbs reveal">
          <router-link to="/" class="breadcrumb-item">{{ pick('首页', 'Home') }}</router-link>
          <span class="breadcrumb-sep">/</span>
          <router-link to="/apps" class="breadcrumb-item">{{ pick('应用介绍', 'Apps') }}</router-link>
          <span class="breadcrumb-sep">/</span>
          <span class="breadcrumb-current">{{ isEn ? currentApp.app_name_en : currentApp.app_name }}</span>
        </div>
        
        <div class="hero-content">
          <div class="app-title-row reveal" style="transition-delay: 0.1s">
            <h1 class="display-text">
              <span class="gradient-text">{{ isEn ? currentApp.app_name_en : currentApp.app_name }}</span>
            </h1>
            <span v-if="appPlatformTag" class="detail-platform-tag">{{ appPlatformTag }}</span>
          </div>

          <p class="app-description reveal" style="transition-delay: 0.2s">
            {{ appDescription }}
          </p>
          
          <div class="action-row reveal" style="transition-delay: 0.3s">
            <a
              v-if="currentPublicTfLink"
              :href="currentPublicTfLink"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-primary tf-apply-btn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              <span>{{ pick('加入 TestFlight 内测', 'Join TestFlight Beta') }}</span>
            </a>
            <router-link v-else :to="{ path: '/testflight', query: { app_id: $route.params.appid } }" class="btn-primary tf-apply-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              <span>{{ pick('申请 TestFlight 内测', 'Apply for TestFlight') }}</span>
            </router-link>

            <router-link :to="`/privacy/${$route.params.appid}`" class="privacy-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              <span>{{ pick('隐私政策声明', 'Privacy Policy') }}</span>
            </router-link>
          </div>
        </div>
      </section>

      <!-- App Highlights Showcase -->
      <section class="info-section" v-if="currentFeatures.length > 0">
        <h2 class="section-title reveal">{{ pick('核心功能与架构特性', 'Core Features & Architecture') }}</h2>
        
        <div class="features-grid">
          <div v-for="(feat, index) in currentFeatures" :key="index" class="feature-card glass-card reveal" :style="{ 'transition-delay': (0.1 * (index + 1)) + 's' }">
             <div class="feature-icon bg-gradient-accent">
               <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="feat.iconPath"></path></svg>
             </div>
             <h3 class="display-text">{{ isEn ? feat.titleEn : feat.title }}</h3>
             <p>{{ isEn ? feat.detailEn : feat.detail }}</p>
          </div>
        </div>
      </section>
      
      <!-- 各个应用的帮助文档 -->
      <div class="readme-section reveal">
        <MarkdownReadme v-if="$route.params.appid === 'thl-markdown'" />
        <BrowserReadme v-if="$route.params.appid === 'thl-browser'" />
        <ScreenReadme v-if="$route.params.appid === 'thl-screen'" />
        <TvReadme v-if="$route.params.appid === 'thl-tv'" />
        <PdfReadme v-if="$route.params.appid === 'thl-pdf'" />
        <WatchReadme v-if="$route.params.appid === 'thl-watch'" />
        <PlayReadme v-if="$route.params.appid === 'thl-play'" />
        <SendReadme v-if="$route.params.appid === 'thl-send'" />
        <DytvReadme v-if="$route.params.appid === 'thl-dytv'" />
        <RemoteReadme v-if="$route.params.appid === 'thl-remote'" />
        <ShotReadme v-if="$route.params.appid === 'thl-shot'" />
        <NtfsReadme v-if="$route.params.appid === 'thl-ntfs'" />
        <WebPlayerReadme v-if="$route.params.appid === 'thl-webplayer'" />
        <ThlPlayerReadme v-if="$route.params.appid === 'thl-player'" />
        <HawReadme v-if="!isAliyun && $route.params.appid === 'thl-haw' && HawReadme" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, computed, nextTick, defineAsyncComponent } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from '../i18n'
import MarkdownReadme from '../components/MarkdownReadme.vue'
import BrowserReadme from '../components/BrowserReadme.vue'
import ScreenReadme from '../components/ScreenReadme.vue'
import TvReadme from '../components/TvReadme.vue'
import PdfReadme from '../components/PdfReadme.vue'
import WatchReadme from '../components/WatchReadme.vue'
import PlayReadme from '../components/PlayReadme.vue'
import SendReadme from '../components/SendReadme.vue'
import DytvReadme from '../components/DytvReadme.vue'
import RemoteReadme from '../components/RemoteReadme.vue'
import ShotReadme from '../components/ShotReadme.vue'
import NtfsReadme from '../components/NtfsReadme.vue'
import WebPlayerReadme from '../components/WebPlayerReadme.vue'
import ThlPlayerReadme from '../components/ThlPlayerReadme.vue'

const isAliyun = import.meta.env.VITE_APP_PLATFORM === 'aliyun'
const HawReadme = !isAliyun ? defineAsyncComponent(() => import('../components/HawReadme.vue')) : null

const route = useRoute()
const { isEn, pick } = useI18n()

const loading = ref(true)
const error = ref('')
const currentApp = ref(null)

// 共有图标常量
const ICON_MODE = "M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z";
const ICON_PLAY = "M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z M21 12a9 9 0 11-18 0 9 9 0 0118 0z";
const ICON_UI = "M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z";
const ICON_WIFI = "M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0";
const ICON_DB = "M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4";

// 包含具体特性的 App 级元数据配置
const APP_META = {
  'thl-markdown': {
    name: '糖葫芦墨记',
    nameEn: 'THLMoji (Tanghulu Notes)',
    desc: '落笔生墨，文以载道。融合东方文人雅致与现代异构渲染技术的高性能 Markdown 写作与排版套件。',
    descEn: 'A high-performance Markdown writing and typesetting suite blending Eastern literary aesthetics with modern heterogeneous rendering.',
    features: [
      { title: '独创·墨记雅卡', titleEn: 'Signature Knowledge Cards', detail: '一键提取段落生成东方美学知识卡片，内置宣纸松烟、竹青、泥金等主题，支持印章与高清无损导出。', detailEn: 'Extract quotes or paragraphs into refined knowledge cards with classic themes, custom seals, and lossless image export.', iconPath: ICON_UI },
      { title: '独创·思维脉络看板', titleEn: 'Interactive Mind Board', detail: '智能解析多层级标题自动生成拓扑脑图，支持节点折叠、字数热度感知与正文双向联动跳转。', detailEn: 'Automatically turns nested Markdown headings into an interactive tree board with word-count heat indicators and two-way navigation.', iconPath: ICON_MODE },
      { title: '独创·多维深度透视仪', titleEn: 'Document Telemetry & Diagnostics', detail: '加权阅读时长预估、语法与图表要素可视化分布、文档结构健康度评分与专业透视报告。', detailEn: 'Weighted reading time estimates, syntax/diagram breakdown, and a comprehensive document structure health report.', iconPath: ICON_PLAY },
      { title: '独创·双轨高保真导出', titleEn: 'Dual-Track High-Fidelity Export', detail: '物理隔离深色编辑界面与出版级白底排版，消除深色 PDF 污染，高保真输出 PDF、Word、HTML 与长图。', detailEn: 'Physically isolates dark editing from print-grade light output—exporting crisp PDF, DOCX, HTML, and long images.', iconPath: ICON_DB }
    ]
  },
  'thl-browser': {
    name: '糖葫芦浏览器',
    nameEn: 'THLBrowser',
    desc: '极速、私密的下一代网络引擎。针对 TV 硬件深度优化，保障媒体最大化兼容性的同时，提供了极其丰富的控制交互逻辑层。',
    descEn: 'A fast, private web browser engineered for Apple TV, combining wide media compatibility with a versatile 4D remote interaction layer.',
    features: [
      { title: '全能播放控制器', titleEn: 'Universal Media Controller', detail: '双击呼出高级菜单；长按全屏沉浸；左右防误触快进退设计，全局掌控所有网页媒体。', detailEn: 'Double-tap for the quick menu, long-press for fullscreen immersion, and seek effortlessly across web video players.', iconPath: ICON_PLAY },
      { title: '多维交互引擎', titleEn: '4D Interaction Engine', detail: '支持无缝切换四种形态：浮窗鼠标模式、滚动驱动模式、精准触控识别以及原生拖拽模式，完美适配复杂验证组件。', detailEn: 'Seamlessly switch between Cursor, Scroll, Touch, and Drag modes to conquer hover menus, iframes, and slider CAPTCHAs.', iconPath: ICON_MODE },
      { title: '个性化脚本注入', titleEn: 'Local JS Script Injection', detail: '内置脚本管理器，允许向应用程序输入本地 JS 增强底层组件，实现自动化功能跨越。', detailEn: 'Built-in script manager lets you upload local JS scripts via Wi-Fi for custom page automation and macros.', iconPath: ICON_UI },
      { title: '极简专注主屏', titleEn: 'Minimalist Clock Standby', detail: '采用低干扰待机时钟界面保障资源；双击唤醒高能主页，足迹与收藏无缝串联。', detailEn: 'Starts as a clean ambient clock to save memory and protect privacy; double-tap Play/Pause to reveal your portal.', iconPath: ICON_DB }
    ]
  },
  'thl-screen': {
    name: '糖葫芦投屏',
    nameEn: 'THLScreen',
    desc: '打破屏幕尺寸界限的强悍无线投屏工具。无论您身处何处，皆可通过极低延迟的数据传递技术，让影像跃然于大屏之上。',
    descEn: 'Break screen boundaries with low-latency wireless casting—stream videos and web media straight to your Apple TV.',
    features: [
      { title: '极简时钟主屏', titleEn: 'Minimalist Clock Standby', detail: '以极致简约为主干。默认屏显时钟保障常驻待机性能，随需下拉呼出全功能操作面板。', detailEn: 'A clean standby clock keeps distractions away and wakes instantly into a full-screen player when a cast arrives.', iconPath: ICON_UI },
      { title: '原生 DLNA 推流', titleEn: 'Native DLNA Streaming', detail: '完美适配包括优酷在内的主流视频软件，全链路保障推流质量与音频同步。', detailEn: 'Compatible with mainstream DLNA apps for smooth playback quality and tight audio-video synchronization.', iconPath: ICON_PLAY },
      { title: '无主态 HTTP 投屏', titleEn: 'App-Free HTTP QR Casting', detail: '只需在相同网络环境下手机扫码，即可利用跨域引擎将任何网页媒体直投至大屏端。', detailEn: 'Scan a QR code from your phone on the same Wi-Fi to push web URLs or local videos without installing a sender app.', iconPath: ICON_WIFI }
    ]
  },
  'thl-tv': {
    name: '糖葫芦TV',
    nameEn: 'THLTV',
    desc: '旗舰级的高端流媒体 IPTV 播放架构，带给您极具奢华感的用户操作界面，聚合无穷无尽的频道和视频媒体网络。',
    descEn: 'Flagship Apple TV IPTV player with an elegant drawer interface, smart playlist verification, EPG guide decoding, and cinema playback.',
    features: [
      { title: '奢华终端大屏', titleEn: 'Refined Big-Screen UI', detail: '左侧快速导航搭配右侧丰富的频道流矩阵展现，无死角掌控一切订阅资源。', detailEn: 'Quick left-side navigation paired with a rich channel matrix keeps all your playlists effortlessly organized.', iconPath: ICON_UI },
      { title: '智慧播单管理', titleEn: 'Smart Playlist Health Check', detail: '提供自动化网络连通性监测、极速切换上下频道与一键无效源清理能力。', detailEn: 'Automated stream connectivity probing, instant channel zapping, and one-click cleanup for dead links.', iconPath: ICON_WIFI },
      { title: 'EPG 前瞻解析', titleEn: 'EPG Guide Decoding', detail: '高兼容架构：支持获取并解码完整的 EPG 电子指南信息，纵览全天候精彩节目单。', detailEn: 'Decode XMLTV EPG feeds cleanly so you can browse full-day schedules and program details right on TV.', iconPath: ICON_DB },
      { title: '沉浸影音舱', titleEn: 'Borderless Cinema Deck', detail: '一键进入极度专注的无边框播放模式，最高效编解码内核驱动。', detailEn: 'Switch to a distraction-free borderless player powered by high-efficiency native decoding.', iconPath: ICON_PLAY }
    ]
  },
  'thl-pdf': {
    name: '糖葫芦PDF',
    nameEn: 'THLPDF',
    desc: '处理文档的决定性解决方案。支持本地及远端跨网协议读取，满足严苛的大屏阅读场景。',
    descEn: 'A dedicated big-screen PDF document reader supporting local files, LAN SMB shares, and instant phone-to-TV wireless push.',
    features: [
      { title: '全场景协议支持', titleEn: 'Native SMB & Local Storage', detail: '不局限于本地读取，原生支持与局域网内挂载的 SMB 商业级文件共享服务器对话。', detailEn: 'Access PDFs stored locally or directly from enterprise and home LAN SMB file servers.', iconPath: ICON_DB },
      { title: '手机端无线直推', titleEn: 'Instant QR Wireless Push', detail: '开启扫码配对机制。无论是推送外部云端 URL，或直传 iCloud 与手机文档，全部实现隔空瞬间投送。', detailEn: 'Scan a QR code to push cloud URLs or local iPhone/iCloud PDF documents directly to your TV.', iconPath: ICON_WIFI },
      { title: '智能足迹漫游', titleEn: 'Smart Reading History', detail: '自动记忆多端文稿阅读历史进度，轻松从上次离开的地方无缝衔接。', detailEn: 'Automatically remembers your reading progress so you can resume right where you left off.', iconPath: ICON_UI },
      { title: '多维度设置面板', titleEn: 'Ergonomic Display Controls', detail: '定制您的舒适阅读视界：精细调整字号、翻页过渡及暗场护眼模式。', detailEn: 'Customize zoom, page transitions, and dark-room eye-comfort reading modes.', iconPath: ICON_MODE }
    ]
  },
  'thl-watch': {
    name: '糖葫芦修仙',
    nameEn: 'THLCultivate',
    desc: '将日常运动化作经脉真气，数字洞府随身运转。内置纯本地离线端侧 AI 戒灵“墨老”，伴你自律修行、渡劫飞升。',
    descEn: 'Turn daily workouts into mystical Qi cultivation on Apple Watch & iPhone, guided by Elder Mo—a 100% offline on-device AI spirit.',
    features: [
      { title: '五行灵气转化', titleEn: 'Five-Element Qi Conversion', detail: '深度融合 Apple HealthKit，步数、卡路里与睡眠静息实时折算为金木水火土五行灵气。', detailEn: 'Integrates with Apple HealthKit to transform steps, active calories, and sleep into Five-Element cultivation energy.', iconPath: ICON_DB },
      { title: '随身离线戒灵', titleEn: '100% Offline AI Mentor', detail: '内置端侧大模型“墨老”，性格孤傲毒舌护短。100% 设备本地离线推理，绝不上云，守护绝对隐私。', detailEn: 'Features Elder Mo, a sharp-tongued yet protective ring-spirit LLM running completely offline on your device.', iconPath: ICON_PLAY },
      { title: '法器宝阁心法', titleEn: 'GGUF Model Armory', detail: '按需轻量接引高效量化模型，支持从本地沙盒自由导入与管理 GGUF 专属心法法宝。', detailEn: 'Keep the app lightweight and download or import custom quantized GGUF models directly in your sandbox.', iconPath: ICON_MODE },
      { title: '天降造化机缘', titleEn: 'Daily Fortune Chests', detail: '坚持日常自律锻炼即可触发天降奇遇，开启惊喜机缘盲盒收纳海量额外修为，飞跃境界。', detailEn: 'Stay consistent with daily activity goals to unlock surprise fortune chests packed with bonus cultivation XP.', iconPath: ICON_UI }
    ]
  },
  'thl-play': {
    name: '糖葫芦享屏',
    nameEn: 'THLPlay',
    desc: '极致的高性能 AirPlay 与音频接收解决方案。基于私有优化协议栈，专为 Apple 生态设计，支持高清投屏与超低延迟音频流。',
    descEn: 'High-performance AirPlay & audio receiver designed for Apple devices and cross-platform screens, delivering 60fps mirroring and low-latency audio.',
    features: [
      { title: '硬件镜像引擎', titleEn: 'Hardware Mirroring Engine', detail: '深度集成 AVSampleBufferDisplayLayer 硬件加速，支持 60fps 极速镜像流，丝滑流畅。', detailEn: 'Powered by AVSampleBufferDisplayLayer hardware acceleration for smooth 60fps screen mirroring.', iconPath: ICON_PLAY },
      { title: 'NW 现代通讯', titleEn: 'Modern NWListenerBridge', detail: '基于 NWListenerBridge 技术，绕过传统 Socket 限制，显著提升搜索成功率与稳定性。', detailEn: 'Built on Apple Network.framework to deliver faster discovery and rock-solid LAN connections.', iconPath: ICON_WIFI },
      { title: '无损音频舱', titleEn: 'Lossless Audio Engine', detail: '基于 AudioQueue Services 的渲染引擎，内置 16 级高性能缓冲池，彻底消除杂音。', detailEn: 'AudioQueue Services rendering with a 16-stage buffer pool eliminates crackles and delivers Hi-Fi audio.', iconPath: ICON_DB },
      { title: '全端原生适配', titleEn: 'Cross-Device Native UI', detail: '深度适配 iPhone, iPad, Apple TV 及 Mac (Catalyst)，提供一致的毛玻璃美学体验。', detailEn: 'Tailored Glassmorphism interfaces across iPhone, iPad, Apple TV, Mac, Android, and HarmonyOS.', iconPath: ICON_UI }
    ]
  },
  'thl-send': {
    name: '糖葫芦投送',
    nameEn: 'THLSend',
    desc: '基于 LocalSend 开源协议的鸿蒙 Next 原生跨端局域网免流量点对点（P2P）文件与文本传输投送利器。',
    descEn: 'Native HarmonyOS NEXT peer-to-peer LAN file and text transfer tool compatible with the open-source LocalSend protocol.',
    features: [
      { title: '鸿蒙原生体验', titleEn: 'Native HarmonyOS NEXT', detail: '专为 HarmonyOS NEXT 深度定制开发，完美支持 ArkUI 动效及系统原生文件管理器桥接。', detailEn: 'Crafted natively with ArkUI animations and seamless HarmonyOS file picker integration.', iconPath: ICON_UI },
      { title: '极速免流投送', titleEn: 'Zero-Data LAN Speed', detail: '采用高级 P2P 局域网自组网直连，文件及大容量视频无需上传云端，享受物理带宽上限速度。', detailEn: 'Direct LAN peer-to-peer transfers saturate your local Wi-Fi bandwidth without touching cloud servers.', iconPath: ICON_PLAY },
      { title: '端对端隐私安全', titleEn: 'Pure LAN Privacy', detail: '全流程在局域网内进行，无中转服务器，默认不收集、不上传任何个人隐私及操作轨迹。', detailEn: 'Zero relay servers and zero analytics—your files never leave your local Wi-Fi network.', iconPath: ICON_DB },
      { title: '跨平台无缝联通', titleEn: 'Universal Interoperability', detail: '与 Windows, macOS, Linux, iOS, Android 各大平台上的 LocalSend 客户端原生完全互通。', detailEn: 'Works out of the box with LocalSend clients on Windows, macOS, Linux, iOS, and Android.', iconPath: ICON_WIFI }
    ]
  },
  ...(!isAliyun ? {
    'thl-haw': {
      name: '糖葫芦Haw',
      nameEn: 'THLRedLook',
      desc: '全平台端侧独立短剧聚合播放器，覆盖 Android / Android TV、iOS / iPadOS / CarPlay、Apple tvOS、HarmonyOS NEXT、Windows 与 macOS。无需注册登录，请求与解析由端侧 JS 引擎驱动，硬解留在本机。',
      descEn: 'Cross-platform local-first short-drama player across Android / Android TV, iOS / iPadOS / CarPlay, Apple tvOS, HarmonyOS NEXT, Windows, and macOS. No account required—parsing and hardware decoding run on your device.',
      features: [
        { title: '全端硬件解码与边下边解', titleEn: 'Hardware Decoding & Streaming Decrypt', detail: 'iOS、Apple tvOS 与 HarmonyOS NEXT 支持加密短剧边下边解流式播放，搭配多清晰度切换、双播放器预加载与实时弹幕。', detailEn: 'Native streaming decryption on iOS, tvOS, and HarmonyOS NEXT paired with adaptive quality, dual-player preloading, and live danmaku.', iconPath: ICON_PLAY },
        { title: 'CarPlay 车载听剧播控', titleEn: 'Apple CarPlay Audio Drama', detail: '多列海报卡片浏览继续观看、推荐与离线片库，接入 CPNowPlayingTemplate 原生播控，支持 0.75x ~ 2.0x 倍速与双端进度同步。', detailEn: 'Browse Continue Watching, Picks, and offline library via poster grids with CPNowPlayingTemplate controls, 0.75x–2.0x speed, and synced progress.', iconPath: ICON_WIFI },
        { title: 'Windows 纯绿色便携存储', titleEn: 'Portable Windows Storage', detail: '默认将设置、缓存、数据源与下载放进程序同级 THLData/ 目录，不写入注册表或系统用户目录，相对路径可随 U 盘迁移。', detailEn: 'Stores settings, caches, sources, and downloads inside the adjacent THLData/ directory with relative paths for easy USB portability.', iconPath: ICON_DB },
        { title: '本地隐私锁与多季追剧', titleEn: 'Privacy Vault & Multi-Season Library', detail: '支持多季聚合、按范围批量选集下载、九宫格手势锁屏、后台防窥虚化与独立私密短剧库，数据留存本机。', detailEn: 'Multi-season grouping, range-based batch downloads, pattern lock, background privacy blur, and an isolated private vault stored locally.', iconPath: ICON_UI }
      ]
    }
  } : {}),
  'thl-dytv': {
    name: '糖葫芦视界',
    nameEn: 'THLDYTV',
    desc: '专为 Apple TV (tvOS) 打造，提供沉浸式的大屏刷视频体验，智能后台无感预缓冲，零等待的开屏体验。',
    descEn: 'Immersive short-video streaming client for Apple TV and Android TV with zero-wait pre-buffering and ambient glass framing.',
    features: [
      { title: '原生交互', titleEn: 'Native Focus Navigation', detail: '完全适配 Apple TV 焦点引擎，支持 Siri Remote 丝滑滑动，一键上下切换视频。', detailEn: 'Tailored for the tvOS focus engine and Siri Remote swipe gestures for effortless channel flipping.', iconPath: ICON_UI },
      { title: '极致秒开', titleEn: 'Zero-Wait Pre-Buffering', detail: '智能后台无感预缓冲，结合绝美的“毛玻璃”背景效果，打造真正的“零等待”体验。', detailEn: 'Smart background preloading paired with adaptive blurred backdrop framing eliminates loading pauses.', iconPath: ICON_PLAY },
      { title: '空间管理', titleEn: 'Smart Cache Management', detail: '自定义本地缓存上限，自动在后台静默清理最旧的视频，保护电视存储空间不受侵占。', detailEn: 'Configurable cache limits automatically evict older clips in the background to protect TV storage.', iconPath: ICON_DB },
      { title: '多端同步', titleEn: 'Multi-Device Feed Sync', detail: '支持手机扫码登录，一键同步您的账号推荐算法，在电视上也能刷到懂您的内容。', detailEn: 'Scan a QR code from your phone to sync your personalized feed directly to the big screen.', iconPath: ICON_WIFI }
    ]
  },
  'thl-remote': {
    name: '糖葫芦遥控器',
    nameEn: 'THLRemote (Smart Remote)',
    desc: '基于端侧大模型与实时计算机视觉构建的多屏互动引擎，将边缘计算与 Apple 极致生态完美融合的客厅革命。',
    descEn: 'A dual-mode wireless remote and edge-AI hub for Apple TV, macOS, and Apple Watch powered by MLX-Swift and Vision OCR.',
    features: [
      { title: '端侧大模型驱动', titleEn: 'On-Device MLX LLM', detail: '深度集成 MLX-Swift 与 CoreML，为局域网内的 Apple TV 提供专属翻译与智能推理，数据 100% 隐私安全。', detailEn: 'Runs MLX-Swift and CoreML models locally on iPhone for private LAN translation and smart control.', iconPath: ICON_DB },
      { title: '毫秒级 OCR 视频翻译', titleEn: 'Millisecond Vision OCR Translation', detail: '利用 Apple Vision 框架，精准锁定大屏字幕区域。独创的翻译缓存调度机制，将翻译延迟降至毫秒级。', detailEn: 'Locks onto TV subtitle regions with Apple Vision and caches translations for millisecond responsiveness.', iconPath: ICON_UI },
      { title: '超低延迟局域网通讯', titleEn: '120Hz Low-Latency Control', detail: '通过 UDP 广播、多播 DNS 协议，实现多设备极速连接。120Hz 丝滑触控映射，告别迟滞感。', detailEn: 'Instant Bonjour/mDNS discovery with 120Hz 5.5x ballistics trackpad mapping.', iconPath: ICON_WIFI },
      { title: '全生态矩阵万能遥控', titleEn: 'Ecosystem App Hub', detail: '智能识别当前大屏端运行的应用类型，并动态提供专属的控制与 AI 服务面板。', detailEn: 'Automatically adapts control decks for THLBrowser, THLTV, THLPDF, macOS, and Apple Watch.', iconPath: ICON_PLAY }
    ]
  },
  'thl-shot': {
    name: '糖葫芦截屏',
    nameEn: 'THLShot',
    desc: '专为 macOS 打造的截图标注与长图拼接工具。支持像素放大镜、桌面贴图、滚动长图，以及简体中文、繁体中文和英文的本机 OCR。',
    descEn: 'A native macOS screenshot, annotation, and scrolling capture tool featuring a pixel loupe, pinned floating windows, and on-device OCR for Simplified Chinese, Traditional Chinese, and English.',
    features: [
      { title: '智能截屏与放大镜', titleEn: 'Smart Capture & 4x Loupe', detail: '智能吸附应用窗口，4x 像素放大镜精准拾色，RGB/HEX 一键复制，8 方向手柄与微像素键盘调整。', detailEn: 'Auto-snaps to windows with a 4x pixel loupe, instant RGB/HEX color picking, and 1px keyboard nudging.', iconPath: ICON_UI },
      { title: '桌面贴图与二次切图', titleEn: 'Pinned Windows & Re-Crop', detail: '一键置顶悬浮于桌面，支持双指自由缩放与透明度调节，图钉锁定后支持带贴图再次截图标注。', detailEn: 'Pin screenshots above all windows with zoom and opacity controls, and lock pins for nested re-capture.', iconPath: ICON_MODE },
      { title: '平滑滚动长拼图', titleEn: 'Seamless Scrolling Capture', detail: '滚轮平滑驱动，智能去除重复重叠区域，为长网页、代码与长文档毫秒级生成无缝高清长图。', detailEn: 'Scroll-wheel driven capture automatically stitches long pages, chats, and code with overlap removal.', iconPath: ICON_PLAY },
      { title: '中英文 OCR 与系统翻译', titleEn: 'Offline OCR & System Translation', detail: '使用 Apple Vision 在本机识别简体中文、繁体中文和英文；翻译调用 macOS Translation，缺少语言模型时由系统提示下载。', detailEn: 'Recognizes Simplified Chinese, Traditional Chinese, and English locally via Apple Vision; translation uses macOS Translation.', iconPath: ICON_DB }
    ]
  },
  'thl-ntfs': {
    name: 'THLNTFS',
    nameEn: 'THLNTFS',
    desc: '专为 macOS 15.4 及以上版本打造的原生 NTFS 外置磁盘读写与管理工具。依托 Apple FSKit 与纯 Rust 引擎，全沙盒安全运行，无需关闭 SIP。',
    descEn: 'Native NTFS read/write and disk manager built for macOS 15.4+ using Apple FSKit and a pure Rust engine inside App Sandbox—no SIP disabling required.',
    features: [
      { title: 'Apple FSKit 原生框架', titleEn: 'Native Apple FSKit Module', detail: '以独立用户态扩展模块接管 NTFS 外置卷读写，杜绝传统 KEXT 内核崩溃风险，全面适配 App Sandbox。', detailEn: 'Mounts and writes NTFS volumes via user-space FSKit extensions, eliminating KEXT kernel panics and staying App Sandbox compliant.', iconPath: ICON_MODE },
      { title: '纯 Rust 内存安全引擎', titleEn: 'Memory-Safe Pure Rust Engine', detail: '支持 MFT 主文件表解析、B-Tree 目录索引、动态扩展簇链以及干净同步落盘与脏日志保护降级。', detailEn: 'Handles MFT parsing, B-Tree directories, dynamic cluster allocation, clean sync flushes, and dirty-journal read-only fallback.', iconPath: ICON_DB },
      { title: '真实硬件参数与 I/O 监控', titleEn: 'Real IOKit Hardware Telemetry', detail: '基于 IOKit 与 DiskArbitration 展示真实 MBR/GPT 分区图谱、实时读写速度与物理存储设备参数。', detailEn: 'Reads authentic MBR/GPT partition layouts and live block I/O throughput directly via IOKit and DiskArbitration.', iconPath: ICON_PLAY },
      { title: '沙盒合规的磁盘管理', titleEn: 'Sandboxed Disk Management', detail: '通过系统 NSOpenPanel 目录授权安全修改卷标与 Spotlight 控制文件，一键定位访达、推出或联动系统磁盘工具。', detailEn: 'Uses NSOpenPanel user consent for volume label edits and Spotlight controls, with Finder reveal and Disk Utility integration.', iconPath: ICON_UI }
    ]
  },
  'thl-webplayer': {
    name: '糖葫芦 Reel',
    nameEn: 'THL Reel (THL Web Player)',
    desc: '无需自建后端的跨端私人影视库播放器（v1.0.1），覆盖 Apple TV、iOS / iPadOS、Android Phone / Pad 与 Android TV。整合 SMB/WebDAV/Emby/Jellyfin/网盘挂载、刮削海报墙、IPTV/EPG、实时弹幕与全平台画中画。',
    descEn: 'Local-first private cinema player (v1.0.1) across Apple TV, iOS/iPadOS, Android Phone/Pad, and Android TV. Combines SMB/WebDAV/Emby/Jellyfin/cloud drives, poster walls, IPTV/EPG, live danmaku, and native PiP.',
    features: [
      { title: 'Bonjour 发现与扫码填 SMB', titleEn: 'LAN Discovery & QR SMB Setup', detail: '原生 libsmb2 支持 SMB v2/v3，自动探测局域网共享与 WebDAV 端口；支持同 Wi-Fi 手机扫码网页提交复杂账号密码。', detailEn: 'Native libsmb2 (SMB v2/v3) with Bonjour and port probing; scan a QR code on your phone to submit credentials straight to TV.', iconPath: ICON_WIFI },
      { title: '自研 THLPlayer 硬解内核', titleEn: 'THLPlayer Hardware Engine', detail: 'Apple 端支持 VideoToolbox 硬件加速、HDR10/杜比视界与音频原码直通、边下边播缓冲及直链试播诊断；Android 端兼容 MPV。', detailEn: 'Apple builds use THLPlayer for VideoToolbox decode, HDR10/Dolby Vision and audio passthrough, progressive cache, and diagnostics.', iconPath: ICON_PLAY },
      { title: '多源刮削与开放 JSON 订阅', titleEn: 'Multi-Source Scraping & Open JSON', detail: '支持 TMDB / 豆瓣 / NFO 自动刮削与外部 .js 刮削脚本，以及开放 JSON 订阅源和实时多线路测速优先排序。', detailEn: 'Supports TMDB, Douban, NFO, and external .js scrapers plus open JSON feed subscriptions with live multi-line speed sorting.', iconPath: ICON_DB },
      { title: '全平台画中画与隐私锁', titleEn: 'Native PiP & Privacy Space', detail: '支持 iOS/iPadOS/macOS/Android 原生与自动画中画、本地目录数据源、XML/VTT/ASS/SRT 外置字幕与隐私空间锁。', detailEn: 'Native and auto-PiP, persistent local folder sources, XML/VTT/ASS/SRT subtitles, and a local privacy space lock.', iconPath: ICON_UI }
    ]
  },
  'thl-player': {
    name: 'THLPlayer',
    nameEn: 'THLPlayer Media Engine',
    desc: '基于 FFmpeg 9.0.2 的跨平台工业级音视频播放内核 SDK（v0.0.1），提供 Apple Metal/VideoToolbox 零拷贝渲染、Android MediaCodec 原生库、Flutter 纯控制层插件与 Windows D3D11 桥接。',
    descEn: 'Industrial-grade media playback engine SDK (v0.0.1) based on FFmpeg 9.0.2 with Metal/VideoToolbox zero-copy rendering on Apple, MediaCodec on Android, a pure-Flutter plugin, and Windows D3D11 bridge.',
    features: [
      { title: 'HDR / 杜比视界零拷贝管线', titleEn: 'HDR / Dolby Vision Zero-Copy', detail: 'VideoToolbox 与自定义 Metal 着色器协同，完整支持 HDR10、HLG、HDR10+、Dolby Vision（P5/8.1/8.4/7）与帧级精确跳转。', detailEn: 'Custom Metal shaders pair with VideoToolbox for HDR10, HLG, HDR10+, Dolby Vision (P5/8.1/8.4/7), and frame-accurate seeking.', iconPath: ICON_PLAY },
      { title: '全能 libass 与内嵌字体', titleEn: 'libass & Embedded MKV Fonts', detail: '支持 SRT/WebVTT/ASS/PGS/VobSub/DVB/CEA-608 字幕与 512 路外挂轨，支持 MKV 内嵌字体自动提取并注册 CoreText。', detailEn: 'Renders SRT, WebVTT, ASS, PGS, VobSub, DVB, and CEA-608 captions with MKV embedded font extraction via CoreText.', iconPath: ICON_UI },
      { title: '副音轨同步与低延迟直播', titleEn: 'Dual-URL Audio & Low Latency', detail: '支持独立副音轨双 URL 主从时钟同步挂载、A-B 区间循环、精确 PTS 缩略图及双 200ms 低延迟直播预设。', detailEn: 'Secondary audio URL clock sync, A-B looping, PTS-exact seek thumbnails, and dual-200ms low-latency live presets.', iconPath: ICON_WIFI },
      { title: '原生库与 Flutter 插件并行', titleEn: 'Native SDKs & Flutter Plugin', detail: '提供 CocoaPods、Gradle/AAR/Maven 与 thlplayer_flutter（离屏纹理 + 全平台 PiP），iOS/tvOS 下载增量约 8–11 MB。', detailEn: 'Ships via CocoaPods, Gradle/AAR/Maven, and thlplayer_flutter (Texture + native PiP) with ~8–11 MB iOS/tvOS download delta.', iconPath: ICON_MODE }
    ]
  }
}

const appDescription = computed(() => {
  const meta = APP_META[route.params.appid]
  if (!meta) return pick('探索这枚精心雕琢的优秀工具。', 'Explore this carefully crafted native application.')
  return isEn.value ? meta.descEn : meta.desc
})

const currentFeatures = computed(() => {
  return APP_META[route.params.appid]?.features || []
})

const PLATFORM_MAP = {
  'thl-ntfs': 'macOS 15.4+',
  'thl-shot': 'macOS 15+',
  'thl-markdown': 'macOS / iPadOS · 异构渲染',
  'thl-dance': 'Apple TV · iPhone · Apple Watch',
  'thl-play': 'Apple TV · macOS · iOS (AirPlay)',
  'thl-browser': 'Apple TV (tvOS 16+)',
  'thl-screen': 'Apple TV (tvOS 16+)',
  'thl-tv': 'Apple TV (tvOS 16+)',
  'thl-pdf': 'Apple TV · iOS',
  'thl-watch': 'Apple Watch (watchOS 9+) · iOS 16+ · iPhone Duo',
  'thl-send': 'HarmonyOS NEXT · 鸿蒙原生',
  ...(!isAliyun ? { 'thl-haw': 'iOS / CarPlay · Apple TV · Android / TV · HarmonyOS NEXT · Windows · macOS' } : {}),
  'thl-dytv': 'Apple TV (tvOS 16+)',
  'thl-remote': 'Apple TV · iOS (CoreML/MLX)',
  'thl-webplayer': 'Apple TV · iOS / iPadOS · Android Phone / TV',
  'thl-player': 'iOS 15+ · tvOS 15+ · macOS 12+ · Android · Flutter'
}

const PLATFORM_MAP_EN = {
  'thl-markdown': 'macOS / iPadOS · Heterogeneous Render',
  'thl-send': 'HarmonyOS NEXT · Native'
}

const PUBLIC_TF_MAP = {
  'thl-browser': 'https://testflight.apple.com/join/WpRhUUyp',
  'thl-ntfs': 'https://testflight.apple.com/join/M4m7u1uJ',
  'thl-webplayer': 'https://testflight.apple.com/join/4hp3Nz9Z',
  ...(!isAliyun ? { 'thl-haw': 'https://testflight.apple.com/join/rkvvdp7J' } : {})
}

const currentPublicTfLink = computed(() => {
  return PUBLIC_TF_MAP[route.params.appid] || ''
})

const appPlatformTag = computed(() => {
  const id = route.params.appid
  if (isEn.value && PLATFORM_MAP_EN[id]) {
    return PLATFORM_MAP_EN[id]
  }
  return PLATFORM_MAP[id] || ''
})

const loadApp = (appid) => {
  if (isAliyun && appid === 'thl-haw') {
    error.value = pick(`请求的应用 (${appid}) 不在目录中。`, `Requested app (${appid}) was not found in our catalog.`)
    currentApp.value = null
    return
  }
  const meta = APP_META[appid]
  if (meta) {
    currentApp.value = { app_name: meta.name, app_name_en: meta.nameEn }
    error.value = ''
    const brandName = isAliyun
      ? pick('武汉铭研信息技术有限公司', 'Wuhan Mingyan IT')
      : pick('糖葫芦', 'THL Studio')
    document.title = `${isEn.value ? meta.nameEn : meta.name} | ${brandName}`
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute('content', isEn.value ? meta.descEn : meta.desc)
    }
  } else {
    error.value = pick(`请求的应用 (${appid}) 不在目录中。`, `Requested app (${appid}) was not found in our catalog.`)
    currentApp.value = null
  }
}

watch(isEn, () => {
  if (route.params.appid) {
    loadApp(route.params.appid)
  }
})

let observer = null;

const initObserver = () => {
  if (observer) {
    observer.disconnect();
  }
  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

watch(
  () => route.params.appid,
  async (newAppId) => {
    if (newAppId) {
      loadApp(newAppId)
      await nextTick()
      initObserver()
    }
  }
)

onMounted(async () => {
  window.scrollTo(0, 0)
  loadApp(route.params.appid)
  loading.value = false
  await nextTick()
  initObserver()
})

onUnmounted(() => {
  if (observer) {
    observer.disconnect();
  }
})
</script>

<style scoped>
.app-detail-page {
  width: 100%;
  padding-top: var(--nav-height);
  position: relative;
}

.bg-glow {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at 10% 20%, rgba(249, 115, 22, 0.05) 0%, transparent 45%);
  pointer-events: none;
}

.loader {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(255, 255, 255, 0.1);
  border-top-color: var(--accent-blue);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

.detail-container {
  width: 100%;
  max-width: var(--container-max-width);
  margin: 0 auto;
  padding: 4rem 5%;
}

.app-hero {
  margin-bottom: 5rem;
}

.nav-breadcrumbs {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 2.5rem;
  font-size: 0.9rem;
  color: var(--text-muted);
}

.breadcrumb-item {
  color: var(--text-secondary);
  transition: var(--transition-base);
}

.breadcrumb-item:hover {
  color: white;
}

.breadcrumb-sep {
  opacity: 0.4;
}

.breadcrumb-current {
  color: var(--accent-cyan);
  font-weight: 500;
}

.hero-content {
  max-width: 860px;
}

.app-title-row {
  display: flex;
  align-items: center;
  gap: 1.2rem;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;
}

.hero-content h1 {
  font-size: clamp(2.8rem, 6vw, 4.8rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.04em;
  margin-bottom: 0;
}

.detail-platform-tag {
  font-size: 0.8rem;
  font-weight: 600;
  padding: 0.35rem 0.9rem;
  border-radius: 100px;
  background: rgba(249, 115, 22, 0.12);
  border: 1px solid rgba(249, 115, 22, 0.35);
  color: #ffedd5;
  letter-spacing: 0.03em;
  box-shadow: 0 4px 15px rgba(249, 115, 22, 0.15);
}

.app-description {
  font-size: 1.28rem;
  color: var(--text-secondary);
  line-height: 1.75;
  margin-bottom: 2.5rem;
}

.tf-apply-btn {
  font-size: 0.92rem;
  padding: 0.75rem 1.8rem;
}

/* Info Section */
.info-section {
  margin-bottom: 8rem;
}

.section-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 4rem;
  text-align: center;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.feature-card {
  padding: 3rem;
}

.feature-icon {
  width: 64px;
  height: 64px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 2rem;
  background: var(--accent-gradient);
  color: white;
  box-shadow: 0 10px 20px rgba(249, 115, 22, 0.12);
}

.feature-icon svg {
  width: 32px;
  height: 32px;
}

.feature-card h3 {
  font-size: 1.8rem;
  margin-bottom: 1rem;
}

.feature-card p {
  color: var(--text-secondary);
  line-height: 1.7;
}

.readme-section {
  background: rgba(255, 255, 255, 0.02);
  border-radius: 32px;
  border: 1px solid rgba(255, 255, 255, 0.05);
  padding: 4rem;
}

.action-row {
  display: flex;
  gap: 1.5rem;
  align-items: center;
  margin-top: 2rem;
}

.privacy-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.7rem 1.6rem;
  border-radius: 100px;
  background: rgba(255, 230, 200, 0.03);
  border: 1px solid rgba(255, 230, 200, 0.1);
  color: var(--text-secondary);
  font-weight: 500;
  transition: var(--transition-base);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.privacy-btn:hover {
  color: white;
  border-color: var(--accent-blue);
  background: rgba(249, 115, 22, 0.08);
  box-shadow: 0 0 20px rgba(249, 115, 22, 0.15);
  transform: translateY(-2px);
}

.privacy-btn svg {
  color: var(--accent-blue);
  transition: var(--transition-base);
}

.privacy-btn:hover svg {
  transform: scale(1.1);
}

@media (max-width: 768px) {
  .readme-section {
    padding: 2rem;
  }
}
</style>
