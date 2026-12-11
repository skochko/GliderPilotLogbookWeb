import { CLUB_PAGES, HELP_PAGES, SITE_PAGES } from '@/lib/sitePages'
import { KOFI_URL } from '@/lib/support'

export type SiteLink = { label: string; to?: string; href?: string }

function page(path: string): SiteLink {
  const all = [...SITE_PAGES, ...HELP_PAGES, ...CLUB_PAGES] as readonly { path: string; label: string }[]
  const found = all.find((p) => p.path === path)
  if (!found) throw new Error(`Unknown site page ${path}`)
  return { label: found.label, to: found.path }
}

export const KOFI_LINK: SiteLink = { label: 'Donate', href: KOFI_URL }

/** Short list for the footer: the pages people look for most. */
export const FOOTER_MAIN_LINKS: SiteLink[] = [
  page('/about'),
  page('/logbook-template'),
  page('/faq'),
  page('/contact'),
  { label: 'For clubs', to: '/club/downloads' },
  KOFI_LINK,
]

export const LEGAL_LINKS: SiteLink[] = [
  { label: 'Privacy', to: '/privacy' },
  { label: 'Terms', to: '/terms' },
  { label: 'Cookies', to: '/cookies' },
  { label: 'Disclaimer', to: '/disclaimer' },
]

/** Everything, grouped: the "More" page (replaces the footer in the installed app). */
export const MORE_GROUPS: { title: string; links: SiteLink[] }[] = [
  {
    title: 'About',
    links: [page('/about'), page('/logbook-template'), page('/faq'), page('/help/google-drive-access'), page('/contact')],
  },
  { title: 'For clubs', links: [page('/club/downloads'), page('/club/synchronisation')] },
  {
    title: 'Funding',
    links: [{ label: 'How we are funded', to: '/about#funding' }, KOFI_LINK],
  },
  {
    title: 'Legal',
    links: [page('/privacy'), page('/terms'), page('/cookies'), page('/disclaimer')],
  },
]
