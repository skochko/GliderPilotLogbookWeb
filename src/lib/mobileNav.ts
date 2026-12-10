import { getSitePageByPath } from '@/lib/sitePages'

/** Phone navigation: bottom tabs, screen titles and "back" targets. */
export const MOBILE_TABS = [
  { to: '/dashboard', label: 'Dashboard', icon: 'M3 12l9-8 9 8M5 10v10h5v-6h4v6h5V10' },
  { to: '/flights', label: 'Flights', icon: 'M2 16l20-6-20-6 4 6-4 6zm4-6h8' },
  {
    to: '/qualification-events',
    label: 'Training',
    icon: 'M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9',
  },
  { to: '/statistics', label: 'Statistics', icon: 'M4 20V10m6 10V4m6 16v-7m4 7H2' },
  { to: '/more', label: 'More', icon: 'M5 12h.01M12 12h.01M19 12h.01' },
] as const

export type MobileTabPath = (typeof MOBILE_TABS)[number]['to']

/** App screens that are reached from the More tab. */
const MORE_SCREENS: Record<string, string> = {
  '/settings': 'Settings',
  '/automation': 'Automation',
  '/profile': 'Profile',
  '/club-instructors': 'Club Instructors',
}

function under(path: string, root: string): boolean {
  return path === root || path.startsWith(`${root}/`)
}

export function tabForPath(path: string): MobileTabPath | null {
  for (const tab of MOBILE_TABS) {
    if (tab.to !== '/more' && under(path, tab.to)) return tab.to
  }
  if (under(path, '/more')) return '/more'
  if (Object.keys(MORE_SCREENS).some((root) => under(path, root))) return '/more'
  if (getSitePageByPath(path)) return '/more'
  return null
}

export function isTabRoot(path: string): boolean {
  return MOBILE_TABS.some((tab) => tab.to === path)
}

export function mobileTitle(path: string): string {
  const tab = MOBILE_TABS.find((t) => t.to === path)
  if (tab) return tab.label
  const screen = Object.entries(MORE_SCREENS).find(([root]) => under(path, root))
  if (screen) return screen[1]
  return getSitePageByPath(path)?.label ?? ''
}

/** Where "‹ Back" leads on a nested screen; null on tab roots. */
export function mobileParent(path: string): { to: string; label: string } | null {
  if (isTabRoot(path)) return null
  const tab = tabForPath(path)
  if (!tab) return null
  return { to: tab, label: mobileTitle(tab) }
}
