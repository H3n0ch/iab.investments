'use client'

import { useState } from 'react'
import { CATEGORIES } from '@/lib/categories'
import { DEFAULT_COUNTRY } from '@/lib/countries'
import { CategorySelect } from './CategorySelect'
import { CountrySelect } from './CountrySelect'

const label = 'block px-4 pt-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400'
// Each field is its own soft tile inside the white bar (like Milk the Sun)
const field = 'min-w-0 rounded-xl bg-slate-50 ring-1 ring-slate-200/70 transition-colors hover:bg-slate-100'

/** Most requested goods as one-click buttons; the dropdown next to them still offers every category */
const QUICK_PICKS = [
  {
    slug: 'photovoltaik-iab',
    label: 'Solar',
    icon: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </>
    ),
  },
  {
    slug: 'batteriespeicher-iab',
    label: 'Batterie',
    icon: (
      <>
        <rect x="2" y="7" width="17" height="10" rx="2" />
        <path d="M22 11v2M10.5 9.5l-2 2.5h3l-2 2.5" />
      </>
    ),
  },
  {
    slug: 'tiny-house-iab',
    label: 'Tiny House',
    icon: (
      <>
        <path d="M3 11l8-6 8 6M5 9.5V17h12V9.5" />
        <path d="M9.5 17v-4h3v4M7 20a1.5 1.5 0 100-.01M15 20a1.5 1.5 0 100-.01M3 17h18" />
      </>
    ),
  },
]

/**
 * Marketplace search (like Milk the Sun): one investment good and country → /angebote.
 * A GET form – the marketplace reads kategorie/land from the query string.
 */
export function OfferSearch({ className = '' }: { className?: string }) {
  const [cat, setCat] = useState(CATEGORIES[0].slug)
  const [land, setLand] = useState<string>(DEFAULT_COUNTRY)

  return (
    <form
      action="/angebote"
      method="get"
      role="search"
      className={`mx-auto grid max-w-5xl gap-2 rounded-2xl bg-white p-2 shadow-2xl shadow-slate-950/40 md:grid-cols-[auto_minmax(0,1.3fr)_minmax(0,1fr)_auto] ${className}`}
    >
      <input type="hidden" name="kategorie" value={cat} />
      <input type="hidden" name="land" value={land} />
      <div className="flex items-stretch gap-1.5" role="group" aria-label="Schnellauswahl Investitionsgut">
        {QUICK_PICKS.map((q) => {
          const active = cat === q.slug
          return (
            <button
              key={q.slug}
              type="button"
              aria-pressed={active}
              onClick={() => setCat(q.slug)}
              className={`flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-sm font-semibold ring-1 transition-colors md:flex-none ${
                active
                  ? 'bg-emerald-50 text-emerald-800 ring-emerald-300'
                  : 'bg-slate-50 text-slate-700 ring-slate-200/70 hover:bg-slate-100'
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`h-4 w-4 shrink-0 ${active ? 'text-emerald-600' : 'text-slate-500'}`}
                aria-hidden
              >
                {q.icon}
              </svg>
              {q.label}
            </button>
          )
        })}
      </div>
      <div className={field}>
        <span className={label}>Investitionsgut</span>
        <CategorySelect value={cat} onChange={setCat} buttonClassName="px-4 pb-2.5 pt-0.5 font-medium" />
      </div>
      <div className={field}>
        <span className={label}>Land</span>
        <CountrySelect value={land} onChange={setLand} buttonClassName="px-4 pb-2.5 pt-0.5 font-medium" />
      </div>
      <button
        type="submit"
        className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-900/20 transition-colors hover:bg-emerald-500"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="h-4 w-4" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        Suche starten
      </button>
    </form>
  )
}
