<script setup lang="ts">
import { useStandalone } from '@/composables/useStandalone'
import LandingNav from '@/components/landing/LandingNav.vue'
import SiteFooter from '@/components/SiteFooter.vue'

const { standalone } = useStandalone()
</script>

<template>
  <div class="landing-page min-h-screen">
    <LandingNav />

    <main class="mx-auto max-w-landing px-4 py-8 sm:px-6">
      <slot />
    </main>

    <footer v-if="!standalone" class="mx-auto max-w-landing px-4 pb-10 sm:px-6">
      <SiteFooter />
    </footer>
  </div>
</template>
