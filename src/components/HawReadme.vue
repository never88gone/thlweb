<template>
  <div class="product-landing haw-layout fade-in-up">
    <!-- Hero Showcase -->
    <section class="hero-showcase blur-backdrop">
      <div class="hero-text center-aligned">
        <div class="tag-new">{{ pick('FLUTTER · APPLE TVOS · HARMONYOS NEXT · CARPLAY', 'FLUTTER · APPLE TVOS · HARMONYOS NEXT · CARPLAY') }}</div>
        <h1 class="display-title gradient-text-haw">{{ pick('全平台端侧独立短剧播放器', 'Play Short Dramas on Every Screen, Locally') }}</h1>
        <p class="hero-subtitle">
          {{ pick(
            '糖葫芦Haw (THLRedLook) 覆盖手机、平板、Windows / macOS 桌面、Apple tvOS / Android TV 客厅电视、Apple CarPlay 车载屏与 HarmonyOS NEXT。无需注册登录，请求与解析由端侧 JS 引擎完成，音视频硬件解码留在本机。',
            'THLRedLook runs across phones, tablets, Windows / macOS desktops, Apple tvOS / Android TV, Apple CarPlay, and HarmonyOS NEXT. No account required—requests, parsing, and hardware decoding all stay on your device.'
          ) }}
        </p>
        <div class="download-options">
          <a href="https://testflight.apple.com/join/rkvvdp7J" target="_blank" rel="noopener noreferrer" class="tf-badge">
            <span class="icon"></span> {{ pick('加入 TestFlight 公测 (iOS / iPadOS / tvOS)', 'Join TestFlight Beta (iOS / iPadOS / tvOS)') }}
          </a>
          <a href="https://github.com/never88gone/THLRedGuo/releases" target="_blank" rel="noopener noreferrer" class="store-badge bg-black">
            <span class="store-icon">⌥</span>
            <div class="store-text">
              <span class="store-price">Android / Windows / macOS / HarmonyOS</span>
              <span class="store-title">{{ pick('GitHub Releases 下载', 'GitHub Releases') }}</span>
            </div>
          </a>
          <a href="https://t.me/tanghulutvos" target="_blank" rel="noopener noreferrer" class="store-badge bg-telegram">
            <span class="store-icon">✈</span>
            <div class="store-text">
              <span class="store-price">@tanghulutvos</span>
              <span class="store-title">{{ pick('Telegram 交流群', 'Telegram Group') }}</span>
            </div>
          </a>
        </div>
        <p class="source-note">
          {{ pick(
            '提示：GitHub Releases 与 TestFlight 安装包内置数据源，安装即用；开源仓库源码不再托管 JS 数据源源文件，自行编译调试请自备脚本。',
            'Note: GitHub Releases and TestFlight builds include ready-to-use built-in sources. Source code in the repository does not host JS source files—bring your own scripts when compiling from source.'
          ) }}
        </p>
      </div>
      <div class="hero-center-graphic">
        <div class="device-frame drop-shadow">
          <img loading="lazy" src="../assets/haw/desktop_overview.jpg" :alt="pick('糖葫芦Haw 桌面端宽屏分栏界面', 'THLRedLook Desktop Overview')" class="inner-img" />
        </div>
      </div>
    </section>

    <!-- Multi-Platform Feature Masonry -->
    <div class="feature-masonry">
      <!-- Desktop -->
      <div class="masonry-item large-card glass-panel">
        <div class="card-text">
          <div class="tag accent-red">Windows / macOS</div>
          <h3>{{ pick('桌面宽屏分栏与 Windows 纯绿色便携存储', 'Desktop Split-View & Portable Windows Storage') }}</h3>
          <p>
            {{ pick(
              '采用自适应分栏视窗与 libmpv 硬件解码，配备无边框标题栏、可缩放迷你画中画与 HEVC 防绿边优化。Windows 便携版默认将设置、凭证、数据源、缓存与下载保存在程序同级 THLData/ 目录中，不写入注册表或系统用户目录；目录位于程序目录下时记录为相对路径，拷进 U 盘即可在多台电脑间接着看。',
              'Combines a wide split-pane layout with libmpv hardware decoding, a frameless title bar, resizable mini-PiP, and HEVC green-edge fixes. On Windows, settings, cache, sources, and downloads stay inside the adjacent THLData/ folder using relative paths—copy it onto a USB drive and resume on another PC.'
            ) }}
          </p>
        </div>
        <div class="media-stack">
          <img loading="lazy" src="../assets/haw/desktop_player.jpg" :alt="pick('糖葫芦Haw 桌面端播放与选集', 'THLRedLook Desktop Player')" class="drop-shadow rounded hover-lift" />
        </div>
      </div>

      <!-- CarPlay -->
      <div class="masonry-item standard-card glass-panel">
        <div class="card-text">
          <div class="tag accent-amber">Apple CarPlay</div>
          <h3>{{ pick('车载大屏听剧与原生播控', 'CarPlay Audio Drama & Native Controls') }}</h3>
          <p>
            {{ pick(
              '通过多列海报卡片浏览「继续观看」「推荐」「片库（离线下载与收藏）」，支持分类筛选、区间选集与搜索。接入原生音频播控页（CPNowPlayingTemplate），支持 0.75x ~ 2.0x 倍速、快进/快退 10 秒、方向盘按键切集与手机进度双向同步。',
              'Browse Continue Watching, Picks, and your offline/favorite Library via multi-column poster grids with category filters and range episode selection. Integrated with CPNowPlayingTemplate for 0.75x–2.0x speed, 10s skip, steering-wheel controls, and synced progress.'
            ) }}
          </p>
        </div>
        <div class="media-pair">
          <img loading="lazy" src="../assets/haw/carplay_continue.jpg" :alt="pick('CarPlay 继续观看卡片', 'CarPlay Continue Watching')" class="drop-shadow rounded" />
          <img loading="lazy" src="../assets/haw/carplay_player.jpg" :alt="pick('CarPlay 车载播控页', 'CarPlay Now Playing')" class="drop-shadow rounded" />
        </div>
      </div>

      <!-- tvOS -->
      <div class="masonry-item standard-card glass-panel">
        <div class="card-text">
          <div class="tag accent-orange">Apple tvOS Native</div>
          <h3>{{ pick('原生 SwiftUI 大屏与冷启动直达主页', 'Native SwiftUI Big Screen & Instant Launch') }}</h3>
          <p>
            {{ pick(
              '独立原生 Xcode 工程（tvos/），取消阻塞开屏动画实现冷启动直达主页。深度适配 Siri Remote 焦点引擎与 AVKit 硬件渲染，支持播放器顶部时钟、Top Shelf 桌面货架、实时弹幕与 17 套主题图标切换。',
              'Standalone SwiftUI Xcode project (tvos/) with instant launch straight to home. Built for Siri Remote focus navigation and AVKit hardware rendering, featuring a player top clock, Top Shelf showcase, live danmaku, and 17 switchable app icons.'
            ) }}
          </p>
        </div>
        <div class="media-pair">
          <img loading="lazy" src="../assets/haw/tvos_home.jpg" :alt="pick('Apple tvOS 首页瀑布流', 'tvOS Home Grid')" class="drop-shadow rounded" />
          <img loading="lazy" src="../assets/haw/tvos_player.jpg" :alt="pick('Apple tvOS 全屏播放', 'tvOS Player')" class="drop-shadow rounded" />
        </div>
      </div>

      <!-- Mobile -->
      <div class="masonry-item long-card glass-panel">
        <div class="card-content-flex">
          <div class="card-text">
            <div class="tag accent-cyan">iOS / iPadOS / Android</div>
            <h3>{{ pick('顺滑滑屏切集、离线下载与隐私空间', 'Smooth Swipe Switching, Batch Downloads & Privacy Vault') }}</h3>
            <p>
              {{ pick(
                '移动端支持竖屏上下滑屏换集、长按 3 倍速快进，横屏手势调节音量、亮度与进度，以及系统级画中画（PiP）浮窗。内置双播放器连播预加载、多季短剧聚合、按范围批量选集下载（超 500 集自动分批提示），以及九宫格手势锁屏、后台防窥虚化与独立私密短剧库。',
                'Swipe vertically to switch episodes, hold for 3x speed, adjust volume/brightness/seek in landscape, and use native PiP. Includes dual-player preloading, multi-season grouping, range-based batch downloads (with 500-episode batch guidance), a pattern lock, background blur privacy shield, and a private vault.'
              ) }}
            </p>
          </div>
          <div class="mobile-strip">
            <img loading="lazy" src="../assets/haw/mobile_home.jpg" :alt="pick('移动端首页发现', 'Mobile Home')" class="drop-shadow rounded" />
            <img loading="lazy" src="../assets/haw/mobile_detail.jpg" :alt="pick('移动端剧集详情', 'Mobile Detail')" class="drop-shadow rounded" />
            <img loading="lazy" src="../assets/haw/mobile_player_portrait.jpg" :alt="pick('移动端竖屏播放', 'Mobile Portrait Player')" class="drop-shadow rounded" />
          </div>
        </div>
      </div>

      <!-- HarmonyOS NEXT -->
      <div class="masonry-item long-card glass-panel">
        <div class="card-content-flex reversed">
          <div class="card-text">
            <div class="tag accent-emerald">HarmonyOS NEXT Native</div>
            <h3>{{ pick('纯 ArkTS 原生架构与硬件级流式解密', 'Pure ArkTS Architecture & Hardware Streaming Decryption') }}</h3>
            <p>
              {{ pick(
                '独立鸿蒙原生工程（harmonyos/），采用纯 ArkTS + ArkUI 构建，集成 OpenSSL CENC 流式解密与 AVPlayer 硬件解码，实现加密短剧边下边解与流畅分页浏览，输出签名 HAP 安装包。',
                'Standalone HarmonyOS NEXT project (harmonyos/) written in pure ArkTS + ArkUI, integrating OpenSSL CENC streaming decryption with AVPlayer hardware decoding for smooth playback and infinite pagination.'
              ) }}
            </p>
          </div>
          <div class="media-pair harmony-pair">
            <img loading="lazy" src="../assets/haw/harmonyos_home.jpg" :alt="pick('鸿蒙端首页与分页', 'HarmonyOS Home')" class="drop-shadow rounded" />
            <img loading="lazy" src="../assets/haw/harmonyos_player.jpg" :alt="pick('鸿蒙端播放器', 'HarmonyOS Player')" class="drop-shadow rounded" />
          </div>
        </div>
      </div>
    </div>

    <!-- Setup Guide & FAQ -->
    <section class="guide-section">
      <div class="section-header center-aligned">
        <h2 class="display-text">{{ pick('快速了解与常见问题', 'Quick Answers & FAQ') }}</h2>
        <p class="section-desc">{{ pick('安装渠道、数据源说明与本地数据存储机制', 'Install channels, source handling, and local storage details') }}</p>
      </div>

      <div class="guide-grid">
        <div class="guide-card">
          <span class="step-num">01</span>
          <h4>{{ pick('需要注册账号或中转服务器吗？', 'Account or Relay Server Required?') }}</h4>
          <p>{{ pick('不需要。打开即可浏览与播放，网络请求、规则解析与解密均在设备本地完成，追剧收藏与观看记录默认保存在本机（iOS / tvOS 支持 iCloud 进度同步）。', 'No. Open and start watching immediately—requests, parsing, and decryption run on-device. Watchlists and history stay local, with optional iCloud progress sync on iOS and tvOS.') }}</p>
        </div>
        <div class="guide-card">
          <span class="step-num">02</span>
          <h4>{{ pick('Release 安装包与自行编译有何区别？', 'Prebuilt Releases vs. Compiling from Source') }}</h4>
          <p>{{ pick('GitHub Releases 和 TestFlight 安装包已内置数据源，安装即用。开源仓库源码不托管 JS 数据源源文件，自行编译调试需要自行准备符合规范的数据源脚本。', 'GitHub Releases and TestFlight builds include built-in sources for immediate use. The open-source repository omits JS source files; bring your own compatible scripts if compiling manually.') }}</p>
        </div>
        <div class="guide-card">
          <span class="step-num">03</span>
          <h4>{{ pick('Windows 版会写入 C 盘系统目录吗？', 'Does Windows Write to System Folders?') }}</h4>
          <p>{{ pick('默认不会。所有配置、缓存、数据源与下载文件都保存在程序同级的 THLData/ 目录中。你也可以在「设置 → 存储管理」中切换到自定义目录。', 'Not by default. Configs, caches, sources, and downloads stay inside the adjacent THLData/ folder. You can also move storage to a custom directory under Settings → Storage.') }}</p>
        </div>
      </div>
    </section>

    <!-- Disclaimer & Privacy Banner -->
    <section class="privacy-banner glass-panel">
      <div class="banner-icon">🛡️</div>
      <div class="banner-text">
        <h3>{{ pick('技术交流声明与端侧隐私边界', 'Technical Disclaimer & Local-First Privacy') }}</h3>
        <p>
          {{ pick(
            '糖葫芦Haw 仅供编程技术交流与跨平台/原生客户端架构研究（Flutter / Apple tvOS / HarmonyOS NEXT），严禁用于商业牟利或侵权用途。本软件为纯本地端侧播放工具，不存储、不分发任何音视频资源，不接入第三方广告追踪 SDK。',
            'THLRedLook is provided strictly for software engineering study across Flutter, Apple tvOS, and HarmonyOS NEXT, and must not be used commercially or for copyright infringement. It is a local-only player that neither hosts nor distributes media files and contains zero third-party ad SDKs.'
          ) }}
        </p>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useI18n } from '../i18n';
const { pick } = useI18n();
</script>

<style scoped>
.haw-layout {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1.5rem 5rem;
  color: var(--text-primary);
}

.hero-showcase {
  text-align: center;
  padding: 3rem 1rem 4rem;
}

.tag-new {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #fca5a5;
  background: rgba(239, 68, 68, 0.14);
  border: 1px solid rgba(248, 113, 113, 0.34);
  padding: 0.45rem 1.1rem;
  border-radius: 999px;
  margin-bottom: 1.5rem;
}

.display-title {
  font-size: clamp(2.1rem, 4.5vw, 3.4rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  margin-bottom: 1.2rem;
  line-height: 1.15;
}

.gradient-text-haw {
  background: linear-gradient(135deg, #fff1f2 0%, #fb7185 45%, #f97316 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-subtitle {
  font-size: 1.08rem;
  line-height: 1.75;
  color: var(--text-secondary);
  max-width: 820px;
  margin: 0 auto 2.2rem;
}

.download-options {
  display: flex;
  gap: 1rem;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 1.4rem;
}

.tf-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.85rem 1.7rem;
  border-radius: 14px;
  background: linear-gradient(135deg, rgba(220, 38, 38, 0.35), rgba(249, 115, 22, 0.3));
  border: 1px solid rgba(248, 113, 113, 0.5);
  color: #fff1f2;
  text-decoration: none;
  font-weight: 600;
  transition: var(--transition-base);
}

.tf-badge:hover {
  transform: translateY(-2px);
  background: linear-gradient(135deg, rgba(220, 38, 38, 0.5), rgba(249, 115, 22, 0.45));
  box-shadow: 0 10px 30px rgba(239, 68, 68, 0.28);
}

.store-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.6rem 1.4rem;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  background: rgba(0, 0, 0, 0.55);
  color: white;
  text-decoration: none;
  transition: var(--transition-base);
}

.store-badge.bg-telegram {
  background: rgba(38, 165, 228, 0.16);
  border-color: rgba(38, 165, 228, 0.38);
}

.store-badge:hover {
  transform: translateY(-2px);
  border-color: rgba(251, 146, 60, 0.55);
}

.store-icon {
  font-size: 1.35rem;
}

.store-text {
  display: flex;
  flex-direction: column;
  text-align: left;
}

.store-price {
  font-size: 0.65rem;
  color: var(--text-muted);
}

.store-title {
  font-size: 0.96rem;
  font-weight: 700;
}

.source-note {
  font-size: 0.88rem;
  color: var(--text-muted);
  max-width: 720px;
  margin: 0 auto 2.8rem;
  line-height: 1.65;
}

.hero-center-graphic {
  width: 100%;
  max-width: 1060px;
  margin: 0 auto;
}

.device-frame {
  background: rgba(24, 15, 16, 0.75);
  border-radius: 20px;
  border: 1px solid rgba(248, 113, 113, 0.24);
  padding: 12px;
  overflow: hidden;
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.55);
}

.inner-img {
  width: 100%;
  height: auto;
  border-radius: 12px;
  display: block;
}

.feature-masonry {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2.2rem;
  margin-bottom: 4.5rem;
}

.glass-panel {
  background: rgba(26, 18, 18, 0.66);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 28px;
  overflow: hidden;
  transition: var(--transition-base);
}

.glass-panel:hover {
  border-color: rgba(248, 113, 113, 0.34);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.42);
}

.large-card {
  grid-column: span 2;
  display: flex;
  flex-direction: column;
  padding: 3rem;
}

.large-card .card-text {
  max-width: 820px;
  margin-bottom: 2rem;
}

.standard-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 2.4rem;
}

.long-card {
  grid-column: span 2;
  padding: 3rem;
}

.card-content-flex {
  display: flex;
  align-items: center;
  gap: 2.5rem;
}

.card-content-flex.reversed {
  flex-direction: row-reverse;
}

.card-content-flex .card-text {
  flex: 1;
}

.card-text .tag {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 700;
  padding: 0.32rem 0.85rem;
  border-radius: 999px;
  margin-bottom: 1rem;
}

.accent-red { background: rgba(239, 68, 68, 0.18); color: #fca5a5; }
.accent-amber { background: rgba(245, 158, 11, 0.16); color: #fcd34d; }
.accent-orange { background: rgba(249, 115, 22, 0.18); color: #fdba74; }
.accent-cyan { background: rgba(6, 182, 212, 0.16); color: #22d3ee; }
.accent-emerald { background: rgba(16, 185, 129, 0.16); color: #34d399; }

.card-text h3 {
  font-size: 1.55rem;
  font-weight: 700;
  margin-bottom: 0.85rem;
}

.card-text p {
  color: var(--text-secondary);
  line-height: 1.72;
  margin-bottom: 1.3rem;
}

.media-stack img {
  width: 100%;
  height: auto;
  border-radius: 14px;
  display: block;
}

.media-pair {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.9rem;
  align-items: start;
}

.media-pair img {
  width: 100%;
  height: auto;
  border-radius: 12px;
  display: block;
}

.harmony-pair {
  flex: 1.05;
}

.mobile-strip {
  flex: 1.15;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.85rem;
}

.mobile-strip img {
  width: 100%;
  height: auto;
  border-radius: 14px;
  display: block;
}

.rounded {
  border-radius: 14px;
}

.drop-shadow {
  box-shadow: 0 20px 44px rgba(0, 0, 0, 0.45);
}

.hover-lift {
  transition: transform 0.3s ease;
}

.hover-lift:hover {
  transform: translateY(-4px);
}

.guide-section {
  margin-bottom: 4.5rem;
}

.section-header.center-aligned {
  text-align: center;
  margin-bottom: 2.5rem;
}

.section-desc {
  color: var(--text-secondary);
  font-size: 1.05rem;
}

.guide-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.8rem;
}

.guide-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 18px;
  padding: 1.8rem;
}

.step-num {
  display: inline-block;
  font-weight: 800;
  font-size: 0.9rem;
  color: #fca5a5;
  background: rgba(239, 68, 68, 0.16);
  padding: 0.25rem 0.65rem;
  border-radius: 8px;
  margin-bottom: 0.9rem;
}

.guide-card h4 {
  font-size: 1.15rem;
  margin-bottom: 0.55rem;
}

.guide-card p {
  font-size: 0.94rem;
  color: var(--text-secondary);
  line-height: 1.65;
}

.privacy-banner {
  display: flex;
  align-items: center;
  gap: 2.2rem;
  padding: 2.8rem;
  border-color: rgba(248, 113, 113, 0.28);
}

.banner-icon {
  font-size: 3.2rem;
  flex-shrink: 0;
}

.banner-text h3 {
  font-size: 1.45rem;
  font-weight: 700;
  margin-bottom: 0.55rem;
}

.banner-text p {
  color: var(--text-secondary);
  line-height: 1.68;
}

@media (max-width: 960px) {
  .feature-masonry {
    grid-template-columns: 1fr;
  }
  .large-card,
  .long-card {
    grid-column: span 1;
    padding: 2rem;
  }
  .card-content-flex,
  .card-content-flex.reversed {
    flex-direction: column;
  }
  .guide-grid {
    grid-template-columns: 1fr;
  }
  .privacy-banner {
    flex-direction: column;
    text-align: center;
  }
}

@media (max-width: 640px) {
  .media-pair {
    grid-template-columns: 1fr;
  }
  .mobile-strip {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
