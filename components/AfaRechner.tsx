'use client'

import { useMemo, useState } from 'react'
import { AFA_PRESETS, afaSchedule, degressivAllowed, degressivRate, type AfaMethod } from '@/lib/afa'
import { eur, pct } from '@/lib/rechner'
import { track } from '@/lib/track'

// AfA calculator for /afa-rechner: linear or degressive, optionally with IAB cut and 40 % special depreciation.

const MONTHS = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']

const field = 'mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none'
const label = 'block text-xs font-semibold uppercase tracking-wide text-slate-500'

export function AfaRechner() {
  const [cost, setCost] = useState(100000)
  const [life, setLife] = useState(10)
  const [month, setMonth] = useState(1)
  const [year, setYear] = useState(2027)
  const [method, setMethod] = useState<AfaMethod>('degressiv')
  const [iab, setIab] = useState(0)
  const [sonder, setSonder] = useState(false)
  const [touched, setTouched] = useState(false)

  const canDeg = degressivAllowed(year, month)
  const effective: AfaMethod = method === 'degressiv' && canDeg ? 'degressiv' : 'linear'
  const { basis, rows } = useMemo(
    () => afaSchedule({ cost, life, month, year, method, iabCut: iab, sonder }),
    [cost, life, month, year, method, iab, sonder],
  )
  const first = rows[0]
  const firstTotal = first ? first.afa + first.sonder + Math.min(iab, cost / 2) : 0

  const touch = () => {
    if (!touched) {
      setTouched(true)
      track('Rechner genutzt', { rechner: 'afa' })
    }
  }

  return (
    <div id="rechner" className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <p className="text-lg font-bold text-slate-900">AfA-Rechner</p>
      <p className="mt-1 text-sm text-slate-500">Abschreibung für bewegliche Wirtschaftsgüter, Jahr für Jahr. Alle Beträge netto.</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2" onChange={touch}>
        <label className="block">
          <span className={label}>Anschaffungskosten (netto)</span>
          <input type="number" min={0} step={1000} value={cost} onChange={(e) => setCost(Math.max(0, Number(e.target.value)))} className={field} />
        </label>
        <label className="block">
          <span className={label}>Nutzungsdauer (Jahre)</span>
          <input type="number" min={1} max={50} value={life} onChange={(e) => setLife(Math.min(50, Math.max(1, Number(e.target.value) || 1)))} className={field} />
          <select
            aria-label="Nutzungsdauer aus der AfA-Tabelle übernehmen"
            value=""
            onChange={(e) => e.target.value && setLife(Number(e.target.value))}
            className={`${field} text-slate-500`}
          >
            <option value="">aus AfA-Tabelle wählen …</option>
            {AFA_PRESETS.map((p) => (
              <option key={p.label} value={p.life}>
                {p.label}: {p.life} {p.life === 1 ? 'Jahr' : 'Jahre'}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className={label}>Anschaffung im</span>
          <div className="flex gap-2">
            <select value={month} onChange={(e) => setMonth(Number(e.target.value))} className={field}>
              {MONTHS.map((m, i) => (
                <option key={m} value={i + 1}>{m}</option>
              ))}
            </select>
            <select value={year} onChange={(e) => setYear(Number(e.target.value))} className={field}>
              {[2024, 2025, 2026, 2027, 2028].map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>
        </label>
        <fieldset>
          <legend className={label}>Methode</legend>
          <div className="mt-1 flex gap-2">
            {(['linear', 'degressiv'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => { setMethod(m); touch() }}
                disabled={m === 'degressiv' && !canDeg}
                className={`flex-1 rounded-lg border px-3 py-2 text-sm font-semibold transition ${
                  effective === m ? 'border-emerald-600 bg-emerald-50 text-emerald-800' : 'border-slate-300 text-slate-600 hover:border-slate-400'
                } disabled:cursor-not-allowed disabled:opacity-40`}
              >
                {m === 'linear' ? 'Linear' : `Degressiv ${pct(degressivRate(life))}`}
              </button>
            ))}
          </div>
          {!canDeg && <p className="mt-1 text-xs text-slate-500">Degressiv nur bei Anschaffung vom 1.7.2025 bis 31.12.2027.</p>}
        </fieldset>
        <label className="block">
          <span className={label}>Kürzung durch IAB (optional)</span>
          <input type="number" min={0} step={1000} value={iab} onChange={(e) => setIab(Math.max(0, Number(e.target.value)))} className={field} />
          <span className="mt-1 block text-xs text-slate-500">Höchstens 50 % der Anschaffungskosten ({eur(cost / 2)}).</span>
        </label>
        <label className="flex items-start gap-3 self-center rounded-lg border border-slate-200 p-3">
          <input type="checkbox" checked={sonder} onChange={(e) => setSonder(e.target.checked)} className="mt-1 h-4 w-4 accent-emerald-600" />
          <span className="text-sm text-slate-700">
            <strong>Sonderabschreibung 40 %</strong> (§ 7g Abs. 5) voll im ersten Jahr
          </span>
        </label>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-xs text-slate-500">Abschreibungsbasis</p>
          <p className="text-xl font-bold tabular-nums text-slate-900">{eur(basis)}</p>
        </div>
        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-xs text-slate-500">AfA im Jahr {year}</p>
          <p className="text-xl font-bold tabular-nums text-slate-900">{eur(first ? first.afa + first.sonder : 0)}</p>
        </div>
        <div className="rounded-xl bg-emerald-50 p-4">
          <p className="text-xs text-emerald-800">Steuerlich wirksam {year}{iab > 0 ? ' inkl. IAB-Kürzung' : ''}</p>
          <p className="text-xl font-bold tabular-nums text-emerald-900">
            {eur(firstTotal)} <span className="text-sm font-semibold">({cost ? pct(firstTotal / cost) : '0 %'})</span>
          </p>
        </div>
      </div>

      <div className="mt-5 max-h-80 overflow-auto rounded-xl border border-slate-200">
        <table className="w-full text-right text-sm tabular-nums">
          <thead className="sticky top-0 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th scope="col" className="px-3 py-2 text-left">Jahr</th>
              <th scope="col" className="px-3 py-2">{effective === 'degressiv' ? 'AfA degressiv/linear' : 'AfA linear'}</th>
              {sonder && <th scope="col" className="px-3 py-2">Sonder-AfA</th>}
              <th scope="col" className="px-3 py-2">Restwert</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((r) => (
              <tr key={r.year}>
                <td className="px-3 py-1.5 text-left font-medium text-slate-900">{r.year}</td>
                <td className="px-3 py-1.5">{eur(r.afa)}</td>
                {sonder && <td className="px-3 py-1.5">{r.sonder ? eur(r.sonder) : '–'}</td>}
                <td className="px-3 py-1.5 text-slate-500">{eur(r.rest)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Vereinfacht: Wirtschaftsjahr = Kalenderjahr, im ersten Jahr anteilig nach Monaten. Degressiv mit automatischem Wechsel zur linearen AfA,
        sobald diese höher ist. Die Sonderabschreibung setzt u. a. einen Gewinn von höchstens 200.000 € im Vorjahr und 90 % betriebliche Nutzung
        voraus. Keine Steuerberatung.
      </p>
    </div>
  )
}
