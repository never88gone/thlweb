import { ref, computed } from 'vue'

const STORAGE_KEY = 'thl_locale_preference'

/**
 * 依据浏览器首选语言列表自动判定初始站点语言：
 * - 若浏览器语言以 zh 开头（zh / zh-CN / zh-TW / zh-HK / zh-Hans 等），返回 'zh'
 * - 其他非中文浏览器（如 en / en-US / ja / fr 等）自动切换为英文 'en'
 */
export function detectBrowserLocale() {
  if (typeof navigator === 'undefined') return 'zh'
  const candidates = Array.isArray(navigator.languages) && navigator.languages.length > 0
    ? navigator.languages
    : [navigator.language || navigator.userLanguage || 'zh-CN']

  for (const lang of candidates) {
    if (!lang) continue
    const normalized = String(lang).trim().toLowerCase()
    if (!normalized) continue
    if (normalized.startsWith('zh')) return 'zh'
    return 'en'
  }
  return 'zh'
}

function readStoredPreference() {
  if (typeof window === 'undefined') return 'auto'
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'zh' || saved === 'en' || saved === 'auto') {
      return saved
    }
  } catch {
    // 忽略无痕模式或存储禁用错误
  }
  return 'auto'
}

const localePreference = ref(readStoredPreference())
const browserLocale = ref(detectBrowserLocale())

const locale = computed(() => {
  if (localePreference.value === 'zh' || localePreference.value === 'en') {
    return localePreference.value
  }
  return browserLocale.value
})

const isEn = computed(() => locale.value === 'en')

function syncDocumentMeta(lang) {
  if (typeof document === 'undefined') return
  const isAliyun = import.meta.env.VITE_APP_PLATFORM === 'aliyun'
  document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN'
  const metaDesc = document.querySelector('meta[name="description"]')
  if (metaDesc) {
    if (isAliyun) {
      metaDesc.setAttribute(
        'content',
        lang === 'en'
          ? 'Wuhan Mingyan Information Technology Co., Ltd. — Native software engineering across Apple TV living-room motion apps, macOS system tools (FSKit/Rust), edge AI, and cross-platform connectivity.'
          : '武汉铭研信息技术有限公司官方网站 — 专注于 Apple TV 与 Android TV 大屏交互、macOS 系统级生产力与存储工具、Apple Watch 端侧 AI 及 HarmonyOS NEXT 跨端互联软件研发。'
      )
    } else {
      metaDesc.setAttribute(
        'content',
        lang === 'en'
          ? 'THL Studio (Tanghulu) — Crafting native Apple TV & Android TV living-room experiences, macOS productivity & system tools, on-device watchOS AI, and seamless cross-device software.'
          : '糖葫芦工作室（THL Studio）官方网站 — 专注于 Apple TV 客厅体感与大屏视听、macOS 极速生产力与系统内核工具、Apple Watch 端侧 AI 及全场景跨端互联应用矩阵。'
      )
    }
  }
}

export function setLocale(mode) {
  const nextMode = mode === 'zh' || mode === 'en' ? mode : 'auto'
  localePreference.value = nextMode
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, nextMode)
    } catch {
      // ignore storage errors
    }
  }
  syncDocumentMeta(locale.value)
}

export function toggleLocale() {
  setLocale(isEn.value ? 'zh' : 'en')
}

export function initI18n() {
  browserLocale.value = detectBrowserLocale()
  syncDocumentMeta(locale.value)
  if (typeof window !== 'undefined') {
    window.addEventListener('languagechange', () => {
      browserLocale.value = detectBrowserLocale()
      if (localePreference.value === 'auto') {
        syncDocumentMeta(locale.value)
      }
    })
  }
}

export function useI18n() {
  const pick = (zh, en) => (isEn.value ? en : zh)
  const t = (pair) => {
    if (pair && typeof pair === 'object' && ('zh' in pair || 'en' in pair)) {
      return isEn.value ? (pair.en ?? pair.zh) : (pair.zh ?? pair.en)
    }
    return pair
  }
  return {
    locale,
    localePreference,
    browserLocale,
    isEn,
    setLocale,
    toggleLocale,
    pick,
    t
  }
}
