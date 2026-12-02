import type { Metadata } from 'next'
import Link from 'next/link'
import { FristCta } from '@/components/FristCta'
import { PhoneLink, TeamCard } from '@/components/TrustBlock'
import { CONTACT } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Über uns',
  description: 'Wie der Marktplatz iab.investments arbeitet: wie wir Anbieter auswählen, was nach Ihrer Anfrage passiert und wer dahintersteht.',
  alternates: { canonical: '/ueber-uns' },
}

const STEPS = [
  {
    t: 'Wir wählen Anbieter aus',
    d: 'Freigeschaltet werden nur Projekte, die unsere 7 Prüfkriterien erfüllen: zum Beispiel ein konkretes bewegliches Wirtschaftsgut statt einer Beteiligung, eine verbindliche Lieferzeit und vollständige Unterlagen.',
    href: '/anbieter#pruefkriterien',
    cta: 'Die Prüfkriterien',
  },
  {
    t: 'Sie fragen an',
    d: 'Ein kurzes Formular, kein Konto, kein Passwort. Sie entscheiden, ob und welche Anbieter Ihre Daten erhalten.',
  },
  {
    t: 'Wir rufen Sie an',
    d: 'Wir sprechen über Frist, Budget und Ziel. Erst danach stellen wir den Kontakt zum passenden Anbieter her und nennen Ihnen dessen Namen.',
  },
]

export default function UeberUnsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700">Über uns</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Wer hinter iab.investments steht</h1>
      <p className="mt-3 max-w-2xl text-lg text-slate-600">
        Wir helfen Unternehmern, deren Investitionsabzugsbetrag ausläuft, passende bewegliche Wirtschaftsgüter zu finden. Dabei
        sind wir Tippgeber: Wir stellen den Kontakt her, beraten aber nicht zu Steuern, Recht oder Kapitalanlage.
      </p>

      <TeamCard className="mt-12" />

      <section className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">So arbeiten wir</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.t} className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Schritt {i + 1}</p>
              <h3 className="mt-1 font-semibold text-slate-900">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.d}</p>
              {s.href && (
                <Link href={s.href} className="mt-3 inline-block text-sm font-semibold text-emerald-700 hover:underline">
                  {s.cta} →
                </Link>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12 grid gap-6 rounded-3xl bg-slate-50 p-6 sm:grid-cols-2 sm:p-8">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Kontakt</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            <li>
              <PhoneLink className="inline-flex items-center gap-2 font-semibold text-slate-900 hover:text-emerald-700" />
              {CONTACT.phoneHours && <span className="ml-2 text-slate-500">{CONTACT.phoneHours}</span>}
            </li>
            <li>
              E-Mail:{' '}
              <a href={`mailto:${CONTACT.email}`} className="font-semibold text-emerald-700 hover:underline">
                {CONTACT.email}
              </a>
            </li>
            <li>
              Anschrift und Verantwortlicher:{' '}
              <Link href="/impressum" className="font-semibold text-emerald-700 hover:underline">
                Impressum
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900">Was wir nicht tun</h2>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
            <li>Keine Steuer-, Rechts- oder Anlageberatung</li>
            <li>Kein Verkauf der Anlagen, kein Vertragsabschluss über uns</li>
            <li>Keine Weitergabe Ihrer Daten ohne Ihre Einwilligung</li>
          </ul>
        </div>
      </section>

      <FristCta className="mt-12" />
    </div>
  )
}
