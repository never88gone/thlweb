import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const platform = process.env.VITE_APP_PLATFORM || 'cloudflare'
const isAliyun = platform === 'aliyun'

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
for (const route of ['/thlhaw', '/thlhaw/privacy', '/thl-haw/privacy']) {
  assert.ok(router.includes(route), `missing THLRedLook route: ${route}`)
}

// 2. 验证 App.vue 全局链接门控
const app = await source('src/App.vue')
assert.ok(app.includes('v-if="!isAliyun" to="/app/thl-haw"'), 'footer must gate thl-haw app link to non-aliyun')
assert.ok(app.includes('v-if="!isAliyun" to="/privacy/thl-haw"'), 'footer must gate thl-haw privacy link to non-aliyun')

// 3. 验证 Home.vue 不硬编码具体应用
const home = await source('src/pages/Home.vue')
assert.ok(!home.includes("'thl-haw'"), 'Home.vue should not hardcode specific app listings')

// 4. 验证 products.js 双站点隔离
const catalog = await source('src/data/products.js')
assert.ok(catalog.includes("'thl-haw'"), 'products.js is missing thl-haw')
assert.ok(catalog.includes("CLOUDFLARE_ONLY_PRODUCT_IDS = new Set(['thl-dytv', 'thl-haw'])"), 'products.js must isolate thl-haw from aliyun')

// 5. 验证 AppDetail.vue 与 HawReadme.vue
const appDetail = await source('src/pages/AppDetail.vue')
assert.ok(appDetail.includes("'thl-haw'"), 'AppDetail.vue missing thl-haw')
assert.ok(appDetail.includes('HawReadme'), 'AppDetail.vue missing HawReadme')
assert.ok(appDetail.includes('isAliyun && appid === \'thl-haw\''), 'AppDetail.vue must block thl-haw on aliyun')

const hawReadme = await source('src/components/HawReadme.vue')
for (const phrase of [
  'https://testflight.apple.com/join/rkvvdp7J',
  'https://github.com/never88gone/THLRedGuo/releases',
  'https://t.me/tanghulutvos',
  'THLData/'
]) {
  assert.ok(hawReadme.includes(phrase), `HawReadme.vue missing: ${phrase}`)
}

// 6. 验证生产构建产物严格隔离
const compiledJavaScript = await collectJavaScript(path.join(root, 'dist'))
if (isAliyun) {
  for (const forbidden of ['糖葫芦Haw', 'THLRedLook', 'https://testflight.apple.com/join/rkvvdp7J', 'THLRedGuo']) {
    assert.ok(!compiledJavaScript.includes(forbidden), `aliyun (myit2017.cn) bundle must NOT contain: ${forbidden}`)
  }
  console.log('THLRedLook (糖葫芦Haw) aliyun isolation verified: excluded from myit2017.cn build!')
} else {
  for (const required of ['糖葫芦Haw', 'THLRedLook', 'https://testflight.apple.com/join/rkvvdp7J', 'THLData/']) {
    assert.ok(compiledJavaScript.includes(required), `cloudflare (thltv.com) bundle is missing: ${required}`)
  }
  console.log('THLRedLook (糖葫芦Haw) cloudflare showcase verified: included in thltv.com build!')
}
