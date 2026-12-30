import assert from 'node:assert/strict'
import { access, readdir, readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const platform = process.env.VITE_APP_PLATFORM || 'cloudflare'
const isAliyun = platform === 'aliyun'
const expectedOrigin = isAliyun ? 'https://www.myit2017.cn' : 'https://www.thltv.com'

async function source(relativePath) {
  return readFile(path.join(root, relativePath), 'utf8')
}

async function exists(relativePath) {
  try {
    await access(path.join(root, relativePath))
    return true
  } catch {
    return false
  }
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

// 1. 路由别名校验（仅保留 thl-webplayer）
const router = await source('src/router/index.js')
for (const route of ['/thlwebplayer', '/thlreel', '/reel', '/thlwebplayer/privacy', '/thl-webplayer/privacy']) {
  assert.ok(router.includes(route), `missing route alias: ${route}`)
}
for (const forbiddenRoute of ['/thlplayer', '/app/thl-player', '/privacy/thl-player']) {
  assert.ok(!router.includes(forbiddenRoute), `router must not expose removed route: ${forbiddenRoute}`)
}

// 2. 全局导航
const app = await source('src/App.vue')
assert.ok(app.includes('to="/app/thl-webplayer"'), 'App.vue missing thl-webplayer link')
assert.ok(app.includes('to="/privacy/thl-webplayer"'), 'App.vue missing thl-webplayer privacy link')
assert.ok(!app.includes('thl-player'), 'App.vue must not link to thl-player')

// 3. 构建产物中绝不包含 Ghosten-Player、THLPlayer 及内网地址
const compiledJavaScript = await collectJavaScript(path.join(root, 'dist'))
assert.ok(compiledJavaScript.includes('糖葫芦 Reel'), `dist bundle (${platform}) missing 糖葫芦 Reel`)
assert.ok(compiledJavaScript.includes('https://testflight.apple.com/join/4hp3Nz9Z'), `dist bundle (${platform}) missing TestFlight link`)

const lowerBundle = compiledJavaScript.toLowerCase()
for (const forbidden of [
  'ghosten-player',
  'ghosten player',
  'ghosteneditor',
  'thlplayer',
  'thl-player',
  'thlplayer_flutter',
  'myitgit.cpolar.cn',
  'glpat-',
  'localhost:8900'
]) {
  assert.ok(!lowerBundle.includes(forbidden), `dist bundle (${platform}) must NOT contain: ${forbidden}`)
}

// 4. 双站 SEO 预渲染与 Sitemap
const sitemap = await source('dist/sitemap.xml')
assert.ok(sitemap.includes(`${expectedOrigin}/app/thl-webplayer`), `${platform} sitemap missing thl-webplayer`)
assert.ok(sitemap.includes(`${expectedOrigin}/privacy/thl-webplayer`), `${platform} sitemap missing thl-webplayer privacy`)
assert.ok(!sitemap.includes('thl-player'), `${platform} sitemap must NOT include thl-player`)

const reelHtml = await source('dist/app/thl-webplayer/index.html')
assert.ok(reelHtml.includes(`rel="canonical" href="${expectedOrigin}/app/thl-webplayer"`), `${platform} reel canonical mismatch`)
assert.ok(reelHtml.includes('SoftwareApplication'), `${platform} reel JSON-LD missing`)

assert.ok(await exists('dist/privacy/thl-webplayer/index.html'), `${platform} missing prerendered thl-webplayer privacy`)
assert.ok(!(await exists('dist/app/thl-player/index.html')), `${platform} must NOT prerender /app/thl-player`)
assert.ok(!(await exists('dist/privacy/thl-player/index.html')), `${platform} must NOT prerender /privacy/thl-player`)

console.log(`THL Reel verified (no Ghosten / THLPlayer) for platform=${platform} (${expectedOrigin})!`)
