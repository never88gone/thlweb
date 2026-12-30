<template>
  <div class="apps-page">
    <div class="hero-ambience" aria-hidden="true">
      <div class="ambience-orb orb-1"></div>
      <div class="ambience-orb orb-2"></div>
    </div>

    <section id="products" class="products-grid">
      <div class="section-header reveal active">
        <div class="apps-eyebrow">{{ pick('CONTINUOUSLY UPDATED · APP DIRECTORY', 'CONTINUOUSLY UPDATED · APP DIRECTORY') }}</div>
        <h1 class="display-text">{{ pick('应用中心与产品详情', 'Apps & Product Details') }}</h1>
        <p>
          {{ pick(
            '产品库随版本规划持续迭代与上新。选择使用场景或直接点击任意应用，前往专属详情页查看完整介绍、实机界面、隐私政策与获取方式。',
            'Our native app lineup evolves continuously. Filter by platform or open any app to view full feature details, screenshots, privacy policies, and download links.'
          ) }}
        </p>

        <div class="category-tabs">
          <button
            v-for="tab in filterTabs"
            :key="tab.key"
            class="tab-btn"
            :class="{ active: currentCategory === tab.key }"
            @click="setCategory(tab.key)"
          >
            <span>{{ isEn ? tab.labelEn : tab.label }}</span>
          </button>
        </div>
      </div>

      <div class="grid-container">
        <router-link
          v-for="(prod, index) in filteredProducts"
          :key="prod.id"
          :to="`/app/${prod.id}`"
          class="glass-card product-card reveal active"
          :class="{ 'dance-product-card': prod.id === 'thl-dance' }"
          :style="{ transitionDelay: (0.04 + (index % 4) * 0.05) + 's' }"
        >
          <div class="card-image" :class="prod.bg">
            <div v-if="prod.id === 'thl-dance'" class="dance-card-orbit" aria-hidden="true"></div>
            <img loading="lazy" :src="prod.img" :alt="isEn ? prod.nameEn : prod.name" class="hero-image" />
            <span v-if="prod.id === 'thl-dance'" class="dance-card-label">APPLE TV · ANDROID TV · IPHONE · WATCH</span>
            <span v-if="prod.badge" class="product-badge-flag">{{ isEn ? prod.badgeEn : prod.badge }}</span>
          </div>

          <div class="card-content">
            <div class="platform-row">
              <span v-for="plat in prod.platforms" :key="plat" class="platform-pill">
                {{ plat }}
              </span>
            </div>

            <h2 class="display-text">{{ isEn ? prod.nameEn : prod.name }}</h2>

            <p>{{ isEn ? prod.descEn : prod.desc }}</p>

            <div class="tags-container" v-if="prod.tags && prod.tags.length">
              <span v-for="tag in (isEn ? prod.tagsEn : prod.tags)" :key="tag" class="feature-tag">
                # {{ tag }}
              </span>
            </div>

            <div class="card-footer-action">
              <span class="view-details">
                {{ pick('进入详情页', 'View App Details') }}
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
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useI18n } from '../i18n';
import { getProducts, filterTabs } from '../data/products';

const { isEn, pick } = useI18n();
const route = useRoute();
const router = useRouter();
const isAliyun = import.meta.env.VITE_APP_PLATFORM === 'aliyun';
const products = getProducts(isAliyun);

const validKeys = new Set(filterTabs.map(t => t.key));
const currentCategory = ref(
  typeof route.query.category === 'string' && validKeys.has(route.query.category)
    ? route.query.category
    : 'all'
);

watch(
  () => route.query.category,
  (val) => {
    currentCategory.value = typeof val === 'string' && validKeys.has(val) ? val : 'all';
  }
);

const setCategory = (key) => {
  currentCategory.value = key;
  router.replace({
    path: '/apps',
    query: key === 'all' ? {} : { category: key }
  });
};

const filteredProducts = computed(() => {
  if (currentCategory.value === 'all') {
    return products;
  }
  return products.filter(p => p.categories && p.categories.includes(currentCategory.value));
});

onMounted(() => {
  document.title = `${pick('应用中心与产品详情', 'Apps & Product Details')} - ${
    isAliyun ? pick('武汉铭研信息技术有限公司', 'Wuhan Mingyan IT') : pick('糖葫芦应用门户', 'THL Studio')
  }`;
});
</script>

<style scoped>
.apps-page {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  min-height: 75vh;
}

.hero-ambience {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 700px;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
}

.ambience-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
  opacity: 0.35;
}

.orb-1 {
  width: 480px;
  height: 480px;
  top: -120px;
  left: 8%;
  background: radial-gradient(circle, rgba(255, 78, 80, 0.32) 0%, rgba(249, 115, 22, 0.12) 70%, transparent 100%);
}

.orb-2 {
  width: 560px;
  height: 560px;
  top: 60px;
  right: 6%;
  background: radial-gradient(circle, rgba(249, 212, 35, 0.22) 0%, rgba(234, 88, 12, 0.08) 70%, transparent 100%);
}

.products-grid {
  width: 100%;
  max-width: var(--container-max-width);
  padding: 5.5rem 5% 7rem;
  position: relative;
  z-index: 1;
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.apps-eyebrow {
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  color: var(--accent-blue);
  margin-bottom: 0.9rem;
}

.section-header h1 {
  font-size: clamp(2.4rem, 5vw, 3.6rem);
  margin-bottom: 1rem;
  letter-spacing: -0.03em;
}

.section-header p {
  color: var(--text-secondary);
  font-size: 1.12rem;
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.75;
}

.category-tabs {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.6rem;
  margin-top: 2.3rem;
  flex-wrap: wrap;
}

.tab-btn {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 230, 200, 0.08);
  color: var(--text-secondary);
  padding: 0.55rem 1.25rem;
  border-radius: 100px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: var(--transition-base);
  display: inline-flex;
  align-items: center;
  backdrop-filter: blur(12px);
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
.bg-gradient-haw { background: radial-gradient(circle at 50% 50%, #dc2626 0%, #450a0a 62%, #0d0b0a 100%); }
.bg-gradient-reel { background: radial-gradient(circle at 50% 50%, #7c3aed 0%, #1e3a8a 58%, #090b14 100%); }
.bg-gradient-core { background: radial-gradient(circle at 50% 50%, #0891b2 0%, #172554 62%, #060a14 100%); }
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

.dance-product-card .card-content h2 {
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
  animation: apps-dance-orbit 14s linear infinite;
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

@keyframes apps-dance-orbit { to { transform: rotate(360deg); } }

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

.card-content h2 {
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

@media (max-width: 1024px) {
  .grid-container {
    grid-template-columns: 1fr;
  }
  .dance-product-card {
    grid-column: auto;
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .products-grid {
    padding: 4rem 1.5rem 4rem;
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
  .card-content h2 {
    font-size: 1.6rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dance-card-orbit { animation: none; }
}
</style>
