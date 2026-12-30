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

// 1. 路由别名校验
const router = await source('src/router/index.js')
for (const route of [
  '/thlwebplayer',
  '/thlreel',
  '/reel',
  '/thlwebplayer/privacy',
  '/thl-webplayer/privacy',
  '/thlplayer',
  '/thlplayer/privacy',
  '/thl-player/privacy'
]) {
  assert.ok(router.includes(route), `missing route alias: ${route}`)
}

// 2. 全局导航与双站点均展示
const app = await source('src/App.vue')
assert.ok(app.includes('to="/app/thl-webplayer"'), 'App.vue missing thl-webplayer link')
assert.ok(app.includes('to="/app/thl-player"'), 'App.vue missing thl-player link')
assert.ok(app.includes('to="/privacy/thl-webplayer"'), 'App.vue missing thl-webplayer privacy link')
assert.ok(app.includes('to="/privacy/thl-player"'), 'App.vue missing thl-player privacy link')

// 3. 双向互联与不泄露内网凭证
const reelReadme = await source('src/components/WebPlayerReadme.vue')
const coreReadme = await source('src/components/ThlPlayerReadme.vue')
assert.ok(reelReadme.includes('to="/app/thl-player"'), 'WebPlayerReadme must link to /app/thl-player')
assert.ok(coreReadme.includes('to="/app/thl-webplayer"'), 'ThlPlayerReadme must link to /app/thl-webplayer')
for (const secret of ['myitgit.cpolar.cn', 'glpat-', 'localhost:8900']) {
  assert.ok(!reelReadme.includes(secret), `WebPlayerReadme must not leak internal URL/token: ${secret}`)
  assert.ok(!coreReadme.includes(secret), `ThlPlayerReadme must not leak internal URL/token: ${secret}`)
}

// 4. 构建产物、双站 SEO 预渲染与 Sitemap
const compiledJavaScript = await collectJavaScript(path.join(root, 'dist'))
for (const required of [
  '糖葫芦 Reel',
  'THLPlayer',
  'https://testflight.apple.com/join/4hp3Nz9Z',
  'https://github.com/GhostenEditor/Ghosten-Player/releases/latest',
  'FFmpeg 9.0.2',
  'thlplayer_flutter'
]) {
  assert.ok(compiledJavaScript.includes(required), `dist bundle (${platform}) missing: ${required}`)
}

for (const secret of ['myitgit.cpolar.cn', 'glpat-', 'localhost:8900']) {
  assert.ok(!compiledJavaScript.includes(secret), `dist bundle (${platform}) leaked internal URL/token: ${secret}`)
}

const sitemap = await source('dist/sitemap.xml')
assert.ok(sitemap.includes(`${expectedOrigin}/app/thl-webplayer`), `${platform} sitemap missing thl-webplayer`)
assert.ok(sitemap.includes(`${expectedOrigin}/app/thl-player`), `${platform} sitemap missing thl-player`)
assert.ok(sitemap.includes(`${expectedOrigin}/privacy/thl-webplayer`), `${platform} sitemap missing thl-webplayer privacy`)
assert.ok(sitemap.includes(`${expectedOrigin}/privacy/thl-player`), `${platform} sitemap missing thl-player privacy`)

const reelHtml = await source('dist/app/thl-webplayer/index.html')
assert.ok(reelHtml.includes(`rel="canonical" href="${expectedOrigin}/app/thl-webplayer"`), `${platform} reel canonical mismatch`)
assert.ok(reelHtml.includes('SoftwareApplication'), `${platform} reel JSON-LD missing`)

const coreHtml = await source('dist/app/thl-player/index.html')
assert.ok(coreHtml.includes(`rel="canonical" href="${expectedOrigin}/app/thl-player"`), `${platform} core canonical mismatch`)
assert.ok(coreHtml.includes('DeveloperApplication'), `${platform} core JSON-LD should use DeveloperApplication`)

assert.ok(await exists('dist/privacy/thl-webplayer/index.html'), `${platform} missing prerendered thl-webplayer privacy`)
assert.ok(await exists('dist/privacy/thl-player/index.html'), `${platform} missing prerendered thl-player privacy`)

console.log(`THL Reel & THLPlayer verified for platform=${platform} (${expectedOrigin})!`)
