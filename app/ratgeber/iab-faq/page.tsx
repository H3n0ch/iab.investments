import type { Metadata } from 'next'
import Link from 'next/link'
import { ArticleSections } from '@/components/ArticleSections'
import { GuideCards } from '@/components/GuideCards'
import { RichText } from '@/components/RichText'
import { guidesBySlug } from '@/lib/wissen'
import { Faq, FaqJsonLd } from '@/components/Faq'
import { CATEGORIES } from '@/lib/categories'
import { ALL_IAB_FAQ, IAB_FAQ } from '@/lib/faq'
import type { ArticleSection } from '@/lib/wissen'
import { FristCta } from '@/components/FristCta'

export const metadata: Metadata = {
  title: { absolute: 'IAB FAQ: Fragen zum Investitionsabzugsbetrag (§ 7g EStG)' },
  description:
    'Höhe, Frist, Gewinngrenze, begünstigte Wirtschaftsgüter, Vermietung, Sonder-AfA: Die wichtigsten Antworten zum Investitionsabzugsbetrag (§ 7g EStG).',
  alternates: { canonical: '/ratgeber/iab-faq' },
}

const EXTRA: ArticleSection[] = [
  {
    h: 'Fünf Missverständnisse rund um den IAB',
    p: [
      '**„Der IAB schenkt mir die Hälfte der Maschine.“** Nein. Sie ziehen die Hälfte der Kosten früher vom Gewinn ab. Wie viel Steuer das bewegt, hängt von Ihrem Steuersatz ab. Bei 35 % und einem Abzug von 20.000 € sind es 7.000 € und nicht 20.000 €.',
      '**„Ich muss das Geld zurücklegen.“** Das verlangt das Gesetz nicht. Sinnvoll ist es trotzdem, denn die gesparte Steuer hilft später beim Kauf oder bei einer möglichen Nachzahlung.',
      '**„Eine Bestellung im Dezember rettet die Frist.“** Meist nicht. Das Gut muss angeschafft, also in der Regel geliefert sein.',
      '**„Nach dem Kauf ist alles erledigt.“** Danach folgt die Nutzungsbindung bis zum Ende des nächsten Wirtschaftsjahres. Ein früher Verkauf kann den Abzug kosten.',
      '**„Eine Auflösung ist eine Strafe.“** Sie ist die Rückkehr zu dem Ergebnis ohne IAB, ergänzt um mögliche Zinsen. Manchmal ist das die vernünftigste Lösung.',
    ],
  },
  {
    h: 'Wann eine persönliche Prüfung wichtig ist',
    p: [
      'Allgemeine Antworten reichen gut aus, um das Prinzip zu verstehen. Sprechen Sie vor einer Entscheidung mit Ihrer Steuerkanzlei, wenn Ihr Gewinn nahe an 200.000 € liegt, ein Gut teilweise privat genutzt wird oder der Betrieb verkauft oder umgewandelt werden soll. Auch bei großen Anlagen auf fremdem Grund lohnt sich eine genaue Prüfung.',
      'Nehmen Sie eine Liste Ihrer offenen Abzüge, eine Gewinnschätzung und den Entwurf des Kaufvertrags mit. So bekommen Sie eine Antwort, die zu Ihrem Betrieb passt.',
    ],
  },
]

export default function IabFaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <nav className="text-xs text-slate-400">
        <Link href="/" className="hover:text-slate-700">Start</Link> / <Link href="/ratgeber" className="hover:text-slate-700">Wissen</Link> / FAQ
      </nav>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        Häufige Fragen zum Investitionsabzugsbetrag
      </h1>
      <p className="mt-5 text-lg leading-8 text-slate-600 sm:text-xl sm:leading-9">
        Die wichtigsten Regeln zum IAB nach § 7g EStG: kurz beantwortet, mit konkreten Zahlen und Fristen.
      </p>

      {/* Jump links */}
      <ul className="mt-6 flex flex-wrap gap-2">
        {IAB_FAQ.map((g) => (
          <li key={g.group}>
            <a href={`#${encodeURIComponent(g.group)}`} className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-600 hover:border-slate-400">
              {g.group}
            </a>
          </li>
        ))}
      </ul>

      <FaqJsonLd items={ALL_IAB_FAQ} />
      <div className="mt-12 space-y-14">
        {IAB_FAQ.map((g) => (
          <section key={g.group} id={encodeURIComponent(g.group)} className="scroll-mt-20">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px] sm:leading-9">{g.group}</h2>
            <div className="mb-6 text-[17px] leading-8 text-slate-700">
              {g.intro.map((p, i) => (
                <p key={i} className="mt-5 max-w-[70ch]">
                  <RichText text={p} />
                </p>
              ))}
            </div>
            <Faq items={g.items} jsonLd={false} />
          </section>
        ))}
      </div>

      <div className="mt-14 space-y-14 text-[17px] leading-8 text-slate-700">
        <ArticleSections sections={EXTRA} />
      </div>

      <section className="mt-12">
        <h2 className="mb-4 text-xl font-bold text-slate-900">Fragen zu einzelnen Investitionsgütern</h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {CATEGORIES.map((c) => (
            <li key={c.slug}>
              <Link href={`/${c.slug}`} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 hover:border-slate-300 hover:shadow-sm">
                {c.name} mit IAB
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-xl font-bold text-slate-900">Ausführlich erklärt</h2>
        <GuideCards guides={guidesBySlug(['investitionsabzugsbetrag', 'sonderabschreibung-7g', 'bewegliche-wirtschaftsgueter', 'iab-rechtsform-gmbh-freiberufler'])} columns={2} />
      </section>

      <FristCta className="mt-12" />

      <p className="mt-8 text-xs text-slate-400">
        Diese Antworten dienen der allgemeinen Information und ersetzen keine Steuerberatung. Stand: Dezember 2026.
      </p>
    </div>
  )
}
