import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import MoreView from '@/views/MoreView.vue'

vi.mock('@/composables/useAuth', async () => {
  const { ref } = await import('vue')
  return { useAuth: () => ({ user: ref(null) }) }
})

describe('MoreView', () => {
  it('lists all info pages, club pages, Ko-fi and legal pages', () => {
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [{ path: '/:any(.*)', component: { template: '<div />' } }],
    })
    const wrapper = mount(MoreView, {
      global: { plugins: [router], stubs: { PublicPageShell: { template: '<div><slot /></div>' } } },
    })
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
})
