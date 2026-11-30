'use client'

import { useState } from 'react'
import { lapseCostFlat } from '@/lib/aufloesen'
import { iabYears } from '@/lib/iab'
import { eur } from '@/lib/rechner'
import { AmountSlider } from './rechner/OptionCards'

// Partial investment – how much of the IAB a smaller investment rescues.
// Credited is at most 50 % of the acquisition cost and at most the open IAB (§ 7g Abs. 2 S. 1 EStG).

export function TeilinvestitionRechner() {
  const [iab, setIab] = useState(80000)
  const [investment, setInvestment] = useState(100000)
  const [year] = useState(() => iabYears()[0])

  const saved = Math.min(iab, Math.floor(investment / 2))
  const lapsed = Math.max(0, iab - saved)
  // Cost of the lapsing rest at 42 % (quick mode of the hero calculator)
  const restCost = lapseCostFlat({ iab: lapsed, rate: 0.42, year })
  const savedPct = iab ? (saved / iab) * 100 : 0

  return (
    <div className="grid gap-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 md:grid-cols-2">
      <div className="space-y-5">
        <AmountSlider label="Ihr IAB" value={iab} max={200000} onChange={setIab} />
        <AmountSlider
          label="Geplante Investition"
          value={investment}
          max={400000}
          onChange={setInvestment}
          hint={`Für den ganzen IAB nötig: ${eur(iab * 2)}`}
        />
      </div>
      <div className="min-w-0">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">Aufteilung Ihres IAB von {eur(iab)}</p>
        <div className="flex h-7 gap-0.5">
          {saved > 0 && <span className="h-7 rounded-l bg-slate-800 transition-all" style={{ width: `${savedPct}%` }} />}
          {lapsed > 0 && <span className="h-7 rounded-r bg-red-500 transition-all" style={{ width: `${100 - savedPct}%` }} />}
        </div>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex items-center justify-between gap-3">
            <dt className="flex items-center gap-2 text-slate-600"><span className="h-2.5 w-2.5 rounded-full bg-slate-800" /> bleibt bestehen</dt>
            <dd className="text-lg font-bold tabular-nums text-slate-900">{eur(saved)}</dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="flex items-center gap-2 text-slate-600"><span className="h-2.5 w-2.5 rounded-full bg-red-500" /> wird aufgelöst</dt>
            <dd className="text-lg font-bold tabular-nums text-slate-900">{eur(lapsed)}</dd>
          </div>
        </dl>
        <p className="mt-3 text-sm font-semibold text-slate-900">
          {lapsed > 0
            ? `Zurückzahlen müssen Sie nur den gestrichenen Teil: bei 42 % Steuersatz ca. ${eur(restCost.total)} inkl. Zinsen.`
            : 'Die Investition deckt den vollen IAB: keine Nachzahlung, keine Zinsen.'}
        </p>
        <p className="mt-2 text-xs text-slate-500">
          Angerechnet werden höchstens 50 % der Anschaffungskosten und höchstens der offene IAB (§ 7g Abs. 2 S. 1 EStG). Einen Teil, den Sie sicher
          nicht brauchen, können Sie auf Antrag vorzeitig auflösen; dann laufen die Zinsen kürzer. Keine Steuerberatung.
        </p>
      </div>
    </div>
  )
}
