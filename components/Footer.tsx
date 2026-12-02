import Image from 'next/image'
import Link from 'next/link'
import { CATEGORIES } from '@/lib/categories'
import { DISCLAIMER } from '@/lib/consent'
import { FRIST_PAGE_YEARS, fristPath, iabYears } from '@/lib/iab'
import { CONTACT, phoneHref, RATING } from '@/lib/site'
import { guidesBySlug } from '@/lib/wissen'
import { Logo } from './Header'
import { CookieSettingsButton } from './CookieConsent'

// Compact on purpose: a short list of the most-read guides instead of every article (that reads like SEO filler).
// All guides stay one click away via /ratgeber.
const TOP_GUIDES = [
  'investitionsabzugsbetrag',
  'iab-frist',
  'iab-voraussetzungen',
  'investitionsabzugsbetrag-beispiel',
  'bewegliche-wirtschaftsgueter',
  'iab-direktinvestment-betreibermodell',
  'sonderabschreibung-7g',
  'iab-checkliste-jahresende',
  'iab-faq',
]

// Dark footer: headings in light type, links as a list with thin dividers.
const heading = 'text-lg font-light tracking-tight text-white'
const list = 'mt-4 divide-y divide-white/10 border-y border-white/10 text-sm'
const item = 'block py-2 text-slate-300 transition-colors hover:text-white'
const small = 'text-slate-400 transition-colors hover:text-white'

// Trust badges (supplied by the site owner)
const BADGES = [
  { src: '/images/badges/dsgvo-approved.webp', alt: 'DSGVO approved', w: 521, h: 596 },
  { src: '/images/badges/server-hosted-in-germany.webp', alt: 'Server hosted in Germany, SSL-zertifiziert', w: 511, h: 513 },
]

function Stars({ score, className = '' }: { score: number; className?: string }) {
  return (
    <span className={`inline-flex ${className}`} aria-hidden>
      {[1, 2, 3, 4, 5].map((n) => {
        const fill = Math.max(0, Math.min(1, score - n + 1))
        return (
          <span key={n} className="relative h-4 w-4">
            <svg viewBox="0 0 24 24" className="absolute inset-0 h-4 w-4 text-slate-600" fill="currentColor">
              <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
            </svg>
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-amber-400" fill="currentColor">
                <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
              </svg>
            </span>
          </span>
        )
      })}
    </span>
  )
}

export function Footer() {
  return (
    <footer className="mt-16 bg-slate-800 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-10 pt-14 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
        <div>
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            Das Portal für Unternehmer, deren Investitionsabzugsbetrag ausläuft: Ratgeber und geprüfte Projekte.
          </p>
          <div className="mt-6 flex items-center gap-5">
            {BADGES.map((b) => (
              <Image key={b.src} src={b.src} alt={b.alt} width={b.w} height={b.h} className="h-20 w-auto drop-shadow-lg" />
            ))}
          </div>
        </div>

        <div>
          <p className={heading}>Investitionsgüter</p>
          <ul className={list}>
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/${c.slug}`} className={item}>{c.name}</Link>
              </li>
            ))}
            <li><Link href="/angebote" className={item}>Aktuelle Projekte</Link></li>
          </ul>
        </div>

        <div>
          <p className={heading}>Wissen</p>
          <ul className={list}>
            {guidesBySlug(TOP_GUIDES).map((g) => (
              <li key={g.slug}>
                <Link href={g.href} className={item}>{g.title}</Link>
              </li>
            ))}
            {/* Deadline pages per vintage – one compact line instead of one link per year */}
            <li className="py-2 text-slate-300">
              IAB-Frist:{' '}
              {FRIST_PAGE_YEARS.map((y, i) => (
                <span key={y}>
                  {i > 0 && ' · '}
                  <Link href={fristPath(y)} className="hover:text-white" aria-label={`Investitionsabzugsbetrag ${y}: Frist`}>
                    {y}
                  </Link>
                </span>
              ))}
            </li>
            <li>
              <Link href="/ratgeber" className="block py-2 font-semibold text-emerald-400 hover:text-emerald-300">
                Alle Ratgeber →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className={heading}>Service</p>
          <ul className={list}>
            <li><Link href="/iab-rechner" className={item}>IAB-Rechner</Link></li>
            <li><Link href="/afa-rechner" className={item}>AfA-Rechner</Link></li>
            <li><Link href="/iab-aufloesen" className={item}>IAB auflösen</Link></li>
            <li><Link href="/so-funktionierts" className={item}>So funktioniert&apos;s</Link></li>
            <li><Link href="/ueber-uns" className={item}>Über uns</Link></li>
            <li><Link href="/login" className={item}>Meine Anfragen</Link></li>
            <li><Link href="/solarpark-flaeche-verpachten" className={item}>Fläche verpachten</Link></li>
            <li><Link href="/anbieter" className={item}>Für Anbieter</Link></li>
            <li><Link href="/steuerberater" className={item}>Für Steuerberater</Link></li>
          </ul>
        </div>

        <div>
          <p className={heading}>Kontakt</p>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            Fragen zu Frist, Budget oder einem Projekt? Schreiben Sie uns, wir melden uns persönlich.
          </p>
          <ul className="mt-3 space-y-1 text-sm">
            {CONTACT.phone && (
              <li>
                <a href={phoneHref(CONTACT.phone)} className="font-semibold text-white hover:text-emerald-300">{CONTACT.phone}</a>
              </li>
            )}
            <li>
              <a href={`mailto:${CONTACT.email}`} className={small}>{CONTACT.email}</a>
            </li>
          </ul>
          {/* Same single main action as the header (fristCheckHref in AuthNav) – built from lib/iab here,
              because AuthNav is a client module and this footer is a server component */}
          <Link
            href={fristPath(iabYears()[0])}
            className="mt-5 block rounded-lg bg-emerald-600 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-md transition-colors hover:bg-emerald-500"
          >
            Frist-Check starten
          </Link>
        </div>
      </div>

      {/* Bottom bar. Bottom padding keeps it clear of the floating chat button */}
      <div className="border-t border-white/10 pb-24 sm:pb-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <li className="text-slate-400">© {new Date().getFullYear()} iab.investments</li>
            <li aria-hidden className="text-slate-600">|</li>
            <li><Link href="/impressum" className={small}>Impressum</Link></li>
            <li aria-hidden className="text-slate-600">|</li>
            <li><Link href="/datenschutz" className={small}>Datenschutz</Link></li>
            <li aria-hidden className="text-slate-600">|</li>
            <li><Link href="/agb" className={small}>AGB</Link></li>
            <li aria-hidden className="text-slate-600">|</li>
            <li><CookieSettingsButton className={small} /></li>
          </ul>
          {/* Stars only with real reviews from an external platform – see RATING in lib/site.ts */}
          {RATING && (
            <a href={RATING.href} target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-slate-300 hover:text-white">
              <Stars score={RATING.score} />
              <span className="font-bold text-white">{RATING.score.toLocaleString('de-DE', { minimumFractionDigits: 1 })}</span>
              <span className="underline underline-offset-2">{RATING.count} Bewertungen auf {RATING.source}</span>
            </a>
          )}
        </div>
        <p className="mx-auto max-w-6xl px-4 text-xs leading-relaxed text-slate-400">{DISCLAIMER}</p>
      </div>
    </footer>
  )
}
