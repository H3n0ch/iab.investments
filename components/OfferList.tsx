'use client'

// Listing layout adapted from TinyMarket (components/marketplace/MarketplaceShell.tsx
// + components/ProjectCard.tsx): filter sidebar left, wide result cards right.

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { CATEGORIES, formatEuro, type Category } from '@/lib/categories'
import { countryName } from '@/lib/countries'
import { cardFacts, entrySize, isEstimate, overviewValue, packageShare } from '@/lib/datasheets'
import { isFastDelivery } from '@/lib/iab'
import { offerPath } from '@/lib/offer-ref'
import { OFFER_STATUS, statusOf } from '@/lib/offer-status'
import type { PublicOffer } from '@/lib/supabase/types'
import { Flag } from './Flag'

const SORTS = [
  { value: 'newest', label: 'Neueste zuerst' },
  { value: 'price_asc', label: 'Einstieg aufsteigend' },
  { value: 'price_desc', label: 'Einstieg absteigend' },
] as const
type Sort = (typeof SORTS)[number]['value']

const BUDGETS = [
  { value: 0, label: 'Alle' },
  { value: 25000, label: 'bis 25.000 €' },
  { value: 50000, label: 'bis 50.000 €' },
  { value: 100000, label: 'bis 100.000 €' },
  { value: 200000, label: 'bis 200.000 €' },
]

function applySortAndFilter(offers: PublicOffer[], sort: Sort, maxEuro: number): PublicOffer[] {
  const filtered = maxEuro
    ? offers.filter((o) => o.min_investment_cents == null || o.min_investment_cents <= maxEuro * 100)
    : offers
  const min = (o: PublicOffer) => o.min_investment_cents ?? Number.MAX_SAFE_INTEGER
  const byChosen = (a: PublicOffer, b: PublicOffer) =>
    sort === 'price_asc'
      ? min(a) - min(b)
      : sort === 'price_desc'
        ? (b.min_investment_cents ?? 0) - (a.min_investment_cents ?? 0)
        : b.created_at.localeCompare(a.created_at)
  // Investable projects first, then planned ones, sold-out ones last
  const rank = (o: PublicOffer) => OFFER_STATUS[statusOf(o.status)].sort
  return [...filtered].sort((a, b) => rank(a) - rank(b) || byChosen(a, b))
}

type Props = {
  category: Category
  offers: PublicOffer[]
}

export function OfferList({ category: c, offers }: Props) {
  const [sort, setSort] = useState<Sort>('newest')
  const [maxEuro, setMaxEuro] = useState(0)
  const shown = applySortAndFilter(offers, sort, maxEuro)

  const selectCls = 'rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm outline-none focus:border-slate-900'

  const categoryNav = (
    <nav className="space-y-0.5">
      {CATEGORIES.map((cat) => {
        const active = cat.slug === c.slug
        return (
          <Link
            key={cat.slug}
            href={`/${cat.slug}`}
            className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
              active ? 'bg-slate-800 font-semibold text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <span className="truncate">
              {cat.name}
            </span>
          </Link>
        )
      })}
    </nav>
  )

  const emptyState = c.comingSoon ? (
    <ComingSoonState category={c} />
  ) : (
    <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
      <p className="text-base font-medium text-slate-700">
        {offers.length === 0 ? 'Aktuell sind noch keine Projekte online' : 'Keine Projekte für diesen Filter'}
      </p>
      <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">
        {offers.length === 0
          ? 'Fordern Sie unverbindlich Unterlagen an. Wir melden uns mit passenden Projekten, auch solchen, die noch nicht online sind.'
          : 'Passen Sie die Filter an oder senden Sie eine allgemeine Anfrage.'}
      </p>
      <a href="#anfrage" className="mt-5 inline-block rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500">
        Jetzt anfragen
      </a>
    </div>
  )

  return (
    <div className="flex w-full min-w-0 gap-8">
      {/* ── Desktop sidebar ──────────────────────────────── */}
      <aside className="hidden w-60 shrink-0 lg:block">
        <Link href="/angebote" className="mb-4 flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50">
          ← Alle Projekte
        </Link>
        <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wide text-slate-400">Investitionsgüter</p>
        {categoryNav}

        <div className="mt-6 px-3">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Max. Einstieg</p>
          <div className="space-y-1">
            {BUDGETS.map((b) => (
              <label key={b.value} className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
                <input
                  type="radio"
                  name="budget"
                  checked={maxEuro === b.value}
                  onChange={() => setMaxEuro(b.value)}
                  className="accent-slate-900"
                />
                {b.label}
              </label>
            ))}
          </div>
        </div>

        <div className="mt-6 rounded-xl bg-slate-800 p-5 text-white">
          <p className="text-sm font-bold">Nichts Passendes dabei?</p>
          <p className="mt-1 text-xs text-slate-400">Anbieter melden sich auch mit Angeboten, die noch nicht online sind.</p>
          <a
            href="#anfrage"
            className="mt-3 block rounded-lg bg-emerald-500 py-2 text-center text-xs font-bold text-white transition-colors hover:bg-emerald-400"
          >
            Allgemein anfragen
          </a>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        {/* ── Mobile: category tabs ───────────────────────── */}
        <div className="-mx-4 mb-4 flex gap-1.5 overflow-x-auto px-4 pb-1 lg:hidden">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/${cat.slug}`}
              className={`flex min-h-11 items-center whitespace-nowrap rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
                cat.slug === c.slug ? 'bg-slate-800 text-white' : 'border border-slate-300 bg-white text-slate-600'
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>

        {/* ── Results header ──────────────────────────────── */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-slate-500">
            {c.comingSoon ? 'Beispielprojekt für' : 'Aktuelle Projekte für'} <span className="font-semibold text-slate-900">{c.name}</span>
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <select value={maxEuro} onChange={(e) => setMaxEuro(Number(e.target.value))} className={`${selectCls} lg:hidden`} aria-label="Max. Einstieg">
              {BUDGETS.map((b) => (
                <option key={b.value} value={b.value}>
                  {b.value ? b.label : 'Jedes Budget'}
                </option>
              ))}
            </select>
            <label className="text-xs text-slate-500" htmlFor="offer-sort">
              Sortieren:
            </label>
            <select id="offer-sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className={selectCls}>
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Categories without a lead buyer never list offers – only the labelled sample project */}
        {!c.comingSoon && shown.length > 0 ? (
          <div className="space-y-4">
            {shown.map((o) => (
              <OfferCard key={o.id} offer={o} category={c} />
            ))}
            <p className="text-xs leading-relaxed text-slate-400">
              Ertragsangaben stammen von den Anbietern und sind nicht garantiert. So sortieren wir: standardmäßig nach Aktualität
              (neueste zuerst), wahlweise nach Einstiegsbetrag, dabei aktive Projekte vor geplanten und ausverkauften. Es gibt keine bezahlten Platzierungen. Anbieter vergüten uns für
              Anfragen, das beeinflusst die Reihenfolge nicht.
            </p>
          </div>
        ) : (
          emptyState
        )}
      </div>

    </div>
  )
}

/** „Bald verfügbar“: a realistic sample project, clearly marked as example, plus the pre-registration CTA */
function ComingSoonState({ category: c }: { category: Category }) {
  const s = c.sampleProject
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
        <strong>Bald verfügbar.</strong> Für {c.name} sprechen wir gerade mit Anbietern. Merken Sie sich kostenlos vor, dann melden wir uns
        mit dem ersten freigegebenen Projekt.
      </div>
      {s && (
        <div className="overflow-hidden rounded-xl border border-dashed border-slate-300 bg-white">
          <div className="flex flex-col sm:flex-row">
            <div className={`relative h-40 w-full shrink-0 bg-linear-to-br sm:h-auto sm:w-64 ${c.gradient}`}>
              {c.image && (
                <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width: 640px) 256px, 100vw" className="object-cover opacity-80" style={{ objectPosition: c.image.position }} />
              )}
              <span className="absolute left-2 top-2 rounded-full bg-slate-800 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-white">Beispiel</span>
            </div>
            <div className="flex-1 p-4 sm:p-5">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{s.location} · kein reales Angebot</p>
              <h3 className="mt-1 text-lg font-bold leading-tight text-slate-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
              <dl className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {s.facts.map(([k, v]) => (
                  <div key={k} className="rounded-lg bg-slate-50 px-2.5 py-2">
                    <dt className="text-[11px] text-slate-400">{k}</dt>
                    <dd className="text-sm font-semibold text-slate-800">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      )}
      <a href="#anfrage" className="inline-block rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500">
        Jetzt vormerken
      </a>
    </div>
  )
}

// Mobile carousel slide ≈ 85vw, list image 320/384px from sm up
const IMAGE_SIZES = '(min-width: 1024px) 384px, (min-width: 640px) 320px, 85vw'

export function OfferCard({ offer: o, category: c, priority = false }: { offer: PublicOffer; category: Category; priority?: boolean }) {
  const price = o.min_investment_cents != null ? formatEuro(o.min_investment_cents / 100) : null
  // Prices marked "(Schätzwert)" in the data sheet are estimates – the entry ticket is then shown as "ab ca. …".
  // Without an entry ticket the price per kWp takes the price slot.
  const kwpFact = (o.public_facts ?? []).find((f) => f.key === 'preis_kwp')?.value ?? null
  const estimate = isEstimate(o.public_facts ?? [])
  const size = price ? entrySize(o.public_facts ?? []) : null
  const kwpRaw = price ? null : kwpFact
  const kwpPrice = kwpRaw?.replace(/\(.*?\)/g, '').replace(/^ca\.\s*/i, '').replace(/\s*je kWp/i, '').trim() || null
  // The price slot already shows it – don't repeat it in the fact row
  const facts = cardFacts(c.slug, o.public_facts ?? []).filter((f) => !(kwpPrice && f.key === 'preis_kwp'))
  const excerpt = o.description ? o.description.slice(0, 160).trimEnd() + (o.description.length > 160 ? '…' : '') : null

  // Smallest package vs. the whole system – about the asset, no tax figures on the card
  const share = packageShare(o.public_facts ?? [])
  const photoCount = (o.image_url ? 1 : 0) + (o.gallery?.length ?? 0)
  const providerProfile = overviewValue(o.public_facts, 'anbieter_profil')
  const status = statusOf(o.status)
  const soldOut = status === 'ausverkauft'
  const cta = soldOut ? 'Ähnliche Projekte anfragen' : status === 'planung' ? 'Projekt vormerken' : 'Projekt ansehen'

  const priceBlock = (compact: boolean) => (
    <div className={compact ? 'flex flex-col gap-1' : 'flex flex-col items-end gap-1'}>
      <div className={compact ? 'flex flex-wrap items-baseline gap-x-4 gap-y-1' : 'flex flex-col items-end gap-1'}>
        {!price && kwpPrice ? (
          <div className={compact ? 'flex flex-col' : 'flex flex-col items-end'}>
            <div className="flex items-baseline gap-1.5">
              <span className={`text-slate-600 ${compact ? 'text-xs' : 'text-sm'}`}>ca.</span>
              <span className={`font-bold text-slate-900 ${compact ? 'text-xl' : 'text-2xl'}`}>{kwpPrice}</span>
            </div>
            <span className="text-xs text-slate-600">je kWp netto</span>
          </div>
        ) : (
          <div className={compact ? 'flex flex-col' : 'flex flex-col items-end'}>
            <div className="flex items-baseline gap-1.5">
              <span className={`text-slate-600 ${compact ? 'text-xs' : 'text-sm'}`}>{price && estimate ? 'ab ca.' : 'ab'}</span>
              <span className={`font-bold text-slate-900 ${compact ? 'text-xl' : 'text-2xl'}`}>{price ?? 'auf Anfrage'}</span>
              {price && <span className={`text-slate-600 ${compact ? 'text-xs' : 'text-sm'}`}>netto</span>}
            </div>
            {price && size && (
              <span className="text-xs text-slate-600">
                für <span className="font-semibold text-slate-700">{size}</span>
              </span>
            )}
          </div>
        )}
        {o.expected_yield && (
          <span className={`font-semibold text-emerald-700 ${compact ? 'text-sm' : 'text-right text-sm'}`}>{o.expected_yield}</span>
        )}
      </div>
      {share && (compact ? (
        <p className="text-xs leading-snug text-slate-600">
          Paket <span className="font-semibold text-slate-700">{share.pkg}</span> von{' '}
          <span className="font-semibold text-slate-700">{share.total}</span> Gesamtanlage
        </p>
      ) : (
        shareBar(share)
      ))}
    </div>
  )

  // Desktop: the entry package as a share of the whole system. Full track = total size, green = smallest package.
  const shareBar = ({ pkg, total, share: frac }: { pkg: string; total: string; share: number }) => (
    <div className="mt-2 w-full">
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-slate-200" aria-hidden>
        <span className="animate-bar-grow absolute inset-0 origin-left rounded-full bg-emerald-200" />
        <span
          className="animate-bar-grow-late absolute inset-y-0 left-0 origin-left rounded-full bg-emerald-600"
          style={{ width: `${Math.max(frac * 100, 4)}%` }}
        />
      </div>
      <dl className="mt-2 space-y-1 text-xs leading-snug">
        <div className="flex items-center justify-between gap-2">
          <dt className="flex items-center gap-1.5 text-slate-600">
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-600" />
            Kleinstes Paket
          </dt>
          <dd className="font-semibold text-emerald-700">{pkg}</dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt className="flex items-center gap-1.5 text-slate-600">
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-200" />
            Gesamtanlage
          </dt>
          <dd className="font-semibold text-slate-700">{total}</dd>
        </div>
      </dl>
    </div>
  )

  const iabBadge = (small: boolean) => (
    <span
      title="Für den Investitionsabzugsbetrag geeignet (bewegliches Wirtschaftsgut)"
      className={`flex shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-white ${small ? 'px-1.5 py-0.5' : 'px-2 py-1'}`}
    >
      <span className="text-xs font-semibold text-slate-700">IAB-fähig</span>
      <span className={`flex items-center justify-center rounded-full bg-emerald-600 font-bold text-white ${small ? 'h-3.5 w-3.5 text-[10px]' : 'h-4 w-4 text-xs'}`}>✓</span>
    </span>
  )

  return (
    <Link
      href={offerPath(c.slug, o)}
      className="group block h-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 transition duration-300 hover:border-slate-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 sm:h-auto"
    >
      <div className="flex h-full flex-col sm:h-auto sm:flex-row">
        {/* ── Image ─────────────────────────────── */}
        <div className={`relative h-48 w-full shrink-0 overflow-hidden bg-linear-to-br sm:h-auto sm:min-h-60 sm:w-80 lg:w-96 ${c.gradient}`}>
          {o.image_url?.startsWith('/') ? (
            // Own files: resized + converted by next/image (originals are up to 1 MB)
            <Image
              src={o.image_url}
              alt={o.title}
              fill
              priority={priority}
              sizes={IMAGE_SIZES}
              className={`object-cover transition-transform duration-700 group-hover:scale-[1.03] ${soldOut ? 'grayscale' : ''}`}
            />
          ) : o.image_url ? (
            // eslint-disable-next-line @next/next/no-img-element -- arbitrary provider URLs
            <img
              src={o.image_url}
              alt={o.title}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${soldOut ? 'grayscale' : ''}`}
            />
          ) : c.image ? (
            <Image
              src={c.image.src}
              alt={c.image.alt}
              fill
              priority={priority}
              sizes={IMAGE_SIZES}
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              style={{ objectPosition: c.image.position }}
            />
          ) : null}

          {/* Soft gradient for badge legibility – facts live in the card body, not on the photo */}
          <span className="absolute inset-0 bg-linear-to-b from-slate-950/10 via-transparent to-slate-950/50" />

          <span className="absolute bottom-3 left-3 rounded-full bg-black/50 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
            {c.name}
          </span>

          {photoCount > 1 && (
            <span className="absolute left-3 top-3 rounded-full bg-black/50 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
              {photoCount} Fotos
            </span>
          )}

          <span className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-xs font-bold uppercase tracking-wide shadow-sm ${OFFER_STATUS[status].badge}`}>
            {OFFER_STATUS[status].label}
          </span>

          {!o.image_url && c.image?.credit && (
            <span className="absolute right-1.5 top-1 text-[8px] text-white/70">{c.image.credit}</span>
          )}
        </div>

        {/* ── Middle: content ─────────────────────── */}
        <div className="flex min-w-0 flex-1 flex-col px-4 py-4 sm:px-5">
          <div className="space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-slate-600">
                <Flag code={o.country} /> {o.location ?? countryName(o.country)}
              </p>
              <span className="sm:hidden">{iabBadge(true)}</span>
            </div>

            <h3 className="line-clamp-2 text-lg font-semibold leading-tight text-slate-900 transition-colors group-hover:text-emerald-700 sm:text-xl">{o.title}</h3>

            <div className="flex flex-wrap items-center gap-1.5">
              {soldOut ? (
                <span className="rounded-sm bg-slate-200 px-2 py-0.5 text-xs font-semibold text-slate-600 sm:text-sm">Nicht mehr verfügbar</span>
              ) : status === 'planung' ? (
                <span className="rounded-sm bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800 sm:text-sm">Vormerkung möglich</span>
              ) : isFastDelivery(o.availability) ? (
                <span className="rounded-sm bg-emerald-600 px-2 py-0.5 text-xs font-semibold text-white sm:text-sm">Bis zur IAB-Frist lieferbar</span>
              ) : (
                <span className="rounded-sm bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700 sm:text-sm">Verfügbar</span>
              )}
              {o.availability && !soldOut && (
                <span className="rounded border border-slate-200 bg-white px-2 py-0.5 text-xs text-slate-600 sm:text-sm">{o.availability}</span>
              )}
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-700 sm:text-sm">
              {facts.length > 0 ? (
                facts.map((f) => (
                  <span key={f.label}>
                    <span className="text-slate-600">{f.label}:</span> <span className="font-semibold">{f.value}</span>
                  </span>
                ))
              ) : (
                <span>{c.yieldProfile}</span>
              )}
            </div>

            {excerpt && <p className="line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-sm">{excerpt}</p>}
          </div>

          {/* Mobile: price + CTA */}
          {/* mt-auto: in the carousel all slides share one height, so price + CTA line up at the bottom */}
          <div className="mt-auto pt-3 sm:hidden">
            <div className="rounded-lg border border-slate-200 bg-white px-3 py-2.5">{priceBlock(true)}</div>
            <span className="mt-2 block w-full rounded-lg bg-emerald-600 px-3 py-3.5 text-center text-base font-semibold text-white transition-colors group-hover:bg-emerald-500">
              {cta}
            </span>
          </div>

          {/* Provider row – concrete profile (track record, size, region) without the name; the name follows in the call */}
          <div className="mt-3 flex items-center gap-3 border-t border-slate-200 pt-3 sm:mt-auto">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 shrink-0 text-emerald-700" aria-hidden>
              <path d="M12 2.5l7.5 3v6c0 4.5-3.2 8.3-7.5 10-4.3-1.7-7.5-5.5-7.5-10v-6zM8.5 12l2.5 2.5 4.5-5" />
            </svg>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-700">{providerProfile ?? 'Anbieter geprüft nach 7 Kriterien'}</p>
              <p className="mt-0.5 text-xs text-slate-600">
                {providerProfile ? 'Geprüft nach 7 Kriterien · ' : ''}Firmenname nennen wir Ihnen im persönlichen Gespräch
              </p>
            </div>
          </div>
        </div>

        {/* ── Right: badges + price + CTA (desktop) ─── */}
        <div className="hidden w-44 shrink-0 flex-col items-end justify-between border-l border-slate-200 px-4 py-4 sm:flex lg:w-52 lg:px-5">
          {iabBadge(false)}
          <div className="mt-3 w-full">{priceBlock(false)}</div>
          <span className="mt-4 block w-full rounded-md bg-emerald-600 px-3 py-2.5 text-center text-sm font-medium text-white transition-colors group-hover:bg-emerald-500">
            {cta}
          </span>
        </div>
      </div>
    </Link>
  )
}
