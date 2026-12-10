import { describe, expect, it } from 'vitest'
import { mobileParent, mobileTitle, tabForPath } from '@/lib/mobileNav'

describe('mobileNav', () => {
  it('maps screens to tabs', () => {
    expect(tabForPath('/dashboard')).toBe('/dashboard')
    expect(tabForPath('/flights/12')).toBe('/flights')
    expect(tabForPath('/qualification-events')).toBe('/qualification-events')
    expect(tabForPath('/settings')).toBe('/more')
    expect(tabForPath('/about')).toBe('/more')
    expect(tabForPath('/connect')).toBeNull()
  })

  it('has no back button on tab roots', () => {
    expect(mobileParent('/flights')).toBeNull()
    expect(mobileParent('/more')).toBeNull()
  })

  it('leads nested screens back to their tab', () => {
    expect(mobileParent('/settings')).toEqual({ to: '/more', label: 'More' })
    expect(mobileParent('/faq')).toEqual({ to: '/more', label: 'More' })
  })

  it('gives screen titles', () => {
    expect(mobileTitle('/qualification-events')).toBe('Training')
    expect(mobileTitle('/club-instructors')).toBe('Club Instructors')
    expect(mobileTitle('/privacy')).toBe('Privacy Policy')
  })
})
