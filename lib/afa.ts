// Depreciation schedule for movable assets (§ 7 Abs. 1/2 EStG, § 7g Abs. 2 and 5 EStG, § 7a Abs. 9 EStG).
// Used by components/AfaRechner.tsx. Simplified: calendar year = fiscal year, no GWG/pool rules.

export type AfaMethod = 'linear' | 'degressiv'

export type AfaInput = {
  /** Net acquisition cost */
  cost: number
  /** Useful life in years (AfA-Tabelle) */
  life: number
  /** Month of acquisition, 1–12 */
  month: number
  year: number
  method: AfaMethod
  /** Reduction of the acquisition cost by a prior IAB (§ 7g Abs. 2), at most 50 % of cost */
  iabCut: number
  /** Take the full 40 % special depreciation (§ 7g Abs. 5) in the year of acquisition */
  sonder: boolean
}

export type AfaRow = { year: number; afa: number; sonder: number; rest: number }

/** Degressive AfA is allowed again for acquisitions from 1.7.2025 to 31.12.2027 (Investitionsbooster) */
export function degressivAllowed(year: number, month: number): boolean {
  const ym = year * 12 + month
  return ym >= 2025 * 12 + 7 && ym <= 2027 * 12 + 12
}

/** Rate: 3 × linear, at most 30 % */
export function degressivRate(life: number): number {
  return Math.min(3 / life, 0.3)
}

export function afaSchedule(input: AfaInput): { basis: number; rows: AfaRow[] } {
  const cut = Math.min(Math.max(0, input.iabCut), input.cost / 2)
  const basis = Math.max(0, input.cost - cut)
  const totalMonths = Math.round(input.life * 12)
  const method: AfaMethod = input.method === 'degressiv' && degressivAllowed(input.year, input.month) ? 'degressiv' : 'linear'
  const rate = degressivRate(input.life)
  const rows: AfaRow[] = []

  let rest = basis
  let used = 0 // months of useful life already depreciated
  let y = input.year
  const sonderTotal = input.sonder ? basis * 0.4 : 0

  while (rest > 0.5 && used < totalMonths && rows.length < 60) {
    const months = y === input.year ? 13 - input.month : Math.min(12, totalMonths - used)
    const sonder = y === input.year ? sonderTotal : 0
    const inPeriod = y - input.year < 5 // § 7g Abs. 5: year of acquisition + 4 years
    const remaining = totalMonths - used

    let afa: number
    if (method === 'degressiv') {
      // Degressive on the book value; switch to linear (rest / remaining life) once that is higher (§ 7 Abs. 3)
      const deg = rest * rate * (months / 12)
      const lin = (rest * months) / remaining
      afa = Math.max(deg, lin)
    } else if (input.sonder && inPeriod) {
      // During the 5-year period linear AfA stays on the original basis
      afa = (basis / input.life) * (months / 12)
    } else {
      // § 7a Abs. 9: after the period the rest is spread over the remaining life
      afa = (rest * months) / remaining
    }

    afa = Math.min(afa, Math.max(0, rest - sonder))
    if (used + months >= totalMonths) afa = Math.max(0, rest - sonder)
    rest = Math.max(0, rest - afa - sonder)
    rows.push({ year: y, afa, sonder, rest })
    used += months
    y++
  }
  return { basis, rows }
}

/** Common useful lives from the official AfA-Tabelle AV (BMF) and the BMF letter on digital assets */
export const AFA_PRESETS: { label: string; life: number }[] = [
  { label: 'Computer, Software (digitale Wirtschaftsgüter)', life: 1 },
  { label: 'Pkw, Kombi', life: 6 },
  { label: 'Motorrad, Fahrrad', life: 7 },
  { label: 'Wohnmobil, Wohnwagen', life: 8 },
  { label: 'Lkw, Sattelzugmaschine', life: 9 },
  { label: 'Anhänger', life: 11 },
  { label: 'Büromöbel', life: 13 },
  { label: 'Photovoltaikanlage', life: 20 },
]
