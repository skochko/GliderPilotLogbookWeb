<script setup lang="ts">
import SiteLinkItem from '@/components/SiteLinkItem.vue'
import { FOOTER_MAIN_LINKS, LEGAL_LINKS } from '@/lib/siteLinks'

const copyrightYear = new Date().getFullYear()
</script>

<template>
  <footer class="text-sm text-landing-muted" data-testid="site-footer">
    <div v-if="$slots.default" class="mb-4 text-center">
      <slot />
    </div>
    <nav
      class="flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
      aria-label="Footer"
    >
      <SiteLinkItem
        v-for="link in FOOTER_MAIN_LINKS"
        :key="link.label"
        :link="link"
        class="transition hover:text-landing-primary"
      />
    </nav>
    <div
      class="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-landing-muted/80"
    >
      <span>© {{ copyrightYear }} Glider Pilot Logbook</span>
      <SiteLinkItem
        v-for="link in LEGAL_LINKS"
        :key="link.label"
        :link="link"
        class="transition hover:text-landing-primary"
      />
    </div>
  </footer>
</template>
