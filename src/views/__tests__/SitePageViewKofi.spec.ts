import { flushPromises, mount } from '@vue/test-utils'
import { ref } from 'vue'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import SitePageView from '@/views/SitePageView.vue'

const route = vi.hoisted(() => ({ path: '/about' }))
vi.mock('vue-router', () => ({ useRoute: () => route, useRouter: () => ({ replace: vi.fn() }) }))

const auth = vi.hoisted(() => ({ signedIn: false }))
vi.mock('@/composables/useAuth', async () => {
  const { ref } = await import('vue')
  return { useAuth: () => ({ user: ref(auth.signedIn ? { id: 1 } : null) }) }
})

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
      stubs: {
        PublicPageShell: { template: '<div data-testid="public-shell"><slot /></div>' },
        MarkdownContent: true,
      },
    },
  })
}

describe('SitePageView Ko-fi block', () => {
  beforeEach(() => {
    route.path = '/about'
    auth.signedIn = false
  })

  it('shows the Ko-fi link on the About page', async () => {
    const wrapper = mountView()
    await flushPromises()
    const link = wrapper.find('[data-testid="kofi-support"] a')
    expect(link.attributes('href')).toBe('https://ko-fi.com/Q7A72C1SQ2')
    expect(link.attributes('target')).toBe('_blank')
    expect(link.text()).toBe('Donate via Ko-fi')
    expect(wrapper.find('#funding').text()).toContain('How we are funded')
  })

  it('does not show the Ko-fi link on other pages', async () => {
    route.path = '/faq'
    const wrapper = mountView()
    await flushPromises()
    expect(wrapper.find('[data-testid="kofi-support"]').exists()).toBe(false)
  })

  it('uses the public shell for guests', async () => {
    const wrapper = mountView()
    await flushPromises()
    expect(wrapper.find('[data-testid="public-shell"]').exists()).toBe(true)
  })

  it('renders without the public shell for signed-in pilots (app shell around it)', async () => {
    auth.signedIn = true
    const wrapper = mountView()
    await flushPromises()
    expect(wrapper.find('[data-testid="public-shell"]').exists()).toBe(false)
    expect(wrapper.find('[data-testid="kofi-support"]').exists()).toBe(true)
  })
})
