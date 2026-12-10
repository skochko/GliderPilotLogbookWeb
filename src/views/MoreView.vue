<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import PublicPageShell from '@/components/PublicPageShell.vue'
import SiteLinkItem from '@/components/SiteLinkItem.vue'
import { resetLogbookState } from '@/composables/resetLogbookState'
import { useAuth } from '@/composables/useAuth'
import { useProfile } from '@/composables/useProfile'
import { usePwaInstall } from '@/composables/usePwaInstall'
import { MORE_GROUPS, type SiteLink } from '@/lib/siteLinks'

const { user, mutating, logout } = useAuth()
const { profile } = useProfile()
const { canInstall, install } = usePwaInstall()
const router = useRouter()

const shell = computed(() => (user.value ? 'div' : PublicPageShell))
const copyrightYear = new Date().getFullYear()

/** App screens, shown to signed-in pilots with a logbook. */
const appLinks = computed<SiteLink[]>(() => {
  if (!user.value?.has_logbook) return []
  return [
    { label: 'Settings', to: '/settings' },
    { label: 'Automation', to: '/automation' },
    ...(profile.value?.capabilities?.can_view_club_instructor_reports
      ? [{ label: 'Club Instructors', to: '/club-instructors' }]
      : []),
  ]
})

async function onLogout(): Promise<void> {
  await logout()
  if (!user.value) {
    resetLogbookState()
    await router.replace({ name: 'landing' })
  }
}
</script>

<template>
  <component :is="shell">
    <h1 class="mb-6 text-2xl font-bold text-slate-900" :class="user ? 'hidden sm:block' : ''">
      More
    </h1>
    <div class="space-y-6">
      <RouterLink
        v-if="user"
        to="/profile"
        data-testid="more-profile"
        class="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 transition hover:bg-slate-50"
      >
        <span
          class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-100 text-base font-semibold text-sky-800"
          aria-hidden="true"
        >
          {{ (user.name || user.email).slice(0, 1).toUpperCase() }}
        </span>
        <span class="min-w-0 flex-1">
          <span class="block truncate text-sm font-semibold text-slate-900">{{ user.name || 'Profile' }}</span>
          <span class="block truncate text-xs text-slate-500">{{ user.email }}</span>
        </span>
        <span class="text-slate-400" aria-hidden="true">›</span>
      </RouterLink>

      <section v-if="appLinks.length || canInstall" data-testid="more-App">
        <ul class="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
          <li v-for="link in appLinks" :key="link.label">
            <SiteLinkItem
              :link="link"
              class="flex items-center justify-between px-4 py-3.5 text-sm font-medium text-slate-800 transition hover:bg-slate-50"
            >
              <span>{{ link.label }}</span>
              <span class="text-slate-400" aria-hidden="true">›</span>
            </SiteLinkItem>
          </li>
          <li v-if="canInstall">
            <button
              type="button"
              class="flex w-full items-center justify-between px-4 py-3.5 text-left text-sm font-medium text-sky-700 transition hover:bg-slate-50"
              @click="install"
            >
              <span>Install app</span>
              <span aria-hidden="true">⤓</span>
            </button>
          </li>
        </ul>
      </section>

      <section v-for="group in MORE_GROUPS" :key="group.title" :data-testid="`more-${group.title}`">
        <h2 class="mb-2 px-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
          {{ group.title }}
        </h2>
        <ul class="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
          <li v-for="link in group.links" :key="link.label">
            <SiteLinkItem
              :link="link"
              class="flex items-center justify-between px-4 py-3.5 text-sm font-medium text-slate-800 transition hover:bg-slate-50"
            >
              <span>{{ link.label }}</span>
              <span class="text-slate-400" aria-hidden="true">{{ link.href ? '↗' : '›' }}</span>
            </SiteLinkItem>
          </li>
        </ul>
      </section>

      <button
        v-if="user"
        type="button"
        data-testid="more-logout"
        class="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-medium text-red-700 transition hover:bg-red-50 disabled:opacity-60"
        :disabled="mutating"
        @click="onLogout"
      >
        {{ user.is_demo ? 'Exit demo' : 'Log out' }}
      </button>
    </div>
    <p class="mt-8 text-center text-xs text-slate-400">© {{ copyrightYear }} Glider Pilot Logbook</p>
  </component>
</template>
