<script setup lang="ts">
import { computed } from 'vue'
import PublicPageShell from '@/components/PublicPageShell.vue'
import { useAuth } from '@/composables/useAuth'
import SiteLinkItem from '@/components/SiteLinkItem.vue'
import { MORE_GROUPS } from '@/lib/siteLinks'

const { user } = useAuth()
const shell = computed(() => (user.value ? 'div' : PublicPageShell))
const copyrightYear = new Date().getFullYear()
</script>

<template>
  <component :is="shell">
    <h1 class="mb-6 text-2xl font-bold text-slate-900">More</h1>
    <div class="space-y-6">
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
    </div>
    <p class="mt-8 text-center text-xs text-slate-400">© {{ copyrightYear }} Glider Pilot Logbook</p>
  </component>
</template>
