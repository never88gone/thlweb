<template>
  <div class="product-landing reel-layout fade-in-up">
    <!-- Hero Showcase -->
    <section class="hero-showcase blur-backdrop">
      <div class="hero-text center-aligned">
        <div class="tag-new">APPLE TV · IOS · ANDROID / TV · LOCAL-FIRST</div>
        <h1 class="display-title gradient-text-reel">
          {{ pick('开箱即用的跨端私人影视库播放器', 'Local-First Private Cinema Across TV & Mobile') }}
        </h1>
        <p class="hero-subtitle">
          {{ pick(
            '糖葫芦 Reel（开源项目 THL Web Player / Ghosten Player，v1.0.1）无需自建后端。直连 SMB、WebDAV、Emby、Jellyfin、阿里云盘、夸克网盘与本地目录，自动刮削生成海报墙，整合 IPTV 节目单、实时弹幕与全平台画中画。Apple 端搭载自研 THLPlayer 硬件加速内核。',
            'THL Reel (THL Web Player / Ghosten Player, v1.0.1) runs directly on your device with no backend server required. Mount SMB, WebDAV, Emby, Jellyfin, cloud drives, and local folders with automatic poster walls, IPTV/EPG, live danmaku, and native PiP—powered on Apple platforms by THLPlayer.'
          ) }}
        </p>

        <div class="download-options">
          <a href="https://testflight.apple.com/join/4hp3Nz9Z" target="_blank" rel="noopener noreferrer" class="tf-badge">
            <span class="icon"></span> {{ pick('Apple TV TestFlight（糖葫芦Real）', 'Apple TV TestFlight (Real)') }}
          </a>
          <a href="https://github.com/GhostenEditor/Ghosten-Player/releases/latest" target="_blank" rel="noopener noreferrer" class="store-badge bg-black">
            <span class="store-icon">⌥</span>
            <div class="store-text">
              <span class="store-price">Android Phone / Pad / TV (≈15 MB)</span>
              <span class="store-title">{{ pick('GitHub Releases 下载 APK', 'GitHub Releases APK') }}</span>
            </div>
          </a>
          <a href="https://ghosteneditor.github.io/Ghosten-Player" target="_blank" rel="noopener noreferrer" class="store-badge bg-violet">
            <span class="store-icon">▶</span>
            <div class="store-text">
              <span class="store-price">Chrome / Edge Desktop</span>
              <span class="store-title">{{ pick('在线 Web Demo 预览', 'Web Demo Preview') }}</span>
            </div>
          </a>
          <a href="https://t.me/tanghulutvos" target="_blank" rel="noopener noreferrer" class="store-badge bg-telegram">
            <span class="store-icon">✈</span>
            <div class="store-text">
              <span class="store-price">@tanghulutvos</span>
              <span class="store-title">{{ pick('Telegram 交流群', 'Telegram Channel') }}</span>
            </div>
          </a>
        </div>

        <div class="tf-mirror-links">
          <span>{{ pick('更多 Apple TV 分发通道：', 'Additional Apple TV TestFlight links:') }}</span>
          <a href="https://testflight.apple.com/join/8MM9Qjh5" target="_blank" rel="noopener noreferrer">糖葫芦Mi</a>
          <span class="sep">·</span>
          <a href="https://testflight.apple.com/join/8Q5QZA5s" target="_blank" rel="noopener noreferrer">糖葫芦See</a>
          <span class="sep">·</span>
          <a href="https://github.com/GhostenEditor/Ghosten-Player/wiki" target="_blank" rel="noopener noreferrer">{{ pick('使用文档 Wiki', 'Documentation Wiki') }}</a>
        </div>
      </div>

      <div class="hero-center-graphic">
        <div class="device-frame drop-shadow">
          <img
            loading="lazy"
            src="../assets/webplayer/home_welcome.jpg"
            :alt="pick('糖葫芦 Reel Apple TV 首页界面', 'THL Reel Apple TV Home')"
            class="inner-img"
          />
        </div>
      </div>
    </section>

    <!-- Core Feature Masonry -->
    <div class="feature-masonry">
      <!-- Feature 1: LAN SMB & QR Setup -->
      <div class="masonry-item large-card glass-panel">
        <div class="card-text">
          <div class="tag accent-rose">libsmb2 · Bonjour · QR Setup</div>
          <h3>{{ pick('自动发现局域网设备，手机扫码填密码秒连 NAS', 'Auto-Discover LAN Devices & Scan QR to Enter SMB Credentials') }}</h3>
          <p>
            {{ pick(
              '原生集成 libsmb2（SMB v2/v3），自动通过 Bonjour 与并发端口探测扫描局域网内的 NAS、路由器共享与 WebDAV 服务（445 / 5005 / 5006 等）。不用拿电视遥控器逐字输入复杂 IP 和特殊符号密码：打开二维码，同一 Wi-Fi 下手机扫码打开协同网页（如 :53314/?mode=smb），一键提交即可同步至电视端并自动挂载。',
              'Built on native libsmb2 (SMB v2/v3) with Bonjour and concurrent port probing for NAS, router shares, and WebDAV services (445, 5005, 5006). Skip typing complex passwords on a TV remote: scan the QR code from your phone on the same Wi-Fi to submit IP, share path, and credentials directly to the TV.'
            ) }}
          </p>
        </div>
        <div class="media-pair">
          <img loading="lazy" src="../assets/webplayer/lan_smb_discovery.jpg" :alt="pick('局域网设备自动发现界面', 'LAN SMB Discovery')" class="drop-shadow rounded hover-lift" />
          <img loading="lazy" src="../assets/webplayer/qr_companion_setup.jpg" :alt="pick('手机扫码填写 SMB 协同界面', 'QR Companion SMB Setup')" class="drop-shadow rounded hover-lift" />
        </div>
      </div>

      <!-- Feature 2: THLPlayer Kernel & Hardware Decode -->
      <div class="masonry-item large-card glass-panel kernel-card">
        <div class="card-text">
          <div class="tag accent-cyan">THLPlayer Core · VideoToolbox · HDR</div>
          <h3>{{ pick('搭载自研 THLPlayer 播放内核，支持 HDR 与音频原码直通', 'Powered by THLPlayer Core with HDR & Audio Passthrough') }}</h3>
          <p>
            {{ pick(
              'Apple TV、iOS、iPadOS 与 macOS 端集成自研 THLPlayer 音视频内核：支持 VideoToolbox 硬件加速、HDR10 / Dolby Vision 原画直通、AC-3 / E-AC-3 / Atmos 音频原码直通、HTTP 边下边播缓存、自动连播下一集及直链 / SMB URL 试播诊断。Android 端同时集成 MPV 引擎以兼容老旧封装格式。',
              'Apple builds run our in-house THLPlayer media engine with VideoToolbox hardware decoding, HDR10 / Dolby Vision passthrough, AC-3 / E-AC-3 / Atmos bitstream output, HTTP progressive caching, auto-next episode, and direct URL/SMB diagnostics. Android builds pair with MPV for legacy format compatibility.'
            ) }}
          </p>
          <router-link to="/app/thl-player" class="inline-kernel-link">
            {{ pick('深入了解 THLPlayer 音视频播放内核 SDK →', 'Explore THLPlayer Media Engine SDK →') }}
          </router-link>
        </div>
        <div class="media-single">
          <img loading="lazy" src="../assets/webplayer/playback_decoder_settings.jpg" :alt="pick('播放解码与直通设置界面', 'Playback & Decoder Settings')" class="drop-shadow rounded hover-lift" />
        </div>
      </div>

      <!-- Feature 3: Scraping & Sources -->
      <div class="masonry-item standard-card glass-panel">
        <div class="card-text">
          <div class="tag accent-violet">TMDB · Douban · NFO · JS Scrapers</div>
          <h3>{{ pick('多源刮削海报墙与可扩展 JS 刮削器', 'Multi-Source Metadata Scraping & JS Plugins') }}</h3>
          <p>
            {{ pick(
              '支持阿里云盘（清晰度切换）、夸克网盘、WebDAV、Emby、Jellyfin、OpenList 云盘与本地目录挂载，并提供多账号切换。内置 TMDB、豆瓣与本地 NFO 读写刮削，同时支持导入外部 .js 刮削脚本定制匹配规则，自动生成剧集分季海报墙。',
              'Mount Aliyun Drive (with quality switch), Quark Drive, WebDAV, Emby, Jellyfin, OpenList, and local folders across multiple accounts. Built-in TMDB, Douban, and NFO metadata scraping plus external .js scraper scripts organize raw files into seasonal poster walls.'
            ) }}
          </p>
        </div>
        <div class="media-box">
          <img loading="lazy" src="../assets/webplayer/settings_cards.jpg" :alt="pick('系统设置与刮削器管理卡片', 'Settings & JS Scraper Cards')" class="drop-shadow rounded" />
        </div>
      </div>

      <!-- Feature 4: Appearance & Accessibility -->
      <div class="masonry-item standard-card glass-panel">
        <div class="card-text">
          <div class="tag accent-amber">Theme · i18n · UI Scale</div>
          <h3>{{ pick('深浅双色、中英双语与三档排版缩放', 'Themes, Bilingual UI & Display Scaling') }}</h3>
          <p>
            {{ pick(
              '提供「跟随系统 / 曜石深色 / 月光浅色」三种外观、「简体中文 / English」双语切换，以及 0.85x 紧凑、1.0x 标准、1.15x 放大三档界面与字体缩放，兼顾客厅远距观影与近距平板桌面操作。',
              'Choose System, Obsidian Dark, or Moonlight Light themes, switch between Simplified Chinese and English, and scale typography to 0.85x, 1.0x, or 1.15x for comfortable living-room or tablet viewing.'
            ) }}
          </p>
        </div>
        <div class="media-box">
          <img loading="lazy" src="../assets/webplayer/appearance_theme_settings.jpg" :alt="pick('外观主题、语言与界面缩放设置', 'Appearance & Language Settings')" class="drop-shadow rounded" />
        </div>
      </div>

      <!-- Feature 5: Full Matrix Summary -->
      <div class="masonry-item long-card glass-panel">
        <div class="card-content-grid">
          <div class="card-text">
            <div class="tag accent-emerald">Recent 1.0.1 Updates</div>
            <h3>{{ pick('全平台画中画、本地目录、开放订阅源与直播一体', 'PiP, Local Folders, Open JSON Sources & IPTV') }}</h3>
            <p>
              {{ pick(
                '1.0.1 版本持续补齐跨端体验：支持 iOS / iPadOS / macOS / Android 全平台原生画中画（PiP）与自动切后台画中画；新增本地文件目录数据源与安全权限持久化；支持开放 JSON 点播订阅源与多线路实时测速优先排序；同时保留 IPTV 线路切换、自动分组、EPG 节目单、实时弹幕及 XML / VTT / ASS / SRT 外置字幕。',
                'Release 1.0.1 expands cross-platform playback: native and automatic PiP across iOS, iPadOS, macOS, and Android; persistent local-folder data sources; open JSON feed subscriptions with live multi-line speed probing; plus IPTV channel groups, EPG guides, real-time danmaku, and XML/VTT/ASS/SRT subtitles.'
              ) }}
            </p>
            <div class="mini-spec-grid">
              <div class="mini-spec">
                <span class="spec-label">{{ pick('字幕格式', 'Subtitles') }}</span>
                <span class="spec-val">XML · VTT · ASS · SRT</span>
              </div>
              <div class="mini-spec">
                <span class="spec-label">{{ pick('播放增强', 'Playback') }}</span>
                <span class="spec-val">{{ pick('弹幕 · 跳过片头尾 · 投屏', 'Danmaku · Intro Skip · DLNA') }}</span>
              </div>
              <div class="mini-spec">
                <span class="spec-label">{{ pick('数据隐私', 'Privacy') }}</span>
                <span class="spec-val">{{ pick('隐私空间锁 · 本地 Keychain', 'Privacy Lock · Local Keychain') }}</span>
              </div>
              <div class="mini-spec">
                <span class="spec-label">{{ pick('Android 体积', 'Android Size') }}</span>
                <span class="spec-val">≈ 15 MB (Android 6.0+)</span>
              </div>
            </div>
          </div>
          <div class="card-image-side">
            <img loading="lazy" src="../assets/webplayer/sources_clean_hub.jpg" :alt="pick('文件与媒体数据源管理中心', 'Media Sources Hub')" class="drop-shadow rounded" />
          </div>
        </div>
      </div>
    </div>

    <!-- Platform Matrix -->
    <section class="guide-section">
      <div class="section-header center-aligned">
        <h2 class="display-text">{{ pick('全平台适配与安装包选择', 'Platform Matrix & Downloads') }}</h2>
        <p class="section-desc">{{ pick('自 v1.6.0 起 Android 移动端与 TV 端独立打包，请按设备架构选择对应安装包', 'Since v1.6.0, Android Phone/Pad and Android TV ship separate APKs—pick the matching ABI') }}</p>
      </div>

      <div class="table-wrap glass-panel">
        <table class="matrix-table">
          <thead>
            <tr>
              <th>{{ pick('平台 / 架构', 'Platform / ABI') }}</th>
              <th>{{ pick('获取方式', 'Distribution') }}</th>
              <th>{{ pick('说明', 'Notes') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Apple TV (tvOS 16+)</strong></td>
              <td>{{ pick('TestFlight 公测（Real / Mi / See）', 'TestFlight Public Beta (Real / Mi / See)') }}</td>
              <td>{{ pick('SwiftUI 原生，搭载 THLPlayer 内核与手机扫码 SMB 配网', 'Native SwiftUI with THLPlayer core & QR SMB setup') }}</td>
            </tr>
            <tr>
              <td><strong>iOS / iPadOS</strong></td>
              <td>{{ pick('TestFlight（内测持续迭代）', 'TestFlight (Active Beta)') }}</td>
              <td>{{ pick('支持全平台画中画 PiP、本地目录数据源与播放历史持久化', 'Native PiP, local folder sources & history sync') }}</td>
            </tr>
            <tr>
              <td><strong>Android Phone / Pad (arm64-v8a / armeabi-v7a)</strong></td>
              <td><code>app-*-release.apk</code></td>
              <td>{{ pick('多数手机选择 arm64-v8a；老旧或低配设备选 armeabi-v7a', 'arm64-v8a for most phones; armeabi-v7a for older hardware') }}</td>
            </tr>
            <tr>
              <td><strong>Android TV (arm64-v8a / armeabi-v7a)</strong></td>
              <td><code>app-*-tv-release.apk</code></td>
              <td>{{ pick('针对电视遥控器焦点优化，不可与手机端 APK 混装', 'Remote-focus optimized TV build; separate from phone APK') }}</td>
            </tr>
            <tr>
              <td><strong>macOS / Windows</strong></td>
              <td>{{ pick('桌面端开发中', 'Desktop In Development') }}</td>
              <td>{{ pick('已接入 thlplayer_flutter 与画中画基础链路', 'Integrated with thlplayer_flutter & PiP foundations') }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Architecture Link Banner -->
    <section class="engine-bridge glass-panel">
      <div class="bridge-icon">⚙️</div>
      <div class="bridge-body">
        <h3>{{ pick('由自研 THLPlayer 跨平台音视频内核驱动', 'Powered by the THLPlayer Cross-Platform Media Engine') }}</h3>
        <p>
          {{ pick(
            '糖葫芦 Reel 与底层内核 THLPlayer 协同演进。若您是 iOS、tvOS、macOS、Android 或 Flutter 开发者，希望在自己的应用中集成 FFmpeg 9.0.2 + Metal / MediaCodec 硬件加速播放能力，欢迎查看 THLPlayer SDK 专页。',
            'THL Reel evolves alongside our THLPlayer engine. If you build iOS, tvOS, macOS, Android, or Flutter apps and need FFmpeg 9.0.2 + Metal / MediaCodec playback, visit the THLPlayer SDK page.'
          ) }}
        </p>
      </div>
      <router-link to="/app/thl-player" class="btn-bridge">
        {{ pick('查看 THLPlayer 内核 →', 'View THLPlayer SDK →') }}
      </router-link>
    </section>

    <!-- Privacy & Disclaimer -->
    <section class="privacy-banner glass-panel">
      <div class="banner-icon">🛡️</div>
      <div class="banner-text">
        <h3>{{ pick('纯本地运行 · 不托管内容资源', 'Local-First Execution · Zero Hosted Media') }}</h3>
        <p>
          {{ pick(
            '糖葫芦 Reel 不提供、不托管任何音视频内容资源，亦不要求注册公司账号。SMB、WebDAV、Emby、Jellyfin 与网盘凭据仅保存在本机安全存储中，直连您配置的源服务；隐私空间锁可隐藏个人目录。详情请参阅《糖葫芦 Reel 隐私政策》。',
            'THL Reel neither provides nor hosts media content and requires no account registration. Credentials for SMB, WebDAV, Emby, Jellyfin, and cloud drives remain in local device storage and connect straight to your configured servers.'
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
.reel-layout {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1.5rem 5rem;
  color: var(--text-primary);
}

.hero-showcase {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2.8rem;
  margin-bottom: 4.5rem;
}

.center-aligned {
  text-align: center;
  max-width: 900px;
  margin: 0 auto;
}

.tag-new {
  display: inline-block;
  padding: 0.35rem 1rem;
  border-radius: 999px;
  background: rgba(139, 92, 246, 0.14);
  border: 1px solid rgba(139, 92, 246, 0.38);
  color: #ddd6fe;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  margin-bottom: 1.2rem;
}

.display-title {
  font-size: clamp(2rem, 4.4vw, 3.2rem);
  font-weight: 800;
  line-height: 1.18;
  margin-bottom: 1.2rem;
}

.gradient-text-reel {
  background: linear-gradient(120deg, #f8fafc 0%, #c4b5fd 45%, #38bdf8 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-subtitle {
  color: var(--text-secondary);
  font-size: 1.08rem;
  line-height: 1.8;
  margin-bottom: 2rem;
}

.download-options {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.9rem;
  margin-bottom: 1.2rem;
}

.tf-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.85rem 1.45rem;
  border-radius: 14px;
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  color: #ffffff;
  font-weight: 700;
  font-size: 0.95rem;
  text-decoration: none;
  box-shadow: 0 10px 28px rgba(124, 58, 237, 0.32);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.tf-badge:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 34px rgba(124, 58, 237, 0.45);
}

.store-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.65rem 1.2rem;
  border-radius: 14px;
  color: #ffffff;
  text-decoration: none;
  border: 1px solid rgba(255, 255, 255, 0.14);
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.store-badge:hover {
  transform: translateY(-2px);
  border-color: rgba(255, 255, 255, 0.32);
}

.bg-black { background: rgba(15, 23, 42, 0.9); }
.bg-violet { background: rgba(88, 28, 135, 0.65); }
.bg-telegram { background: rgba(14, 116, 144, 0.55); }

.store-icon { font-size: 1.2rem; }
.store-text { display: flex; flex-direction: column; text-align: left; line-height: 1.25; }
.store-price { font-size: 0.7rem; color: rgba(255, 255, 255, 0.72); }
.store-title { font-size: 0.9rem; font-weight: 700; }

.tf-mirror-links {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  font-size: 0.85rem;
  color: var(--text-muted);
}

.tf-mirror-links a {
  color: #a5f3fc;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.hero-center-graphic {
  width: 100%;
  max-width: 1000px;
}

.device-frame {
  border-radius: 22px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: #0a0b12;
}

.inner-img {
  width: 100%;
  display: block;
}

.drop-shadow { box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5); }
.rounded { border-radius: 16px; }
.hover-lift { transition: transform 0.25s ease; }
.hover-lift:hover { transform: translateY(-4px); }

.feature-masonry {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.8rem;
  margin-bottom: 4.5rem;
}

.glass-panel {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  padding: 2.2rem;
}

.large-card,
.long-card {
  grid-column: 1 / -1;
}

.tag {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  margin-bottom: 0.9rem;
}

.accent-rose { background: rgba(244, 63, 94, 0.15); color: #fda4af; }
.accent-cyan { background: rgba(6, 182, 212, 0.15); color: #67e8f9; }
.accent-violet { background: rgba(139, 92, 246, 0.16); color: #c4b5fd; }
.accent-amber { background: rgba(245, 158, 11, 0.15); color: #fde68a; }
.accent-emerald { background: rgba(16, 185, 129, 0.15); color: #6ee7b7; }

.card-text h3 {
  font-size: 1.55rem;
  line-height: 1.3;
  margin-bottom: 0.8rem;
}

.card-text p {
  color: var(--text-secondary);
  line-height: 1.75;
  margin-bottom: 1.4rem;
}

.media-pair {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.2rem;
}

.media-pair img,
.media-single img,
.media-box img,
.card-image-side img {
  width: 100%;
  display: block;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.kernel-card {
  border-color: rgba(34, 211, 238, 0.25);
  background: linear-gradient(135deg, rgba(14, 116, 144, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%);
}

.inline-kernel-link {
  display: inline-flex;
  align-items: center;
  margin-bottom: 1.5rem;
  color: #67e8f9;
  font-weight: 600;
  text-decoration: none;
}

.inline-kernel-link:hover {
  color: #ffffff;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.card-content-grid {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 2rem;
  align-items: center;
}

.mini-spec-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.85rem;
}

.mini-spec {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 12px;
  padding: 0.75rem 0.95rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.spec-label { font-size: 0.72rem; color: var(--text-muted); }
.spec-val { font-size: 0.88rem; font-weight: 600; color: #f8fafc; }

.guide-section {
  margin-bottom: 3rem;
}

.section-header h2 {
  font-size: 2rem;
  margin-bottom: 0.6rem;
}

.section-desc {
  color: var(--text-secondary);
  margin-bottom: 1.8rem;
}

.table-wrap {
  overflow-x: auto;
  padding: 0.5rem 1.2rem;
}

.matrix-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.93rem;
}

.matrix-table th,
.matrix-table td {
  text-align: left;
  padding: 1rem 0.85rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
}

.matrix-table tr:last-child td {
  border-bottom: none;
}

.matrix-table th {
  color: var(--text-muted);
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.matrix-table code {
  background: rgba(139, 92, 246, 0.14);
  color: #ddd6fe;
  padding: 0.15rem 0.45rem;
  border-radius: 6px;
  font-size: 0.84rem;
}

.engine-bridge {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 1.6rem;
  border-color: rgba(6, 182, 212, 0.3);
  background: linear-gradient(135deg, rgba(6, 182, 212, 0.1) 0%, rgba(15, 23, 42, 0.5) 100%);
}

.bridge-icon { font-size: 2.2rem; flex-shrink: 0; }
.bridge-body { flex: 1; }
.bridge-body h3 { font-size: 1.2rem; margin-bottom: 0.35rem; }
.bridge-body p { color: var(--text-secondary); line-height: 1.65; margin: 0; font-size: 0.95rem; }

.btn-bridge {
  flex-shrink: 0;
  padding: 0.75rem 1.35rem;
  border-radius: 12px;
  background: rgba(6, 182, 212, 0.18);
  border: 1px solid rgba(6, 182, 212, 0.45);
  color: #ecfeff;
  font-weight: 700;
  font-size: 0.9rem;
  text-decoration: none;
  transition: all 0.2s ease;
}

.btn-bridge:hover {
  background: rgba(6, 182, 212, 0.32);
  transform: translateY(-2px);
}

.privacy-banner {
  display: flex;
  align-items: flex-start;
  gap: 1.4rem;
}

.banner-icon { font-size: 2rem; flex-shrink: 0; }
.banner-text h3 { font-size: 1.15rem; margin-bottom: 0.4rem; }
.banner-text p { color: var(--text-secondary); line-height: 1.7; margin: 0; font-size: 0.94rem; }

@media (max-width: 900px) {
  .feature-masonry,
  .media-pair,
  .card-content-grid {
    grid-template-columns: 1fr;
  }
  .engine-bridge {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 640px) {
  .reel-layout {
    padding: 1rem 0 3rem;
  }
  .glass-panel {
    padding: 1.4rem;
  }
  .mini-spec-grid {
    grid-template-columns: 1fr;
  }
}
</style>
