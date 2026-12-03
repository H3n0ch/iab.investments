import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Faq } from '@/components/Faq'
import { FlaechenForm } from '@/components/FlaechenForm'
import type { FaqItem } from '@/lib/faq'

// Separate funnel for landowners („fläche für solarpark verpachten“). Buyers are solar park developers.

export const metadata: Metadata = {
  title: { absolute: 'Fläche für Solarpark verpachten: Pacht & Voraussetzungen' },
  description:
    'Fläche für einen Solarpark verpachten: Welche Flächen geeignet sind, welche Pacht üblich ist und wie der Ablauf aussieht. Kostenlos prüfen lassen.',
  alternates: { canonical: '/solarpark-flaeche-verpachten' },
}

const FAQ: FaqItem[] = [
  {
    q: 'Wie viel Pacht zahlt ein Solarpark pro Hektar?',
    a: 'Übliche Pachten liegen je nach Region, Netzanschluss und Flächenart grob zwischen 1.500 und 3.500 € pro Hektar und Jahr, in Einzelfällen darüber. Oft gibt es zusätzlich eine Einmalzahlung bei Baubeginn oder eine Beteiligung am Ertrag. Verbindlich ist nur das konkrete Angebot eines Projektierers.',
  },
  {
    q: 'Wie groß muss eine Fläche für einen Solarpark sein?',
    a: 'Projektierer suchen meist zusammenhängende Flächen ab etwa 3 bis 5 Hektar. Kleinere Flächen können passen, wenn mehrere Eigentümer benachbarter Flächen gemeinsam verpachten.',
  },
  {
    q: 'Welche Flächen eignen sich besonders?',
    a: 'Flächen entlang von Autobahnen und Schienenwegen (EEG-Korridor), Konversionsflächen und benachteiligte landwirtschaftliche Gebiete. Wichtig sind außerdem ein Netzanschluss in erreichbarer Nähe, wenig Verschattung und keine Schutzgebiete.',
  },
  {
    q: 'Wie lange läuft ein Pachtvertrag?',
    a: 'Üblich sind 20 bis 30 Jahre, häufig mit Verlängerungsoption. Der Projektierer übernimmt Planung, Genehmigung, Bau, Betrieb und am Ende den Rückbau.',
  },
  {
    q: 'Bleibt die Fläche landwirtschaftlich nutzbar?',
    a: 'Bei Agri-PV ja, dort werden die Module so aufgeständert, dass Bewirtschaftung oder Beweidung möglich bleibt. Bei klassischen Freiflächenanlagen ist meist nur noch extensive Pflege, etwa durch Schafe, möglich.',
  },
]

export default function FlaechePage() {
  return (
    <>
      <section className="hero-under-header relative overflow-hidden bg-linear-to-br from-hero to-hero-2">
        <div aria-hidden className="absolute inset-0">
          <Image src="/images/photovoltaik/photovoltaik10.webp" alt="" fill priority sizes="100vw" className="object-cover" style={{ objectPosition: '60% 70%' }} />
          {/* Mobile: even navy veil. md+: solid behind the text, opening up to the right */}
          <div className="absolute inset-0 bg-hero/85 md:bg-transparent md:bg-linear-to-r md:from-hero md:via-hero/85 md:to-hero/40" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 py-12 sm:py-16">
          <nav className="text-xs text-slate-400">
            <Link href="/" className="hover:text-white">Start</Link> / Fläche verpachten
          </nav>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">Fläche für Solarpark verpachten</h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-300">
            Sie besitzen Acker, Grünland oder eine Brachfläche? Solarpark-Projektierer suchen geeignete Flächen und zahlen dafür über 20 bis 30 Jahre
            eine feste Pacht. Beschreiben Sie Ihre Fläche, wir stellen sie passenden Projektierern vor. Für Sie kostenlos.
          </p>
          <Link href="#anfrage" className="mt-7 inline-block rounded-lg bg-emerald-600 px-5 py-2.5 font-semibold text-white hover:bg-emerald-500">
            Fläche prüfen lassen
          </Link>
        </div>
      </section>

      <div className="mx-auto max-w-3xl space-y-12 px-4 py-12 leading-relaxed text-slate-700">
        <section id="anfrage" className="scroll-mt-20 rounded-2xl border border-slate-200 bg-slate-100 p-5 sm:p-6">
          <h2 className="text-xl font-bold text-slate-900">Fläche kostenlos prüfen lassen</h2>
          <p className="mb-5 mt-1 text-sm text-slate-600">Drei Angaben zur Fläche genügen. Wir melden uns, bevor wir Ihre Daten weitergeben.</p>
          <FlaechenForm />
        </section>

        <section>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Welche Flächen Projektierer suchen</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-emerald-700">
            <li>zusammenhängend, meist ab etwa 3 bis 5 Hektar</li>
            <li>Netzanschluss (Umspannwerk oder Mittelspannungsleitung) in erreichbarer Nähe</li>
            <li>bevorzugt entlang von Autobahnen und Bahnlinien, Konversionsflächen oder benachteiligte Gebiete</li>
            <li>wenig Verschattung, keine Natur- oder Wasserschutzgebiete</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">So läuft die Verpachtung ab</h2>
          <ol className="mt-5 space-y-3">
            {[
              ['Fläche beschreiben', 'Sie beschreiben Ihre Fläche, wir prüfen die Eckdaten und rufen Sie an.'],
              ['Vorstellung bei Projektierern', 'Mit Ihrem Einverständnis stellen wir die Fläche ausgewählten Projektierern vor.'],
              ['Prüfung und Pachtangebot', 'Interessierte Projektierer prüfen Netzanschluss und Planungsrecht und machen ein Pachtangebot.'],
              ['Entscheidung und Vertrag', 'Sie entscheiden. Den Vertrag schließen Sie direkt mit dem Projektierer, idealerweise nach rechtlicher Prüfung.'],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-4 rounded-lg border border-slate-200 bg-slate-100 p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-800">{i + 1}</span>
                <div>
                  <p className="font-semibold text-slate-900">{t}</p>
                  <p className="mt-1">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className="mb-5 text-2xl font-bold tracking-tight text-slate-900">Häufige Fragen zur Solarpark-Pacht</h2>
          <Faq items={FAQ} tinted />
        </section>

        <p className="rounded-lg border border-slate-200 bg-slate-100 p-4 text-xs leading-relaxed text-slate-600">
          Allgemeine Information, keine Rechts- oder Steuerberatung. Pachthöhen sind Erfahrungswerte und hängen vom Einzelfall ab. Sie möchten selbst
          in Solarparks investieren? Lesen Sie <Link href="/solarpark-anteile-kaufen" className="font-medium text-emerald-700 underline underline-offset-2">Solarpark-Anteile kaufen</Link>.
        </p>
      </div>
    </>
  )
}
