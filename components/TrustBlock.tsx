import Image from 'next/image'
import Link from 'next/link'
import { CONTACT, initials, phoneHref, PRESS, PROOF, TEAM } from '@/lib/site'

// Trust through the platform's rules, not through a person: iab.investments is a marketplace.
// The founder appears on /ueber-uns (TeamCard) and as the contact next to forms (ContactPerson);
// on the home page only once there is real press coverage (lib/site.ts → PRESS).
// Numbers only appear once real, provable ones are entered in lib/site.ts (PROOF).

function Avatar({ size }: { size: 'sm' | 'lg' }) {
  const cls = size === 'lg' ? 'h-20 w-20 text-xl' : 'h-12 w-12 text-sm'
  return TEAM.photo ? (
    <Image
      src={TEAM.photo}
      alt={`Foto von ${TEAM.name}`}
      width={size === 'lg' ? 160 : 96}
      height={size === 'lg' ? 160 : 96}
      className={`${cls} shrink-0 rounded-full object-cover ring-4 ring-white shadow-md`}
    />
  ) : (
    <span
      aria-hidden
      className={`${cls} flex shrink-0 items-center justify-center rounded-full bg-emerald-600 font-bold text-white ring-4 ring-white shadow-md`}
    >
      {initials(TEAM.name)}
    </span>
  )
}

/** Phone number as a link – renders nothing until a number is set in lib/site.ts */
export function PhoneLink({ className = '', label }: { className?: string; label?: string }) {
  if (!CONTACT.phone) return null
  return (
    <a href={phoneHref(CONTACT.phone)} className={className}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 shrink-0" aria-hidden>
        <path d="M21 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.1 4.2 2 2 0 0 1 3.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L7 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
      </svg>
      <span>{label ?? CONTACT.phone}</span>
    </a>
  )
}

/** Compact: the person who calls back – next to forms and on offer pages */
export function ContactPerson({ className = '', tone = 'light' }: { className?: string; tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Avatar size="sm" />
      <div className="min-w-0 text-sm leading-snug">
        <p className={`text-xs ${dark ? 'text-slate-300' : 'text-slate-500'}`}>Ihr Ansprechpartner</p>
        <p className={`font-semibold ${dark ? 'text-white' : 'text-slate-900'}`}>{TEAM.name}</p>
        {CONTACT.phone ? (
          <PhoneLink className={`mt-0.5 inline-flex items-center gap-1.5 font-semibold ${dark ? 'text-emerald-300' : 'text-emerald-700'} hover:underline`} />
        ) : (
          <Link href="/ueber-uns" className={`text-xs font-medium ${dark ? 'text-emerald-300' : 'text-emerald-700'} hover:underline`}>
            Wer wir sind →
          </Link>
        )}
      </div>
    </div>
  )
}

/** The founder as a card – for /ueber-uns, not for the home page */
export function TeamCard({ className = '' }: { className?: string }) {
  return (
    <section className={`rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 ${className}`} aria-labelledby="team-title">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <Avatar size="lg" />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700">Gründer</p>
          <h2 id="team-title" className="mt-1 text-xl font-bold tracking-tight text-slate-900">{TEAM.name}</h2>
          <p className="text-sm font-medium text-slate-500">{TEAM.role}</p>
          <div className="mt-3 max-w-2xl space-y-2 text-[15px] leading-relaxed text-slate-600">
            {TEAM.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <PhoneLink className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-emerald-700" />
        </div>
      </div>
    </section>
  )
}

const PILLARS = [
  {
    t: 'Geprüfte Projekte',
    d: 'Auf den Marktplatz kommen nur Angebote, die unsere 7 Prüfkriterien erfüllen: konkretes bewegliches Wirtschaftsgut, verbindliche Lieferzeit, vollständige Unterlagen.',
    href: '/anbieter#pruefkriterien',
    cta: 'Die Prüfkriterien',
  },
  {
    t: 'Sie behalten die Kontrolle',
    d: 'Anfragen ohne Konto und ohne Passwort. Ihre Daten gehen nur an Anbieter, denen Sie zustimmen.',
  },
  {
    t: 'Neutral vermittelt',
    d: 'Wir verkaufen keine Anlagen und beraten nicht zu Steuern. Wir stellen den Kontakt her, die steuerliche Beurteilung bleibt bei Ihrem Steuerberater.',
  },
]

/** Home page and deadline pages: how the marketplace works – plus press and real numbers once there are any */
export function TrustBlock({ className = '' }: { className?: string }) {
  return (
    <section className={`rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 ${className}`} aria-labelledby="trust-title">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700">Warum iab.investments</p>
      <h2 id="trust-title" className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
        Ein Marktplatz mit klaren Regeln
      </h2>

      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {PILLARS.map((p) => (
          <li key={p.t} className="rounded-2xl bg-slate-50 p-5">
            <h3 className="font-semibold text-slate-900">{p.t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.d}</p>
            {p.href && (
              <Link href={p.href} className="mt-3 inline-block text-sm font-semibold text-emerald-700 hover:underline">
                {p.cta} →
              </Link>
            )}
          </li>
        ))}
      </ul>

      {PRESS.length > 0 && (
        <div className="mt-8 border-t border-slate-100 pt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Bekannt aus</p>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {PRESS.map((a) => (
              <li key={a.href}>
                <a href={a.href} target="_blank" rel="noopener" className="group block rounded-2xl border border-slate-200 p-4 hover:border-emerald-300">
                  <p className="text-sm font-bold text-slate-900">{a.outlet}{a.date && <span className="ml-2 font-normal text-slate-500">{a.date}</span>}</p>
                  <p className="mt-1 text-sm text-slate-600 group-hover:text-emerald-700">{a.title}</p>
                </a>
              </li>
            ))}
          </ul>
          <ContactPerson className="mt-5" />
        </div>
      )}

      {PROOF.length > 0 && (
        <dl className="mt-8 grid grid-cols-2 gap-y-6 border-t border-slate-100 pt-6 sm:grid-cols-4 sm:divide-x sm:divide-slate-200">
          {PROOF.map((f) => (
            <div key={f.label} className="flex flex-col items-center px-2 text-center">
              <dt className="order-2 mt-1 text-xs text-slate-500 sm:text-sm">
                {f.href ? <Link href={f.href} className="hover:underline">{f.label}</Link> : f.label}
              </dt>
              <dd className="order-1 text-3xl font-bold tracking-tight text-emerald-700">{f.value}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
        <Link href="/ueber-uns" className="text-emerald-700 hover:underline">Mehr über uns →</Link>
        <PhoneLink className="inline-flex items-center gap-1.5 text-slate-900 hover:text-emerald-700" />
      </div>
    </section>
  )
}
