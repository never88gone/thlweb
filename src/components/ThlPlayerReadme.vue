<template>
  <div class="product-landing core-layout fade-in-up">
    <!-- Hero Showcase -->
    <section class="hero-showcase blur-backdrop">
      <div class="hero-text center-aligned">
        <div class="tag-new">FFMPEG 9.0.2 · METAL · VIDEOTOOLBOX · MEDIACODEC · FLUTTER</div>
        <h1 class="display-title gradient-text-core">
          {{ pick('面向多平台的工业级音视频播放内核 SDK', 'Cross-Platform Media Playback Engine SDK') }}
        </h1>
        <p class="hero-subtitle">
          {{ pick(
            'THLPlayer（v0.0.1）底层深度定制 FFmpeg 9.0.2，上层针对 Apple（iOS 15+ / tvOS 15+ / macOS 12+）构建 Metal + VideoToolbox 零拷贝渲染管线，针对 Android 构建 MediaCodec + ANativeWindow 原生库，并提供纯 Flutter 控制层插件（thlplayer_flutter）与 Windows Media Foundation / D3D11 桥接。',
            'THLPlayer (v0.0.1) pairs a tuned FFmpeg 9.0.2 core with Metal + VideoToolbox zero-copy rendering on Apple (iOS 15+ / tvOS 15+ / macOS 12+), MediaCodec + ANativeWindow on Android, a pure-Flutter plugin (thlplayer_flutter), and a Windows Media Foundation / D3D11 bridge.'
          ) }}
        </p>

        <div class="hero-actions">
          <a href="#integration-tabs" class="btn-sdk-primary">
            {{ pick('查看快速集成示例', 'Quick Integration Guide') }}
          </a>
          <a href="mailto:support@thltv.com" class="btn-sdk-secondary">
            {{ pick('商务与架构咨询 (support@thltv.com)', 'Commercial Inquiry (support@thltv.com)') }}
          </a>
          <a href="https://t.me/tanghulutvos" target="_blank" rel="noopener noreferrer" class="btn-sdk-secondary">
            {{ pick('Telegram 技术频道', 'Telegram Channel') }}
          </a>
        </div>
      </div>

      <!-- Architecture Pipeline Diagram -->
      <div class="pipeline-board glass-panel">
        <div class="pipeline-header">
          <span class="pipe-dot dot-red"></span>
          <span class="pipe-dot dot-amber"></span>
          <span class="pipe-dot dot-green"></span>
          <span class="pipe-title">{{ pick('THLPlayer 全链路解码与渲染架构', 'THLPlayer Decode & Render Pipeline') }}</span>
        </div>
        <div class="pipeline-layers">
          <div class="pipe-layer">
            <div class="layer-name">{{ pick('接入与控制层', 'API & Control') }}</div>
            <div class="layer-nodes">
              <span class="node">Objective-C / Swift async/await</span>
              <span class="node">Java / Kotlin (THLVideoView)</span>
              <span class="node">Flutter Texture + Dart UI</span>
            </div>
          </div>
          <div class="pipe-arrow">↓</div>
          <div class="pipe-layer">
            <div class="layer-name">{{ pick('核心引擎层', 'Core Engine') }}</div>
            <div class="layer-nodes">
              <span class="node node-accent">FFmpeg 9.0.2 + ijkmedia</span>
              <span class="node">libass / freetype / fribidi</span>
              <span class="node">dav1d (AV1) · OpenSSL</span>
            </div>
          </div>
          <div class="pipe-arrow">↓</div>
          <div class="pipe-layer">
            <div class="layer-name">{{ pick('硬件加速与呈现', 'HW Accel & Render') }}</div>
            <div class="layer-nodes">
              <span class="node">Apple: VideoToolbox + Metal / HDR</span>
              <span class="node">Android: MediaCodec + ANativeWindow</span>
              <span class="node">Windows: MF + D3D11 DXGI + WASAPI</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Metrics / Footprint -->
    <section class="metrics-strip">
      <div class="metric-card glass-panel">
        <div class="metric-val">~8–11 MB</div>
        <div class="metric-label">{{ pick('iOS / tvOS App Store 下载增量', 'iOS / tvOS App Store Delta') }}</div>
        <div class="metric-note">{{ pick('arm64 单架构（解压 ~20–25 MB）', 'arm64 slice (20–25 MB uncompressed)') }}</div>
      </div>
      <div class="metric-card glass-panel">
        <div class="metric-val">0.5x–3.0x</div>
        <div class="metric-label">{{ pick('WSOLA 变速不变调', 'Pitch-Preserved Speed') }}</div>
        <div class="metric-note">{{ pick('AudioQueue / AudioUnit 重构', 'Rebuilt AudioQueue / AudioUnit') }}</div>
      </div>
      <div class="metric-card glass-panel">
        <div class="metric-val">161 / 180 ms</div>
        <div class="metric-label">{{ pick('AAC 低延迟直播实测中位', 'AAC Low-Latency Median') }}</div>
        <div class="metric-note">{{ pick('44.1 kHz / 48 kHz（双 200ms 门限）', '44.1 kHz / 48 kHz (200 ms gate)') }}</div>
      </div>
      <div class="metric-card glass-panel">
        <div class="metric-val">78 / 78</div>
        <div class="metric-label">{{ pick('tvOS 18.0 回归矩阵通过', 'tvOS 18.0 Regression Matrix') }}</div>
        <div class="metric-note">{{ pick('覆盖 HDR、字幕、副音轨与 Seek', 'HDR, subtitles, dual-audio & Seek') }}</div>
      </div>
    </section>

    <!-- Capability Masonry -->
    <div class="feature-masonry">
      <div class="masonry-item glass-panel">
        <div class="tag accent-cyan">Zero-Copy HDR Pipeline</div>
        <h3>{{ pick('4K / HDR10 / HDR10+ / Dolby Vision 硬解管线', '4K / HDR10 / HDR10+ / Dolby Vision Hardware Pipeline') }}</h3>
        <p>
          {{ pick(
            '自定义 Metal 着色器（default.metallib）直连 VideoToolbox，支持 SDR、HDR10（BT.2020/PQ）、HLG、HDR10+ 动态映射与 Dolby Vision Profile 5 / 8.1 / 8.4 / 7。帧级精确跳转（Accurate Seek）消除拖拽黑屏与音画撕裂。',
            'Custom Metal shaders pair directly with VideoToolbox for SDR, HDR10 (BT.2020/PQ), HLG, HDR10+, and Dolby Vision (P5/8.1/8.4/7). Frame-accurate seek eliminates black frames and A/V tearing during scrubbing.'
          ) }}
        </p>
      </div>

      <div class="masonry-item glass-panel">
        <div class="tag accent-orange">libass + Embedded Fonts</div>
        <h3>{{ pick('全能字幕渲染与 MKV 内嵌字体提取', 'Full Subtitle Engine & MKV Font Extraction') }}</h3>
        <p>
          {{ pick(
            '原生集成 libass，支持 SRT、WebVTT、ASS/SSA 动画特效、PGS 蓝光图形字幕、VobSub、DVB 与 CEA-608 闭路字幕。支持加载最多 512 路外挂字幕轨、时间轴微调，并自动从 MKV 提取内嵌字体通过 CoreText 注册生效。',
            'Native libass renders SRT, WebVTT, ASS/SSA animations, PGS, VobSub, DVB, and CEA-608 captions. Supports up to 512 external subtitle tracks, timing offsets, and automatic MKV font extraction via CoreText.'
          ) }}
        </p>
      </div>

      <div class="masonry-item glass-panel">
        <div class="tag accent-violet">Dual-URL Clock Sync</div>
        <h3>{{ pick('独立副音轨挂载、A-B 循环与缩略图预览', 'Secondary Audio Sync, A-B Loop & Accurate Thumbnails') }}</h3>
        <p>
          {{ pick(
            '面向音视频分离流（DASH、解说轨、外置无损音轨），支持双 URL 主从时钟同步挂载与安全回退。同时提供 A-B 区间无缝循环、精确 PTS 缩略图生成、低延迟直播预设及短视频 Preload 预热配置。',
            'Mount an independent secondary audio URL with master-slave clock alignment and automatic fallback. Includes A-B range looping, PTS-accurate seek thumbnails, low-latency live presets, and short-video preload profiles.'
          ) }}
        </p>
      </div>

      <div class="masonry-item glass-panel">
        <div class="tag accent-emerald">Native PiP & Texture</div>
        <h3>{{ pick('离屏纹理零拷贝与全平台画中画 (PiP)', 'Off-Screen Zero-Copy Texture & Native PiP') }}</h3>
        <p>
          {{ pick(
            'Apple 端通过 THLTextureRenderer（Metal + IOSurface CVPixelBufferPool）零拷贝输出至 Flutter Texture；Android 端通过 SurfaceProducer 绑定 MediaCodec。最新提交已为 Flutter 插件打通 iOS / iPadOS / macOS / Android 原生与自动画中画。',
            'Apple outputs zero-copy frames via THLTextureRenderer (Metal + IOSurface CVPixelBufferPool) to Flutter Texture, while Android binds MediaCodec via SurfaceProducer. Native and auto-PiP are enabled across iOS, iPadOS, macOS, and Android.'
          ) }}
        </p>
      </div>
    </div>

    <!-- Interactive Code Tabs -->
    <section id="integration-tabs" class="code-section">
      <div class="section-header center-aligned">
        <h2 class="display-text">{{ pick('多端快速集成指南', 'Multi-Platform Integration Guide') }}</h2>
        <p class="section-desc">{{ pick('根据宿主工程形态选择 CocoaPods、Gradle/AAR 或 Flutter 插件接入', 'Choose CocoaPods, Gradle/AAR, or the Flutter plugin based on your host app') }}</p>
      </div>

      <div class="code-tabs">
        <button
          v-for="tab in codeTabs"
          :key="tab.key"
          class="code-tab-btn"
          :class="{ active: activeTab === tab.key }"
          @click="activeTab = tab.key"
        >
          {{ tab.label }}
        </button>
      </div>

      <div class="code-panel glass-panel">
        <pre v-if="activeTab === 'swift'"><code>// Podfile (iOS 15.0+ / tvOS 15.0+ / macOS 12.0+)
use_frameworks!
pod 'THLPlayer', '~> 0.0.1'

// Swift Concurrency 异步起播示例
import THLPlayer

Task { @MainActor in
    let options = THLOptions.byDefault()
    options.setPlayerOptionIntValue(1, forKey: "videotoolbox_hwaccel")

    guard let player = THLPlayer(content: "https://example.com/video.mp4", options: options) else { return }
    player.view.frame = view.bounds
    view.addSubview(player.view)

    try await player.prepare()
    _ = await player.seek(to: 30.0)
    player.play()
}</code></pre>

        <pre v-else-if="activeTab === 'android'"><code>// build.gradle (Package: com.never88gone.thlplayer)
dependencies {
    implementation 'com.never88gone.thlplayer:thlplayer-java:0.0.1'
    implementation 'com.never88gone.thlplayer:thlplayer-widget:0.0.1' // 可选内置控件
}

// Kotlin 调用示例
val options = THLOptions.createDefault()
    .setMediaCodecEnabled(true)
    .setAccurateSeekEnabled(true)
    .setDeinterlaceMode(THLOptions.DEINTERLACE_AUTO)

videoView.setOptions(options)
videoView.setVideoURI(Uri.parse("https://example.com/video.mp4"))
videoView.start()
videoView.setSpeed(1.5f)
videoView.setSecondaryAudio("https://example.com/commentary.aac")</code></pre>

        <pre v-else><code>// pubspec.yaml
dependencies:
  thlplayer_flutter:
    path: /path/to/thlplayer/flutter

// Dart 纯 Flutter 播放控件示例
final controller = THLPlayerController.network(
  'https://example.com/sample.mp4',
  autoPlay: true,
  options: const THLPlayerOptions(
    hardwareDecode: true,
    accurateSeek: true,
    deinterlaceMode: THLDeinterlaceMode.auto,
  ),
)..initialize();

THLVideoView(controller: controller, title: 'Sample Video')</code></pre>
      </div>
    </section>

    <!-- Format Support Matrix -->
    <section class="matrix-section">
      <div class="section-header center-aligned">
        <h2 class="display-text">{{ pick('编解码与协议支持矩阵', 'Codec & Protocol Support Matrix') }}</h2>
      </div>
      <div class="table-wrap glass-panel">
        <table class="matrix-table">
          <tbody>
            <tr>
              <th>{{ pick('容器格式', 'Containers') }}</th>
              <td>MP4, MOV, MKV, FLV, TS, M2TS, WebM, AVI, WMV, VOB, OGG, WAV, AAC, MP3, FLAC</td>
            </tr>
            <tr>
              <th>{{ pick('流媒体协议', 'Protocols') }}</th>
              <td>HLS (ABR / AES-128), MPEG-DASH, HTTP(S) Progressive, RTSP, RTMP, RTP, UDP, FTP, Local</td>
            </tr>
            <tr>
              <th>{{ pick('视频编码', 'Video Codecs') }}</th>
              <td>HEVC / H.265, H.264 / AVC, AV1 (HW / dav1d), VP9 (含 Alpha), MPEG-2, MPEG-4, VC-1</td>
            </tr>
            <tr>
              <th>{{ pick('音频编码', 'Audio Codecs') }}</th>
              <td>AAC (LC / HE / LD / ELD), MP3, Opus, Vorbis, AC-3, E-AC-3, FLAC, ALAC, PCM</td>
            </tr>
            <tr>
              <th>{{ pick('色彩与 HDR', 'Color & HDR') }}</th>
              <td>SDR, HDR10 (BT.2020 / PQ), HLG, HDR10+, Dolby Vision (P5 / P8.1 / P8.4 / P7)</td>
            </tr>
            <tr>
              <th>{{ pick('反交错滤镜', 'Deinterlace') }}</th>
              <td>Auto, BWDIF, YADIF, Field, Metal HW Deinterlace</td>
            </tr>
            <tr>
              <th>{{ pick('包体积增量', 'Bundle Size') }}</th>
              <td>{{ pick('iOS / tvOS 单架构下载增量 ~8–11 MB；macOS Universal ~15–18 MB', 'iOS / tvOS arm64 download ~8–11 MB; macOS Universal ~15–18 MB') }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Evidence-Based Verification -->
    <section class="verify-section glass-panel">
      <h3>{{ pick('数据驱动的端到端质量验证', 'Evidence-Based Verification') }}</h3>
      <ul class="verify-list">
        <li>{{ pick('三端 8 架构编译门禁：iOS / tvOS / macOS（arm64 + x86_64）Debug / Release 矩阵通过，生产源码剥离测试探针。', '8-architecture build gate across iOS, tvOS, and macOS (arm64 + x86_64) with debug probes stripped from release builds.') }}</li>
        <li>{{ pick('iPhone 18 Pro 回归 35/35 全量通过，170+ 次 HTTP 请求与 Range 206 校验通过。', 'iPhone 18 Pro regression: 35/35 passed with 170+ HTTP and Range 206 checks verified.') }}</li>
        <li>{{ pick('原生 AudioQueue 0.5x ~ 3.0x 变速四倍率 18 项 PCM 采样与音高修正验证通过。', 'AudioQueue 0.5x–3.0x speed: 18 PCM sampling and pitch-correction checks passed.') }}</li>
        <li>{{ pick('macOS 30 分钟超长 GOP MP4 五点跳转中位耗时 0.850s；30fps 缩略图 PTS 定位精确到帧。', 'macOS 30-min single-keyframe MP4 seek median: 0.850s; 30fps thumbnail PTS exact to frame.') }}</li>
      </ul>
    </section>

    <!-- Showcase App Bridge -->
    <section class="engine-bridge glass-panel">
      <div class="bridge-icon">🎬</div>
      <div class="bridge-body">
        <h3>{{ pick('实战搭载产品：糖葫芦 Reel（THL Web Player）', 'Production Showcase: THL Reel (THL Web Player)') }}</h3>
        <p>
          {{ pick(
            '想直接体验 THLPlayer 在真实客厅大屏与移动端上的硬解、HDR 直通、弹幕、SMB 流读取与画中画表现？前往糖葫芦 Reel 产品专页下载 TestFlight 公测版或 Android APK。',
            'Want to experience THLPlayer live with HDR passthrough, danmaku, SMB streaming, and PiP? Visit the THL Reel product page for TestFlight and Android builds.'
          ) }}
        </p>
      </div>
      <router-link to="/app/thl-webplayer" class="btn-bridge">
        {{ pick('体验糖葫芦 Reel →', 'Explore THL Reel →') }}
      </router-link>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useI18n } from '../i18n';

const { pick } = useI18n();

const activeTab = ref('swift');
const codeTabs = [
  { key: 'swift', label: 'Apple (CocoaPods / Swift)' },
  { key: 'android', label: 'Android (Gradle / Kotlin)' },
  { key: 'flutter', label: 'Flutter (thlplayer_flutter)' }
];
</script>

<style scoped>
.core-layout {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1.5rem 5rem;
  color: var(--text-primary);
}

.hero-showcase {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2.6rem;
  margin-bottom: 3rem;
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
  background: rgba(6, 182, 212, 0.14);
  border: 1px solid rgba(6, 182, 212, 0.36);
  color: #a5f3fc;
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

.gradient-text-core {
  background: linear-gradient(120deg, #f8fafc 0%, #67e8f9 48%, #fb923c 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-subtitle {
  color: var(--text-secondary);
  font-size: 1.06rem;
  line-height: 1.8;
  margin-bottom: 2rem;
}

.hero-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.85rem;
}

.btn-sdk-primary {
  padding: 0.82rem 1.5rem;
  border-radius: 12px;
  background: linear-gradient(135deg, #0891b2 0%, #2563eb 100%);
  color: #ffffff;
  font-weight: 700;
  font-size: 0.94rem;
  text-decoration: none;
  box-shadow: 0 10px 24px rgba(8, 145, 178, 0.3);
  transition: transform 0.2s ease;
}

.btn-sdk-secondary {
  padding: 0.82rem 1.35rem;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #e2e8f0;
  font-weight: 600;
  font-size: 0.9rem;
  text-decoration: none;
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.btn-sdk-primary:hover,
.btn-sdk-secondary:hover {
  transform: translateY(-2px);
  border-color: rgba(103, 232, 249, 0.45);
}

.glass-panel {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 22px;
  padding: 2rem;
}

/* Pipeline Diagram */
.pipeline-board {
  width: 100%;
  background: linear-gradient(180deg, rgba(15, 23, 42, 0.82) 0%, rgba(9, 13, 24, 0.92) 100%);
  border-color: rgba(6, 182, 212, 0.22);
  padding: 1.5rem 2rem 2rem;
}

.pipeline-header {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 1.5rem;
  padding-bottom: 0.9rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
}

.pipe-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}
.dot-red { background: #ef4444; }
.dot-amber { background: #f59e0b; }
.dot-green { background: #22c55e; }
.pipe-title {
  margin-left: 0.6rem;
  font-size: 0.85rem;
  color: var(--text-muted);
  font-family: 'Fira Code', monospace;
}

.pipeline-layers {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
}

.pipe-layer {
  width: 100%;
  display: grid;
  grid-template-columns: 160px 1fr;
  align-items: center;
  gap: 1rem;
  padding: 0.85rem 1.2rem;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.025);
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.layer-name {
  font-size: 0.85rem;
  font-weight: 700;
  color: #94a3b8;
}

.layer-nodes {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}

.node {
  padding: 0.4rem 0.85rem;
  border-radius: 8px;
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid rgba(148, 163, 184, 0.25);
  font-size: 0.84rem;
  font-family: 'Fira Code', monospace;
  color: #e2e8f0;
}

.node-accent {
  background: rgba(8, 145, 178, 0.2);
  border-color: rgba(34, 211, 238, 0.5);
  color: #cffafe;
}

.pipe-arrow {
  color: #38bdf8;
  font-weight: 800;
  font-size: 1.1rem;
}

/* Metrics */
.metrics-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.1rem;
  margin-bottom: 3rem;
}

.metric-card {
  padding: 1.4rem 1.3rem;
  text-align: center;
}

.metric-val {
  font-size: 1.65rem;
  font-weight: 800;
  color: #67e8f9;
  font-family: 'Fira Code', monospace;
  margin-bottom: 0.35rem;
}

.metric-label {
  font-size: 0.88rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.metric-note {
  font-size: 0.76rem;
  color: var(--text-muted);
}

/* Feature grid */
.feature-masonry {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
  margin-bottom: 4rem;
}

.tag {
  display: inline-block;
  font-size: 0.74rem;
  font-weight: 700;
  padding: 0.25rem 0.72rem;
  border-radius: 999px;
  margin-bottom: 0.85rem;
}

.accent-cyan { background: rgba(6, 182, 212, 0.15); color: #67e8f9; }
.accent-orange { background: rgba(249, 115, 22, 0.16); color: #fdba74; }
.accent-violet { background: rgba(139, 92, 246, 0.16); color: #c4b5fd; }
.accent-emerald { background: rgba(16, 185, 129, 0.16); color: #6ee7b7; }

.masonry-item h3 {
  font-size: 1.32rem;
  margin-bottom: 0.75rem;
  line-height: 1.35;
}

.masonry-item p {
  color: var(--text-secondary);
  line-height: 1.75;
  margin: 0;
}

/* Code Tabs */
.code-section,
.matrix-section {
  margin-bottom: 3.5rem;
}

.section-header h2 {
  font-size: 2rem;
  margin-bottom: 0.6rem;
}

.section-desc {
  color: var(--text-secondary);
  margin-bottom: 1.5rem;
}

.code-tabs {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 1rem;
}

.code-tab-btn {
  padding: 0.55rem 1.2rem;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.03);
  color: var(--text-secondary);
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.code-tab-btn.active {
  background: rgba(8, 145, 178, 0.22);
  border-color: rgba(34, 211, 238, 0.55);
  color: #ecfeff;
}

.code-panel {
  background: #070b14;
  padding: 1.5rem 1.8rem;
  overflow-x: auto;
}

.code-panel pre {
  margin: 0;
  font-family: 'Fira Code', ui-monospace, monospace;
  font-size: 0.86rem;
  line-height: 1.65;
  color: #e2e8f0;
}

/* Matrix table */
.table-wrap {
  padding: 0.5rem 1.2rem;
  overflow-x: auto;
}

.matrix-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.93rem;
}

.matrix-table th,
.matrix-table td {
  padding: 0.95rem 0.85rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  text-align: left;
  vertical-align: top;
}

.matrix-table tr:last-child th,
.matrix-table tr:last-child td {
  border-bottom: none;
}

.matrix-table th {
  width: 170px;
  color: #67e8f9;
  font-weight: 700;
}

.matrix-table td {
  color: var(--text-secondary);
  line-height: 1.65;
}

/* Verify */
.verify-section {
  margin-bottom: 1.8rem;
}

.verify-section h3 {
  font-size: 1.25rem;
  margin-bottom: 0.9rem;
}

.verify-list {
  margin: 0;
  padding-left: 1.3rem;
  color: var(--text-secondary);
  line-height: 1.9;
}

/* Bridge */
.engine-bridge {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  border-color: rgba(139, 92, 246, 0.3);
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.12) 0%, rgba(15, 23, 42, 0.55) 100%);
}

.bridge-icon { font-size: 2.2rem; flex-shrink: 0; }
.bridge-body { flex: 1; }
.bridge-body h3 { font-size: 1.2rem; margin-bottom: 0.35rem; }
.bridge-body p { color: var(--text-secondary); margin: 0; line-height: 1.65; font-size: 0.95rem; }

.btn-bridge {
  flex-shrink: 0;
  padding: 0.75rem 1.35rem;
  border-radius: 12px;
  background: rgba(139, 92, 246, 0.22);
  border: 1px solid rgba(167, 139, 250, 0.45);
  color: #f5f3ff;
  font-weight: 700;
  font-size: 0.9rem;
  text-decoration: none;
  transition: all 0.2s ease;
}

.btn-bridge:hover {
  background: rgba(139, 92, 246, 0.36);
  transform: translateY(-2px);
}

@media (max-width: 960px) {
  .metrics-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .feature-masonry {
    grid-template-columns: 1fr;
  }
  .pipe-layer {
    grid-template-columns: 1fr;
  }
  .engine-bridge {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 640px) {
  .core-layout {
    padding: 1rem 0 3rem;
  }
  .metrics-strip {
    grid-template-columns: 1fr;
  }
  .glass-panel {
    padding: 1.35rem;
  }
  .matrix-table th {
    width: 110px;
  }
}
</style>
