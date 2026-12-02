'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { CATEGORIES, GOALS, type Goal } from '@/lib/categories'
import type { CategoryEntry } from '@/lib/offer-ref'
import { CategoryCard } from './CategoryCard'

const BUDGETS = [
  { value: 0, label: 'Jedes Budget' },
  { value: 25000, label: 'bis 25.000 €' },
  { value: 50000, label: 'bis 50.000 €' },
]

// Line icons of the filter chips, same look as the quick entry pills on the home page
const CHIP_ICONS: Record<Goal | 'alle' | 'budget', string> = {
  alle: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  rendite: 'M3 17l6-6 4 4 8-8M15 7h6v6',
  eigennutzung: 'M3 21h18M5 21V10l5 3v-3l5 3V4h4v17M9 17h.01M13 17h.01',
  steuer: 'M19 5L5 19M7 9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM17 19.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  budget: 'M18 6.5A7 7 0 0 0 7 12a7 7 0 0 0 11 5.5M4 10.5h9M4 13.5h9',
}

function ChipIcon({ name }: { name: keyof typeof CHIP_ICONS }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden>
      <path d={CHIP_ICONS[name]} />
    </svg>
  )
}

const chip = (on: boolean) =>
  `inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
    on ? 'border-emerald-300 bg-emerald-100 text-emerald-900' : 'border-slate-200 bg-slate-100 text-slate-700 hover:border-slate-300 hover:bg-slate-200'
  }`

/** `entries`: entry ticket and live offers per category from the real projects (lib/offer-ref.ts → categoryEntries) */
export function CategoryGrid({ entries }: { entries?: Record<string, CategoryEntry> }) {
  const [goal, setGoal] = useState<Goal | null>(null)
  const [budget, setBudget] = useState(0)

  const minOf = (slug: string, fallback: number) => entries?.[slug]?.minEntry ?? fallback
  const shown = CATEGORIES.filter(
    (c) => (!goal || c.goals.includes(goal)) && (!budget || minOf(c.slug, c.minInvestment) <= budget)
  )

  return (
    <>
      <div className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        <button type="button" aria-pressed={goal === null} onClick={() => setGoal(null)} className={chip(goal === null)}>
          <ChipIcon name="alle" />
          Alle
        </button>
        {GOALS.map((g) => (
          <button key={g.value} type="button" aria-pressed={goal === g.value} onClick={() => setGoal(goal === g.value ? null : g.value)} className={chip(goal === g.value)}>
            <ChipIcon name={g.value} />
            {g.label}
          </button>
        ))}
        <span className="mx-1 hidden w-px bg-slate-200 sm:block" />
        {BUDGETS.slice(1).map((b) => (
          <button key={b.value} type="button" aria-pressed={budget === b.value} onClick={() => setBudget(budget === b.value ? 0 : b.value)} className={chip(budget === b.value)}>
            <ChipIcon name="budget" />
            {b.label}
          </button>
        ))}
      </div>


      {shown.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">
          Keine Kategorie passt zu diesen Filtern.
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((c) => (
            <CategoryCard key={c.slug} category={c} entry={entries ? (entries[c.slug] ?? { minEntry: null, live: 0 }) : undefined} />
          ))}
          {SUPPLY_CARDS.map((card) => (
            <SupplyCard key={card.href} {...card} />
          ))}
        </div>
      )}

    </>
  )
}

type Tone = 'emerald' | 'navy'

const TONES: Record<Tone, { bg: string; overlay: string; eyebrow: string; check: string; button: string }> = {
  emerald: {
    bg: 'bg-emerald-950',
    overlay: 'from-emerald-950/90 via-emerald-950/55 to-emerald-950/95',
    eyebrow: 'text-emerald-300',
    check: 'text-emerald-300',
    button: 'bg-emerald-500 text-emerald-950',
  },
  navy: {
    bg: 'bg-slate-900',
    overlay: 'from-slate-950/90 via-slate-900/60 to-slate-950/95',
    eyebrow: 'text-sky-300',
    check: 'text-sky-300',
    button: 'bg-sky-400 text-slate-950',
  },
}

type SupplyCardProps = {
  href: string
  tone: Tone
  image: { src: string; position: string }
  eyebrow: string
  title: string
  text: string
  facts: [string, string][]
  cta: string
}

/** Supply-side tiles at the end of the grid: the other side of the marketplace (figures from the linked pages) */
const SUPPLY_CARDS: SupplyCardProps[] = [
  {
    href: '/solarpark-flaeche-verpachten',
    tone: 'emerald',
    image: { src: '/images/photovoltaik/photovoltaik10.webp', position: '60% 70%' },
    eyebrow: 'Für Flächenbesitzer',
    title: 'Fläche verpachten',
    text: 'Hier könnte Ihr Solarpark entstehen. Wir stellen Ihre Fläche geprüften Projektierern vor.',
    facts: [
      ['1.500–3.500 €', 'Pacht pro Hektar und Jahr'],
      ['20–30 Jahre', 'feste Einnahmen'],
      ['Kostenlos', 'und unverbindlich prüfen'],
    ],
    cta: 'Fläche anbieten',
  },
  {
    href: '/anbieter',
    tone: 'navy',
    image: { src: '/images/categories/batteriespeicher-iab.webp', position: 'center 75%' },
    eyebrow: 'Für Anbieter',
    title: 'Projekt einstellen',
    text: 'Sie bieten PV, Speicher, Tiny Houses oder andere Wirtschaftsgüter an? Erreichen Sie Unternehmer mit IAB-Budget.',
    facts: [
      ['Qualifizierte Anfragen', 'mit Frist und Budget'],
      ['Kostenlos', 'gelistet, Vergütung nur pro Anfrage'],
      ['Geprüft', 'transparente Darstellung'],
    ],
    cta: 'Anbieter werden',
  },
]

function SupplyCard({ href, tone, image, eyebrow, title, text, facts, cta }: SupplyCardProps) {
  const t = TONES[tone]
  return (
    <Link
      href={href}
      className={`group relative block aspect-3/4 overflow-hidden rounded-xl ${t.bg} ring-1 ring-black/10 transition-shadow duration-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600`}
    >
      <Image
        src={image.src}
        alt=""
        fill
        sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
        className="object-cover opacity-60 transition-transform duration-700 group-hover:scale-[1.03]"
        style={{ objectPosition: image.position }}
      />
      <span className={`absolute inset-0 bg-linear-to-b ${t.overlay}`} />

      <div className="absolute inset-0 flex flex-col p-5 text-white">
        <p className={`text-[11px] font-medium uppercase tracking-wider ${t.eyebrow}`}>{eyebrow}</p>
        <h3 className="mt-1.5 text-xl font-semibold leading-tight">{title}</h3>
        <p className="mt-1 text-sm text-white/80">{text}</p>

        <ul className="mt-4 min-h-0 flex-1 space-y-2 overflow-hidden text-[13px]">
          {facts.map(([k, v]) => (
            <li key={k} className="flex items-baseline gap-2">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={`h-3.5 w-3.5 shrink-0 translate-y-0.5 ${t.check}`} aria-hidden>
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
              <span>
                <strong className="font-semibold">{k}</strong> <span className="text-white/70">{v}</span>
              </span>
            </li>
          ))}
        </ul>

        <div className="shrink-0 pt-3">
          <span className={`flex items-center justify-center gap-1.5 rounded-md px-3 py-2 text-sm font-semibold transition-colors group-hover:bg-white ${t.button}`}>
            {cta}
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
          </span>
        </div>
      </div>
    </Link>
  )
}
