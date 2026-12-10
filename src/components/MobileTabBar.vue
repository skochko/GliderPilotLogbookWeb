<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'
import { getSitePageByPath } from '@/lib/sitePages'

const route = useRoute()

const tabs = [
  { to: '/dashboard', label: 'Dashboard', icon: 'M3 12l9-8 9 8M5 10v10h5v-6h4v6h5V10' },
  { to: '/flights', label: 'Flights', icon: 'M2 16l20-6-20-6 4 6-4 6zm4-6h8' },
  { to: '/statistics', label: 'Statistics', icon: 'M4 20V10m6 10V4m6 16v-7m4 7H2' },
  { to: '/more', label: 'More', icon: 'M5 12h.01M12 12h.01M19 12h.01' },
] as const

function isActive(path: string): boolean {
  // Info pages are opened from More, so keep More highlighted there.
  if (path === '/more' && getSitePageByPath(route.path)) return true
  if (path === '/flights') return route.path === '/flights' || /^\/flights\/\d/.test(route.path)
  return route.path === path || route.path.startsWith(`${path}/`)
}
</script>

<template>
  <nav
    class="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur sm:hidden"
    style="padding-bottom: max(0.25rem, env(safe-area-inset-bottom))"
    aria-label="Tabs"
    data-testid="mobile-tab-bar"
  >
    <ul class="grid grid-cols-4">
      <li v-for="tab in tabs" :key="tab.to">
        <RouterLink
          :to="tab.to"
          class="flex flex-col items-center gap-1 py-2 text-[11px] font-medium transition"
          :class="isActive(tab.to) ? 'text-sky-700' : 'text-slate-500'"
          :aria-current="isActive(tab.to) ? 'page' : undefined"
        >
          <svg
            class="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            :stroke-width="tab.to === '/more' ? 3 : 1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path :d="tab.icon" />
          </svg>
          <span>{{ tab.label }}</span>
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>
