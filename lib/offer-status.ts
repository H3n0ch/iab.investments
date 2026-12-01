// Project status of an offer – shared by the listing, the detail page and the admin form.
// planung: announced, not yet investable (inquiries = pre-registration)
// aktiv: investable now
// ausverkauft: stays online as a reference, inquiries ask for similar projects

export const OFFER_STATUSES = ['planung', 'aktiv', 'ausverkauft'] as const
export type OfferStatus = (typeof OFFER_STATUSES)[number]

export const OFFER_STATUS: Record<OfferStatus, { label: string; badge: string; sort: number }> = {
  aktiv: { label: 'Aktiv', badge: 'bg-emerald-600 text-white', sort: 0 },
  planung: { label: 'In Planung', badge: 'bg-amber-400 text-amber-950', sort: 1 },
  ausverkauft: { label: 'Ausverkauft', badge: 'bg-slate-700 text-white', sort: 2 },
}

export const statusOf = (s: string | null | undefined): OfferStatus =>
  (OFFER_STATUSES as readonly string[]).includes(s ?? '') ? (s as OfferStatus) : 'aktiv'
