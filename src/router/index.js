import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/apps',
    name: 'Apps',
    component: () => import('../pages/Apps.vue')
  },
  {
    path: '/products',
    redirect: '/apps'
  },
  {
    path: '/app/thl-dance',
    name: 'DanceShowcase',
    component: () => import('../pages/DanceShowcase.vue')
  },
  {
    path: '/thldance',
    redirect: '/app/thl-dance'
  },
  {
    path: '/app/:appid',
    name: 'AppDetail',
    component: () => import('../pages/AppDetail.vue'),
    props: true
  },
  {
    path: '/dashboard/:appid',
    redirect: to => ({ path: `/app/${to.params.appid}` })
  },
  {
    path: '/privacy/:appid',
    name: 'PrivacyDetail',
    component: () => import('../pages/PrivacyDetail.vue'),
    props: true
  },
  {
    path: '/privacy',
    redirect: '/privacy/thl-dance'
  },
  {
    path: '/privacy-policy',
    redirect: '/privacy/thl-dance'
  },
  {
    path: '/thldance/privacy',
    redirect: '/privacy/thl-dance'
  },
  {
    path: '/thlshot',
    redirect: '/app/thl-shot'
  },
  {
    path: '/thlshot/privacy',
    redirect: '/privacy/thl-shot'
  },
  {
    path: '/thl-shot/privacy',
    redirect: '/privacy/thl-shot'
  },
  {
    path: '/thlntfs',
    redirect: '/app/thl-ntfs'
  },
  {
    path: '/thlntfs/privacy',
    redirect: '/privacy/thl-ntfs'
  },
  {
    path: '/thl-ntfs/privacy',
    redirect: '/privacy/thl-ntfs'
  },
  {
    path: '/thlwebplayer',
    redirect: '/app/thl-webplayer'
  },
  {
    path: '/thlreel',
    redirect: '/app/thl-webplayer'
  },
  {
    path: '/reel',
    redirect: '/app/thl-webplayer'
  },
  {
    path: '/thlwebplayer/privacy',
    redirect: '/privacy/thl-webplayer'
  },
  {
    path: '/thl-webplayer/privacy',
    redirect: '/privacy/thl-webplayer'
  },
  {
    path: '/thlplayer',
    redirect: '/app/thl-player'
  },
  {
    path: '/thlplayer/privacy',
    redirect: '/privacy/thl-player'
  },
  {
    path: '/thl-player/privacy',
    redirect: '/privacy/thl-player'
  },
  ...(import.meta.env.VITE_APP_PLATFORM === 'aliyun' ? [] : [
    {
      path: '/thlhaw',
      redirect: '/app/thl-haw'
    },
    {
      path: '/thlhaw/privacy',
      redirect: '/privacy/thl-haw'
    },
    {
      path: '/thl-haw/privacy',
      redirect: '/privacy/thl-haw'
    }
  ]),
  {
    path: '/testflight',
    name: 'TestFlightApply',
    component: () => import('../pages/TestFlightApply.vue')
  },
  {
    path: '/testflight/:appId',
    name: 'TestFlightApplyApp',
    component: () => import('../pages/TestFlightApply.vue'),
    props: true
  },
  {
    path: '/admin',
    name: 'Admin',
    component: () => import('../pages/Admin.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0, behavior: 'smooth' }
    }
  }
})

router.afterEach((to) => {
  if (typeof document === 'undefined' || typeof window === 'undefined') return
  const origin = window.location.origin
  const canonicalHref = `${origin}${to.path === '/' ? '/' : to.path}`
  let link = document.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', canonicalHref)
})

export default router
