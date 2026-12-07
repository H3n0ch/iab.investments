import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { cookies } from 'next/headers'
import { notFound, permanentRedirect } from 'next/navigation'
import { countryName } from '@/lib/countries'
import { DeadlineBanner } from '@/components/DeadlineBanner'
import { LockButton } from '@/components/offer/LockButton'
import { OfferGallery } from '@/components/offer/OfferGallery'
import { InquiryModal } from '@/components/InquiryModal'
import { Datasheet } from '@/components/offer/Datasheet'
import { UnlockBox } from '@/components/offer/UnlockBox'
import { ContactPerson } from '@/components/TrustBlock'
import { getCurrentUser } from '@/lib/auth'
import { formatEuro, getCategory, GOALS } from '@/lib/categories'
import { entrySize, isEstimate, overviewValue } from '@/lib/datasheets'
import { getGatedOffer, getMarketSnapshot, getOfferFactLabels, getPublicOffer, recordOfferView, useDemo } from '@/lib/offers'
import { offerCode, offerPath } from '@/lib/offer-ref'
import { OFFER_STATUS, statusOf } from '@/lib/offer-status'
import type { GatedOfferData, OfferFact } from '@/lib/supabase/types'
import { UNLOCK_COOKIE } from '@/lib/unlock'
import { breadcrumbLd, ldJson, productLd } from '@/lib/seo'

// Layout adapted from TinyMarket's app/projects/[id]/page.tsx:
// sidebar (price, inquiry box) left, gallery + detail sections right.
// Locked are only provider, documents and calculation; everything shown elsewhere on the page stays open.

export async function generateMetadata({ params }: PageProps<'/[slug]/[id]'>): Promise<Metadata> {
  const { slug, id } = await params
  const [c, offer] = [getCategory(slug), await getPublicOffer(slug, id)]
  if (!c || !offer) return {}
  const title = `${offer.title} – ${c.name} mit IAB`
  const description = offer.description ?? c.seoDescription
  return { title, description, alternates: { canonical: offerPath(slug, offer) }, openGraph: { title, description } }
}

export default async function OfferDetailPage({ params, searchParams }: PageProps<'/[slug]/[id]'>) {
  const { slug, id } = await params
  const sp = await searchParams
  const c = getCategory(slug)
  const offer = c ? await getPublicOffer(slug, id) : null
  if (!c || !offer) notFound()
  // Old UUID links and renamed titles → the current speaking URL
  const path = offerPath(slug, offer)
  if (`/${slug}/${id}` !== path) permanentRedirect(useDemo && sp.vorschau ? `${path}?vorschau=${sp.vorschau}` : path)

  const user = await getCurrentUser()
  // Local preview without Supabase: ?vorschau=freigeschaltet shows the unlocked view (dev only)
  const demoUnlocked = useDemo && sp.vorschau === 'freigeschaltet'
  // Signed in, or sent an inquiry from this browser (cookie set by the inquiry actions)
  const inquired = (await cookies()).get(UNLOCK_COOKIE)?.value === '1'
  const unlocked = Boolean(user) || demoUnlocked || inquired

  const [gated, factLabels, snapshot] = await Promise.all([
    unlocked ? getGatedOffer(slug, offer.id) : Promise.resolve<GatedOfferData | null>(null),
    unlocked ? Promise.resolve<OfferFact[]>([]) : getOfferFactLabels(slug, offer.id),
    getMarketSnapshot().catch(() => []),
  ])
  if (user) await recordOfferView(user.id, offer.id).catch(() => {})

  const images = [offer.image_url, ...(offer.gallery ?? [])].filter((x): x is string => Boolean(x))
  const price = offer.min_investment_cents != null ? formatEuro(offer.min_investment_cents / 100) : null
  // Entry ticket counts as an estimate when the data sheet price or package is marked "(Schätzwert)"
  const estimate = isEstimate(offer.public_facts ?? [])
  const size = price ? entrySize(offer.public_facts ?? []) : null
  const location = [offer.location, countryName(offer.country)].filter(Boolean).join(', ')
  // Open key data – locking values that are visible elsewhere on the page costs trust
  const publicFacts = (
    [
      ['Mindestinvestition', price ? `${size ? `${size} · ` : ''}${estimate ? 'ca. ' : ''}${price} netto${estimate ? ' (Schätzwert)' : ''}` : null, /mindest|einstieg/i],
      ['Ertrag (lt. Anbieter)', offer.expected_yield, /ertrag|rendite/i],
      ['Verfügbarkeit', offer.availability, /verfügbar|liefer/i],
      ['Standort', location, /standort|lage|land/i],
    ] as const
  ).filter(([, v]) => v)
  const isPublic = (label: string) => publicFacts.some(([, , re]) => re.test(label))
  // Data sheet facts (with key) always count; free-form facts that repeat a public column are dropped
  const gatedFacts = (unlocked ? (gated?.facts ?? []) : factLabels).filter((f) => f.key || !isPublic(f.label))
  const abroad = offer.country !== 'DE'
  const status = statusOf(offer.status)
  const inquiryLabel =
    status === 'ausverkauft' ? 'Ähnliche Projekte anfragen' : status === 'planung' ? 'Projekt vormerken & Unterlagen anfordern' : 'Unterlagen & Kalkulation anfordern'

  // „Auf einen Blick“: rough figures before the inquiry. Own value of the offer first, then the range across this
  // category's offers (aggregate of 2+ offers), then the category's typical value – each labelled with its source.
  const pf = offer.public_facts ?? []
  const yieldRange = snapshot.find((x) => x.slug === slug)?.yieldRange
  const pct = (n: number) => n.toLocaleString('de-DE', { maximumFractionDigits: 1 })
  type Glance = { label: string; value: string | null; source?: string }
  const glance: Glance[] = [
    { label: 'Einstieg', value: price ? `ab ${estimate ? 'ca. ' : ''}${price} netto${size ? ` für ${size}` : ''}` : null },
    overviewValue(pf, 'rendite_spanne')
      ? { label: 'Rendite (lt. Anbieter)', value: overviewValue(pf, 'rendite_spanne') }
      : offer.expected_yield && /\d/.test(offer.expected_yield)
        ? { label: 'Rendite (lt. Anbieter)', value: offer.expected_yield }
        : yieldRange
          ? { label: 'Rendite (lt. Anbietern)', value: `${pct(yieldRange[0])}–${pct(yieldRange[1])} %`, source: `Spanne aller ${c.name}-Projekte` }
          : c.typical?.rendite
            ? { label: 'Rendite (lt. Anbietern)', value: c.typical.rendite, source: 'typisch für die Kategorie' }
            : { label: 'Rendite (lt. Anbieter)', value: null },
    overviewValue(pf, 'laufzeit')
      ? { label: 'Laufzeit', value: overviewValue(pf, 'laufzeit') }
      : { label: 'Laufzeit', value: c.typical?.laufzeit ?? null, source: c.typical?.laufzeit ? 'typisch für die Kategorie' : undefined },
    overviewValue(pf, 'betrieb')
      ? { label: 'Betrieb durch', value: overviewValue(pf, 'betrieb') }
      : { label: 'Betrieb durch', value: c.typical?.betrieb ?? null, source: c.typical?.betrieb ? 'typisch für die Kategorie' : undefined },
    overviewValue(pf, 'kosten')
      ? { label: 'Laufende Kosten', value: overviewValue(pf, 'kosten') }
      : { label: 'Laufende Kosten', value: c.typical?.kosten ?? null, source: c.typical?.kosten ? 'typisch für die Kategorie' : undefined },
    {
      label: 'Anbieter',
      value: overviewValue(pf, 'anbieter_profil') ?? 'Geprüft nach unseren 7 Kriterien',
      source: 'Firmenname im persönlichen Gespräch',
    },
  ]

  const fallback = c.image ? (
    <>
      <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width: 1024px) 900px, 100vw" className="object-cover" style={{ objectPosition: c.image.position }} />
      {c.image.credit && <span className="absolute right-2 top-1.5 z-10 text-[10px] text-white/70">{c.image.credit}</span>}
    </>
  ) : (
    <div className={`h-full bg-linear-to-br ${c.gradient}`} />
  )

  const jsonLd = [
    productLd({
      name: offer.title,
      description: offer.description,
      path,
      category: c.name,
      images,
      sku: offerCode(c.slug, offer.id),
      status,
      priceEuro: offer.min_investment_cents != null && !estimate ? offer.min_investment_cents / 100 : null,
    }),
    breadcrumbLd([
      { name: 'Start', path: '/' },
      { name: c.name, path: `/${c.slug}` },
      { name: offer.title, path },
    ]),
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(d) }} />
      ))}
      {useDemo && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
          <span>Lokale Vorschau ohne Supabase: Anfragen werden noch nicht gespeichert.</span>
          <Link href={demoUnlocked ? path : `${path}?vorschau=freigeschaltet`} className="font-semibold underline">
            {demoUnlocked ? 'Gesperrte Ansicht zeigen' : 'Freigeschaltete Ansicht zeigen'}
          </Link>
        </div>
      )}

      <DeadlineBanner tone="light" className="mb-4" />

      <nav className="mb-5 text-sm text-slate-500">
        <Link href="/" className="hover:text-slate-800">Start</Link>
        <span className="mx-2">›</span>
        <Link href={`/${c.slug}`} className="hover:text-slate-800">{c.name}</Link>
        <span className="mx-2">›</span>
        <span className="text-slate-800">{offer.title}</span>
      </nav>

      <div className="flex flex-col gap-6 lg:flex-row">
        {/* ── Sidebar ───────────────────────────── */}
        <aside className="order-2 w-full space-y-4 lg:order-1 lg:w-72 lg:shrink-0">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Einstieg</p>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide ${OFFER_STATUS[status].badge}`}>
                {OFFER_STATUS[status].label}
              </span>
            </div>
            <p className="text-2xl font-bold text-[#003580]">{price ? `ab ${estimate ? 'ca. ' : ''}${price} netto` : 'auf Anfrage'}</p>
            {price && size && (
              <p className="mt-0.5 text-sm text-slate-600">
                für <span className="font-semibold text-slate-800">{size}</span>
              </p>
            )}
            {offer.expected_yield && <p className="mt-1 text-sm font-bold text-emerald-600">{offer.expected_yield}</p>}
            {offer.availability && status !== 'ausverkauft' && (
              <p className="mt-3 inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">{offer.availability}</p>
            )}
          </div>

          <div id="unlock-section" className="hidden rounded-xl transition-all duration-300 lg:block">
            <UnlockBox unlocked={unlocked} returnPath={path} documents={gated?.documents ?? []} lockedFacts={gatedFacts.map((f) => f.label)} />
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <ContactPerson />
            <p className="mt-3 border-t border-slate-100 pt-3 text-xs text-slate-500">
              Angebots-ID <span className="font-mono font-semibold text-slate-700">{offerCode(c.slug, offer.id)}</span>
              <span className="text-slate-400"> · bei Rückfragen einfach nennen</span>
            </p>
          </div>

          <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-500">
            <p><span className="text-emerald-500">✓</span> Kostenlos & unverbindlich</p>
            <p><span className="text-emerald-500">✓</span> Bewegliches Wirtschaftsgut (§ 7g EStG)</p>
            <p><span className="text-emerald-500">✓</span> Persönlicher Ansprechpartner zum Projekt</p>
          </div>
        </aside>

        {/* ── Main ──────────────────────────────── */}
        <div className="order-1 min-w-0 flex-1 lg:order-2">
          <OfferGallery images={images} title={offer.title} location={offer.location} fallback={fallback} />

          {status !== 'aktiv' && (
            <div
              className={`mb-6 rounded-xl border px-4 py-3 text-sm leading-relaxed ${
                status === 'ausverkauft' ? 'border-slate-300 bg-slate-50 text-slate-700' : 'border-amber-300 bg-amber-50 text-amber-900'
              }`}
            >
              {status === 'ausverkauft' ? (
                <>
                  <strong>Dieses Projekt ist ausverkauft.</strong> Es bleibt als Referenz online. Fragen Sie unverbindlich an, dann melden wir uns
                  mit vergleichbaren Projekten.{' '}
                  <a href="#anfrage" className="font-semibold text-emerald-700 underline underline-offset-2">Ähnliche Projekte anfragen</a>
                </>
              ) : (
                <>
                  <strong>Dieses Projekt ist in Planung</strong> und noch nicht investierbar. Merken Sie sich unverbindlich vor, dann erhalten Sie
                  die Unterlagen, sobald der Anbieter das Projekt freigibt.{' '}
                  <a href="#anfrage" className="font-semibold text-amber-900 underline underline-offset-2">Jetzt vormerken</a>
                </>
              )}
            </div>
          )}

          <div id="unlock-section-mobile" className="mb-6 block rounded-xl transition-all duration-300 lg:hidden">
            <UnlockBox unlocked={unlocked} returnPath={path} documents={gated?.documents ?? []} lockedFacts={gatedFacts.map((f) => f.label)} />
          </div>

          {/* At a glance – rough, public figures; exact calculation and documents stay gated */}
          <section className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 sm:p-5" aria-labelledby="glance-title">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="glance-title" className="text-base font-bold text-slate-900">Auf einen Blick</h2>
              <p className="text-xs text-slate-500">Exakte Kalkulation und Unterlagen mit Ihrer Anfrage</p>
            </div>
            <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {glance.map((g) => (
                <div key={g.label}>
                  <dt className="text-xs text-slate-500">{g.label}</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-slate-900">
                    {g.value ?? (
                      <a href="#anfrage" className="font-medium text-emerald-700 hover:underline">
                        in der Kalkulation des Anbieters
                      </a>
                    )}
                    {g.value && g.source && <span className="ml-1.5 text-xs font-normal text-slate-500">({g.source})</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Specs bar */}
          <div className="mb-6 grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-4">
            {[
              ['Kategorie', c.name],
              ['Standort', location],
              ['Aufwand', c.effort],
              ['Geeignet für', c.goals.map((g) => GOALS.find((x) => x.value === g)!.label).join(', ')],
            ].map(([k, v]) => (
              <div key={k}>
                <p className="text-xs text-slate-400">{k}</p>
                <p className="text-sm font-semibold capitalize text-slate-900">{v}</p>
              </div>
            ))}
          </div>

          <Section title="Beschreibung">
            <div className="space-y-3 px-4 py-4 text-sm leading-relaxed text-slate-700">
              {offer.description && <p>{offer.description}</p>}
              {unlocked ? (
                gated?.details && <p className="whitespace-pre-line">{gated.details}</p>
              ) : (
                <div className="relative">
                  <div aria-hidden className="select-none space-y-2 blur-sm">
                    <p>Kalkulation des Anbieters mit Betreibermodell, Vertragsdetails und Ablauf der Investition.</p>
                    <p>Exakte Konditionen, Vertragsentwurf und die Unterlagen des Anbieters zum Angebot.</p>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <LockButton
                      label={
                        <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-emerald-700 shadow-md ring-1 ring-emerald-200">
                          Kalkulation und Unterlagen mit Ihrer Anfrage
                        </span>
                      }
                    />
                  </div>
                </div>
              )}
            </div>
          </Section>

          <Datasheet
            categorySlug={c.slug}
            basics={publicFacts.map(([label, value]) => [label, value as string])}
            publicFacts={offer.public_facts ?? []}
            gatedFacts={gatedFacts}
            unlocked={unlocked}
          />

          {(c.riskNote || abroad) && (
            <div className="mb-6 space-y-2 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
              {c.riskNote && <p>{c.riskNote}</p>}
              {abroad && (
                <p>
                  <strong>Standort außerhalb Deutschlands:</strong> Für den IAB muss das Wirtschaftsgut im Jahr der Anschaffung und im Folgejahr vermietet
                  oder in einer inländischen Betriebsstätte (fast) ausschließlich betrieblich genutzt werden (§ 7g Abs. 6 EStG). Klären Sie bitte
                  mit Ihrem Steuerberater, ob das hier erfüllt ist.
                </p>
              )}
            </div>
          )}

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-xs leading-relaxed text-slate-500">
            <p className="mb-2 font-semibold text-slate-700">Hinweis</p>
            <p>
              Alle Angaben, Prognosen und Ertragszahlen stammen vom jeweiligen Anbieter. iab.investments stellt lediglich den Kontakt her,
              prüft die Angaben nicht abschließend und übernimmt keine Haftung für deren Richtigkeit. Ob das Wirtschaftsgut steuerlich für
              Ihren Investitionsabzugsbetrag geeignet ist, klären Sie bitte mit Ihrem Steuerberater.
            </p>
          </div>
        </div>
      </div>
      {/* Inquiry as a modal – opened by every link to #anfrage (sidebar, locked values, sticky CTA) */}
      <InquiryModal
        title={inquiryLabel}
        form={{
          preselected: [c.slug],
          source: 'angebot',
          offer: { id: offer.id, title: offer.title, categorySlug: c.slug, categoryName: c.name },
          submitLabel: inquiryLabel,
          defaults: {
            name: user?.profile?.full_name,
            email: user?.email,
            phone: user?.profile?.phone,
            company: user?.profile?.company,
          },
        }}
      />
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6 overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 bg-slate-50 px-4 py-3">
        <h2 className="text-sm font-semibold text-slate-800">{title}</h2>
      </div>
      {children}
    </div>
  )
}
