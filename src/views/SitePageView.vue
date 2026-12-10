<script setup lang="ts">
import { computed, onMounted, watch } from 'vue'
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
        data-testid="kofi-support"
        class="mt-8 border-t border-slate-200 pt-6"
      >
        <h2 class="text-lg font-semibold text-slate-900">Support Glider Pilot Logbook</h2>
        <p class="mt-2 text-sm text-slate-600">
          The logbook is free to use. If you find it useful, you can support the project through Ko-fi. Your contributions help cover server costs and ongoing development.
        </p>
        <a
          :href="KOFI_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-4 inline-flex items-center rounded-md bg-[#72a4f2] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#5a8fe0]"
        >
          Support on Ko-fi
        </a>
      </section>
    </article>
  </component>
</template>
