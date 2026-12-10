import { createRouter, createWebHistory } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { useFlashMessage } from '@/composables/useFlashMessage'
import { applyRouteSeo } from '@/lib/seoTags'
import { authGuardRedirect, demoLinkRedirect, isPublicFastPath } from '@/lib/routeAccess'
import { SITE_PAGE_ROUTES } from '@/lib/sitePages'
import { resetLogbookState } from '@/composables/resetLogbookState'

const sitePageRoutes = SITE_PAGE_ROUTES.map((page) => ({
  path: page.path,
  name: `page-${page.type}`,
  component: () => import('@/views/SitePageView.vue'),
  // Signed-in pilots read these inside the app (header + tab bar), guests in the public shell.
  meta: { publicPage: true, appShellWhenSignedIn: true },
}))

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'landing',
      component: () => import('@/views/LandingView.vue'),
      meta: { guestLanding: true },
    },
    ...sitePageRoutes,
    {
      path: '/help/club-automation-download',
      redirect: '/club/downloads',
    },
    {
      path: '/club/automation',
      redirect: '/club/synchronisation',
    },
    {
      // Share link for clubs (ads, emails): the landing page with the request form open.
      // Not guestLanding, so signed-in pilots can open it too.
      path: '/connect-club',
      name: 'connect-club',
      component: () => import('@/views/LandingView.vue'),
      meta: { publicPage: true },
    },
    {
      // Share link: opens the demo logbook straight away. Signed-in pilots go to their own
      // logbook, unless ?logout=1 (used in emails) asks to sign them out and open the demo.
      path: '/demo',
      name: 'demo',
      component: () => import('@/views/LandingView.vue'),
      beforeEnter: (to) => {
        const { user, loginDemo, logout } = useAuth()
        const { show } = useFlashMessage()
        const signOut =
          to.query.logout === '1'
            ? async () => {
                await logout()
                if (user.value) return false
                resetLogbookState()
                return true
              }
            : undefined
        return demoLinkRedirect(
          user.value,
          loginDemo,
          () => show('The demo logbook is currently unavailable.', 'error'),
          signOut,
        )
      },
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/LoginView.vue'),
      meta: { guest: true },
    },
    {
      // Signed-in pilots see it inside the app (tab bar), guests inside the public page shell.
      path: '/more',
      name: 'more',
      component: () => import('@/views/MoreView.vue'),
    },
    {
      path: '/unsubscribe',
      name: 'unsubscribe',
      component: () => import('@/views/UnsubscribeView.vue'),
      meta: { publicPage: true },
    },
    {
      path: '/club/:token',
      name: 'club-link',
      component: () => import('@/views/ClubLinkView.vue'),
      meta: { publicPage: true },
    },
    {
      path: '/connect',
      name: 'connect',
      component: () => import('@/views/ConnectLogbookView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/logbook/create/manual-guide',
      name: 'logbook-create-manual-guide',
      component: () => import('@/views/CreateLogbookManualGuideView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/logbook/create/:organizationSlug?',
      name: 'logbook-create',
      component: () => import('@/views/CreateLogbookSimpleView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/logbook/setup',
      name: 'logbook-setup',
      component: () => import('@/views/CreateLogbookView.vue'),
      meta: { requiresAuth: true, requiresLogbook: true },
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('@/views/DashboardView.vue'),
      meta: { requiresAuth: true, requiresLogbook: true },
    },
    {
      path: '/flights',
      name: 'flights',
      component: () => import('@/views/FlightsView.vue'),
      meta: { requiresAuth: true, requiresLogbook: true },
    },
    {
      path: '/statistics',
      name: 'statistics',
      component: () => import('@/views/StatisticsView.vue'),
      meta: { requiresAuth: true, requiresLogbook: true },
    },
    {
      path: '/qualification-events',
      name: 'qualification-events',
      component: () => import('@/views/QualificationEventsView.vue'),
      meta: { requiresAuth: true, requiresLogbook: true },
    },
    {
      path: '/club-instructors',
      name: 'club-instructors',
      component: () => import('@/views/ClubInstructorsView.vue'),
      meta: { requiresAuth: true, requiresLogbook: true },
    },
    {
      path: '/flights/new',
      name: 'flight-create',
      component: () => import('@/views/FlightCreateView.vue'),
      meta: { requiresAuth: true, requiresLogbook: true, mobileFullscreenSheet: true },
    },
    {
      path: '/flights/:id',
      name: 'flight-edit',
      component: () => import('@/views/FlightEditView.vue'),
      meta: { requiresAuth: true, requiresLogbook: true, mobileFullscreenSheet: true },
    },
    {
      path: '/settings',
      name: 'settings',
      component: () => import('@/views/SettingsView.vue'),
      meta: { requiresAuth: true, requiresLogbook: true },
    },
    {
      path: '/automation',
      name: 'automation',
      component: () => import('@/views/AutomationView.vue'),
      meta: { requiresAuth: true, requiresLogbook: true },
    },
    {
      path: '/profile',
      name: 'profile',
      component: () => import('@/views/ProfileView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

router.afterEach((to) => {
  applyRouteSeo(to)
})

router.beforeEach(async (to) => {
  const { user, initialized, fetchMe } = useAuth()
  const { show, clear } = useFlashMessage()
  const fast = isPublicFastPath(to.meta)

  const authParam = to.query.auth
  if (authParam === 'success') {
    await fetchMe()
    show('Signed in successfully.', 'success')
    const redirect = authGuardRedirect(to, user.value)
    if (redirect !== true) {
      return typeof redirect === 'string'
        ? { path: redirect, replace: true }
        : { ...redirect, replace: true }
    }
    const query = { ...to.query }
    delete query.auth
    return { path: to.path, query, hash: to.hash, replace: true }
  }
  if (authParam === 'error') {
    clear()
    show('Sign in failed. Please try again.', 'error')
    return { path: '/login', query: {}, replace: true }
  }

  if (!initialized.value) {
    if (fast) {
      void fetchMe().then(() => {
        const redirect = authGuardRedirect(router.currentRoute.value, user.value)
        if (redirect !== true) {
          void router.replace(redirect)
        }
      })
      return true
    }
    await fetchMe()
  }

  const redirect = authGuardRedirect(to, user.value)
  if (redirect !== true) {
    return redirect
  }
  return true
})

export default router
