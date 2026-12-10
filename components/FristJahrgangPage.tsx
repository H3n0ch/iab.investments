import type { Metadata } from 'next'
import Link from 'next/link'
import { Faq } from '@/components/Faq'
import { FristCheck } from '@/components/FristCheck'
import { GuideCards } from '@/components/GuideCards'
import { TrustBlock } from '@/components/TrustBlock'
import { KeyFacts, Sources } from '@/components/seo/Blocks'
import type { FaqItem } from '@/lib/faq'
import { formatInterestStart, interestStart } from '@/lib/aufloesen'
import { daysUntilDeadline, formatDeadline, fristPath, FRIST_PAGE_YEARS } from '@/lib/iab'
import { getAllOffers } from '@/lib/offers'
import { guidesBySlug } from '@/lib/wissen'

// Deadline page per formation year (/iab-2023-frist, /iab-2024-frist …).
// Cluster „Jahrgang“: the only page per year for „investitionsabzugsbetrag <year>“ (2024: 590, 2025: 260) and
// „iab <year> auflösen“. Rules of that year + deadline + lapse, so no second page competes for the year.

export function fristMetadata(year: number): Metadata {
  const deadline = formatDeadline(year)
  return {
    title: `Investitionsabzugsbetrag ${year}: Frist ${deadline} – wann auflösen?`,
    description: `IAB ${year} auflösen oder noch nutzen? Bis ${deadline} muss die Investition geliefert sein, sonst drohen Nachzahlung und Zinsen. Mit Frist-Check und lieferbaren PV- und Speicherprojekten.`,
    alternates: { canonical: fristPath(year) },
  }
}

function faq(year: number): FaqItem[] {
  const deadline = formatDeadline(year)
  return [
    {
      q: `Wann muss ich den IAB ${year} auflösen?`,
      a: `Gar nicht, wenn Sie rechtzeitig investieren. Ein IAB, den Sie für das Wirtschaftsjahr ${year} gebildet haben, muss bis zum Ende des dritten Folgejahres verwendet werden, also bis ${deadline}. Bis dahin muss ein begünstigtes bewegliches Wirtschaftsgut angeschafft sein. Andernfalls macht das Finanzamt den Abzug im Jahr ${year} rückgängig.`,
    },
    {
      q: `Was passiert, wenn ich bis ${deadline} nicht investiere?`,
      a: `Der Steuerbescheid ${year} wird geändert, auch wenn er bestandskräftig ist. Die gesparte Steuer ist nachzuzahlen, zuzüglich Zinsen von 0,15 % pro vollem Monat ab dem ${formatInterestStart(year)} (§ 233a AO).`,
    },
    {
      q: `Wird die Frist für den IAB ${year} verlängert?`,
      a: `Nach aktueller Rechtslage nicht. Die Corona-Verlängerungen in § 52 Abs. 16 EStG gelten nur für IAB aus den Wirtschaftsjahren 2017 bis 2019. Für einen IAB aus ${year} bleibt es bei drei Jahren, also beim ${deadline}.`,
    },
    {
      q: 'Reicht es, im Dezember zu bestellen?',
      a: 'Nein. Maßgeblich ist die Anschaffung, also in der Regel Lieferung bzw. Übergang des wirtschaftlichen Eigentums. Eine Bestellung oder Anzahlung reicht nicht, wenn erst im Januar geliefert wird.',
    },
    {
      q: 'Wie viel muss ich investieren?',
      a: 'Der IAB darf höchstens 50 % der Anschaffungskosten betragen. Um einen IAB von 50.000 € voll zu nutzen, brauchen Sie also mindestens 100.000 € netto Investition. Investieren Sie weniger, wird nur der ungenutzte Teil rückgängig gemacht.',
    },
    {
      q: 'Muss ich das ursprünglich geplante Wirtschaftsgut kaufen?',
      a: 'Nein. Seit 2016 muss das Wirtschaftsgut bei der Bildung nicht benannt werden. Sie können den IAB im selben Betrieb für jedes begünstigte bewegliche Wirtschaftsgut verwenden, das im Jahr der Anschaffung und im Folgejahr zu mindestens 90 % betrieblich genutzt oder vermietet wird.',
    },
  ]
}

const link = 'font-medium text-emerald-700 underline underline-offset-2'

export async function FristJahrgangPage({ year }: { year: number }) {
  const deadline = formatDeadline(year)
  const offers = await getAllOffers()
  const others = FRIST_PAGE_YEARS.filter((y) => y !== year)
  // Only the vintage that expires this year gets the countdown (December 2026: IAB 2023)
  const daysLeft = daysUntilDeadline(year)
  const urgent = daysLeft > 0 && daysLeft <= 60

  return (
    <>
      <section className="hero-under-header bg-linear-to-br from-hero to-hero-2">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
          <nav className="text-xs text-slate-400">
            <Link href="/" className="hover:text-white">Start</Link> / <Link href="/iab-aufloesen" className="hover:text-white">IAB auflösen</Link> / IAB {year}
          </nav>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Investitionsabzugsbetrag {year}: Frist {deadline}
          </h1>
          <p className="mb-8 mt-3 max-w-3xl text-slate-300">
            Haben Sie für {year} einen Investitionsabzugsbetrag gebildet, muss die Investition bis {deadline} geliefert sein. Sonst wird der IAB
            rückwirkend aufgelöst: Steuernachzahlung plus Zinsen. Prüfen Sie hier Ihre Frist und was das Versäumen kostet.
          </p>
          {urgent && (
            <div className="mb-6 max-w-3xl rounded-xl border border-amber-300/40 bg-amber-400/10 px-4 py-3 text-sm text-amber-100">
              <strong className="text-white">Noch {daysLeft} {daysLeft === 1 ? 'Tag' : 'Tage'} bis zum {deadline}.</strong> Für eine Lieferung
              vor Jahresende kommen nur noch Projekte infrage, die sofort verfügbar sind. Lassen Sie sich den Liefertermin vor dem Kauf schriftlich bestätigen.{' '}
              <Link href="/angebote" className="font-semibold text-white underline underline-offset-2">Projekte ansehen und Verfügbarkeit anfragen</Link>
            </div>
          )}
          <FristCheck defaultYear={year} offers={offers} />
        </div>
      </section>

      <div className="mx-auto max-w-3xl space-y-12 px-4 py-12 leading-relaxed text-slate-700">
        <KeyFacts
          items={[
            <>Ein IAB aus {year} muss bis zum <strong>{deadline}</strong> investiert sein (kalendergleiches Wirtschaftsjahr).</>,
            <>Eine <strong>Verlängerung</strong> wie für die Jahrgänge 2017 bis 2019 gibt es nach aktueller Rechtslage nicht.</>,
            <>Es zählt die <strong>Lieferung</strong>, nicht die Bestellung oder Anzahlung.</>,
            <>Für die volle Nutzung brauchen Sie mindestens das <strong>Doppelte des IAB</strong>, netto. Weniger geht auch, dann wird nur der Rest aufgelöst.</>,
          ]}
        />

        <section>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Bis wann muss der IAB {year} investiert sein?</h2>
          <p className="mt-3">
            Ein IAB gilt für die drei Wirtschaftsjahre nach seiner Bildung (§ 7g Abs. 3 EStG). Für einen IAB aus dem Wirtschaftsjahr {year}{' '}
            endet die Frist am <strong>{deadline}</strong>. Bei abweichendem Wirtschaftsjahr verschiebt sich das Datum entsprechend.
          </p>
          <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
            <table className="w-full text-sm">
              <tbody>
                {[
                  ['IAB gebildet für', `Wirtschaftsjahr ${year}`],
                  ['Investition spätestens', deadline],
                  ['Zinslauf bei Auflösung ab', interestStart(year).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' })],
                  ['Nötige Investition', 'mindestens das Doppelte des IAB, netto'],
                ].map(([k, v]) => (
                  <tr key={k} className="border-b border-slate-100 last:border-0">
                    <td className="bg-slate-50 px-4 py-2.5 text-slate-500">{k}</td>
                    <td className="px-4 py-2.5 font-semibold text-slate-900">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Was für den Investitionsabzugsbetrag {year} gilt</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5">
            <li>Abziehbar sind bis zu <strong>50 % der voraussichtlichen Anschaffungskosten</strong> eines beweglichen Wirtschaftsguts.</li>
            <li>Der Gewinn des Betriebs darf {year} ohne den IAB <strong>200.000 €</strong> nicht übersteigen, für alle Rechtsformen.</li>
            <li>Alle offenen IAB aus {year} und den drei Vorjahren dürfen zusammen höchstens <strong>200.000 €</strong> betragen.</li>
            <li>Das Wirtschaftsgut muss im Jahr der Anschaffung und im Folgejahr zu mindestens 90 % betrieblich genutzt oder vermietet werden.</li>
            <li>
              Bei der Anschaffung ist zusätzlich eine <Link href="/sonderabschreibung-7g" className={link}>Sonderabschreibung von bis zu 40 %</Link>{' '}
              möglich, bei Anschaffung bis Ende 2027 auch die <Link href="/degressive-afa" className={link}>degressive AfA von bis zu 30 %</Link>.
            </li>
          </ul>
          <p className="mt-3">
            Ein IAB für {year} kann auch nachträglich geltend gemacht werden, solange die Steuerfestsetzung für {year} noch änderbar ist. Holen Sie
            ihn erst nach, wenn der erste Bescheid schon unanfechtbar ist, gilt er nur für Wirtschaftsgüter, die Sie danach anschaffen. Wie sich der IAB
            in Zahlen auswirkt, zeigen unsere <Link href="/investitionsabzugsbetrag-beispiel" className={link}>Beispielrechnungen zum Investitionsabzugsbetrag</Link>.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">IAB {year} noch nutzen: in vier Schritten</h2>
          <ol className="mt-3 list-decimal space-y-1.5 pl-5">
            <li><strong>Restbetrag klären:</strong> Wie viel vom IAB {year} ist noch offen? Das Doppelte davon ist Ihre Investitionssumme, netto.</li>
            <li><strong>Steuerberater fragen:</strong> Passt die Investition zu dem Betrieb, in dem Sie den IAB gebildet haben?</li>
            <li><strong>Liefertermin festhalten:</strong> Lassen Sie sich die Lieferung oder Übergabe vor dem {deadline} im Vertrag zusichern.</li>
            <li>
              <strong>Nachweise und Steuererklärung:</strong> Bewahren Sie Rechnung und Übergabeprotokoll auf. Der IAB muss in der Steuererklärung des
              Anschaffungsjahres hinzugerechnet werden. Wird das vergessen und der Bescheid ist nicht mehr änderbar, geht der IAB trotz Investition verloren.
            </li>
          </ol>
          <p className="mt-3">
            Alle Punkte im Detail: <Link href="/ratgeber/iab-checkliste-jahresende" className={link}>Checkliste für die IAB-Investition vor dem Jahresende</Link>.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Passt ein Direktinvestment zu Ihrem IAB?</h2>
          <p className="mt-3">
            Ein IAB gehört zu dem <strong>Betrieb</strong>, in dem er gebildet wurde. Haben Sie mehrere Betriebe, wird jeder für sich betrachtet. Das ist
            wichtig, wenn Sie zum Beispiel in einer Arztpraxis oder Kanzlei einen IAB gebildet haben: Ein Solarpark-Investment kann steuerlich ein eigener
            Gewerbebetrieb sein. Dann lässt sich der IAB der Praxis dafür in der Regel nicht verwenden.
          </p>
          <p className="mt-3">
            Bei Personengesellschaften gilt: Ein IAB der Gesellschaft kann nur für Investitionen der Gesellschaft verwendet werden, ein IAB aus dem
            Sonderbetriebsvermögen nur für das Sonderbetriebsvermögen desselben Gesellschafters. Klären Sie das vor dem Kauf mit Ihrem Steuerberater.
            Mehr dazu: <Link href="/ratgeber/iab-rechtsform-gmbh-freiberufler" className={link}>IAB für GmbH, Freiberufler und Einzelunternehmer</Link>.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Was bei Fristablauf passiert</h2>
          <p className="mt-3">
            Wird nicht rechtzeitig investiert, macht das Finanzamt den Abzug im Jahr {year} rückgängig und ändert den damaligen Bescheid. Die gesparte
            Steuer ist nachzuzahlen. Dazu kommen Zinsen nach § 233a AO von 0,15 % pro vollem Monat, und zwar rückwirkend ab dem {formatInterestStart(year)}.
            Weitere Details und die Möglichkeit der freiwilligen Auflösung erklärt die Seite <Link href="/iab-aufloesen" className={link}>IAB auflösen</Link>.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Was bis {deadline} noch lieferbar ist</h2>
          <p className="mt-3">
            Entscheidend ist die Lieferung, nicht die Bestellung. Bei Direktinvestments übernimmt ein Betreiber Aufbau und Betrieb, Sie werden Eigentümer
            des Wirtschaftsguts: <Link href="/photovoltaik-iab" className={link}>PV-Module in einem Solarpark oder auf Gewerbedächern</Link>{' '}
            oder{' '}
            <Link href="/batteriespeicher-iab" className={link}>Batteriespeicher</Link>. Fordern Sie Unterlagen früh an, damit Kaufvertrag
            und Lieferung vor dem Jahresende sicher stehen.
          </p>
        </section>

        <section>
          <h2 className="mb-5 text-2xl font-bold tracking-tight text-slate-900">Häufige Fragen zum IAB {year}</h2>
          <Faq items={faq(year)} />
        </section>

        <TrustBlock />

        <Sources
          updated="Dezember 2026"
          sources={[
            { label: '§ 7g EStG', url: 'https://www.gesetze-im-internet.de/estg/__7g.html' },
            { label: '§ 52 Abs. 16 EStG', url: 'https://www.gesetze-im-internet.de/estg/__52.html' },
            { label: '§ 233a AO', url: 'https://www.gesetze-im-internet.de/ao_1977/__233a.html' },
            { label: '§ 238 AO', url: 'https://www.gesetze-im-internet.de/ao_1977/__238.html' },
            { label: 'BMF-Schreiben vom 15.06.2022 zu § 7g EStG (PDF)', url: 'https://betriebs-berater.ruw.de/news/media/2/BMF-Schreiben-15695.pdf' },
          ]}
        />
      </div>

      <section className="mx-auto max-w-6xl px-4">
        <h2 className="mb-5 text-xl font-bold tracking-tight text-slate-900">Weiterlesen</h2>
        {others.length > 0 && (
          <p className="mb-4 text-sm text-slate-600">
            Andere Jahrgänge:{' '}
            {others.map((y, i) => (
              <span key={y}>
                {i > 0 && ' · '}
                <Link href={fristPath(y)} className={link}>IAB {y}: Frist {formatDeadline(y)}</Link>
              </span>
            ))}
          </p>
        )}
        <GuideCards guides={guidesBySlug(['iab-frist', 'iab-checkliste-jahresende', 'iab-voraussetzungen'])} />
      </section>
    </>
  )
}
