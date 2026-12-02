// Facts about the people behind the site – one place to maintain them.
// Rule: only what can be proven. Empty values hide their block instead of showing a placeholder.

export type ProofFact = { value: string; label: string; href?: string }

export const CONTACT = {
  email: 'info@iab.investments',
  /** Shown in the header, next to the forms and in the footer as soon as it is set, e.g. '069 123 456 78' */
  phone: null as string | null,
  /** Office hours next to the number, e.g. 'Mo–Fr 9–18 Uhr' */
  phoneHours: null as string | null,
}

/** tel: link from the displayed number, e.g. '069 123 456 78' → 'tel:+496912345678' */
export function phoneHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, '')
  return `tel:${digits.startsWith('0') ? `+49${digits.slice(1)}` : digits}`
}

/**
 * The founder. Deliberately NOT the centre of the site – iab.investments presents itself as a marketplace.
 * Shown as a card on /ueber-uns and as "Ihr Ansprechpartner" next to forms; on the home page only once there is PRESS.
 */
export const TEAM = {
  name: 'Michael Rautenberg',
  role: 'Gründer von iab.investments',
  /** Square photo, e.g. '/images/team/michael-rautenberg.jpg' – until then the initials are shown */
  photo: null as string | null,
  /** Two short sentences. Only verifiable statements, no numbers that can't be proven. */
  bio: [
    'Michael Rautenberg hat iab.investments gegründet und ist nach Ihrer Anfrage Ihr Ansprechpartner für Frist, Budget und passende Anbieter.',
    'Er ist weder Steuerberater noch Verkäufer der Anlagen: Er stellt den Kontakt her, die steuerliche Beurteilung bleibt bei Ihrem Steuerberater.',
  ],
}

/**
 * Press coverage – real articles only. Empty = no "Bekannt aus" strip and no founder on the home page.
 * Example: { outlet: 'Handelsblatt', title: 'Wenn der IAB ausläuft …', href: 'https://…', date: '2027-03' }
 */
export const PRESS: { outlet: string; title: string; href: string; date?: string }[] = []

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

/**
 * Social proof – real, provable numbers only (e.g. inquiries, arranged volume, partner firms).
 * Empty = the strip is not shown. Example: { value: '120+', label: 'Anfragen seit 2025' }
 */
export const PROOF: ProofFact[] = []

/**
 * Real reviews from an external platform (ProvenExpert, Google, Trustpilot) – shown as stars in the footer.
 * null = no stars at all. Never enter made-up ratings (UWG). Example:
 * { score: 4.8, count: 37, source: 'ProvenExpert', href: 'https://www.provenexpert.com/…' }
 */
export const RATING: { score: number; count: number; source: string; href: string } | null = null
