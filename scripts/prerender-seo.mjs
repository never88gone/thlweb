import { readFile, writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(root, 'dist')
const platform = process.env.VITE_APP_PLATFORM || 'cloudflare'
const isAliyun = platform === 'aliyun'
const cfBeaconToken = (process.env.VITE_CF_BEACON_TOKEN || '').trim()

const SITE = isAliyun
  ? {
      origin: 'https://www.myit2017.cn',
      brand: '武汉铭研信息技术有限公司',
      siteTitle: '武汉铭研信息技术有限公司',
      description: '武汉铭研信息技术有限公司官方网站 — 专注于 Apple TV 与 Android TV 大屏交互、macOS 系统级生产力与存储工具、Apple Watch 端侧 AI 及 HarmonyOS NEXT 跨端互联软件研发。',
      contactEmail: 'hsb@myit2017.cn',
      sameAs: ['https://github.com/never88gone', 'https://t.me/tanghulutvos'],
      alternateName: ['Wuhan Mingyan Information Technology Co., Ltd.']
    }
  : {
      origin: 'https://www.thltv.com',
      brand: '糖葫芦工作室 (THL Studio)',
      siteTitle: '糖葫芦应用门户 · THL Studio',
      description: '糖葫芦工作室（THL Studio）官方网站 — 专注于 Apple TV 客厅体感与大屏视听、macOS 极速生产力与系统内核工具、Apple Watch 端侧 AI 及全场景跨端互联应用矩阵。',
      contactEmail: 'support@thltv.com',
      sameAs: ['https://github.com/never88gone', 'https://t.me/tanghulutvos'],
      alternateName: ['糖葫芦工作室', 'THL Studio']
    }

const PRODUCT_DOWNLOAD_URLS = {
  'thl-haw': 'https://testflight.apple.com/join/rkvvdp7J',
  'thl-dance': 'https://testflight.apple.com/join/EvqUqfgC',
  'thl-ntfs': 'https://testflight.apple.com/join/M4m7u1uJ',
  'thl-browser': 'https://testflight.apple.com/join/WpRhUUyp',
  'thl-webplayer': 'https://testflight.apple.com/join/4hp3Nz9Z'
}

const PRIORITY_HIGH = new Set(['thl-haw', 'thl-dance', 'thl-ntfs', 'thl-shot', 'thl-webplayer', 'thl-player'])

async function loadProducts() {
  const source = await readFile(path.join(root, 'src/data/products.js'), 'utf8')
  const patched = source
    .replaceAll('import.meta.env.VITE_APP_PLATFORM', JSON.stringify(platform))
    .replace(/new URL\([^)]+\)\.href/g, '""')
  const encoded = Buffer.from(patched, 'utf8').toString('base64')
  const mod = await import(`data:text/javascript;base64,${encoded}`)
  return mod.getProducts(isAliyun)
}

function escapeHtml(text) {
  return String(text ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function buildOrgJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: SITE.brand,
        alternateName: SITE.alternateName,
        url: `${SITE.origin}/`,
        sameAs: SITE.sameAs,
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'customer support',
            email: SITE.contactEmail
          }
        ]
      },
      {
        '@type': 'WebSite',
        name: SITE.siteTitle,
        url: `${SITE.origin}/`
      }
    ]
  }
}

function buildPageHtml(template, page) {
  let html = template
  const canonicalUrl = `${SITE.origin}${page.path}`
  const title = escapeHtml(page.title)
  const desc = escapeHtml(page.description)
  const ogTitle = escapeHtml(page.ogTitle || page.title)
  const ogImage = `${SITE.origin}/apple-touch-icon.png`
  const jsonLd = JSON.stringify(page.jsonLd).replaceAll('<', '\\u003c')

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
  html = html.replace(/<meta name="description" content="[\s\S]*?" \/>/, `<meta name="description" content="${desc}" />`)
  html = html.replace(/<meta property="og:title" content="[\s\S]*?" \/>/, `<meta property="og:title" content="${ogTitle}" />`)
  html = html.replace(/<meta property="og:description" content="[\s\S]*?" \/>/, `<meta property="og:description" content="${desc}" />`)
  html = html.replace(/<meta property="og:image" content="[\s\S]*?" \/>/, `<meta property="og:image" content="${ogImage}" />`)

  const extraHead = [
    `<link rel="canonical" href="${canonicalUrl}" />`,
    `<meta property="og:url" content="${canonicalUrl}" />`,
    `<meta name="twitter:title" content="${ogTitle}" />`,
    `<meta name="twitter:description" content="${desc}" />`
  ].join('\n    ')

  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `${extraHead}\n    <script type="application/ld+json">${jsonLd}</script>`)

  if (page.fallbackHtml) {
    html = html.replace('<div id="app"></div>', `<div id="app">${page.fallbackHtml}</div>`)
  }

  if (cfBeaconToken && !html.includes('static.cloudflareinsights.com/beacon.min.js')) {
    const beacon = `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"${escapeHtml(cfBeaconToken)}"}'></script>`
    html = html.replace('</body>', `    ${beacon}\n  </body>`)
  }

  return html
}

async function writeRoute(routePath, content) {
  if (routePath === '/') {
    await writeFile(path.join(distDir, 'index.html'), content, 'utf8')
    return
  }
  const dir = path.join(distDir, routePath.replace(/^\/+/, ''))
  await mkdir(dir, { recursive: true })
  await writeFile(path.join(dir, 'index.html'), content, 'utf8')
}

function buildSitemapXml(entries) {
  const rows = entries.map(
    (entry) => `  <url><loc>${SITE.origin}${entry.path}</loc><priority>${entry.priority}</priority></url>`
  )
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join('\n')}\n</urlset>\n`
}

function buildRobotsTxt() {
  return `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${SITE.origin}/sitemap.xml\n`
}

async function main() {
  const template = await readFile(path.join(distDir, 'index.html'), 'utf8')
  const products = await loadProducts()
  const sitemapEntries = []
  const pages = []

  const appLinksHtml = products
    .map(
      (p) =>
        `<li><a href="/app/${escapeHtml(p.id)}">${escapeHtml(p.name)}（${escapeHtml(p.nameEn)}）</a> — ${escapeHtml(p.desc)}</li>`
    )
    .join('\n        ')

  pages.push({
    path: '/',
    priority: '1.0',
    title: SITE.siteTitle,
    description: SITE.description,
    jsonLd: buildOrgJsonLd(),
    fallbackHtml: `
      <main style="max-width:960px;margin:0 auto;padding:48px 20px;font-family:sans-serif;line-height:1.7;">
        <h1>${escapeHtml(SITE.brand)}</h1>
        <p>${escapeHtml(SITE.description)}</p>
        <p><a href="/apps">浏览全部应用</a> · <a href="/testflight">申请 TestFlight 内测</a></p>
        <ul>${appLinksHtml}</ul>
      </main>`
  })

  pages.push({
    path: '/apps',
    priority: '0.9',
    title: `应用中心与产品详情 - ${SITE.siteTitle}`,
    description: `浏览 ${SITE.brand} 旗下全部原生应用，覆盖 Apple TV、Android TV、macOS、iOS、Apple Watch 与 HarmonyOS NEXT。`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `应用中心与产品详情 - ${SITE.brand}`,
      url: `${SITE.origin}/apps`,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: products.map((p, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: p.name,
          url: `${SITE.origin}/app/${p.id}`
        }))
      }
    },
    fallbackHtml: `
      <main style="max-width:960px;margin:0 auto;padding:48px 20px;font-family:sans-serif;line-height:1.7;">
        <h1>应用中心与产品详情</h1>
        <ul>${appLinksHtml}</ul>
      </main>`
  })

  pages.push({
    path: '/testflight',
    priority: '0.8',
    title: `TestFlight 内测申请 - ${SITE.siteTitle}`,
    description: `申请加入 ${SITE.brand} 旗下应用 TestFlight 公测与内测体验。`,
    jsonLd: buildOrgJsonLd(),
    fallbackHtml: `
      <main style="max-width:960px;margin:0 auto;padding:48px 20px;font-family:sans-serif;line-height:1.7;">
        <h1>TestFlight 内测申请</h1>
        <p>访问 ${escapeHtml(SITE.brand)} 的 TestFlight 申请页面加入公测或提交购买订单凭证。</p>
        <p><a href="/apps">返回应用中心</a></p>
      </main>`
  })

  for (const product of products) {
    const appPath = `/app/${product.id}`
    const privacyPath = `/privacy/${product.id}`
    const downloadUrl = PRODUCT_DOWNLOAD_URLS[product.id] || `${SITE.origin}${appPath}`
    const tagsText = (product.tags || []).join('、')
    const platformsText = (product.platforms || []).join(' / ')

    pages.push({
      path: appPath,
      priority: PRIORITY_HIGH.has(product.id) ? '0.9' : '0.8',
      title: `${product.name} (${product.nameEn}) | ${SITE.siteTitle}`,
      description: product.desc,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'SoftwareApplication',
            name: product.name,
            alternateName: product.nameEn,
            description: product.desc,
            operatingSystem: platformsText,
            applicationCategory: product.id === 'thl-player' ? 'DeveloperApplication' : 'MultimediaApplication',
            url: `${SITE.origin}${appPath}`,
            downloadUrl,
            publisher: {
              '@type': 'Organization',
              name: SITE.brand,
              url: `${SITE.origin}/`
            }
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE.origin}/` },
              { '@type': 'ListItem', position: 2, name: '应用中心', item: `${SITE.origin}/apps` },
              { '@type': 'ListItem', position: 3, name: product.name, item: `${SITE.origin}${appPath}` }
            ]
          }
        ]
      },
      fallbackHtml: `
        <main style="max-width:960px;margin:0 auto;padding:48px 20px;font-family:sans-serif;line-height:1.7;">
          <nav><a href="/">首页</a> / <a href="/apps">应用中心</a> / <span>${escapeHtml(product.name)}</span></nav>
          <h1>${escapeHtml(product.name)}（${escapeHtml(product.nameEn)}）</h1>
          <p>${escapeHtml(product.desc)}</p>
          <p>支持平台：${escapeHtml(platformsText)}</p>
          <p>核心特性：${escapeHtml(tagsText)}</p>
          <p><a href="${escapeHtml(downloadUrl)}">获取与公测入口</a> · <a href="${escapeHtml(privacyPath)}">隐私政策</a></p>
        </main>`
    })

    pages.push({
      path: privacyPath,
      priority: '0.5',
      title: `${product.name} 隐私政策 | ${SITE.siteTitle}`,
      description: `了解 ${product.name}（${product.nameEn}）在设备端处理数据、系统权限与隐私保护方面的完整声明。`,
      jsonLd: buildOrgJsonLd(),
      fallbackHtml: `
        <main style="max-width:960px;margin:0 auto;padding:48px 20px;font-family:sans-serif;line-height:1.7;">
          <nav><a href="/app/${escapeHtml(product.id)}">返回 ${escapeHtml(product.name)}</a></nav>
          <h1>${escapeHtml(product.name)} 隐私政策</h1>
          <p>本页面说明 ${escapeHtml(product.name)}（${escapeHtml(product.nameEn)}）的数据处理边界、本地存储与联系支持邮箱（${escapeHtml(SITE.contactEmail)}）。</p>
        </main>`
    })
  }

  for (const page of pages) {
    await writeRoute(page.path, buildPageHtml(template, page))
    sitemapEntries.push({ path: page.path, priority: page.priority })
  }

  await writeFile(path.join(distDir, 'sitemap.xml'), buildSitemapXml(sitemapEntries), 'utf8')
  await writeFile(path.join(distDir, 'robots.txt'), buildRobotsTxt(), 'utf8')

  console.log(`[prerender-seo] platform=${platform} origin=${SITE.origin} pages=${pages.length} beacon=${cfBeaconToken ? 'enabled' : 'off'}`)
}

main().catch((err) => {
  console.error('[prerender-seo] failed:', err)
  process.exit(1)
})
