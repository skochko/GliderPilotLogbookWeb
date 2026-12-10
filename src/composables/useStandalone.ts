import { onMounted, onUnmounted, ref } from 'vue'

const STANDALONE_QUERY = '(display-mode: standalone)'

/** True when the site runs as an installed PWA (home-screen app), not in a browser tab. */
export function isStandaloneDisplay(): boolean {
  if (typeof window === 'undefined') return false
  const media = typeof window.matchMedia === 'function' && window.matchMedia(STANDALONE_QUERY).matches
  const iosStandalone =
    'standalone' in navigator && (navigator as Navigator & { standalone?: boolean }).standalone === true
  return Boolean(media || iosStandalone)
}

export function useStandalone() {
  const standalone = ref(isStandaloneDisplay())
  let query: MediaQueryList | null = null

  function sync(): void {
    standalone.value = isStandaloneDisplay()
  }

  onMounted(() => {
    if (typeof window.matchMedia !== 'function') return
    query = window.matchMedia(STANDALONE_QUERY)
    query.addEventListener?.('change', sync)
    sync()
  })

  onUnmounted(() => {
    query?.removeEventListener?.('change', sync)
  })

  return { standalone }
}
