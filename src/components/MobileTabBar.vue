<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'
import { MOBILE_TABS, tabForPath } from '@/lib/mobileNav'

const route = useRoute()

function isActive(path: string): boolean {
  return tabForPath(route.path) === path
}

/** Tapping the tab you are already on scrolls back to the top, like native apps. */
function onTabClick(path: string): void {
  if (route.path === path) window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <nav
    class="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur sm:hidden"
    style="padding-bottom: max(0.25rem, env(safe-area-inset-bottom))"
    aria-label="Tabs"
    data-testid="mobile-tab-bar"
  >
    <ul class="grid grid-cols-5">
      <li v-for="tab in MOBILE_TABS" :key="tab.to">
        <RouterLink
          :to="tab.to"
          class="flex flex-col items-center gap-1 py-2 text-[11px] font-medium transition"
          :class="isActive(tab.to) ? 'text-sky-700' : 'text-slate-500'"
          :aria-current="isActive(tab.to) ? 'page' : undefined"
          @click="onTabClick(tab.to)"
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
