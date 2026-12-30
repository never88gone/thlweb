<template>
  <div class="tf-page">
    <!-- Hero 区域 -->
    <section class="tf-hero">
      <div class="tf-hero-content">
        <div class="tf-badge">{{ pick('✈️ TestFlight 内测', '✈️ TestFlight Beta') }}</div>
        <h1 class="tf-title display-text">{{ pick('申请内测资格', 'Apply for Beta Access') }}</h1>
        <p class="tf-subtitle">{{ pick('已购用户提交订单凭证后 24 小时内审核发送邀请；以下开放公测的应用无需填表，可直接加入：', 'Verified buyers receive TestFlight invites within 24 hours. Open public betas below require no form:') }}</p>
        <div class="open-beta-shortcuts">
          <a href="https://testflight.apple.com/join/EvqUqfgC" target="_blank" rel="noopener noreferrer" class="open-beta-chip">
            {{ pick('糖葫芦Dance 公测 →', 'THLDance Open Beta →') }}
          </a>
          <a href="https://testflight.apple.com/join/4hp3Nz9Z" target="_blank" rel="noopener noreferrer" class="open-beta-chip">
            {{ pick('糖葫芦 Reel 公测 →', 'THL Reel Open Beta →') }}
          </a>
          <a href="https://testflight.apple.com/join/M4m7u1uJ" target="_blank" rel="noopener noreferrer" class="open-beta-chip">
            {{ pick('THLNTFS 公测 →', 'THLNTFS Open Beta →') }}
          </a>
          <a v-if="!isAliyun" href="https://testflight.apple.com/join/rkvvdp7J" target="_blank" rel="noopener noreferrer" class="open-beta-chip">
            {{ pick('糖葫芦Haw 公测 →', 'THLRedLook Open Beta →') }}
          </a>
          <a href="https://testflight.apple.com/join/WpRhUUyp" target="_blank" rel="noopener noreferrer" class="open-beta-chip">
            {{ pick('糖葫芦浏览器 公测 →', 'THLBrowser Open Beta →') }}
          </a>
        </div>
      </div>
    </section>

    <!-- 申请表单 -->
    <section class="tf-form-section">
      <div class="tf-container">
        <!-- 成功状态 -->
        <div v-if="submitted" class="success-card glass-card">
          <div class="success-icon">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
          </div>
          <h2>{{ pick('申请已提交！', 'Application Submitted!') }}</h2>
          <p v-if="!isEn">感谢您的申请，我们会尽快审核。<br>通过后将以邮件形式发送 TestFlight 邀请链接。</p>
          <p v-else>Thank you for applying. We will review your request soon.<br>Once approved, your TestFlight invite link will arrive via email.</p>
          <p class="success-note">{{ pick('申请编号：', 'Request ID: ') }}<strong>#{{ submittedId }}</strong></p>
          <button class="btn-primary" @click="resetForm">{{ pick('再次申请', 'Submit Another') }}</button>
        </div>

        <!-- 申请表单 -->
        <div v-else class="form-card glass-card">
          <form @submit.prevent="submitForm">

            <!-- 当前申请的应用 -->
            <div class="form-group">
              <label class="form-label">{{ pick('您正在申请', 'Application') }} <span class="required">*</span></label>
              <div class="selected-app-display" v-if="selectedApp">
                <div class="app-badge-elegant">
                  <img loading="lazy" :src="getAppImage(selectedApp.id)" :alt="isEn ? selectedApp.nameEn : selectedApp.name" class="app-real-icon" />
                  <span class="app-label">{{ isEn ? selectedApp.nameEn : selectedApp.name }}</span>
                </div>
              </div>
              <div v-else>
                <select v-model="form.app_id" class="form-input" :class="{ error: errors.app_id }">
                  <option value="" disabled>{{ pick('请选择要申请的应用', 'Select an app') }}</option>
                  <option v-for="app in APP_LIST" :key="app.id" :value="app.id">
                    {{ isEn ? app.nameEn : app.name }}
                  </option>
                </select>
                <p v-if="errors.app_id" class="field-error">{{ errors.app_id }}</p>
              </div>

              <div v-if="publicTfUrl" class="public-tf-hint">
                <span class="hint-icon">💡</span>
                <span>{{ pick('该应用当前开放公测，您也可以', 'This app has an open beta—you can also') }}</span>
                <a :href="publicTfUrl" target="_blank" rel="noopener noreferrer" class="public-tf-link">
                  {{ pick('直接加入 TestFlight 公测 →', 'Join TestFlight directly →') }}
                </a>
              </div>
            </div>

            <!-- 邮箱 -->
            <div class="form-group">
              <label class="form-label" for="email">{{ pick('联系邮箱', 'Contact Email') }} <span class="required">*</span></label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                class="form-input"
                :class="{ error: errors.email }"
                placeholder="your@email.com"
                autocomplete="email"
              />
              <p v-if="errors.email" class="field-error">{{ errors.email }}</p>
              <p class="field-hint">{{ pick('TestFlight 邀请链接将发送至此邮箱', 'Your TestFlight invite link will be sent here') }}</p>
            </div>

            <!-- 订单 ID -->
            <div class="form-group">
              <label class="form-label" for="order_id">{{ pick('订单 ID', 'Order ID') }} <span class="required">*</span></label>
              <input
                id="order_id"
                v-model="form.order_id"
                type="text"
                class="form-input"
                :class="{ error: errors.order_id }"
                :placeholder="pick('请输入您的购买订单号', 'Enter your purchase order ID')"
              />
              <p v-if="errors.order_id" class="field-error">{{ errors.order_id }}</p>
              <p class="field-hint">{{ pick('可在 App Store 或支付平台的购买记录中找到', 'Found in your App Store or payment receipt history') }}</p>
            </div>

            <!-- iCloud 账号（选填） -->
            <div class="form-group">
              <label class="form-label" for="icloud">
                {{ pick('iCloud 账号', 'Apple / iCloud Account') }}
                <span class="optional-badge">{{ pick('选填', 'Optional') }}</span>
              </label>
              <input
                id="icloud"
                v-model="form.icloud"
                type="email"
                class="form-input"
                :placeholder="pick('your@icloud.com（可不填）', 'your@icloud.com (optional)')"
                autocomplete="off"
              />
              <p class="field-hint">{{ pick('填写后可加快审核速度', 'Helps us approve your invitation faster') }}</p>
            </div>

            <!-- 订单截图 -->
            <div class="form-group">
              <label class="form-label">
                {{ pick('订单截图', 'Receipt Screenshot') }}
                <span class="optional-badge">{{ pick('选填', 'Optional') }}</span>
              </label>

              <!-- 上传区域 -->
              <div
                class="upload-zone"
                :class="{ 'drag-over': isDragOver, 'has-file': previewUrl, 'uploading': uploading }"
                @click="!uploading && $refs.fileInput.click()"
                @dragover.prevent="isDragOver = true"
                @dragleave="isDragOver = false"
                @drop.prevent="handleDrop"
              >
                <input
                  ref="fileInput"
                  type="file"
                  accept="image/*"
                  class="hidden-input"
                  @change="handleFileChange"
                />

                <!-- 预览图 -->
                <div v-if="previewUrl" class="preview-wrapper">
                  <img loading="lazy" :src="previewUrl" :alt="pick('订单截图预览', 'Receipt preview')" class="preview-img" />
                  <button type="button" class="remove-img" @click.stop="removeImage">✕</button>
                </div>

                <!-- 上传中 -->
                <div v-else-if="uploading" class="upload-state">
                  <div class="spinner"></div>
                  <p>{{ pick('上传中', 'Uploading') }} {{ uploadProgress }}%</p>
                </div>

                <!-- 空状态 -->
                <div v-else class="upload-state">
                  <div class="upload-icon">📷</div>
                  <p class="upload-text">{{ pick('点击或拖拽图片到此处', 'Click or drag an image here') }}</p>
                  <p class="upload-hint">{{ pick('支持 JPG、PNG、WebP，最大 5MB', 'Supports JPG, PNG, WebP (Max 5MB)') }}</p>
                </div>
              </div>
              <p v-if="errors.screenshot" class="field-error">{{ errors.screenshot }}</p>
            </div>

            <!-- 提交按钮 -->
            <div class="form-actions">
              <p v-if="submitError" class="submit-error">⚠️ {{ submitError }}</p>
              <button
                type="submit"
                class="btn-submit btn-primary"
                :disabled="loading || uploading"
              >
                <span v-if="loading" class="spinner-sm"></span>
                <span v-else-if="uploading">{{ pick('截图上传中...', 'Uploading screenshot...') }}</span>
                <span v-else>{{ pick('提交申请 →', 'Submit Request →') }}</span>
              </button>
            </div>

          </form>
        </div>

        <!-- 说明卡片 -->
        <div class="info-cards">
          <div class="info-card glass-card">
            <div class="info-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
            </div>
            <h3>{{ pick('审核时效', 'Fast Review') }}</h3>
            <p>{{ pick('提交后 24 小时内完成审核，工作日更快', 'Reviewed within 24 hours, even faster on weekdays') }}</p>
          </div>
          <div class="info-card glass-card">
            <div class="info-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
            </div>
            <h3>{{ pick('邮件通知', 'Email Delivery') }}</h3>
            <p>{{ pick('审核通过后，邀请链接将发送至您的邮箱', 'Your TestFlight invite will be sent directly to your inbox') }}</p>
          </div>
          <div class="info-card glass-card">
            <div class="info-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
            </div>
            <h3>{{ pick('数据安全', 'Data Privacy') }}</h3>
            <p>{{ pick('您的信息仅用于资格验证，不会被泄露', 'Used strictly for beta verification and never shared') }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from '../i18n';

const { isEn, pick } = useI18n();
const isAliyun = import.meta.env.VITE_APP_PLATFORM === 'aliyun';

const props = defineProps({
  appId: { type: String, default: '' }
});

// App 清单（与全系列应用保持一致）
const APP_LIST = [
  { id: 'thl-dance',    name: '糖葫芦Dance',   nameEn: 'THLDance',      icon: '💃' },
  { id: 'thl-shot',     name: '糖葫芦截屏',   nameEn: 'THLShot',       icon: '📸' },
  { id: 'thl-ntfs',     name: 'THLNTFS',      nameEn: 'THLNTFS',       icon: '💾' },
  { id: 'thl-markdown', name: '糖葫芦墨记',   nameEn: 'THLMoji',       icon: '📝' },
  { id: 'thl-browser',  name: '糖葫芦浏览器', nameEn: 'THLBrowser',    icon: '🌐' },
  { id: 'thl-screen',   name: '糖葫芦投屏',   nameEn: 'THLScreen',     icon: '📡' },
  { id: 'thl-play',     name: '糖葫芦享屏',   nameEn: 'THLPlay',       icon: '🎬' },
  { id: 'thl-tv',       name: '糖葫芦TV',     nameEn: 'THLTV',         icon: '📺' },
  { id: 'thl-pdf',      name: '糖葫芦PDF',    nameEn: 'THLPDF',        icon: '📄' },
  { id: 'thl-watch',    name: '糖葫芦修仙',   nameEn: 'THLCultivate',  icon: '⌚' },
  { id: 'thl-send',     name: '糖葫芦投送',   nameEn: 'THLSend',       icon: '🚀' },
  { id: 'thl-remote',   name: '糖葫芦遥控器', nameEn: 'THLRemote',     icon: '🎮' },
  { id: 'thl-webplayer', name: '糖葫芦 Reel',  nameEn: 'THL Reel',      icon: '🎞️' },
  ...(!isAliyun ? [{ id: 'thl-haw', name: '糖葫芦Haw', nameEn: 'THLRedLook', icon: '🍡' }] : []),
  { id: 'thl-dytv',     name: '糖葫芦视界',   nameEn: 'THLDYTV',       icon: '🎭' },
];

function getAppImage(id) {
  const map = {
    'thl-dance': new URL('../assets/dance/app-icon.jpg', import.meta.url).href,
    'thl-shot': new URL('../assets/shot/logo.png', import.meta.url).href,
    'thl-ntfs': new URL('../assets/ntfs/logo.png', import.meta.url).href,
    'thl-markdown': new URL('../assets/markdown/logo.png', import.meta.url).href,
    'thl-browser': new URL('../assets/thlbrowser.png', import.meta.url).href,
    'thl-screen': new URL('../assets/thlairplay.png', import.meta.url).href,
    'thl-play': new URL('../assets/play/logo.png', import.meta.url).href,
    'thl-tv': new URL('../assets/thltv.jpg', import.meta.url).href,
    'thl-pdf': new URL('../assets/thlpdf.jpg', import.meta.url).href,
    'thl-send': new URL('../assets/thlsend.png', import.meta.url).href,
    'thl-dytv': new URL('../assets/dytv/logo.png', import.meta.url).href,
    'thl-webplayer': new URL('../assets/webplayer/logo.png', import.meta.url).href,
    ...(!isAliyun ? { 'thl-haw': new URL('../assets/haw/logo.png', import.meta.url).href } : {}),
    'thl-remote': new URL('../assets/remote/logo.png', import.meta.url).href,
    'thl-watch': new URL('../assets/watch/xiuxian_logo.jpg', import.meta.url).href,
  };
  return map[id] || '';
}

const route = useRoute();

const form = reactive({
  app_id: route.query.app_id || props.appId || '',
  email: '',
  order_id: '',
  icloud: '',
  screenshot_url: '',
});

const PUBLIC_TF_URLS = {
  'thl-browser': 'https://testflight.apple.com/join/WpRhUUyp',
  'thl-dance': 'https://testflight.apple.com/join/EvqUqfgC',
  'thl-ntfs': 'https://testflight.apple.com/join/M4m7u1uJ',
  'thl-webplayer': 'https://testflight.apple.com/join/4hp3Nz9Z',
  ...(!isAliyun ? { 'thl-haw': 'https://testflight.apple.com/join/rkvvdp7J' } : {})
};

const selectedApp = computed(() => APP_LIST.find(a => a.id === form.app_id));
const publicTfUrl = computed(() => PUBLIC_TF_URLS[form.app_id] || '');

const errors = reactive({});
const loading = ref(false);
const submitted = ref(false);
const submittedId = ref(null);
const submitError = ref('');

// 截图上传
const fileInput = ref(null);
const previewUrl = ref('');
const uploading = ref(false);
const uploadProgress = ref(0);
const isDragOver = ref(false);

function validate() {
  Object.keys(errors).forEach(k => delete errors[k]);
  if (!form.app_id) errors.app_id = pick('请选择要申请的应用', 'Please select an application');
  if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = pick('请输入有效的邮箱地址', 'Please enter a valid email address');
  if (!form.order_id || form.order_id.trim().length < 3)
    errors.order_id = pick('请输入有效的订单 ID', 'Please enter a valid order ID');
  return Object.keys(errors).length === 0;
}

async function handleFileChange(e) {
  const file = e.target.files[0];
  if (file) await uploadFile(file);
}

function handleDrop(e) {
  isDragOver.value = false;
  const file = e.dataTransfer.files[0];
  if (file && file.type.startsWith('image/')) uploadFile(file);
}

async function uploadFile(file) {
  if (file.size > 5 * 1024 * 1024) {
    errors.screenshot = pick('图片大小不能超过 5MB', 'Image size must not exceed 5MB');
    return;
  }
  delete errors.screenshot;
  previewUrl.value = URL.createObjectURL(file);
  uploading.value = true;
  uploadProgress.value = 0;

  try {
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/upload-screenshot', { method: 'POST', body: fd });
    const data = await res.json();
    if (data.url) {
      form.screenshot_url = data.url;
    } else {
      errors.screenshot = data.error || pick('上传失败', 'Upload failed');
      previewUrl.value = '';
    }
  } catch {
    errors.screenshot = pick('上传失败，请检查网络后重试', 'Upload failed, please check your connection');
    previewUrl.value = '';
  } finally {
    uploading.value = false;
    uploadProgress.value = 100;
  }
}

function removeImage() {
  previewUrl.value = '';
  form.screenshot_url = '';
  if (fileInput.value) fileInput.value.value = '';
}

async function submitForm() {
  if (!validate()) return;
  loading.value = true;
  submitError.value = '';

  try {
    const res = await fetch('/api/apply', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        app_id: form.app_id,
        email: form.email,
        order_id: form.order_id,
        icloud: form.icloud || undefined,
        screenshot_url: form.screenshot_url || undefined,
      }),
    });
    const data = await res.json();
    if (data.success) {
      submitted.value = true;
      submittedId.value = data.id;
    } else {
      submitError.value = data.error || pick('提交失败，请稍后再试', 'Submission failed, please try again');
    }
  } catch {
    submitError.value = pick('网络错误，请检查连接后重试', 'Network error, please try again');
  } finally {
    loading.value = false;
  }
}

function resetForm() {
  submitted.value = false;
  submittedId.value = null;
  Object.assign(form, { app_id: '', email: '', order_id: '', icloud: '', screenshot_url: '' });
  previewUrl.value = '';
  Object.keys(errors).forEach(k => delete errors[k]);
}
</script>

<style scoped>
.tf-page {
  min-height: 100vh;
  padding-top: var(--nav-height);
}

/* Hero */
.tf-hero {
  padding: 6rem 5% 4rem;
  text-align: center;
}
.tf-hero-content {
  max-width: 640px;
  margin: 0 auto;
}
.tf-badge {
  display: inline-block;
  padding: 0.4rem 1.2rem;
  background: rgba(249, 115, 22, 0.12);
  border: 1px solid rgba(249, 115, 22, 0.3);
  border-radius: 100px;
  font-size: 0.9rem;
  color: var(--accent-blue, #f97316);
  font-weight: 500;
  margin-bottom: 1.5rem;
  letter-spacing: 0.04em;
}
.tf-title {
  font-size: clamp(2.2rem, 5vw, 3.5rem);
  font-weight: 800;
  margin-bottom: 1.2rem;
  background: var(--accent-gradient, linear-gradient(135deg, #ff4e50 0%, #f9d423 100%));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1.2;
}
.tf-subtitle {
  color: var(--text-secondary);
  font-size: 1.1rem;
  line-height: 1.8;
  max-width: 640px;
  margin: 0 auto 1.6rem;
}

.open-beta-shortcuts {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.open-beta-chip {
  display: inline-flex;
  align-items: center;
  padding: 0.45rem 1.05rem;
  border-radius: 100px;
  background: rgba(34, 197, 94, 0.12);
  border: 1px solid rgba(34, 197, 94, 0.35);
  color: #86efac;
  font-size: 0.86rem;
  font-weight: 600;
  text-decoration: none;
  transition: var(--transition-base);
}

.open-beta-chip:hover {
  background: rgba(34, 197, 94, 0.22);
  color: white;
  transform: translateY(-2px);
}

/* 布局容器 */
.tf-form-section {
  padding: 0 5% 8rem;
}
.tf-container {
  max-width: 720px;
  margin: 0 auto;
}

/* 表单卡片 */
.form-card {
  padding: 3rem;
  margin-bottom: 2rem;
}

/* 表单组 */
.form-group {
  margin-bottom: 2rem;
}
.form-label {
  display: block;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.75rem;
}
.required {
  color: #ef4444;
}
.optional-badge {
  font-size: 0.75rem;
  font-weight: 400;
  color: var(--text-muted);
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 100px;
  padding: 0.1rem 0.6rem;
  margin-left: 0.5rem;
  vertical-align: middle;
}

/* App 选择按钮网格 */
.app-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 0.75rem;
}
.app-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  padding: 0.9rem 0.75rem;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,230,200,0.08);
  border-radius: 14px;
  cursor: pointer;
  color: var(--text-secondary);
  font-size: 0.88rem;
  font-family: inherit;
  transition: all 0.25s ease;
}
.app-btn:hover {
  background: rgba(249,115,22,0.08);
  border-color: rgba(249,115,22,0.25);
  color: var(--text-primary);
  transform: translateY(-1px);
}
.app-btn.active {
  background: rgba(249,115,22,0.15);
  border-color: rgba(249,115,22,0.55);
  color: var(--accent-blue);
  box-shadow: 0 0 0 3px rgba(249,115,22,0.1);
}
.app-icon {
  font-size: 1.5rem;
}
.app-label {
  font-weight: 500;
  text-align: center;
}

/* 输入框 */
.form-input {
  width: 100%;
  padding: 0.9rem 1.1rem;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,230,200,0.1);
  border-radius: 12px;
  color: var(--text-primary);
  font-size: 1rem;
  font-family: inherit;
  outline: none;
  transition: all 0.25s ease;
}
.form-input::placeholder { color: var(--text-muted); }
.form-input:focus {
  border-color: rgba(249,115,22,0.5);
  background: rgba(249,115,22,0.04);
  box-shadow: 0 0 0 3px rgba(249,115,22,0.1);
}
.form-input.error {
  border-color: #ef4444;
}

.field-hint {
  margin-top: 0.5rem;
  font-size: 0.82rem;
  color: var(--text-muted);
}
.field-error {
  margin-top: 0.5rem;
  font-size: 0.85rem;
  color: #ef4444;
}

/* 上传区域 */
.upload-zone {
  border: 2px dashed rgba(255,230,200,0.15);
  border-radius: 14px;
  min-height: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.25s ease;
  overflow: hidden;
  position: relative;
}
.upload-zone:hover,
.upload-zone.drag-over {
  border-color: rgba(249,115,22,0.45);
  background: rgba(249,115,22,0.04);
}
.upload-zone.uploading { cursor: not-allowed; }
.hidden-input { display: none; }
.upload-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 2rem;
}
.upload-icon { font-size: 2rem; }
.upload-text {
  color: var(--text-secondary);
  font-size: 0.95rem;
}
.upload-hint {
  color: var(--text-muted);
  font-size: 0.8rem;
}
.preview-wrapper {
  width: 100%;
  max-height: 280px;
  position: relative;
}
.preview-img {
  width: 100%;
  max-height: 280px;
  object-fit: contain;
  display: block;
}
.remove-img {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: rgba(0,0,0,0.7);
  border: 1px solid rgba(255,255,255,0.2);
  color: white;
  font-size: 0.8rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}
.remove-img:hover { background: #ef4444; }

/* 提交区域 */
.form-actions { margin-top: 2.5rem; text-align: center; }
.btn-submit {
  width: 100%;
  padding: 1rem 2rem;
  font-size: 1.05rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}
.btn-submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none !important;
}
.submit-error {
  color: #ef4444;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

/* Loading Spinner */
.spinner, .spinner-sm {
  border: 2px solid rgba(255,255,255,0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
.spinner { width: 28px; height: 28px; }
.spinner-sm { width: 18px; height: 18px; }
@keyframes spin { to { transform: rotate(360deg); } }

/* 成功状态 */
.success-card {
  padding: 4rem 3rem;
  text-align: center;
  margin-bottom: 2rem;
}
.success-icon { font-size: 3.5rem; margin-bottom: 1.2rem; }
.success-card h2 {
  font-size: 1.8rem;
  margin-bottom: 1rem;
}
.success-card p {
  color: var(--text-secondary);
  line-height: 1.8;
  margin-bottom: 1rem;
}
.success-note {
  font-size: 0.9rem;
  color: var(--text-muted);
}
.success-card .btn-primary {
  margin-top: 1.5rem;
}

/* 说明信息卡 */
.info-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}
.info-card {
  padding: 1.5rem;
  text-align: center;
}
.info-icon {
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background: rgba(249, 115, 22, 0.12);
  border: 1px solid rgba(249, 115, 22, 0.25);
  color: var(--accent-blue);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  box-shadow: 0 4px 15px rgba(249, 115, 22, 0.15);
}
.info-card h3 {
  font-size: 0.95rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}
.info-card p {
  font-size: 0.85rem;
  color: var(--text-muted);
  line-height: 1.6;
}

/* 优雅的应用徽章 */
.app-badge-elegant {
  display: inline-flex;
  align-items: center;
  gap: 16px;
  padding: 14px 28px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 100px;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  margin-top: 8px;
}
.app-badge-elegant .app-real-icon {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  object-fit: cover;
  box-shadow: 0 2px 6px rgba(0,0,0,0.2);
}
.app-badge-elegant .app-label {
  font-size: 20px;
  font-weight: 600;
  color: #fff;
}

/* 公测提示横幅 */
.public-tf-hint {
  margin-top: 14px;
  padding: 12px 18px;
  border-radius: 14px;
  background: rgba(249, 115, 22, 0.1);
  border: 1px solid rgba(249, 115, 22, 0.3);
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.92rem;
  color: #ffedd5;
  flex-wrap: wrap;
  box-shadow: 0 4px 14px rgba(249, 115, 22, 0.1);
}

.public-tf-link {
  color: var(--accent-blue);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 4px;
  transition: var(--transition-base);
}

.public-tf-link:hover {
  color: #fff;
}

/* 响应式 */
@media (max-width: 768px) {
  .form-card { padding: 1.8rem 1.4rem; }
  .app-grid { grid-template-columns: repeat(2, 1fr); }
  .info-cards { grid-template-columns: 1fr; }
  .tf-hero { padding: 4rem 1.5rem 2.5rem; }
  .tf-form-section { padding: 0 1.5rem 5rem; }
}
</style>
