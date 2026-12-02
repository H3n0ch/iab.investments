import type { ReactNode } from 'react'

// Portal-style trust strip (as on comparison portals): icon + promise, dividers between, directly under the hero.
const ITEMS: { title: string; text: string; icon: ReactNode }[] = [
  {
    title: 'Kostenlos & unverbindlich',
    text: 'Für Sie entstehen keine Kosten',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M15.5 8.5A4 4 0 0 0 9 11v2a4 4 0 0 0 6.5 2.5M7.5 11h5M7.5 13h5" />
      </>
    ),
  },
  {
    title: 'Geprüfte Anbieter',
    text: 'Nur Anbieter mit nachvollziehbarem Modell',
    icon: (
      <>
        <path d="M12 2.5l7.5 3v6c0 4.5-3.2 8.3-7.5 10-4.3-1.7-7.5-5.5-7.5-10v-6z" />
        <path d="M8.5 12l2.5 2.5 4.5-5" />
      </>
    ),
  },
  {
    title: 'Frist im Blick',
    text: 'Ihre Deadline direkt im Ergebnis',
    icon: (
      <>
        <rect x="3" y="4.5" width="18" height="16" rx="2.5" />
        <path d="M3 9.5h18M8 2.5v4M16 2.5v4M12 13v3l2 1" />
      </>
    ),
  },
  {
    title: 'Persönlicher Kontakt',
    text: 'Hilfe bei der Kategorie, Angebote direkt vom Anbieter',
    icon: (
      <>
        <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
        <rect x="3" y="13" width="4" height="6" rx="1.5" />
        <rect x="17" y="13" width="4" height="6" rx="1.5" />
        <path d="M19 19c0 1.5-1.5 2.5-4 2.5h-2" />
      </>
    ),
  },
]

export function TrustBar() {
  return (
    <section aria-label="Ihre Vorteile" className="relative z-0 border-b border-slate-200 bg-white shadow-[0_8px_24px_-20px_rgba(15,23,42,.35)]">
      <ul className="mx-auto grid max-w-6xl grid-cols-1 gap-y-4 px-4 py-5 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-slate-200 lg:py-6">
        {ITEMS.map((i) => (
          <li key={i.title} className="flex items-center gap-3 lg:px-6 lg:first:pl-0 lg:last:pr-0">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden>
                {i.icon}
              </svg>
            </span>
            <div className="min-w-0">
              <p className="text-[15px] font-semibold leading-tight text-slate-900">{i.title}</p>
              <p className="mt-0.5 text-[13px] leading-snug text-slate-500">{i.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
