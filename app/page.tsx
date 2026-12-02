import Image from 'next/image'
import Link from 'next/link'
import { CategoryGrid } from '@/components/CategoryGrid'
import { OfferCard } from '@/components/OfferList'
import { OfferSearch } from '@/components/OfferSearch'
import { CATEGORIES, formatEuro, getCategory } from '@/lib/categories'
import { daysUntilDeadline, formatDeadline, FRIST_PAGE_YEARS, fristPath, iabYears } from '@/lib/iab'
import { categoryEntries } from '@/lib/offer-ref'
import { getAllOffers } from '@/lib/offers'
import { ARTICLES, articlePath } from '@/lib/wissen'
import { ldJson, organizationLd } from '@/lib/seo'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'

export const revalidate = 300

// Canonical lives here, not in the layout: a layout canonical would be inherited by every page without its own
export const metadata: Metadata = {
  title: { absolute: 'IAB läuft aus? Investitionen vergleichen | iab.investments' },
  description:
    'Ihr Investitionsabzugsbetrag läuft aus? In 30 Sekunden passende Wirtschaftsgüter finden: PV, Batteriespeicher, Tiny House. Kostenlos und unverbindlich.',
  alternates: { canonical: '/' },
}

// Ground-mounted solar park next to a German village with church, fields and hills (supplied by the site owner)
const HERO_IMAGE = {
  src: '/images/photovoltaik/de-freiflaechensolar-.jpg',
  alt: 'Freiflächen-Solarpark zwischen Feldern neben einem Dorf mit Kirche',
  position: 'center 55%',
}

/*
 * Portal structure (like the big marketplaces): the page shows choice instead of explaining.
 * Hero = one promise, one proof line from the real data, the search. Then entry points per intent, tools,
 * the investment goods as tiles, real projects, a block for professionals and a link directory.
 * Explanations (process, deadline rules, FAQ) live on their own pages and are only linked from here.
 */

const svg = (children: ReactNode, className = 'h-7 w-7') => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    {children}
  </svg>
)

// Line icons per investment good (the emoji in lib/categories.ts stays for other places)
const CATEGORY_ICONS: Record<string, ReactNode> = {
  'photovoltaik-iab': (
    <>
      <path d="M3 17l2.5-9h13L21 17z" />
      <path d="M4.3 12.5h15.4M9 8l-1 9M15 8l1 9M12 17v4M8.5 21h7" />
    </>
  ),
  'batteriespeicher-iab': (
    <>
      <rect x="6" y="4" width="12" height="17" rx="2" />
      <path d="M10 2.5h4M12.5 9l-2 3.5h3l-2 3.5" />
    </>
  ),
  'tiny-house-iab': (
    <>
      <path d="M3 11l9-7 9 7" />
      <path d="M5 9.5V18h14V9.5M10 18v-4.5h4V18M3 21h18" />
      <circle cx="7.5" cy="20" r="1" />
      <circle cx="16.5" cy="20" r="1" />
    </>
  ),
  'ladeinfrastruktur-iab': (
    <>
      <rect x="4" y="3" width="10" height="18" rx="2" />
      <path d="M2.5 21h13M14 9h2.5a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-2-2M9.5 7.5l-2 3.5h3l-2 3.5" />
    </>
  ),
  'mietcontainer-iab': (
    <>
      <rect x="2.5" y="6" width="19" height="12" rx="1" />
      <path d="M6.5 9v6M10 9v6M14 9v6M17.5 9v6" />
    </>
  ),
  'werbeflaechen-iab': (
    <>
      <rect x="3" y="3.5" width="18" height="12" rx="1.5" />
      <path d="M12 15.5V21M8 21h8M7 7.5h6M7 10.5h10" />
    </>
  ),
}

const TOOLS: { t: string; d: string; href: string; icon: ReactNode }[] = [
  {
    t: 'Frist-Check',
    d: 'In 30 Sekunden sehen, bis wann Sie investieren müssen',
    href: '', // set at render time (current vintage)
    icon: (
      <>
        <rect x="3" y="4.5" width="18" height="16" rx="2.5" />
        <path d="M3 9.5h18M8 2.5v4M16 2.5v4M9 15l2 2 4-4" />
      </>
    ),
  },
  {
    t: 'IAB-Rechner',
    d: 'Steuerersparnis und Investitionsbetrag berechnen',
    href: '/iab-rechner',
    icon: (
      <>
        <rect x="5" y="2.5" width="14" height="19" rx="2" />
        <path d="M8 6.5h8M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5h.01M8.5 18h.01M12 18h3.5" />
      </>
    ),
  },
  {
    t: 'IAB auflösen?',
    d: 'Was passiert, wenn Sie nicht investieren, und die Alternativen',
    href: '/iab-aufloesen',
    icon: (
      <>
        <path d="M12 3l9.5 17h-19z" />
        <path d="M12 10v4.5M12 17.5h.01" />
      </>
    ),
  },
]

const CHECKS = ['Alle Preise netto', 'Geprüfte Anbieter', 'Kostenlos und unverbindlich']

const pill =
  'inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-200'

export default async function Home() {
  const years = iabYears()
  const fristHref = fristPath(years[0])
  const all = await getAllOffers()
  const entries = categoryEntries(all)

  // Proof line from the real projects, never hand-typed: number of investable projects, categories, lowest ticket
  // Only categories whose tile is live – comingSoon ones show „Bald verfügbar“ and must not inflate the numbers
  const liveEntries = Object.entries(entries)
    .filter(([slug, e]) => e.live > 0 && !getCategory(slug)?.comingSoon)
    .map(([, e]) => e)
  const liveTotal = liveEntries.reduce((n, e) => n + e.live, 0)
  const liveCats = liveEntries.length
  const minTicket = liveEntries.reduce<number | null>(
    (m, e) => (e.minEntry == null ? m : m == null ? e.minEntry : Math.min(m, e.minEntry)),
    null
  )

  // Featured projects: one per category, so the section shows the range of options instead of three look-alikes.
  // Within a category the most concrete one wins: investable, with a region, with own photos.
  const score = (o: (typeof all)[number]) =>
    (o.status === 'aktiv' ? 4 : 0) + (o.location ? 2 : 0) + Math.min(o.gallery?.length ?? 0, 3) * 0.5 + (o.image_url ? 0.5 : 0)
  const featured = [...all]
    // Sold-out projects stay online as references, but are not promoted
    .filter((o) => o.status !== 'ausverkauft')
    .sort((a, b) => score(b) - score(a))
    .filter((o, i, arr) => arr.findIndex((x) => x.category_slug === o.category_slug) === i)
    .map((o) => ({ offer: o, category: getCategory(o.category_slug) }))
    // Categories still under review are not promoted on the home page
    .filter((x): x is { offer: typeof x.offer; category: NonNullable<typeof x.category> } => Boolean(x.category && !x.category.comingSoon))
    .slice(0, 3)

  const days = daysUntilDeadline(years[0])
  const tools = TOOLS.map((t) => (t.href ? t : { ...t, href: fristHref }))

  return (
    <>
      {/* Hero: photo, one promise, one proof line, the search – nothing else */}
      {/* No overflow-hidden on the section: the search dropdowns must be able to extend below the hero */}
      <section className="hero-under-header relative z-10 flex min-h-140 flex-col bg-slate-800 sm:min-h-[68svh]">
        <div aria-hidden className="absolute inset-0 overflow-hidden">
          <Image
            src={HERO_IMAGE.src}
            alt={HERO_IMAGE.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: HERO_IMAGE.position }}
          />
          <div className="absolute inset-0 bg-linear-to-b from-black/45 via-black/15 to-black/30" />
        </div>

        <div className="relative mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 pb-12 pt-28 text-center">
          <h1 className="text-balance text-[clamp(32px,4.4vw,52px)] font-bold leading-[1.08] tracking-[-0.02em] text-white [text-shadow:0_2px_6px_rgba(0,0,0,.35),0_10px_36px_rgba(0,0,0,.35)]">
            Investieren statt abführen.
          </h1>
          <p className="mt-3 text-balance text-[clamp(16px,1.3vw,19px)] font-medium text-white [text-shadow:0_1px_6px_rgba(0,0,0,.5)]">
            {liveTotal > 0
              ? `${liveTotal} geprüfte ${liveTotal === 1 ? 'Projekt' : 'Projekte'} in ${liveCats} ${liveCats === 1 ? 'Kategorie' : 'Kategorien'} für Ihren IAB${minTicket != null ? `, ab ${formatEuro(minTicket)}` : ''}.`
              : 'Geprüfte Projekte für Ihren Investitionsabzugsbetrag.'}
          </p>
          <OfferSearch className="mt-8 w-full text-left" />
        </div>
      </section>

      {/* Entry points per intent – every visitor type gets its own door */}
      <nav aria-label="Schnelleinstiege" className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-4 sm:flex-wrap sm:justify-center">
          <Link href={fristHref} className={pill}>
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">kostenlos</span>
            Frist prüfen
          </Link>
          <Link href="/iab-rechner" className={pill}>IAB berechnen</Link>
          <Link href="/angebote" className={pill}>Alle Projekte</Link>
          <Link href="/iab-aufloesen" className={pill}>IAB auflösen</Link>
          <Link href="/solarpark-flaeche-verpachten" className={pill}>Fläche verpachten</Link>
          <Link href="/steuerberater" className={pill}>Für Steuerberater</Link>
          <span aria-hidden className="mx-1 hidden w-px self-stretch bg-slate-200 sm:block" />
          <Link href="/login" className={pill}>Meine Anfragen</Link>
        </div>
      </nav>

      {/* Deadline strip – the one urgent message, in the place where portals put their campaign banner */}
      {days > 0 && (
        <Link href={fristHref} className="group block bg-slate-800 text-white">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-x-4 gap-y-1 px-4 py-4 text-center sm:flex-row">
            <p className="text-[15px]">
              IAB aus {years[0]} läuft am <strong className="text-amber-300">{formatDeadline(years[0])}</strong> aus, noch{' '}
              <strong>{days} {days === 1 ? 'Tag' : 'Tage'}</strong>.
            </p>
            <span className="rounded-full bg-emerald-600 px-4 py-1.5 text-sm font-semibold transition-colors group-hover:bg-emerald-500">
              Frist-Check starten →
            </span>
          </div>
        </Link>
      )}

      {/* Tools */}
      <section className="mx-auto max-w-5xl px-4 pt-16">
        <div className="text-center">
          <h2 className="text-2xl font-normal tracking-tight text-slate-900 sm:text-3xl">Wenn die Frist näher rückt</h2>
          <p className="mt-2 text-slate-600">Die Werkzeuge, um Ihren IAB rechtzeitig und richtig zu nutzen.</p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {tools.map((t) => (
            <Link key={t.t} href={t.href} className="group rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-slate-400">
              <span className="text-slate-700">{svg(t.icon)}</span>
              <p className="mt-3 font-semibold text-slate-900 group-hover:text-emerald-700">{t.t}</p>
              <p className="mt-0.5 text-[13px] text-slate-500">{t.d}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Investment goods as plain tiles (like "Haus / Wohnung / Grundstück") */}
      <section id="kategorien" className="mx-auto max-w-5xl scroll-mt-20 px-4 pt-20">
        <div className="text-center">
          <span className="rounded bg-emerald-100 px-2 py-1 text-sm font-medium text-emerald-800">Bewegliche Wirtschaftsgüter</span>
          <h2 className="mt-3 text-2xl font-normal tracking-tight text-slate-900 sm:text-3xl">Jetzt Investitionsgut wählen</h2>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((c) => {
            const e = entries[c.slug]
            const soon = c.comingSoon || !e?.live
            return (
              <Link
                key={c.slug}
                href={`/${c.slug}`}
                className="group flex flex-col items-center rounded-lg border border-slate-200 bg-white px-3 py-5 text-center transition-colors hover:border-slate-400"
              >
                <span className="text-slate-700 group-hover:text-emerald-700">{svg(CATEGORY_ICONS[c.slug] ?? <circle cx="12" cy="12" r="8" />, 'h-8 w-8')}</span>
                <span className="mt-3 text-sm font-semibold leading-tight text-slate-900">{c.name}</span>
                <span className="mt-1 text-xs text-slate-500">
                  {soon ? 'Bald verfügbar' : `${e.live} ${e.live === 1 ? 'Projekt' : 'Projekte'}${e.minEntry != null ? ` · ab ${formatEuro(e.minEntry)}` : ''}`}
                </span>
              </Link>
            )
          })}
        </div>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-slate-600">
          {CHECKS.map((c) => (
            <li key={c} className="flex items-center gap-2">
              {svg(<path d="M5 12.5l4.5 4.5L19 7.5" />, 'h-4 w-4 text-slate-900')}
              {c}
            </li>
          ))}
        </ul>
      </section>

      {/* Photo tiles per category with goal/budget filters (kept on purpose next to the icon tiles above) */}
      <section id="projekte" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-20">
        <div className="mb-6">
          <h2 className="text-2xl font-normal tracking-tight text-slate-900 sm:text-3xl">Aktuelle Projekte auf dem Marktplatz</h2>
          <p className="mt-1 text-slate-600">Wählen Sie ein Investitionsgut und sehen Sie reale Projekte unserer Anbieter. Alle Preise netto.</p>
        </div>
        <CategoryGrid entries={entries} />
      </section>

      {/* Real projects – the inventory */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-5xl px-4 pt-20">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-2xl font-normal tracking-tight text-slate-900 sm:text-3xl">Ausgewählte Projekte</h2>
              <p className="mt-1 text-slate-600">Je ein Projekt aus verschiedenen Kategorien. Alle Preise netto.</p>
            </div>
            <Link href="/angebote" className="font-semibold text-emerald-700 hover:underline">Alle Projekte →</Link>
          </div>
          <div className="space-y-4">
            {featured.map(({ offer, category }) => (
              <OfferCard key={offer.id} offer={offer} category={category} />
            ))}
          </div>
        </section>
      )}

      {/* Both sides of the market: landowners looking for solar developers, and IAB investors */}
      <section className="mx-auto max-w-5xl px-4 pt-20">
        <div className="grid items-center gap-8 rounded-lg bg-stone-50 p-6 sm:p-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <h2 className="text-3xl font-light leading-tight tracking-tight text-slate-900">
              Jede <strong className="font-bold">Fläche:</strong>
              <br />
              <span className="underline decoration-emerald-500 decoration-2 underline-offset-[6px]">zählt</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Ohne Flächen keine Solarparks, ohne Investoren keine Finanzierung. Wir machen beide Seiten sichtbar: Eigentümer finden
              Projektierer und Solarteure, Unternehmer finden Projekte für ihren IAB.
              <strong className="mt-1 block text-slate-900">Flächen. Projekte. Investoren. An einem Ort.</strong>
            </p>
            <Link
              href="/solarpark-flaeche-verpachten"
              className="mt-5 inline-block rounded-full bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
            >
              Fläche kostenlos prüfen lassen
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                tag: 'Flächen-Netzwerk',
                t: 'Sie haben Acker, Grünland oder Brache? Wir stellen Ihre Fläche Solarpark-Projektierern vor.',
                href: '/solarpark-flaeche-verpachten',
                img: '/images/photovoltaik/photovoltaik1.jpg',
                pos: 'center',
              },
              {
                tag: 'Für Investoren',
                t: 'Sie haben einen IAB? Investieren Sie in Solarparks, die auf solchen Flächen entstehen.',
                href: '/photovoltaik-iab',
                img: '/images/anfrage.jpg',
                pos: 'center 70%',
              },
            ].map((b) => (
              <Link
                key={b.href}
                href={b.href}
                className="group relative flex aspect-4/5 flex-col justify-between overflow-hidden rounded-2xl bg-slate-800 p-4 text-white shadow-[0_18px_40px_-18px_rgba(15,23,42,.6)] transition-transform hover:-translate-y-0.5 sm:aspect-auto sm:min-h-64"
              >
                <Image src={b.img} alt="" fill sizes="(min-width: 640px) 300px, 100vw" className="object-cover" style={{ objectPosition: b.pos }} />
                <span aria-hidden className="absolute inset-0 bg-linear-to-b from-slate-950/30 via-slate-950/20 to-slate-950/85" />
                <span className="relative self-start rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-slate-900">{b.tag}</span>
                <span className="relative flex items-end justify-between gap-3 text-sm font-medium leading-snug">
                  {b.t}
                  {svg(<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />, 'h-5 w-5 shrink-0')}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Link directory – shows the breadth of the portal, and every page is one click from home */}
      <section aria-label="Alle Themen" className="mx-auto max-w-5xl px-4 pt-20 text-sm">
        <details open className="group/d">
          <summary className="cursor-pointer list-none font-semibold text-slate-900">
            Investitionsgüter und Rechner <span className="inline-block transition-transform group-open/d:rotate-180">⌄</span>
          </summary>
          <div className="mt-4 grid gap-6 sm:grid-cols-3 lg:grid-cols-4">
            <LinkCol title="Projekte" links={[...CATEGORIES.map((c) => ({ href: `/${c.slug}`, label: c.name })), { href: '/angebote', label: 'Alle Projekte' }]} />
            <LinkCol
              title="Rechner"
              links={[
                { href: '/iab-rechner', label: 'IAB-Rechner' },
                ...CATEGORIES.map((c) => ({ href: `/iab-rechner/${c.slug.replace(/-iab$/, '')}`, label: `IAB-Rechner ${c.name}` })),
                { href: '/afa-rechner', label: 'AfA-Rechner' },
              ]}
            />
            <LinkCol
              title="IAB-Frist"
              links={[
                ...FRIST_PAGE_YEARS.map((y) => ({ href: fristPath(y), label: `IAB ${y}: Frist bis ${formatDeadline(y)}` })),
                { href: '/ratgeber/iab-frist', label: 'IAB-Frist erklärt' },
                { href: '/iab-aufloesen', label: 'IAB auflösen' },
              ]}
            />
            <LinkCol
              title="Service"
              links={[
                { href: '/so-funktionierts', label: "So funktioniert's" },
                { href: '/ratgeber/iab-faq', label: 'Häufige Fragen' },
                { href: '/solarpark-flaeche-verpachten', label: 'Fläche verpachten' },
                { href: '/steuerberater', label: 'Für Steuerberater' },
                { href: '/anbieter', label: 'Für Anbieter' },
                { href: '/ueber-uns', label: 'Über uns' },
              ]}
            />
          </div>
        </details>
        <details className="group/d mt-8">
          <summary className="cursor-pointer list-none font-semibold text-slate-900">
            IAB-Ratgeber <span className="inline-block transition-transform group-open/d:rotate-180">⌄</span>
          </summary>
          <ul className="mt-4 grid gap-x-6 gap-y-1.5 sm:grid-cols-2 lg:grid-cols-3">
            {ARTICLES.map((a) => (
              <li key={a.slug}>
                <Link href={articlePath(a)} className="text-slate-600 hover:text-emerald-700 hover:underline">{a.title}</Link>
              </li>
            ))}
            <li>
              <Link href="/ratgeber" className="font-semibold text-emerald-700 hover:underline">Alle Ratgeber →</Link>
            </li>
          </ul>
        </details>
      </section>

      {organizationLd().map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(d) }} />
      ))}
    </>
  )
}

function LinkCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="font-medium text-emerald-700">{title}</p>
      <ul className="mt-1.5 space-y-1">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-slate-600 hover:text-slate-900 hover:underline">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
