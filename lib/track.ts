// Conversion tracking via Plausible (cookieless) and/or Google Analytics (after consent).
// No-op when neither script is loaded (env unset, no consent, ad blocker, server).

type Props = Record<string, string | number | boolean>

declare global {
  interface Window {
    plausible?: ((event: string, options?: { props?: Props }) => void) & { q?: unknown[] }
  }
}

export function track(event: string, props?: Props) {
  if (typeof window === 'undefined') return
  try {
    const all = { page: window.location.pathname, ...props }
    window.plausible?.(event, { props: all })
    // Google Analytics: only defined after cookie consent (components/CookieConsent.tsx)
    window.gtag?.('event', event, all)
  } catch {
    // Tracking must never break a form
  }
}
