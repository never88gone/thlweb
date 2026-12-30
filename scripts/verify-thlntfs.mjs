import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

async function source(relativePath) {
  return readFile(path.join(root, relativePath), 'utf8')
}

async function collectJavaScript(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const chunks = []
  for (const entry of entries) {
    const target = path.join(directory, entry.name)
    if (entry.isDirectory()) chunks.push(await collectJavaScript(target))
    if (entry.isFile() && entry.name.endsWith('.js')) chunks.push(await readFile(target, 'utf8'))
  }
  return chunks.join('\n')
}

// 1. 验证路由配置
const router = await source('src/router/index.js')
for (const route of ['/thlntfs', '/thlntfs/privacy', '/thl-ntfs/privacy']) {
  assert.ok(router.includes(route), `missing THLNTFS route: ${route}`)
}

// 2. 验证 App.vue 全局链接
const app = await source('src/App.vue')
assert.ok(app.includes('to="/app/thl-ntfs"'), 'footer is missing the THLNTFS app link')
assert.ok(app.includes('to="/privacy/thl-ntfs"'), 'footer is missing the THLNTFS privacy link')

// 3. 验证首页与产品目录配置
const home = await source('src/pages/Home.vue')
assert.ok(home.includes('/apps'), 'Home.vue must link to /apps directory')
assert.ok(!home.includes("'thl-ntfs'"), 'Home.vue should not hardcode specific app listings')

const catalog = await source('src/data/products.js')
assert.ok(catalog.includes("'thl-ntfs'"), 'products.js is missing thl-ntfs product')
assert.ok(catalog.includes('bg-gradient-ntfs'), 'products.js is missing bg-gradient-ntfs')

// 4. 验证 AppDetail.vue
const appDetail = await source('src/pages/AppDetail.vue')
assert.ok(appDetail.includes("'thl-ntfs'"), 'AppDetail.vue is missing thl-ntfs in APP_META')
assert.ok(appDetail.includes('NtfsReadme'), 'AppDetail.vue is missing NtfsReadme component')
assert.ok(appDetail.includes("'thl-ntfs': 'macOS 15.4+'"), 'AppDetail.vue must match macOS 15.4 minimum version')

// 5. 验证 NtfsReadme.vue 核心内容
const ntfsReadme = await source('src/components/NtfsReadme.vue')
for (const phrase of ['Apple 原生 FSKit', '纯 Rust', 'App Sandbox', '磁盘工具', 'https://testflight.apple.com/join/M4m7u1uJ']) {
  assert.ok(ntfsReadme.includes(phrase), `NtfsReadme.vue missing: ${phrase}`)
}

// 6. 验证 PrivacyDetail.vue
const privacy = await source('src/pages/PrivacyDetail.vue')
for (const phrase of [
  "'thl-ntfs'",
  'THLNTFS',
  'FSKit',
  'NSOpenPanel',
  'PrivacyInfo.xcprivacy',
  'support@thltv.com'
]) {
  assert.ok(privacy.includes(phrase), `THLNTFS privacy policy is missing: ${phrase}`)
}

// 7. 验证生产构建产物
const compiledJavaScript = await collectJavaScript(path.join(root, 'dist'))
for (const phrase of ['THLNTFS', 'rust-fs-ntfs', 'support@thltv.com']) {
  assert.ok(compiledJavaScript.includes(phrase), `production bundle is missing: ${phrase}`)
}

console.log('THLNTFS routes, landing showcase and privacy policy verified successfully!')
