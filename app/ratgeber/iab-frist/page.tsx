import type { Metadata } from 'next'
import Link from 'next/link'
import { anchor, ArticleSections } from '@/components/ArticleSections'
import { GuideCards } from '@/components/GuideCards'
import { KeyFacts } from '@/components/seo/Blocks'
import { FRIST_SECTIONS } from '@/lib/iab-frist-text'
import { guidesBySlug } from '@/lib/wissen'
import { formatDeadline, fristPath, FRIST_PAGE_YEARS, iabYears } from '@/lib/iab'
import { FristCta } from '@/components/FristCta'

// The table follows the calendar year
export const revalidate = 3600

export const metadata: Metadata = {
  title: { absolute: 'IAB-Frist: Bis wann muss investiert werden? Mit Tabelle' },
  description:
    'Frist, Rückgängigmachung und Zinsen: Was Unternehmer zur Investitionsfrist beim Investitionsabzugsbetrag (§ 7g EStG) wissen sollten, mit Fristen-Tabelle.',
  alternates: { canonical: '/ratgeber/iab-frist' },
}

// Headings of the sections written out below; FRIST_SECTIONS follows
const INTRO_HEADINGS = [
  'Die Grundregel: drei Jahre',
  'Was passiert, wenn die Frist verstreicht?',
  'Welche Investitionen zählen?',
  'Praxistipp: Lieferzeiten einplanen',
]

export default function IabFristPage() {
  const years = iabYears()
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <nav className="text-xs text-slate-400">
        <Link href="/" className="hover:text-slate-700">Start</Link> / <Link href="/ratgeber" className="hover:text-slate-700">Wissen</Link>
      </nav>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        IAB-Frist: Bis wann muss investiert werden?
      </h1>
      <p className="mt-5 text-lg leading-8 text-slate-600 sm:text-xl sm:leading-9">
        Wer einen Investitionsabzugsbetrag (IAB) nach § 7g EStG bildet, verschiebt Steuerlast in die Zukunft. Das gilt aber nur, wenn
        rechtzeitig investiert wird. Hier finden Sie die wichtigsten Regeln im Überblick.
      </p>

      <div className="mt-8">
        <KeyFacts
          items={[
            'Die Frist endet mit dem dritten Wirtschaftsjahr nach dem Jahr des Abzugs.',
            'Ein IAB für 2023 läuft am 31.12.2026 aus, ein IAB für 2024 am 31.12.2027.',
            'Es zählt die Anschaffung, nicht die Bestellung oder die Rechnung.',
            'Für die volle Verwendung brauchen Sie Anschaffungen in doppelter Höhe des IAB.',
            'Eine Verlängerung auf Antrag gibt es nicht.',
          ]}
        />
      </div>

      <nav aria-label="Inhalt" className="mt-8">
        <details className="group rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-slate-700 [&::-webkit-details-marker]:hidden">
            Inhalt ({INTRO_HEADINGS.length + FRIST_SECTIONS.length} Abschnitte)
            <span aria-hidden className="text-slate-400 transition-transform group-open:rotate-45">+</span>
          </summary>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm">
            {[...INTRO_HEADINGS, ...FRIST_SECTIONS.map((s) => s.h)].map((h) => (
              <li key={h}>
                <a href={`#${anchor(h)}`} className="text-slate-700 hover:text-emerald-700 hover:underline">{h}</a>
              </li>
            ))}
          </ol>
        </details>
      </nav>

      <div className="mt-12 space-y-14 text-[17px] leading-8 text-slate-700">
        <section id={anchor(INTRO_HEADINGS[0])} className="scroll-mt-20">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px] sm:leading-9">{INTRO_HEADINGS[0]}</h2>
          <p className="mt-5 max-w-[70ch]">
            Ein IAB muss bis zum Ende des <strong>dritten auf das Jahr der Bildung folgenden Wirtschaftsjahres</strong> für eine
            begünstigte Investition verwendet werden. Bei einem kalendergleichen Wirtschaftsjahr bedeutet das:
          </p>
          <table className="mt-4 w-full overflow-hidden rounded-xl border border-slate-200 bg-white text-sm">
            <thead className="bg-slate-50 text-left text-slate-500">
              <tr>
                <th className="px-4 py-2.5 font-medium">IAB gebildet für</th>
                <th className="px-4 py-2.5 font-medium">Investition spätestens bis</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {years.map((y) => (
                <tr key={y}>
                  <td className="px-4 py-2.5">Wirtschaftsjahr {y}</td>
                  <td className="px-4 py-2.5 font-semibold">
                    {(FRIST_PAGE_YEARS as readonly number[]).includes(y) ? (
                      <Link href={fristPath(y)} className="text-emerald-700 underline underline-offset-2">{formatDeadline(y)}</Link>
                    ) : (
                      formatDeadline(y)
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-xs text-slate-500">Quelle: § 7g Abs. 3 EStG. Bei abweichendem Wirtschaftsjahr verschiebt sich das Datum.</p>
        </section>

        <section id={anchor(INTRO_HEADINGS[1])} className="scroll-mt-20">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px] sm:leading-9">{INTRO_HEADINGS[1]}</h2>
          <p className="mt-5 max-w-[70ch]">
            Wird nicht rechtzeitig investiert, macht das Finanzamt den Abzug im Jahr der Bildung rückgängig. Der Steuerbescheid
            dieses Jahres wird geändert, die Steuer wird nachgezahlt, und es fallen Nachzahlungszinsen nach § 233a AO an.
          </p>
          <Link
            href="/iab-aufloesen"
            className="mt-4 flex items-center justify-between gap-3 rounded-xl border-2 border-amber-300 bg-amber-50 px-4 py-3 text-sm hover:border-amber-400"
          >
            <span>
              <strong className="block text-slate-900">IAB auflösen: Was kostet es Sie?</strong>
              <span className="text-slate-600">Nachzahlung und Zinsen berechnen, Auswege bei knapper Frist.</span>
            </span>
            <span className="shrink-0 font-semibold text-amber-800">Berechnen →</span>
          </Link>
        </section>

        <section id={anchor(INTRO_HEADINGS[2])} className="scroll-mt-20">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px] sm:leading-9">{INTRO_HEADINGS[2]}</h2>
          <ul className="mt-5 max-w-[70ch] list-disc space-y-2.5 pl-5 marker:text-emerald-600">
            <li>abnutzbare <strong>bewegliche</strong> Wirtschaftsgüter des Anlagevermögens (neu oder gebraucht)</li>
            <li>bis zum Ende des Folgejahres vermietet oder zu mindestens 90 % betrieblich genutzt</li>
            <li>die Vermietung ist seit 2020 ausdrücklich begünstigt, auch über längere Zeit</li>
            <li>nicht begünstigt: Gebäude und Grundstücke sowie immaterielle Wirtschaftsgüter wie Software (Ausnahme: Trivialprogramme)</li>
          </ul>
        </section>

        <section id={anchor(INTRO_HEADINGS[3])} className="scroll-mt-20">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px] sm:leading-9">{INTRO_HEADINGS[3]}</h2>
          <p className="mt-5 max-w-[70ch]">
            Entscheidend ist in der Regel die <strong>Anschaffung</strong>, also der Übergang des wirtschaftlichen Eigentums, nicht die
            Bestellung. Wer erst im Dezember sucht, riskiert, dass die Lieferung nicht mehr rechtzeitig erfolgt.
          </p>
        </section>

        <ArticleSections sections={FRIST_SECTIONS} />

        <FristCta />

        <section>
          <h2 className="mb-5 text-2xl font-bold tracking-tight text-slate-900">Weiterlesen</h2>
          <GuideCards guides={guidesBySlug(['iab-checkliste-jahresende', 'iab-voraussetzungen', 'degressive-afa-investitionsbooster', 'investitionsabzugsbetrag'])} columns={2} />
        </section>

        <p className="text-xs leading-relaxed text-slate-500">
          <span className="font-semibold">Quellen: </span>
          {[
            ['§ 7g EStG', 'https://www.gesetze-im-internet.de/estg/__7g.html'],
            ['§ 233a AO', 'https://www.gesetze-im-internet.de/ao_1977/__233a.html'],
            ['§ 238 AO', 'https://www.gesetze-im-internet.de/ao_1977/__238.html'],
            ['Art. 97 § 36 EGAO', 'https://www.gesetze-im-internet.de/aoeg_1977/art_97__36.html'],
          ].map(([label, url], i) => (
            <span key={url}>
              {i > 0 && ' · '}
              <a href={url} target="_blank" rel="noopener nofollow" className="underline decoration-slate-300 underline-offset-2 hover:text-slate-700">{label}</a>
            </span>
          ))}
        </p>

        <p className="text-xs text-slate-400">
          Dieser Artikel dient der allgemeinen Information und ersetzt keine Steuerberatung. Stand: Dezember 2026.
        </p>
      </div>
    </article>
  )
}
