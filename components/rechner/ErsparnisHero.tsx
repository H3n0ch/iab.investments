'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { lapseCost, lapseCostFlat, type QuickRate } from '@/lib/aufloesen'
import { formatDeadline } from '@/lib/iab'
import { eur } from '@/lib/rechner'
import { TAX_YEARS, type TaxYear } from '@/lib/tax'
import { track } from '@/lib/track'
import { AmountSlider, fieldLabel, RateSwitch, segClass } from './OptionCards'
import { CtaButton, TrustLine } from '../seo/CtaCard'
import { SaveResult } from '../seo/SaveResult'

// Hero calculator of /iab-rechner: what does FORMING an IAB save? Same look and flow as AufloesenRechner (/iab-aufloesen),
// one result, one CTA. The detailed IabRechner (curve, multi-year, Rechenweg) follows further down the page (#detail).
// The saving equals the back tax of lib/aufloesen (tax difference with/without IAB in the formation year), so no new tax maths.

const input =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600'
const euroIn = (v: string) => Number(v.replace(/[^\d]/g, '')) || 0
const show = (n: number) => (n ? n.toLocaleString('de-DE') : '')

/** The three most recent tariff years, ascending (e.g. 2024–2026); default = the newest */
const YEARS = [...TAX_YEARS].sort((a, b) => a - b).slice(-3) as TaxYear[]

export function ErsparnisHero() {
  const [year, setYear] = useState<TaxYear>(YEARS[YEARS.length - 1])
  const [iab, setIab] = useState(50000)
  const [rate, setRate] = useState<QuickRate>(0.42)
  // Exact mode: set as soon as the user touches the income details
  const [exact, setExact] = useState(false)
  const [zvE, setZvE] = useState(120000)
  const [joint, setJoint] = useState(false)
  const [church, setChurch] = useState<0 | 8 | 9>(0)
  const used = useRef(false)

  // Link from the „Ergebnis speichern“ e-mail: ?iab=…&jahr=…#rechner restores the values
  useEffect(() => {
    const p = new URLSearchParams(window.location.search)
    const iabParam = Number(p.get('iab'))
    const yearParam = Number(p.get('jahr'))
    if (iabParam > 0 || yearParam) {
      queueMicrotask(() => {
        if (iabParam > 0) setIab(Math.min(iabParam, 200000))
        const y = YEARS.find((x) => x === yearParam)
        if (y) setYear(y)
      })
    }
    if (window.location.hash === '#rechner') document.getElementById('rechner')?.scrollIntoView()
  }, [])
  // First interaction = funnel step „Rechner genutzt“
  const touch = () => {
    if (used.current) return
    used.current = true
    track('Rechner genutzt', { rechner: 'iab-rechner' })
  }

  const saving = exact ? lapseCost({ iab, zvE, year, joint, church }).backTax : lapseCostFlat({ iab, rate, year }).backTax
  const deadline = formatDeadline(year)

  return (
    <div id="rechner" className="scroll-mt-28 overflow-hidden rounded-2xl bg-white shadow-2xl shadow-slate-950/40">
      <div className="space-y-5 p-5 sm:p-6">
        <p className="text-lg font-bold text-slate-900">Was spart Ihr IAB?</p>

        <div>
          <span className={fieldLabel}>IAB bilden für (Steuerjahr)</span>
          <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1">
            {YEARS.map((y) => (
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
          hint="Bis 50 % der geplanten Investition, höchstens 200.000 € je Betrieb"
        />

        {!exact && <RateSwitch label="Ihr Steuersatz im Jahr des Abzugs" value={rate} onChange={(v) => { setRate(v); touch() }} />}

        <details className="text-sm" open={exact || undefined}>
          <summary className="cursor-pointer font-medium text-slate-600">
            {exact ? 'Genau gerechnet (Einkommen, Splitting, Kirchensteuer)' : 'Genauer rechnen mit Einkommen, Splitting, Kirchensteuer'}
          </summary>
          <div className="mt-3 space-y-4">
            <label className="block">
              <span className={fieldLabel}>Zu versteuerndes Einkommen {year} ohne IAB</span>
              <input inputMode="numeric" value={show(zvE)} onChange={(e) => { setZvE(euroIn(e.target.value)); setExact(true); touch() }} className={input} />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className={fieldLabel}>Veranlagung</span>
                <div className="flex gap-1 rounded-xl bg-slate-100 p-1">
                  <button type="button" onClick={() => { setJoint(false); setExact(true); touch() }} className={segClass(exact && !joint)}>Einzel</button>
                  <button type="button" onClick={() => { setJoint(true); setExact(true); touch() }} className={segClass(exact && joint)}>Splitting</button>
                </div>
              </div>
              <label className="block">
                <span className={fieldLabel}>Kirchensteuer</span>
                <select value={church} onChange={(e) => { setChurch(Number(e.target.value) as 0 | 8 | 9); setExact(true); touch() }} className={input}>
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

        {/* ── Result ── */}
        <div className="rounded-xl bg-linear-to-br from-hero to-hero-2 p-4 shadow-lg ring-2 ring-emerald-500 ring-offset-2 ring-offset-white">
          <p className="mb-1.5 text-sm font-medium text-slate-300">Ihre Steuerersparnis im Jahr {year}</p>
          <p className="text-4xl font-extrabold tracking-tight text-emerald-400 tabular-nums">{eur(saving)}</p>
          <p className="mt-2 text-sm text-slate-300">
            Dafür nötig: mindestens <strong className="text-white">{eur(iab * 2)}</strong> netto investieren (2 × IAB), geliefert bis{' '}
            <strong className="text-white">{deadline}</strong>.
          </p>
        </div>

        <p className="text-sm text-slate-600">
          Bleibt die Investition aus, wird der Abzug gestrichen und die Steuer mit 0,15 % Zinsen pro Monat nachgefordert.{' '}
          <Link href="/iab-aufloesen" className="font-semibold text-emerald-700 underline underline-offset-2">Kosten der Auflösung berechnen</Link>
        </p>
      </div>

      {/* ── The one primary action, pre-filled with what was just entered ── */}
      <div className="space-y-3 bg-hero p-5 sm:p-6">
        <CtaButton
          prefill={iab > 0 ? { iabAmount: iab, year } : undefined}
          label="Passende Projekte & Kalkulation anfordern"
          where="iab-rechner-hero"
          className="w-full"
        />
        <TrustLine dark />
        <SaveResult
          key={`${iab}-${year}`}
          iabAmount={iab}
          year={year}
          summary={`IAB ${eur(iab)} für ${year}: Steuerersparnis ca. ${eur(saving)}. Dafür mindestens ${eur(iab * 2)} netto investieren, geliefert bis ${deadline}.`}
        />
        <a href="#detail" className="block text-sm font-medium text-emerald-300 underline underline-offset-2 hover:text-white">
          Kurve, Rechenweg und Verteilung auf mehrere Jahre →
        </a>
        <details className="text-xs text-slate-400">
          <summary className="cursor-pointer">So ist gerechnet</summary>
          <ul className="mt-2 list-disc space-y-1 pl-4">
            {exact ? (
              <li>Ersparnis: Steuer auf {eur(zvE)} minus Steuer auf {eur(Math.max(0, zvE - iab))} im Jahr {year} (Einkommensteuer, Soli, Kirchensteuer).</li>
            ) : (
              <li>Ersparnis: IAB × Ihr Steuersatz, ohne Solidaritätszuschlag und Kirchensteuer. Mit diesen ist sie meist etwas höher.</li>
            )}
            <li>Der IAB ist eine Steuerstundung: Im Jahr der Investition wird er wieder hinzugerechnet, dafür sinken die Anschaffungskosten.</li>
            <li>Rechenhilfe, keine Steuerberatung.</li>
          </ul>
        </details>
      </div>
    </div>
  )
}
