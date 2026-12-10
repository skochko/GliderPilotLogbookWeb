import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import PublicPageShell from '@/components/PublicPageShell.vue'

function setStandalone(on: boolean) {
  window.matchMedia = vi.fn().mockReturnValue({
    matches: on,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }) as unknown as typeof window.matchMedia
}

function mountShell() {
  return mount(PublicPageShell, {
    global: { stubs: { LandingNav: true, SiteFooter: { template: '<div data-testid="site-footer" />' } } },
  })
}

describe('PublicPageShell footer', () => {
  afterEach(() => {
    // @ts-expect-error reset jsdom
    delete window.matchMedia
  })

  it('shows the footer in a browser', () => {
    setStandalone(false)
    expect(mountShell().find('[data-testid="site-footer"]').exists()).toBe(true)
  })

  it('hides the footer in the installed app', () => {
    setStandalone(true)
    expect(mountShell().find('[data-testid="site-footer"]').exists()).toBe(false)
  })
})
