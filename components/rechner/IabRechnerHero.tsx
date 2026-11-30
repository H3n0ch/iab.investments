'use client'

import { useEffect, useRef, useState } from 'react'
import { ASSESSMENT_DELAY_MONTHS, INTEREST_PER_MONTH, lapseCost, lapseCostFlat, type QuickRate } from '@/lib/aufloesen'
import { formatDeadline, iabDeadline, iabYears } from '@/lib/iab'
import { eur, isTaxYear } from '@/lib/rechner'
import type { TaxYear } from '@/lib/tax'
import { track } from '@/lib/track'
import { useNow } from '@/lib/useNow'
import { AmountSlider, fieldLabel, OptionCards, RateSwitch, segClass } from './OptionCards'
import { CtaButton, TrustLine } from '../seo/CtaCard'
import { SaveResult } from '../seo/SaveResult'

// Hero calculator of /iab-rechner: started as a copy of AufloesenRechner (/iab-aufloesen) and is meant to diverge from it.
// How much time is left, and what does doing nothing cost?
// Quick mode = IAB × tax rate; „Genauer rechnen“ switches to the exact tariff (income, splitting, church tax).

const input =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600'
const euroIn = (v: string) => Number(v.replace(/[^\d]/g, '')) || 0
const show = (n: number) => (n ? n.toLocaleString('de-DE') : '')
const monthYear = (d: Date) => d.toLocaleDateString('de-DE', { month: 'long', year: 'numeric' })
const longDeadline = (year: number) =>
  iabDeadline(year).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

const DAY = 86_400_000

export function IabRechnerHero() {
  // The last four completed formation years (e.g. 2022–2025 in 2026): the oldest may already be past its deadline.
  // Default = the most urgent vintage that is still running.
  const [thisYear] = useState(() => new Date().getFullYear())
  const years = iabYears().map((y) => y - 1)
  const [year, setYear] = useState<number>(() => years.find((y) => y + 3 >= thisYear) ?? years[0])
  const [iab, setIab] = useState(50000)
  const [rate, setRate] = useState<QuickRate>(0.42)
  // Exact mode: set as soon as the user touches the income details
  const [exact, setExact] = useState(false)
  const [zvE, setZvE] = useState(120000)
  const [joint, setJoint] = useState(false)
  const [church, setChurch] = useState<0 | 8 | 9>(0)
  const used = useRef(false)
  const now = useNow()

  // Link from the „Ergebnis speichern“ e-mail: ?iab=…&jahr=…#rechner restores the values
  useEffect(() => {
    const p = new URLSearchParams(window.location.search)
    const iabParam = Number(p.get('iab'))
    const yearParam = Number(p.get('jahr'))
    if (iabParam > 0 || yearParam) {
      queueMicrotask(() => {
        if (iabParam > 0) setIab(Math.min(iabParam, 200000))
        const y = years.find((x) => x === yearParam)
        if (y) setYear(y)
      })
    }
    if (window.location.hash === '#rechner') document.getElementById('rechner')?.scrollIntoView()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps -- read the link once on mount
  // First interaction = the entry question was answered (funnel step „Einstiegsfrage“)
  const touch = () => {
    if (used.current) return
    used.current = true
    track('Rechner genutzt', { rechner: 'iab-rechner' })
  }

  // Exact mode needs our tariff (2023–2026); older vintages are always computed with the tax rate
  const exactYear: TaxYear | null = isTaxYear(year) ? year : null
  const useExact = exact && exactYear != null
  const r = useExact ? lapseCost({ iab, zvE, year: exactYear, joint, church }) : lapseCostFlat({ iab, rate, year })
  const deadline = formatDeadline(year)
  // Days until the end of 31.12. – unknown until hydrated, so server and client markup match
  const days = now == null ? null : Math.ceil((iabDeadline(year).getTime() + DAY - now) / DAY)
  // Known without the clock for whole past years, so the server markup is already right
  const expired = year + 3 < thisYear || (days != null && days <= 0)
  const badge = days == null || expired ? null : days <= 92 ? 'Weniger als 90 Tage' : days <= 183 ? 'Weniger als ein halbes Jahr' : null
  const left =
    days == null ? '' : expired ? 'Die Frist ist abgelaufen.' : days <= 62 ? `noch ${days} Tage` : `noch rund ${Math.round(days / 30.4)} Monate`

  return (
    <div className="relative pt-3">
      {/* Framed in brand green with a soft glow, so the card stands out on the light hero */}
      <span className="absolute left-6 top-0 z-10 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white shadow-md">
        Kostenloser IAB-Rechner
      </span>
    <div id="rechner" className="scroll-mt-28 overflow-hidden rounded-2xl bg-white shadow-2xl shadow-emerald-900/15 ring-4 ring-emerald-500/80 ring-offset-4 ring-offset-emerald-50">
      <div className="space-y-5 p-5 sm:p-6">
        <p className="text-lg font-bold text-slate-900">Fristcheck: Was Ihr IAB jetzt wert ist</p>

        <div>
          <span className={fieldLabel}>IAB gebildet für (Jahr des Abzugs)</span>
          <div className="grid grid-cols-4 gap-1 rounded-xl bg-slate-100 p-1">
            {years.map((y) => (
              <button key={y} type="button" onClick={() => { setYear(y); touch() }} className={segClass(year === y)}>
                {y}
              </button>
            ))}
          </div>
        </div>

        <AmountSlider
          label="Höhe des IAB"
          value={iab}
          max={200000}
          onChange={(v) => { setIab(v); touch() }}
          hint="Höchstens 200.000 € je Betrieb"
        />

        {!useExact && <RateSwitch label="Ihr Steuersatz im Jahr des Abzugs" value={rate} onChange={(v) => { setRate(v); touch() }} />}

        {exactYear != null && (
        <details className="text-sm" open={exact || undefined}>
          <summary className="cursor-pointer font-medium text-slate-600">
            {exact ? 'Genau gerechnet (Einkommen, Splitting, Kirchensteuer)' : 'Genauer rechnen mit Einkommen, Splitting, Kirchensteuer'}
          </summary>
          <div className="mt-3 space-y-4">
            <label className="block">
              <span className={fieldLabel}>Zu versteuerndes Einkommen {year} ohne IAB</span>
              <input inputMode="numeric" value={show(zvE)} onChange={(e) => { setZvE(euroIn(e.target.value)); setExact(true) }} className={input} />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className={fieldLabel}>Veranlagung</span>
                <div className="flex gap-1 rounded-xl bg-slate-100 p-1">
                  <button type="button" onClick={() => { setJoint(false); setExact(true) }} className={segClass(exact && !joint)}>Einzel</button>
                  <button type="button" onClick={() => { setJoint(true); setExact(true) }} className={segClass(exact && joint)}>Splitting</button>
                </div>
              </div>
              <label className="block">
                <span className={fieldLabel}>Kirchensteuer</span>
                <select value={church} onChange={(e) => { setChurch(Number(e.target.value) as 0 | 8 | 9); setExact(true) }} className={input}>
                  <option value={0}>keine</option>
                  <option value={8}>8 %</option>
                  <option value={9}>9 %</option>
                </select>
              </label>
            </div>
            {exact && (
              <button type="button" onClick={() => setExact(false)} className="text-xs font-medium text-slate-500 underline underline-offset-2">
                Zurück zur Schnellrechnung mit Steuersatz
              </button>
            )}
          </div>
        </details>
        )}

        {/* ── Deadline ── */}
        <div className="border-t border-slate-100 pt-4">
          <p className={fieldLabel}>{expired ? 'Ihre Frist endete am' : 'Ihre Frist endet am'}</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="text-2xl font-extrabold tracking-tight text-slate-900">{longDeadline(year)}</p>
            {expired && <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700">Frist abgelaufen</span>}
            {badge && <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700">{badge}</span>}
          </div>
          {!expired && <p className="mt-0.5 min-h-5 text-sm text-slate-500">{left}</p>}
        </div>

        {/* ── A or B (B greyed out once the deadline has passed) ── */}
        <OptionCards
          light
          a={{
            kicker: 'Ohne Investition',
            title: 'Der IAB wird gestrichen',
            lead: 'Nachzahlung inkl. Zinsen, geschätzt',
            amount: eur(r.total),
            detail: (
              <>
                {eur(r.backTax)} Steuer zurück
                <br />+ {eur(r.interest)} Zinsen ({r.months} Monate)
              </>
            ),
          }}
          b={
            expired
              ? {
                  kicker: 'Mit Investition',
                  title: 'Der IAB bleibt bestehen',
                  lead: 'Frist verpasst',
                  detail: <>Die Frist für diesen Abzug ist am {longDeadline(year)} abgelaufen.</>,
                  closed: true,
                }
              : {
                  kicker: 'Mit Investition',
                  title: 'Der IAB bleibt bestehen',
                  lead: 'Steuerersparnis, die Ihnen bleibt',
                  amount: eur(r.backTax),
                  detail: (
                    <>
                      Dafür nötig: mindestens <strong className="text-slate-900">{eur(iab * 2)}</strong> netto investieren (2 × IAB), geliefert bis{' '}
                      {deadline}.{' '}
                      <a href="#teilinvestition" className="font-semibold text-emerald-700 underline underline-offset-2">
                        Teilinvestition durchrechnen
                      </a>
                    </>
                  ),
                }
          }
        />

        <p className="text-sm text-slate-700">
          {expired ? (
            <>
              Der Abzug wird rückwirkend im Jahr der Bildung gestrichen. Bis der Bescheid geändert ist, laufen auf die Nachzahlung 0,15 % Zinsen je vollem Monat.
            </>
          ) : badge ? (
            <>
              <strong>Lieferung jetzt einplanen.</strong> Maßgeblich ist, dass das Wirtschaftsgut bis zum {deadline} geliefert ist; eine Bestellung
              reicht nicht. Halten Sie den Liefertermin schriftlich fest.
            </>
          ) : (
            <>
              <strong>Noch genug Vorlauf.</strong> Kommt die Lieferung bis zum {deadline}, bleibt der Abzug bestehen, ohne Nachzahlung und ohne Zinsen.
            </>
          )}
        </p>
      </div>

      {/* ── The one primary action, pre-filled with what was just entered ── */}
      <div className="space-y-3 border-t border-slate-200 bg-slate-50 p-5 sm:p-6">
        <CtaButton
          prefill={iab > 0 ? { iabAmount: iab, year } : undefined}
          label="Passende Projekte & Kalkulation anfordern"
          where="iab-rechner-hero"
          className="w-full"
        />
        <TrustLine />
        <SaveResult
          light
          key={`${iab}-${year}`}
          iabAmount={iab}
          year={year}
          summary={`IAB ${eur(iab)} aus ${year}, Frist ${deadline}. Bei Auflösung ca. ${eur(r.total)} (Nachzahlung ${eur(r.backTax)} + Zinsen ${eur(r.interest)}).`}
        />
        <details className="text-xs text-slate-500">
          <summary className="cursor-pointer">So ist gerechnet</summary>
          <ul className="mt-2 list-disc space-y-1 pl-4">
            {useExact ? (
              <li>Nachzahlung: Steuer auf {eur(zvE)} minus Steuer auf {eur(Math.max(0, zvE - iab))} im Jahr {year} (Einkommensteuer, Soli, Kirchensteuer).</li>
            ) : (
              <li>Nachzahlung: IAB × Ihr Steuersatz, ohne Solidaritätszuschlag und Kirchensteuer. Mit diesen ist sie meist etwas höher.</li>
            )}
            <li>
              Zinsen nach § 233a AO: {(INTEREST_PER_MONTH * 100).toLocaleString('de-DE')} % pro vollem Monat auf die Einkommensteuer-Nachzahlung, ab{' '}
              {monthYear(r.start)} (15 Monate nach Ende des Bildungsjahres).
            </li>
            <li>
              Annahme: Das Finanzamt ändert den Bescheid etwa {ASSESSMENT_DELAY_MONTHS} Monate nach Fristende, bis {monthYear(r.end)}. Kommt er
              später, steigen die Zinsen.
            </li>
            <li>Rechenhilfe, keine Steuerberatung.</li>
          </ul>
        </details>
      </div>
    </div>
    </div>
  )
}
