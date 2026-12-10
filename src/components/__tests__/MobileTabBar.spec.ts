import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import MobileTabBar from '@/components/MobileTabBar.vue'

async function mountAt(path: string) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/:any(.*)', component: { template: '<div />' } }],
  })
  await router.push(path)
  await router.isReady()
  const wrapper = mount(MobileTabBar, { global: { plugins: [router] } })
  await flushPromises()
  return wrapper
}

describe('MobileTabBar', () => {
  it('has Dashboard, Flights, Training, Statistics and More tabs, phone only', async () => {
    const wrapper = await mountAt('/dashboard')
    expect(wrapper.find('nav').classes()).toContain('sm:hidden')
    expect(wrapper.findAll('a').map((a) => a.attributes('href'))).toEqual([
      '/dashboard',
      '/flights',
      '/qualification-events',
      '/statistics',
      '/more',
    ])
  })

  it('marks the current tab', async () => {
    const wrapper = await mountAt('/more')
    const current = wrapper.find('a[aria-current="page"]')
    expect(current.attributes('href')).toBe('/more')
  })

  it('keeps More highlighted on info pages opened from it', async () => {
    const wrapper = await mountAt('/about')
    expect(wrapper.find('a[aria-current="page"]').attributes('href')).toBe('/more')
  })

  it('keeps More highlighted on screens opened from it', async () => {
    const wrapper = await mountAt('/settings')
    expect(wrapper.find('a[aria-current="page"]').attributes('href')).toBe('/more')
  })
})
