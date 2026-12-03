// Cost of letting an IAB lapse (/iab-aufloesen). A calculation aid, not tax advice.
// Reversal happens in the formation year; interest under § 233a AO runs from 15 months after that year ends
// (longer for 2020–2024, Art. 97 § 36 Abs. 3 Nr. 7 EGAO)
// (§ 7g Abs. 3 Satz 4 EStG excludes § 233a Abs. 2a AO, so the interest runs from the formation year).
import { totalTax, type TaxYear } from './tax'

/** 0,15 % per full month (§ 238 Abs. 1a AO, since 2019) */
export const INTEREST_PER_MONTH = 0.0015
/** Assumption: the amended assessment arrives about this many months after the deadline */
export const ASSESSMENT_DELAY_MONTHS = 6

/** Months after the end of the formation year until interest runs: 15, extended for 2020–2024 (Art. 97 § 36 Abs. 3 Nr. 7 EGAO) */
const INTEREST_FREE_MONTHS: Record<number, number> = { 2020: 21, 2021: 21, 2022: 20, 2023: 18, 2024: 17 }

export function interestFreeMonths(formationYear: number): number {
  return INTEREST_FREE_MONTHS[formationYear] ?? 15
}

export function interestStart(formationYear: number): Date {
  return new Date(formationYear + 1, interestFreeMonths(formationYear), 1)
}

/** e.g. „1. Juli 2025“ */
export function formatInterestStart(formationYear: number): string {
  return interestStart(formationYear).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' })
}

/** Assumed end of the interest period: deadline (31.12. of year + 3) plus the assessment delay */
export function assumedAssessment(formationYear: number): Date {
  return new Date(formationYear + 4, ASSESSMENT_DELAY_MONTHS - 1, 30)
}

/** Full months between two dates (§ 238 AO counts only full months) */
export function fullMonths(from: Date, to: Date): number {
  if (to < from) return 0
  // `to` is inclusive: a month starting on the 1st is complete on the last day of that month
  const end = new Date(to.getFullYear(), to.getMonth(), to.getDate() + 1)
  let m = (end.getFullYear() - from.getFullYear()) * 12 + (end.getMonth() - from.getMonth())
  if (end.getDate() < from.getDate()) m -= 1
  return Math.max(0, m)
}

export type LapseResult = {
  /** Tax due again: income tax + soli + church tax */
  backTax: number
  /** Only income tax bears interest (no interest on soli / church tax) */
  incomeTaxPart: number
  months: number
  interest: number
  total: number
  start: Date
  end: Date
}

export function lapseCost(o: { iab: number; zvE: number; year: TaxYear; joint: boolean; church: 0 | 8 | 9; end?: Date }): LapseResult {
  const t = { year: o.year, joint: o.joint, church: o.church }
  const without = totalTax(o.zvE, t)
  const withIab = totalTax(Math.max(0, o.zvE - o.iab), t)
  const backTax = Math.round((without.total - withIab.total) * 100) / 100
  const incomeTaxPart = without.est - withIab.est
  return withInterest(backTax, incomeTaxPart, o.year, o.end)
}

/** Tax rates offered by the quick mode of the calculators (marginal rate in the formation year) */
export const QUICK_RATES = [0.3, 0.42, 0.45] as const
export type QuickRate = (typeof QUICK_RATES)[number]

/**
 * Quick mode: back tax = IAB × marginal rate, without soli and church tax (conservative – the real figure is
 * usually a little higher). Interest as in lapseCost.
 */
export function lapseCostFlat(o: { iab: number; rate: number; year: number; end?: Date }): LapseResult {
  const backTax = Math.round(o.iab * o.rate)
  return withInterest(backTax, backTax, o.year, o.end)
}

function withInterest(backTax: number, incomeTaxPart: number, year: number, endOverride?: Date): LapseResult {
  const start = interestStart(year)
  const end = endOverride ?? assumedAssessment(year)
  const months = fullMonths(start, end)
  // Interest base rounded down to full 50 €, interest rounded down to full euros (§ 238 Abs. 2 AO, § 239 AO)
  const base = Math.floor(incomeTaxPart / 50) * 50
  const interest = Math.floor(base * INTEREST_PER_MONTH * months)
  return { backTax, incomeTaxPart, months, interest, total: Math.round((backTax + interest) * 100) / 100, start, end }
}
