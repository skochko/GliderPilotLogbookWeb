<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'
import GliderLogo from '@/components/GliderLogo.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { useStandalone } from '@/composables/useStandalone'
import { useAuth } from '@/composables/useAuth'
import { useFlashMessage } from '@/composables/useFlashMessage'

const { login } = useAuth()
const { message, kind, clear } = useFlashMessage()
const route = useRoute()

function continueWithGoogle(): void {
  const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : ''
  const safeRedirect = redirect.startsWith('/') && !redirect.startsWith('//') ? redirect : ''
  login(safeRedirect ? `${window.location.origin}${safeRedirect}` : undefined)
}

const { standalone } = useStandalone()
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-sky-50 via-white to-slate-50 text-slate-800">
    <div
      v-if="message"
      class="border-b px-4 py-3 text-sm"
      :class="{
        'border-green-200 bg-green-50 text-green-800': kind === 'success',
        'border-red-200 bg-red-50 text-red-800': kind === 'error',
        'border-sky-200 bg-sky-50 text-sky-800': kind === 'info',
      }"
    >
      <div class="mx-auto flex max-w-md items-center justify-between gap-4">
        <span>{{ message }}</span>
        <button type="button" class="font-medium underline" @click="clear">Dismiss</button>
      </div>
    </div>

    <div class="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-12 sm:px-6">
      <header class="mb-8 text-center">
        <RouterLink to="/" class="inline-flex flex-col items-center gap-3 text-lg font-semibold text-sky-800 hover:text-sky-900">
          <GliderLogo size-class="h-12 w-12" label="Glider Pilot Logbook" />
          Glider Pilot Logbook
        </RouterLink>
      </header>

      <section class="rounded-lg border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">
        <h1 class="text-2xl font-bold text-slate-900 sm:text-3xl">Start with Glider Pilot Logbook</h1>
        <p class="mt-3 text-slate-600">
          Use your Google account to create or connect your logbook — no separate password.
        </p>
        <button
          type="button"
          class="mt-8 rounded-md bg-sky-700 px-6 py-3 text-sm font-medium text-white hover:bg-sky-800"
          @click="continueWithGoogle"
        >
          Continue with Google
        </button>
        <p class="mt-6 text-xs text-slate-500">
          By continuing you agree to our
          <RouterLink to="/terms" class="text-sky-700 hover:underline">Terms of Service</RouterLink>
          and
          <RouterLink to="/privacy" class="text-sky-700 hover:underline">Privacy Policy</RouterLink>.
        </p>
      </section>

      <SiteFooter v-if="!standalone" class="mt-10" />
    </div>
  </div>
</template>
