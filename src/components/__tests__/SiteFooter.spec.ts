import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import SiteFooter from '@/components/SiteFooter.vue'

function router() {
  return createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/:any(.*)', component: { template: '<div />' } }],
  })
}

describe('SiteFooter', () => {
  it('shows main links, Ko-fi and a compact legal line', () => {
    const wrapper = mount(SiteFooter, { global: { plugins: [router()] } })
    const text = wrapper.text()
    for (const label of ['About', 'FAQ', 'Contact', 'For clubs', 'Privacy', 'Terms', 'Cookies', 'Disclaimer']) {
      expect(text).toContain(label)
    }
    expect(text).not.toContain('All rights reserved')
    const kofi = wrapper.find('a[href="https://ko-fi.com/Q7A72C1SQ2"]')
    expect(kofi.attributes('target')).toBe('_blank')
  })
})
