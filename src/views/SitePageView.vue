<script setup lang="ts">
import { computed, nextTick, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ErrorBanner from '@/components/ErrorBanner.vue'
import LoadingState from '@/components/LoadingState.vue'
import MarkdownContent from '@/components/MarkdownContent.vue'
import PublicPageShell from '@/components/PublicPageShell.vue'
import { usePage } from '@/composables/usePage'
import { useAuth } from '@/composables/useAuth'
import { getSitePageByPath } from '@/lib/sitePages'
import { KOFI_URL } from '@/lib/support'

const route = useRoute()
const { user } = useAuth()
const shell = computed(() => (user.value ? 'div' : PublicPageShell))
const router = useRouter()
const { page, loading, initialized, error, fetch, resetPageState } = usePage()

const pageType = computed(() => {
  const match = getSitePageByPath(route.path)
  return match?.type ?? null
})

const updatedLabel = computed(() => {
  if (!page.value?.updated_at) return ''
  return new Date(page.value.updated_at).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
})

async function loadCurrentPage(): Promise<void> {
  if (!pageType.value) {
    await router.replace({ name: 'landing' })
    return
  }

  resetPageState()
  await fetch(pageType.value)
}

onMounted(() => {
  void loadCurrentPage()
})

watch(
  () => route.path,
  () => {
    void loadCurrentPage()
  },
)

// Pages load after navigation, so jump to an in-page anchor (e.g. /about#funding) once it exists.
watch(
  () => [page.value, route.hash] as const,
  async ([loaded, hash]) => {
    if (!loaded || !hash) return
    await nextTick()
    document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  },
)
</script>

<template>
  <component :is="shell">
    <LoadingState v-if="!initialized" />

    <ErrorBanner
      v-else-if="error"
      :message="error"
      :retry-busy="loading"
      @retry="loadCurrentPage"
    />

    <article
      v-else-if="page"
      class="rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <header class="border-b border-slate-200 pb-4">
        <h1 class="text-2xl font-bold text-slate-900 sm:text-3xl">{{ page.title }}</h1>
        <p v-if="updatedLabel" class="mt-2 text-sm text-slate-500">Last updated {{ updatedLabel }}</p>
      </header>

      <MarkdownContent class="mt-6" :source="page.content" />

      <section
        v-if="pageType === 'about'"
        id="funding"
        data-testid="kofi-support"
        class="mt-8 scroll-mt-24 border-t border-slate-200 pt-6"
      >
        <h2 class="text-lg font-semibold text-slate-900">How we are funded</h2>
        <div class="mt-2 space-y-3 text-sm text-slate-600">
          <p>
            Glider Pilot Logbook was created by club glider pilots for glider pilots. It is not a
            commercial enterprise, and we do not intend to charge a recurring fee or subscription.
            However, developing the service and hosting the app have real costs that need to be
            covered.
          </p>
          <p>We have chosen Ko-fi as the way to accept donations that support the service.</p>
          <p>
            If you are able to make a donation, or better still a regular one, we will be able to
            keep supporting fellow glider pilots. Even the smallest donation helps us grow.
          </p>
          <p>Thank you from the Glider Pilot Logbook team.</p>
        </div>
        <a
          :href="KOFI_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-4 inline-flex items-center rounded-md bg-[#72a4f2] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#5a8fe0]"
        >
          Donate via Ko-fi
        </a>
      </section>
    </article>
  </component>
</template>
