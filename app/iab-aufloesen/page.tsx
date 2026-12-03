import type { Metadata } from 'next'
import Link from 'next/link'
import { AufloesenRechner } from '@/components/AufloesenRechner'
import { Faq } from '@/components/Faq'
import { GuideCards } from '@/components/GuideCards'
import { InquiryModal } from '@/components/InquiryModal'
import { TeilinvestitionRechner } from '@/components/TeilinvestitionRechner'
import { KeyFacts, QuickAnswer, Section, Sources, TextLink, Toc } from '@/components/seo/Blocks'
import { CalcHero } from '@/components/seo/CalcHero'
import { ProjectPreview } from '@/components/seo/ProjectPreview'
import { ZinsTimeline } from '@/components/seo/ZinsTimeline'
import { interestStart, lapseCost } from '@/lib/aufloesen'
import { CATEGORIES } from '@/lib/categories'
import type { FaqItem } from '@/lib/faq'
import { formatDeadline, fristPath, iabYears } from '@/lib/iab'
import { eur, isTaxYear } from '@/lib/rechner'
import { articleLd, breadcrumbLd, faqLd, ldJson } from '@/lib/seo'
import { guidesBySlug } from '@/lib/wissen'

// Pilot of the guide template (SEO plan, section 2): the most valuable cluster.
// iab auflösen 390 · KD 19 · CPC 1,96 $ | auflösung iab 320 · KD 13 | investitionsabzugsbetrag auflösen 260 · KD 22 |
// auflösung investitionsabzugsbetrag 210 · KD 15 | iab auflösung 90 · KD 12 – all on this one page.

export const revalidate = 300

const PATH = '/iab-aufloesen'
const UPDATED = 'Oktober 2026'
const MODIFIED = '2026-10-11'
const TITLE = 'IAB auflösen: Kosten, Frist & Zinsen-Rechner'
const DESCRIPTION =
  'Auflösung des IAB: Was kostet es, wenn der Investitionsabzugsbetrag aufgelöst wird? Nachzahlung + 0,15 % Zinsen pro Monat berechnen, Frist prüfen, Auswege.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { type: 'article', title: TITLE, description: DESCRIPTION },
}

const FAQ: FaqItem[] = [
  {
    q: 'Wann muss ich den IAB auflösen?',
    a: 'Aufgelöst wird der IAB, wenn Sie nicht bis zum Ende des dritten Wirtschaftsjahres nach der Bildung investieren. Für einen IAB aus 2023 ist das der 31.12.2026, für 2024 der 31.12.2027. Sie müssen nichts aktiv tun: Das Finanzamt macht den Abzug rückgängig, sobald es davon erfährt.',
  },
  {
    q: 'Wie hoch sind die Zinsen, wenn der IAB aufgelöst wird?',
    a: '0,15 % pro vollem Monat auf die Einkommensteuer-Nachzahlung, also 1,8 % pro Jahr. Der Zinslauf beginnt regulär 15 Monate nach Ende des Jahres, in dem der IAB gebildet wurde. Für 2020 bis 2024 gelten längere Übergangsfristen: Bei einem IAB aus 2023 laufen die Zinsen ab Juli 2025, bei einem IAB aus 2024 ab Juni 2026.',
  },
  {
    q: 'Muss ich die Auflösung dem Finanzamt melden?',
    a: 'Ja. Bleibt die Investition aus, müssen Sie das spätestens mit der Steuererklärung des Jahres angeben, in dem die Frist endet. Ihr Steuerberater beantragt dann die Änderung des Bescheids für das Bildungsjahr.',
  },
  {
    q: 'Kann ich die IAB-Frist verlängern?',
    a: 'Nein. Für IAB aus den Jahren 2017 bis 2019 hatte der Gesetzgeber die Frist wegen der Corona-Pandemie verlängert. Diese Sonderregeln sind ausgelaufen. Für heute laufende IAB gilt die reguläre Frist bis zum Ende des dritten Folgejahres.',
  },
  {
    q: 'Kann ich einen IAB freiwillig auflösen?',
    a: 'Ja. Wenn absehbar ist, dass keine Investition erfolgt, kann der IAB auch vor Fristende freiwillig rückgängig gemacht werden. Die Nachzahlung fällt trotzdem an. Weil der geänderte Bescheid früher kommt, laufen aber weniger Zinsmonate auf.',
  },
  {
    q: 'Was passiert, wenn ich weniger investiere als geplant?',
    a: 'Dann wird nur der nicht genutzte Teil des IAB aufgelöst. Der IAB darf höchstens 50 % der Anschaffungskosten betragen. Wer den vollen IAB nutzen will, muss also mindestens das Doppelte netto investieren.',
  },
  {
    q: 'Reicht es, vor Fristende zu bestellen?',
    a: 'Nein. Maßgeblich ist die Anschaffung, also in der Regel die Lieferung bzw. der Übergang des wirtschaftlichen Eigentums. Eine Bestellung oder Anzahlung im Dezember reicht nicht, wenn erst im Januar geliefert wird.',
  },
  {
    q: 'Muss ich genau das Wirtschaftsgut kaufen, das ich ursprünglich geplant hatte?',
    a: 'Nein. Seit 2016 muss das Wirtschaftsgut bei der Bildung nicht mehr benannt werden. Der IAB kann für jedes begünstigte bewegliche Wirtschaftsgut verwendet werden, das fristgerecht angeschafft und mindestens zu 90 % betrieblich genutzt oder vermietet wird.',
  },
]

const TOC = [
  { id: 'rechner', label: 'Ihre Kosten berechnen (Rechner)' },
  { id: 'bedeutung', label: 'Investitionsabzugsbetrag auflösen: was das bedeutet' },
  { id: 'fristen', label: 'Wann der IAB aufgelöst wird: Fristen je Jahrgang' },
  { id: 'kosten', label: 'Was die Auflösung kostet: Nachzahlung und Zinsen' },
  { id: 'teilinvestition', label: 'Teilweise investieren: Wie viel IAB bleibt?' },
  { id: 'projekte', label: 'Projekte, die jetzt noch passen' },
  { id: 'freiwillig', label: 'Investitionsabzugsbetrag freiwillig oder teilweise auflösen' },
  { id: 'anschaffung', label: 'Wenn Sie fristgerecht investieren' },
  { id: 'auswege', label: 'Auflösung vermeiden: was bis Fristende lieferbar ist' },
  { id: 'fragen', label: 'Häufige Fragen' },
]

const LIVE_SLUGS = CATEGORIES.filter((c) => !c.comingSoon).map((c) => c.slug)

export default async function IabAufloesenPage() {
  const years = iabYears()
  const urgent = years[0]
  // Worked example from our own tax engine – always the current most urgent vintage
  const exampleYear = isTaxYear(urgent) ? urgent : 2023
  const ex = lapseCost({ iab: 50000, zvE: 120000, year: exampleYear, joint: false, church: 0 })

  const jsonLd = [
    articleLd({ title: TITLE, description: DESCRIPTION, path: PATH, modified: MODIFIED }),
    breadcrumbLd([
      { name: 'Start', path: '/' },
      { name: 'IAB auflösen', path: PATH },
    ]),
    faqLd(FAQ),
  ]

  return (
    <>
      {jsonLd.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(d) }} />
      ))}

      {/* ── Hero: the calculator is the eye-catcher, the direct answer sits next to it ── */}
      <CalcHero
        breadcrumb={
          <>
            <Link href="/" className="hover:text-white">Start</Link> / IAB auflösen
          </>
        }
        bgImage={{ src: '/images/categories/photovoltaik-iab.jpg', position: 'center 60%' }}
        kicker="Investitionsabzugsbetrag (IAB)"
        title="IAB auflösen oder investieren? Was die Auflösung kostet und wie Sie sie vermeiden"
        intro={
          <QuickAnswer updated={UPDATED}>
            Wird ein Investitionsabzugsbetrag nicht bis zum Ende des dritten Folgejahres investiert, kommt es zur{' '}
            <strong className="text-white">Auflösung des IAB</strong>: Das Finanzamt muss den Investitionsabzugsbetrag auflösen und macht den Abzug
            im Jahr der Bildung rückgängig. Sie zahlen
            die gesparte Steuer nach, plus <strong className="text-white">0,15 % Zinsen pro Monat</strong>. Für einen IAB aus {urgent} endet die
            Frist am <strong className="text-amber-300">{formatDeadline(urgent)}</strong>.
          </QuickAnswer>
        }
        facts={[
          { value: '31.12.', label: 'Stichtag im 3. Folgejahr: die Lieferung zählt', source: '§ 7g Abs. 3 EStG' },
          { value: '50 %', label: 'der Anschaffungskosten decken den IAB', source: '§ 7g Abs. 2 EStG' },
          { value: '1,8 %', label: 'Zinsen pro Jahr auf die Nachzahlung', source: '§ 238 Abs. 1a AO' },
        ]}
      >
        <AufloesenRechner />
      </CalcHero>

      {/* ── Content (element budget: key facts, text, one graphic, project preview, folded tool, FAQ, sources) ── */}
      <div className="mx-auto max-w-3xl space-y-10 px-4 py-12 leading-relaxed text-slate-700">
        <KeyFacts
          items={[
            <>Frist: Ende des <strong>dritten Wirtschaftsjahres</strong> nach der Bildung, für den IAB {urgent} also der {formatDeadline(urgent)}.</>,
            <>Kosten der Auflösung: Steuernachzahlung im Bildungsjahr plus <strong>0,15 % Zinsen pro Monat</strong> (1,8 % pro Jahr).</>,
            <>Die Zinsen laufen <strong>rückwirkend</strong>, regulär ab dem 1. April des zweiten Jahres nach der Bildung, für IAB bis 2024 etwas später.</>,
            <>Vermeiden: bis Fristende ein bewegliches Wirtschaftsgut für <strong>mindestens das Doppelte des IAB</strong> anschaffen. Es zählt die Lieferung.</>,
            <>Teilweise investiert? Dann wird nur der ungenutzte Rest aufgelöst. Freiwillig auflösen ist jederzeit möglich.</>,
          ]}
        />

        <Toc items={TOC} />

        <Section id="bedeutung" title="Investitionsabzugsbetrag auflösen: was das bedeutet">
          <p>
            Ein Investitionsabzugsbetrag ist ein Versprechen an das Finanzamt: Sie ziehen bis zu 50 % einer geplanten Investition vorab vom Gewinn ab
            und investieren innerhalb von drei Jahren. Bleibt die Investition aus, wird der Abzug <strong>im Jahr seiner Bildung rückgängig gemacht</strong>{' '}
            (§ 7g Abs. 3 EStG). Umgangssprachlich heißt das „IAB auflösen“ oder „Investitionsabzugsbetrag auflösen“.
          </p>
          <p>
            Mit „Auflösung Investitionsabzugsbetrag“ ist manchmal auch etwas anderes gemeint: die <strong>Hinzurechnung bei Anschaffung</strong>, wenn Sie
            wie geplant investieren. Dann wird der IAB gewinnerhöhend hinzugerechnet und mit den Anschaffungskosten verrechnet, ganz ohne Nachzahlung.
            Diesen Fall erklärt der Abschnitt <a href="#anschaffung" className="font-medium text-emerald-700 underline underline-offset-2">Wenn Sie fristgerecht investieren</a>.
          </p>
        </Section>

        <Section id="fristen" title="Wann der IAB aufgelöst wird: Fristen je Jahrgang">
          <p>Die Frist endet mit dem dritten Wirtschaftsjahr nach der Bildung. Bei kalendergleichem Wirtschaftsjahr gilt:</p>
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-slate-500">
                <tr>
                  <th className="px-4 py-2.5 font-medium">IAB gebildet für</th>
                  <th className="px-4 py-2.5 font-medium">investieren bis</th>
                  <th className="px-4 py-2.5 font-medium">Zinsen bei Auflösung ab</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {years.map((y) => (
                  <tr key={y}>
                    <td className="px-4 py-2.5">
                      <Link href={fristPath(y)} className="font-medium text-emerald-700 underline underline-offset-2">Wirtschaftsjahr {y}</Link>
                    </td>
                    <td className="px-4 py-2.5 font-semibold text-slate-900">{formatDeadline(y)}</td>
                    <td className="px-4 py-2.5">{interestStart(y).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-500">Quelle: § 7g Abs. 3 EStG, § 233a AO, Art. 97 § 36 EGAO. Bei abweichendem Wirtschaftsjahr verschieben sich die Daten.</p>
        </Section>

        <Section id="kosten" title="Was die Auflösung kostet: Nachzahlung und Zinsen">
          <p>
            Zur Steuernachzahlung kommen Zinsen nach § 233a AO von <strong>0,15 % pro vollem Monat</strong>. Das Besondere beim IAB: Der Zinslauf beginnt
            nicht erst mit der Auflösung, sondern schon 15 Monate nach Ende des Bildungsjahres (für 2023: 18 Monate, für 2024: 17 Monate).
          </p>
          <ZinsTimeline year={exampleYear} />
          <h3 className="pt-2 text-lg font-bold text-slate-900">Beispielrechnung: IAB von 50.000 € auflösen</h3>
          <p>
            <strong>Beispiel {exampleYear}:</strong> Ein Unternehmer bildet für {exampleYear} einen IAB von 50.000 € bei 120.000 € zu versteuerndem
            Einkommen (Einzelveranlagung). Investiert er nicht bis {formatDeadline(exampleYear)}, zahlt er <strong>{eur(ex.backTax)}</strong> Steuern
            nach. Kommt der geänderte Bescheid etwa ein halbes Jahr nach Fristende, sind das {ex.months} Zinsmonate, also weitere{' '}
            <strong>{eur(ex.interest)}</strong>. Zusammen <strong>{eur(ex.total)}</strong>. Mit Ihren eigenen Zahlen rechnet der{' '}
            <a href="#rechner" className="font-medium text-emerald-700 underline underline-offset-2">Rechner oben</a>.
          </p>
        </Section>

        <Section id="teilinvestition" title="Teilweise investieren: Wie viel IAB bleibt?">
          <p>
            Der IAB muss nicht ganz oder gar nicht genutzt werden. Jeder investierte Euro deckt 50 Cent des Abzugs; gestrichen wird nur der Teil,
            der danach offen bleibt.
          </p>
        </Section>
      </div>

      <div className="mx-auto max-w-4xl px-4 pb-12">
        <TeilinvestitionRechner />
      </div>

      <div className="mx-auto max-w-3xl space-y-10 px-4 pb-12 leading-relaxed text-slate-700">
        <p className="text-sm text-slate-500">
          Lieber den ganzen IAB retten? <a href="#rechner" className="font-medium text-emerald-700 underline underline-offset-2">Zum Rechner</a> oder direkt
          passende Projekte ansehen:
        </p>
      </div>

      {/* Project preview: the call to action in the text */}
      <div className="mx-auto max-w-6xl px-4 pb-12">
        <ProjectPreview slugs={LIVE_SLUGS} title="Auflösung vermeiden: Projekte, die jetzt noch passen" />
      </div>

      <div className="mx-auto max-w-3xl space-y-10 px-4 pb-12 leading-relaxed text-slate-700">
        <Section id="freiwillig" title="Investitionsabzugsbetrag freiwillig oder teilweise auflösen">
          <p>
            Steht fest, dass keine Investition mehr kommt, können Sie den IAB <strong>vor Fristende freiwillig auflösen</strong>. Die Nachzahlung bleibt
            gleich. Weil der geänderte Bescheid früher kommt, laufen aber weniger Zinsmonate auf.
          </p>
          <p>
            Investieren Sie weniger als geplant, wird nur der ungenutzte Teil aufgelöst. Weil der IAB höchstens 50 % der Anschaffungskosten betragen darf,
            deckt eine Investition von 60.000 € netto zum Beispiel einen IAB von 30.000 €. Ob eine Teilinvestition oder die freiwillige Auflösung
            günstiger ist, klären Sie mit Ihrem Steuerberater.
          </p>
          <p>
            Wie Sie das Finanzamt informieren, welcher Bescheid geändert wird und ein Musterschreiben finden Sie unter{' '}
            <TextLink href="/iab-rueckgaengigmachung">Rückgängigmachung des IAB</TextLink>.
          </p>
          <p>
            <strong>Frist verlängern geht nicht.</strong> Die Corona-Sonderregeln galten nur für IAB aus 2017 bis 2019 und sind ausgelaufen.
          </p>
        </Section>

        <Section id="anschaffung" title="Wenn Sie fristgerecht investieren">
          <p>
            Investieren Sie fristgerecht, wird der IAB im Jahr der Anschaffung dem Gewinn <strong>hinzugerechnet</strong> (§ 7g Abs. 2 EStG), höchstens 50 %
            der Anschaffungskosten. Gleichzeitig mindern Sie die Anschaffungskosten um denselben Betrag. Beides hebt sich auf. Auf die geminderten
            Kosten ist zusätzlich eine <TextLink href="/sonderabschreibung-7g">Sonderabschreibung von 40 %</TextLink> möglich. Beispiel: Bei
            100.000 € Investition und 50.000 € IAB bleiben 50.000 € Anschaffungskosten, davon 20.000 € Sonder-AfA im ersten Jahr. Die
            Buchungssätze für SKR03 und SKR04 stehen unter <TextLink href="/iab-buchen">IAB buchen</TextLink>.
          </p>
        </Section>

        <Section id="auswege" title="Auflösung vermeiden: was bis Fristende lieferbar ist">
          <p>
            Der IAB ist nicht an das ursprünglich geplante Wirtschaftsgut gebunden. Sie können ihn für jedes{' '}
            <TextLink href="/ratgeber/bewegliche-wirtschaftsgueter">bewegliche Wirtschaftsgut</TextLink> verwenden, das bis Fristende angeschafft und im
            Anschaffungs- und Folgejahr zu mindestens 90 % betrieblich genutzt oder vermietet wird, auch in{' '}
            <TextLink href="/ratgeber/iab-direktinvestment-betreibermodell">Betreibermodellen</TextLink>.
          </p>
          <p>
            Entscheidend ist die <strong>Lieferung</strong>, nicht die Bestellung. Kurzfristig umsetzbar sind oft{' '}
            <TextLink href="/photovoltaik-iab">Photovoltaik-Modulpakete in Solarparks</TextLink>, <TextLink href="/batteriespeicher-iab">Batteriespeicher</TextLink>{' '}
            und sofort verfügbare <TextLink href="/tiny-house-iab">Tiny Houses</TextLink>.
          </p>
        </Section>
      </div>

      <div className="mx-auto max-w-3xl space-y-10 px-4 pb-12">
        <section id="fragen" className="scroll-mt-28">
          <h2 className="mb-5 text-2xl font-bold tracking-tight text-slate-900">Häufige Fragen zur Auflösung des IAB</h2>
          <Faq items={FAQ} />
        </section>

        <Sources
          updated={UPDATED}
          sources={[
            { label: '§ 7g EStG – Investitionsabzugsbeträge (gesetze-im-internet.de)', url: 'https://www.gesetze-im-internet.de/estg/__7g.html' },
            { label: '§ 233a AO – Verzinsung von Steuernachforderungen', url: 'https://www.gesetze-im-internet.de/ao_1977/__233a.html' },
            { label: '§ 238 AO – Höhe und Berechnung der Zinsen', url: 'https://www.gesetze-im-internet.de/ao_1977/__238.html' },
          ]}
        />

      </div>

      <section className="mx-auto max-w-6xl px-4">
        <h2 className="mb-5 text-xl font-bold tracking-tight text-slate-900">Weiterlesen</h2>
        <GuideCards guides={guidesBySlug(['iab-frist', 'iab-checkliste-jahresende', 'sonderabschreibung-7g'])} />
      </section>

      <InquiryModal
        title="Unterlagen & Kalkulation anfordern"
        form={{ preselected: [], options: LIVE_SLUGS, source: 'frist', submitLabel: 'Unterlagen & Kalkulation anfordern' }}
      />
    </>
  )
}
