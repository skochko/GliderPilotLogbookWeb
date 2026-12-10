import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import LandingNav from '@/components/landing/LandingNav.vue'

vi.mock('@/composables/useAuth', async () => {
  const { ref } = await import('vue')
  return { useAuth: () => ({ user: ref(null) }) }
})

async function mountNav() {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/:any(.*)', name: 'landing', component: { template: '<div />' } }],
  })
  await router.push('/')
  await router.isReady()
  const wrapper = mount(LandingNav, {
    global: { plugins: [router], stubs: { ClubSiteNav: true, GliderLogo: true } },
  })
  await flushPromises()
  return wrapper
}

describe('LandingNav mobile menu', () => {
  it('has a Ko-fi link once the menu is opened', async () => {
    const wrapper = await mountNav()
    expect(wrapper.find('[data-testid="mobile-nav-kofi"]').exists()).toBe(false)
    await wrapper.find('button[aria-controls="landing-mobile-nav"]').trigger('click')
    const link = wrapper.find('[data-testid="mobile-nav-kofi"]')
    expect(link.attributes('href')).toBe('https://ko-fi.com/Q7A72C1SQ2')
    expect(link.attributes('target')).toBe('_blank')
  })

  it('has a link to the More page in the mobile menu', async () => {
    const wrapper = await mountNav()
    await wrapper.find('button[aria-controls="landing-mobile-nav"]').trigger('click')
    expect(wrapper.find('[data-testid="mobile-nav-more"]').attributes('href')).toBe('/more')
  })
})
