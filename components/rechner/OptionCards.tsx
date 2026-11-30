import type { ReactNode } from 'react'
import type { QuickRate } from '@/lib/aufloesen'
import { QUICK_RATES } from '@/lib/aufloesen'

// Shared building blocks of the compact hero calculators (/iab-aufloesen, /iab-rechner):
// the A/B decision cards and the tax-rate switch.

type Option = { kicker: string; title: string; lead: string; amount: string; detail: ReactNode }
/** B when it is no longer available (deadline passed): greyed out, no amount */
type ClosedOption = { kicker: string; title: string; lead: string; detail: ReactNode; closed: true }

/** A = the costly path (light, amount in red), B = the recommended path (dark) */
export function OptionCards({ a, b, light = false }: { a: Option; b: Option | ClosedOption; /** friendly green B instead of navy */ light?: boolean }) {
  if ('closed' in b) {
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        <OptionA a={a} />
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-100 p-4 text-slate-500">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">{b.kicker}</p>
          <p className="mt-0.5 font-bold text-slate-400 line-through decoration-slate-400">{b.title}</p>
          <p className="mt-3 text-lg font-bold text-slate-600">{b.lead}</p>
          <div className="mt-2 text-xs text-slate-500">{b.detail}</div>
        </div>
      </div>
    )
  }
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <OptionA a={a} />
      {light ? (
        <div className="rounded-xl border-2 border-emerald-300 bg-emerald-50 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800">{b.kicker}</p>
          <p className="mt-0.5 font-bold text-slate-900">{b.title}</p>
          <p className="mt-3 text-xs text-slate-600">{b.lead}</p>
          <p className="text-3xl font-extrabold tracking-tight text-emerald-700 tabular-nums">{b.amount}</p>
          <div className="mt-2 text-xs text-slate-700">{b.detail}</div>
        </div>
      ) : (
        <div className="rounded-xl bg-hero p-4 text-white">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">{b.kicker}</p>
          <p className="mt-0.5 font-bold">{b.title}</p>
          <p className="mt-3 text-xs text-slate-300">{b.lead}</p>
          <p className="text-3xl font-extrabold tracking-tight text-emerald-400 tabular-nums">{b.amount}</p>
          <div className="mt-2 text-xs text-slate-300">{b.detail}</div>
        </div>
      )}
    </div>
  )
}

function OptionA({ a }: { a: Option }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">{a.kicker}</p>
      <p className="mt-0.5 font-bold text-slate-900">{a.title}</p>
      <p className="mt-3 text-xs text-slate-500">{a.lead}</p>
      <p className="text-3xl font-extrabold tracking-tight text-red-600 tabular-nums">{a.amount}</p>
      <div className="mt-2 text-xs text-slate-600">{a.detail}</div>
    </div>
  )
}

export const segClass = (on: boolean) =>
  `flex-1 rounded-lg px-2 py-2 text-sm font-medium transition-colors ${on ? 'bg-slate-800 text-white' : 'text-slate-600 hover:bg-white'}`

export const fieldLabel = 'mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-500'

export function RateSwitch({ value, onChange, label }: { value: QuickRate | null; onChange: (r: QuickRate) => void; label: string }) {
  return (
    <div>
      <span className={fieldLabel}>{label}</span>
      <div className="flex gap-1 rounded-xl bg-slate-100 p-1">
        {QUICK_RATES.map((r) => (
          <button key={r} type="button" onClick={() => onChange(r)} className={segClass(value === r)}>
            {Math.round(r * 100)} %
          </button>
        ))}
      </div>
    </div>
  )
}

/** Amount slider with a typed field next to the label */
export function AmountSlider({
  label,
  value,
  max,
  step = 1000,
  onChange,
  hint,
}: {
  label: string
  value: number
  max: number
  step?: number
  onChange: (v: number) => void
  hint?: string
}) {
  return (
    <div>
      <div className="flex items-end justify-between gap-3">
        <span className={fieldLabel}>{label}</span>
        <div className="relative mb-1.5 w-36">
          <input
            inputMode="numeric"
            aria-label={label}
            value={value ? value.toLocaleString('de-DE') : ''}
            onChange={(e) => onChange(Math.min(Number(e.target.value.replace(/[^\d]/g, '')) || 0, max))}
            className="w-full rounded-lg border border-slate-300 bg-white py-1.5 pl-3 pr-7 text-right text-base font-semibold text-slate-900 tabular-nums outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
          />
          <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-sm text-slate-400">€</span>
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={`${label} (Regler)`}
        className="w-full accent-emerald-600"
      />
      {hint && <p className="mt-0.5 text-xs text-slate-500">{hint}</p>}
    </div>
  )
}
