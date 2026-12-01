'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { track } from '@/lib/track'
import { openModal } from './SiteModal'

// Other audiences (admin, providers, tax advisors) or pages that are forms themselves
const HIDDEN_PREFIXES = ['/admin', '/login', '/registrieren', '/passwort', '/anbieter', '/steuerberater', '/anfrage']
/** Offer detail page: /<kategorie>/<uuid> */
const OFFER_PAGE = /^\/[a-z0-9-]+\/[0-9a-f-]{36}$/

type Target = { path: string; kind: 'projekte' | 'anfrage'; inView: boolean }

/**
 * Sticky button, shown only after half of the page (calm pages, element budget):
 * - guide pages with a project preview (#projekte): „Aktuelle Projekte ansehen“, hidden while the preview is on screen
 * - offer pages: „Unterlagen & Kalkulation anfordern“ (opens the inquiry modal)
 * - other pages with a form: „Aktuelle Projekte ansehen“ → /angebote
 * - everything else keeps the „Kontakt aufnehmen“ button.
 */
export function FloatingContact() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [target, setTarget] = useState<Target | null>(null)

  useEffect(() => {
    const onScroll = () => {
      const half = (document.documentElement.scrollHeight - window.innerHeight) * 0.5
      setScrolled(window.scrollY > Math.max(400, half))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  useEffect(() => {
    const projekte = document.getElementById('projekte')
    const el = projekte ?? document.getElementById('anfrage')
    if (!el) return
    const kind = projekte ? 'projekte' : 'anfrage'
    // The observer reports the initial state right away, so the target is detected without an extra render
    const io = new IntersectionObserver(([e]) => setTarget({ path: pathname, kind, inView: e.isIntersecting }), { threshold: 0.1 })
    io.observe(el)
    return () => io.disconnect()
  }, [pathname])

  if (!scrolled || HIDDEN_PREFIXES.some((p) => pathname.startsWith(p))) return null
  const t = target?.path === pathname ? target : null

  if (t) {
    if (t.inView) return null
    const offerPage = OFFER_PAGE.test(pathname)
    const href = offerPage ? '#anfrage' : t.kind === 'projekte' ? '#projekte' : '/angebote'
    const label = offerPage ? 'Unterlagen & Kalkulation anfordern' : 'Aktuelle Projekte ansehen'
    return (
      <a
        href={href}
        onClick={() => track('Sticky CTA', { ziel: href })}
        className="animate-fade-up print:hidden fixed inset-x-0 bottom-0 z-30 flex items-center justify-center bg-slate-800/95 px-4 py-3 text-center text-sm font-semibold text-white shadow-[0_-4px_16px_rgba(0,0,0,0.12)] backdrop-blur hover:bg-slate-700 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:rounded-full sm:px-5 sm:shadow-xl"
      >
        {label} →
      </a>
    )
  }

  return (
    <button
      type="button"
      onClick={() => openModal('contact')}
      aria-label="Fragen? Kontakt aufnehmen"
      className="group animate-fade-up print:hidden fixed bottom-4 right-4 z-30 flex items-center gap-3 rounded-full bg-hero p-1.5 text-white shadow-xl shadow-slate-900/30 ring-1 ring-white/10 transition-all hover:-translate-y-0.5 hover:bg-hero-2 sm:bottom-6 sm:right-6 sm:pr-5"
    >
      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-600 transition-colors group-hover:bg-emerald-500">
        {/* Chat bubble */}
        <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
          <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />
          <path d="M8.5 10.5h7M8.5 13.5h4.5" />
        </svg>
        <span aria-hidden className="absolute right-0 top-0 h-3 w-3 rounded-full border-2 border-hero bg-emerald-300" />
      </span>
      <span className="hidden text-left leading-tight sm:block">
        <span className="block text-[11px] font-medium uppercase tracking-wide text-emerald-300">Fragen?</span>
        <span className="block text-sm font-bold">Wir helfen Ihnen weiter</span>
      </span>
    </button>
  )
}
