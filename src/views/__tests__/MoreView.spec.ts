import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import MoreView from '@/views/MoreView.vue'

const auth = vi.hoisted(() => ({ user: null as null | Record<string, unknown>, logout: vi.fn() }))
vi.mock('@/composables/useAuth', async () => {
  const { ref } = await import('vue')
  return {
    useAuth: () => ({ user: ref(auth.user), mutating: ref(false), logout: auth.logout }),
  }
})

async function mountView() {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/:any(.*)', name: 'landing', component: { template: '<div />' } }],
  })
  await router.push('/more')
  await router.isReady()
  const wrapper = mount(MoreView, {
    global: {
      plugins: [router],
      stubs: { PublicPageShell: { template: '<div data-testid="public-shell"><slot /></div>' } },
    },
  })
  await flushPromises()
  return wrapper
}

describe('MoreView', () => {
  beforeEach(() => {
    auth.user = null
    auth.logout.mockReset()
  })

  it('lists all info pages, club pages, Ko-fi and legal pages', async () => {
    const wrapper = await mountView()
    const hrefs = wrapper.findAll('a').map((a) => a.attributes('href'))
    expect(hrefs).toEqual(
      expect.arrayContaining([
        '/about', '/faq', '/contact', '/logbook-template', '/help/google-drive-access',
        '/club/downloads', '/club/synchronisation',
        '/privacy', '/terms', '/cookies', '/disclaimer',
        'https://ko-fi.com/Q7A72C1SQ2',
      ]),
    )
  })

  it('shows guests the public shell and no account items', async () => {
    const wrapper = await mountView()
    expect(wrapper.find('[data-testid="public-shell"]').exists()).toBe(true)
    expect(wrapper.find('[data-testid="more-profile"]').exists()).toBe(false)
    expect(wrapper.find('[data-testid="more-logout"]').exists()).toBe(false)
  })

  it('gives signed-in pilots profile, settings, automation and log out', async () => {
    auth.user = { id: 1, name: 'Ann Pilot', email: 'ann@example.com', has_logbook: true, is_demo: false }
    const wrapper = await mountView()
    expect(wrapper.find('[data-testid="public-shell"]').exists()).toBe(false)
    expect(wrapper.find('[data-testid="more-profile"]').text()).toContain('Ann Pilot')
    const hrefs = wrapper.findAll('a').map((a) => a.attributes('href'))
    expect(hrefs).toEqual(expect.arrayContaining(['/profile', '/settings', '/automation']))
    expect(wrapper.find('[data-testid="more-logout"]').text()).toBe('Log out')
    await wrapper.find('[data-testid="more-logout"]').trigger('click')
    expect(auth.logout).toHaveBeenCalled()
  })

  it('says Exit demo in the demo logbook', async () => {
    auth.user = { id: 2, name: 'Demo', email: 'demo@example.com', has_logbook: true, is_demo: true }
    const wrapper = await mountView()
    expect(wrapper.find('[data-testid="more-logout"]').text()).toBe('Exit demo')
  })
})
