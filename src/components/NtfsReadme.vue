<template>
  <div class="product-landing ntfs-layout fade-in-up">
    <!-- Hero Showcase -->
    <section class="hero-showcase blur-backdrop">
      <div class="hero-text center-aligned">
        <div class="tag-new">APPLE FSKIT · PURE RUST · APP SANDBOX</div>
        <h1 class="display-title gradient-text-ntfs">{{ pick('免闭 SIP · 纯沙盒原生读写 NTFS', 'No SIP Disable · Native Sandboxed NTFS') }}</h1>
        <p class="hero-subtitle">
          {{ pick(
            'THLNTFS 专为 macOS 15.4 及以上版本打造。依托 Apple 原生用户态文件系统框架（FSKit）与纯 Rust 读写引擎构建，全面运行于 App Sandbox 沙箱内，无需关闭系统完整性保护（SIP）或安装传统内核扩展（KEXT），即插即用稳定读写 Windows NTFS 外置磁盘。',
            'Built specifically for macOS 15.4+. Powered by Apple’s native user-space FSKit framework and a pure Rust read/write engine running 100% inside the App Sandbox—no SIP disabling or legacy KEXT drivers required.'
          ) }}
        </p>
        <div class="download-options">
          <a href="https://testflight.apple.com/join/M4m7u1uJ" target="_blank" rel="noopener noreferrer" class="tf-badge">
            <span class="icon"></span> {{ pick('加入 TestFlight 公测体验', 'Join TestFlight Public Beta') }}
          </a>
          <a href="https://github.com/never88gone/thlntfs" target="_blank" rel="noopener noreferrer" class="store-badge bg-black">
            <span class="store-icon">⌥</span>
            <div class="store-text">
              <span class="store-price">Open Source & Docs</span>
              <span class="store-title">GitHub Repository</span>
            </div>
          </a>
        </div>
      </div>
      <div class="hero-center-graphic">
        <div class="device-frame drop-shadow">
          <img loading="lazy" src="../assets/ntfs/01-main.png" :alt="pick('THLNTFS 主管理控制台真实界面', 'THLNTFS Main Console')" class="inner-img" />
        </div>
      </div>
    </section>

    <!-- Core Features Grid -->
    <div class="feature-masonry">
      <!-- Feature 1 -->
      <div class="masonry-item large-card glass-panel">
        <div class="card-text">
          <div class="tag accent-blue">FSKit + rust-fs-ntfs</div>
          <h3>{{ pick('Apple 原生 FSKit 扩展与纯 Rust 用户态引擎', 'Native Apple FSKit & Pure Rust Engine') }}</h3>
          <p>
            {{ pick(
              '基于 macOS 原生 FSKit FSModule 用户态框架，彻底告别内核恐慌（Kernel Panic）与关闭 SIP 的安全隐患。底层驱动由纯 Rust 编写（MFT 解析、B-Tree 目录索引、动态簇链扩展与脏位检测），支持大文件高并发稳定读写与即时落盘校验。',
              'Runs as a user-space FSKit FSModule extension, eliminating Kernel Panics and SIP risks. Its pure Rust core handles MFT parsing, B-Tree indexes, dynamic cluster allocation, and dirty-volume safety checks.'
            ) }}
          </p>
        </div>
        <div class="media-stack">
          <img loading="lazy" src="../assets/ntfs/03-engine.png" :alt="pick('FSKit 与纯 Rust 引擎策略', 'FSKit & Pure Rust Engine Strategy')" class="drop-shadow rounded hover-lift" />
        </div>
      </div>

      <!-- Feature 2 -->
      <div class="masonry-item standard-card glass-panel">
        <div class="card-text">
          <div class="tag accent-cyan">Menu Bar Assistant</div>
          <h3>{{ pick('轻量级菜单栏常驻助手', 'Lightweight Menu Bar Companion') }}</h3>
          <p>
            {{ pick(
              '随手掌控 FSKit 扩展启用状态与已挂载的 NTFS 移动硬盘、U 盘。无需打开主窗口，即可一键在访达中定位展示，或执行沙盒安全卸载推出。',
              'Check FSKit extension status and mounted NTFS drives from your menu bar. Reveal in Finder or safely eject without opening the main window.'
            ) }}
          </p>
        </div>
        <div class="media-box">
          <img loading="lazy" src="../assets/ntfs/02-popover.png" :alt="pick('菜单栏助手界面', 'Menu Bar Popover')" class="drop-shadow rounded" />
        </div>
      </div>

      <!-- Feature 3 -->
      <div class="masonry-item standard-card glass-panel">
        <div class="card-text">
          <div class="tag accent-emerald">Real Hardware Telemetry</div>
          <h3>{{ pick('真实物理分区拓扑与 IOKit 速率', 'Real Partition Map & IOKit Throughput') }}</h3>
          <p>
            {{ pick(
              '通过 IOKit 与 DiskArbitration 直接读取物理设备 MBR/GPT 分片布局、真实剩余空间及 IOBlockStorageDriver 硬件吞吐字节数，空闲与传输一目了然，绝无模拟虚假数据。',
              'Reads authentic MBR/GPT layouts, capacity, and live IOBlockStorageDriver throughput directly via IOKit and DiskArbitration—zero mocked metrics.'
            ) }}
          </p>
        </div>
        <div class="media-box">
          <img loading="lazy" src="../assets/ntfs/04-general.png" :alt="pick('系统集成与通用设置', 'System Integration & Settings')" class="drop-shadow rounded" />
        </div>
      </div>

      <!-- Feature 4 -->
      <div class="masonry-item long-card glass-panel">
        <div class="card-content-flex">
          <div class="card-text">
            <div class="tag accent-violet">App Sandbox Compliant</div>
            <h3>{{ pick('沙盒合规的磁盘管理与透明开源', 'Sandboxed Disk Tools & Open Transparency') }}</h3>
            <p>
              {{ pick(
                '严格遵循 Mac App Store 沙盒规范：卷标在线重命名与 Spotlight 索引控制（.metadata_never_index）均通过 macOS 标准 NSOpenPanel 目录授权后执行；底层急救修复与格式化直接联动系统原生「磁盘工具」；所有底层开源组件（Apache-2.0 / MIT）在“诊断与关于”页完整公开。',
                'Strictly Mac App Store sandbox compliant: volume renaming and Spotlight controls (.metadata_never_index) use NSOpenPanel consent, while Disk Utility handles format and repair. Full Apache-2.0 / MIT attributions are listed in About.'
              ) }}
            </p>
          </div>
          <div class="card-image-side">
            <img loading="lazy" src="../assets/ntfs/05-about.png" :alt="pick('沙盒自检与开源致谢', 'Sandbox Diagnostics & Licenses')" class="drop-shadow rounded" />
          </div>
        </div>
      </div>
    </div>

    <!-- Setup Guide & FAQ -->
    <section class="guide-section">
      <div class="section-header center-aligned">
        <h2 class="display-text">{{ pick('快速启用与常见问题', 'Quick Setup & FAQ') }}</h2>
        <p class="section-desc">{{ pick('三步启用 macOS 系统级 FSKit 读写支持', 'Enable native macOS FSKit NTFS read/write in 3 steps') }}</p>
      </div>

      <div class="guide-grid">
        <div class="guide-card">
          <span class="step-num">01</span>
          <h4>{{ pick('启用系统文件系统扩展', 'Enable File System Extension') }}</h4>
          <p>{{ pick('首次打开 THLNTFS 后，前往「系统设置 → 通用 → 登录项与扩展 → 文件系统扩展」中开启 THLNTFS。', 'After opening THLNTFS, go to System Settings → General → Login Items & Extensions → File System Extensions and enable THLNTFS.') }}</p>
        </div>
        <div class="guide-card">
          <span class="step-num">02</span>
          <h4>{{ pick('接入并管理 NTFS 外置盘', 'Connect Your NTFS Drive') }}</h4>
          <p>{{ pick('接入 NTFS 移动硬盘或 U 盘即可由系统原生接管为可读写状态（若此前已以只读挂载，请推出并重插一次）。', 'Plug in your NTFS SSD or flash drive to mount natively in read/write mode (eject and replug if previously mounted read-only).') }}</p>
        </div>
        <div class="guide-card">
          <span class="step-num">03</span>
          <h4>{{ pick('为何磁盘工具有时显示 ExFAT？', 'Why Does Disk Utility Show ExFAT?') }}</h4>
          <p>{{ pick('MBR 分区表下 NTFS 与 exFAT 共用 0x07（Windows_NTFS）分区类型，系统磁盘工具因未在受保护系统目录找到内置包而回退显示，盘体底层实际仍为标准 NTFS。', 'Under MBR, NTFS and exFAT share partition type 0x07 (Windows_NTFS), causing Disk Utility to fall back visually while the volume stays standard NTFS underneath.') }}</p>
        </div>
      </div>
    </section>

    <!-- Privacy Section Banner -->
    <section class="privacy-banner glass-panel">
      <div class="banner-icon">🛡️</div>
      <div class="banner-text">
        <h3>{{ pick('零联网统计 · 纯本地沙盒闭环', 'Zero Telemetry · Pure Local Sandbox') }}</h3>
        <p>
          {{ pick(
            'THLNTFS 无需注册登录，不含广告与任何第三方数据追踪 SDK；仅当您主动重命名卷标或修改 Spotlight 配置时，才通过系统标准文件夹面板请求对应磁盘目录授权。详细条款请参阅《THLNTFS 隐私政策》。',
            'THLNTFS requires no sign-in and includes zero ad or tracking SDKs. Folder access via NSOpenPanel is requested solely when you choose to rename a drive or toggle Spotlight indexing.'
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
.ntfs-layout {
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
  color: #38bdf8;
  background: rgba(56, 189, 248, 0.12);
  border: 1px solid rgba(56, 189, 248, 0.28);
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

.gradient-text-ntfs {
  background: linear-gradient(135deg, #ffffff 0%, #7dd3fc 50%, #3b82f6 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-subtitle {
  font-size: 1.1rem;
  line-height: 1.7;
  color: var(--text-secondary);
  max-width: 780px;
  margin: 0 auto 2.2rem;
}

.download-options {
  display: flex;
  gap: 1.2rem;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  margin-bottom: 3rem;
}

.tf-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.85rem 1.8rem;
  border-radius: 14px;
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.25), rgba(56, 189, 248, 0.25));
  border: 1px solid rgba(56, 189, 248, 0.45);
  color: #e0f2fe;
  text-decoration: none;
  font-weight: 600;
  transition: var(--transition-base);
}

.tf-badge:hover {
  transform: translateY(-2px);
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.4), rgba(56, 189, 248, 0.4));
  box-shadow: 0 10px 30px rgba(56, 189, 248, 0.25);
}

.store-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.6rem 1.6rem;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  background: rgba(0, 0, 0, 0.55);
  color: white;
  text-decoration: none;
  transition: var(--transition-base);
}

.store-badge:hover {
  transform: translateY(-2px);
  border-color: rgba(56, 189, 248, 0.5);
}

.store-icon {
  font-size: 1.4rem;
}

.store-text {
  display: flex;
  flex-direction: column;
  text-align: left;
}

.store-price {
  font-size: 0.65rem;
  color: var(--text-muted);
  text-transform: uppercase;
}

.store-title {
  font-size: 0.98rem;
  font-weight: 700;
}

.hero-center-graphic {
  width: 100%;
  max-width: 1040px;
  margin: 0 auto;
}

.device-frame {
  background: rgba(15, 23, 42, 0.72);
  border-radius: 20px;
  border: 1px solid rgba(56, 189, 248, 0.22);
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
  background: rgba(22, 27, 34, 0.65);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 28px;
  overflow: hidden;
  transition: var(--transition-base);
}

.glass-panel:hover {
  border-color: rgba(56, 189, 248, 0.3);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
}

.large-card {
  grid-column: span 2;
  display: flex;
  flex-direction: column;
  padding: 3rem;
}

.large-card .card-text {
  max-width: 800px;
  margin-bottom: 2rem;
}

.standard-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 2.5rem;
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

.card-content-flex .card-text {
  flex: 1;
}

.card-image-side {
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

.accent-blue { background: rgba(59, 130, 246, 0.16); color: #60a5fa; }
.accent-cyan { background: rgba(6, 182, 212, 0.16); color: #22d3ee; }
.accent-emerald { background: rgba(16, 185, 129, 0.16); color: #34d399; }
.accent-violet { background: rgba(139, 92, 246, 0.16); color: #a78bfa; }

.card-text h3 {
  font-size: 1.55rem;
  font-weight: 700;
  margin-bottom: 0.8rem;
}

.card-text p {
  color: var(--text-secondary);
  line-height: 1.65;
  margin-bottom: 1.4rem;
}

.media-stack img,
.media-box img,
.card-image-side img {
  width: 100%;
  height: auto;
  border-radius: 14px;
  display: block;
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
  color: #38bdf8;
  background: rgba(56, 189, 248, 0.14);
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
  line-height: 1.6;
}

.privacy-banner {
  display: flex;
  align-items: center;
  gap: 2.2rem;
  padding: 2.8rem;
  border-color: rgba(16, 185, 129, 0.25);
}

.banner-icon {
  font-size: 3.2rem;
  flex-shrink: 0;
}

.banner-text h3 {
  font-size: 1.45rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.banner-text p {
  color: var(--text-secondary);
  line-height: 1.65;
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
  .card-content-flex {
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
</style>
