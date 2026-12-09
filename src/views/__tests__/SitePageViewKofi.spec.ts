import { flushPromises, mount } from '@vue/test-utils'
import { ref } from 'vue'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import SitePageView from '@/views/SitePageView.vue'

const route = vi.hoisted(() => ({ path: '/about' }))
vi.mock('vue-router', () => ({ useRoute: () => route, useRouter: () => ({ replace: vi.fn() }) }))

vi.mock('@/composables/usePage', () => ({
  usePage: () => ({
    page: ref({ title: 'Page', content: 'Text', updated_at: null }),
    loading: ref(false),
    initialized: ref(true),
    error: ref(null),
    fetch: vi.fn(),
    resetPageState: vi.fn(),
  }),
}))

function mountView() {
  return mount(SitePageView, {
    global: {
      stubs: { PublicPageShell: { template: '<div><slot /></div>' }, MarkdownContent: true },
    },
  })
}

describe('SitePageView Ko-fi block', () => {
  beforeEach(() => {
    route.path = '/about'
  })

  it('shows the Ko-fi link on the About page', async () => {
    const wrapper = mountView()
    await flushPromises()
    const link = wrapper.find('[data-testid="kofi-support"] a')
    expect(link.attributes('href')).toBe('https://ko-fi.com/Q7A72C1SQ2')
    expect(link.attributes('target')).toBe('_blank')
  })

  it('does not show the Ko-fi link on other pages', async () => {
    route.path = '/faq'
    const wrapper = mountView()
    await flushPromises()
    expect(wrapper.find('[data-testid="kofi-support"]').exists()).toBe(false)
  })
})
