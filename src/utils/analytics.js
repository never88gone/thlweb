const TRACKED_HOSTS = [
  { match: 'testflight.apple.com', event: 'cta_testflight_click' },
  { match: 'apps.apple.com', event: 'cta_appstore_click' },
  { match: 'play.google.com', event: 'cta_googleplay_click' },
  { match: 'github.com', event: 'cta_github_click' },
  { match: 't.me', event: 'cta_telegram_click' }
]

const ANALYTICS_ENDPOINT = import.meta.env.VITE_ANALYTICS_ENDPOINT || ''

function sendEvent(name, payload) {
  if (typeof window === 'undefined') return

  if (typeof window.plausible === 'function') {
    try {
      window.plausible(name, { props: payload })
    } catch {
    }
  }

  if (typeof window.gtag === 'function') {
    try {
      window.gtag('event', name, payload)
    } catch {
    }
  }

  if (ANALYTICS_ENDPOINT && typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
    try {
      const body = JSON.stringify({ event: name, ...payload, ts: Date.now() })
      navigator.sendBeacon(ANALYTICS_ENDPOINT, new Blob([body], { type: 'application/json' }))
    } catch {
    }
  }
}

export function trackOutboundClick(event) {
  const anchor = event?.target?.closest?.('a[href]')
  if (!anchor) return

  const rawHref = anchor.getAttribute('href') || ''
  if (!rawHref.startsWith('http://') && !rawHref.startsWith('https://')) return

  let url
  try {
    url = new URL(rawHref)
  } catch {
    return
  }

  const rule = TRACKED_HOSTS.find((item) => url.hostname === item.match || url.hostname.endsWith(`.${item.match}`))
  if (!rule) return

  sendEvent(rule.event, {
    href: url.href,
    path: window.location.pathname,
    label: (anchor.textContent || '').trim().slice(0, 80),
    platform: import.meta.env.VITE_APP_PLATFORM || 'default'
  })
}

export function installOutboundTracking() {
  if (typeof document === 'undefined') return () => {}
  document.addEventListener('click', trackOutboundClick, { capture: true, passive: true })
  return () => {
    document.removeEventListener('click', trackOutboundClick, { capture: true })
  }
}
