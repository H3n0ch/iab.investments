// Human-readable offer references: speaking URLs (/photovoltaik-iab/solarpark-bayern-abschnitt-ii-1a2b3c4d)
// and short IDs (PV-1A2B) instead of raw UUIDs. The URL key is the first block of the UUID, so it stays stable
// when the title changes – the page redirects to the current slug.

import type { PublicOffer } from '@/lib/supabase/types'

const PREFIX: Record<string, string> = {
  'batteriespeicher-iab': 'BS',
  'photovoltaik-iab': 'PV',
  'tiny-house-iab': 'TH',
  'ladeinfrastruktur-iab': 'LI',
  'mietcontainer-iab': 'MC',
  'werbeflaechen-iab': 'WF',
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
    .replace(/-+$/, '')
}

/** First UUID block – unique enough per category, and a range query in the database can find it */
export const offerKey = (id: string) => id.slice(0, 8).toLowerCase()

export function offerPath(categorySlug: string, offer: Pick<PublicOffer, 'id' | 'title'>): string {
  const s = slugify(offer.title)
  return `/${categorySlug}/${s ? `${s}-` : ''}${offerKey(offer.id)}`
}

/** Short ID for the page and phone calls, e.g. "PV-1A2B" */
export function offerCode(categorySlug: string, id: string): string {
  return `${PREFIX[categorySlug] ?? 'IAB'}-${id.slice(0, 4).toUpperCase()}`
}

/** URL segment → full UUID (old links) or the 8-character key at the end of a speaking slug */
export function parseOfferParam(param: string): { uuid: string } | { key: string } | null {
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(param)) return { uuid: param.toLowerCase() }
  const m = param.match(/(?:^|-)([0-9a-f]{8})$/i)
  return m ? { key: m[1].toLowerCase() } : null
}

export type CategoryEntry = { minEntry: number | null; live: number }

/**
 * Per category: lowest entry ticket (euros) and number of offers that are not sold out. Tiles show these instead of
 * a hand-typed minimum, so „ab …“ on a tile always matches the projects behind it.
 */
export function categoryEntries(offers: (PublicOffer & { category_slug: string })[]): Record<string, CategoryEntry> {
  const out: Record<string, CategoryEntry> = {}
  for (const o of offers) {
    if (o.status === 'ausverkauft') continue
    const e = (out[o.category_slug] ??= { minEntry: null, live: 0 })
    e.live++
    if (o.min_investment_cents != null) {
      const eur = o.min_investment_cents / 100
      e.minEntry = e.minEntry == null ? eur : Math.min(e.minEntry, eur)
    }
  }
  return out
}
