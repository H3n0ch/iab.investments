'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { type ChangeEvent, useEffect, useRef, useState, useTransition } from 'react'
import { getInquirySummary, submitInquiry } from '@/lib/actions/leads'
import { CATEGORIES, formatEuro } from '@/lib/categories'
import { CALL_LABEL, CONSENT_CALL_TEXT, SHARE_LABEL } from '@/lib/consent'
import { BUDGETS, CALLBACK_TIMES, formatDeadline, iabYears, investTimings, LEGAL_FORMS } from '@/lib/iab'
import { track } from '@/lib/track'

// Inquiry „Unterlagen & Kalkulation anfordern“ as a quiz: one question per screen (Investitionsgut → IAB & Frist →
// Budget → Zeitpunkt → Kontakt & Einwilligungen). Single-choice tiles move on by themselves.
// Nothing is saved before the visitor clicks „Kostenlos anfordern“ – then submitInquiry stores everything at once.

type Source = 'check' | 'tile' | 'landing' | 'offer' | 'frist' | 'angebot' | 'ratgeber' | 'rechner'

export type LeadFormProps = {
  preselected: string[]
  /** Restrict selectable categories; defaults to all */
  options?: string[]
  source: Source
  /** Exact IAB amount in euros, known from a calculator – pre-fills the amount */
  iabAmount?: number
  /** Formation year, known from the deadline check */
  year?: number
  /** Offer mode: category fixed, consent names exactly this offer */
  offer?: { id: string; title: string; categorySlug: string; categoryName: string }
  submitLabel?: string
  /** Referral code of a tax advisor partner – stored as utm_source 'partner:<code>' */
  partner?: string
  /** Prefill for signed-in users */
  defaults?: { name?: string | null; email?: string | null; phone?: string | null; company?: string | null }
}

type Summary = { count: number; minEntry: number | null; fast: number }

const ATTR_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'gclid'] as const
const ATTR_STORE = 'iab_attr'

// Mobile first: 48px fields, 16px text (smaller text makes iOS zoom in), big tap tiles
const input =
  'min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-base text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20'
/** Filled in correctly: green border, room for the check mark */
const inputOk = (ok: boolean) => (ok ? `${input} border-emerald-500 pr-10` : input)
const label = 'mb-1.5 block text-sm font-medium text-slate-700'
const tile = (on: boolean) =>
  `relative flex min-h-14 w-full items-center gap-3 rounded-xl border-2 px-4 py-3 text-left text-[15px] transition-all duration-150 active:scale-[0.97] ${
    on ? 'border-emerald-600 bg-emerald-50 font-semibold text-emerald-900 shadow-sm' : 'border-slate-200 bg-white text-slate-800 hover:border-slate-400'
  }`
const pill = (on: boolean) =>
  `min-h-12 rounded-xl border-2 px-2 py-2 text-center text-[15px] font-medium transition-all duration-150 active:scale-[0.95] ${
    on ? 'border-emerald-600 bg-emerald-50 font-semibold text-emerald-900' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
  }`
const primary =
  'flex min-h-13 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 text-base font-bold text-white shadow-sm transition-all hover:bg-emerald-500 active:scale-[0.98] disabled:opacity-50'
const euroIn = (v: string) => Number(v.replace(/[^\d]/g, '')) || 0
const QUICK_IAB = [10000, 25000, 50000, 100000]

const VALID: Record<string, (v: string) => boolean> = {
  name: (v) => v.trim().length >= 2,
  phone: (v) => v.replace(/[^0-9]/g, '').length >= 6 && /^[0+]/.test(v.trim()),
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
}

type Step = 'kategorie' | 'iab' | 'budget' | 'zeitpunkt' | 'kontakt'
const STEP_HEAD: Record<Step, { emoji: string; q: string; hint: string }> = {
  kategorie: { emoji: '🎯', q: 'Wofür interessieren Sie sich?', hint: 'Mehrfachauswahl möglich' },
  iab: { emoji: '💶', q: 'Wie hoch ist Ihr IAB?', hint: 'Betrag und Jahr der Bildung, damit wir Ihre Frist kennen' },
  budget: { emoji: '📊', q: 'Welches Budget planen Sie?', hint: 'Netto, inklusive Eigenkapital' },
  zeitpunkt: { emoji: '🗓️', q: 'Wann möchten Sie investieren?', hint: 'Eine grobe Richtung reicht' },
  kontakt: { emoji: '📬', q: 'Wohin dürfen wir die Unterlagen senden?', hint: 'Kostenlos und unverbindlich' },
}

function Check({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={`h-4 w-4 shrink-0 text-emerald-600 ${className}`} aria-hidden>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}

/** Round check badge at the end of a tile */
const TileCheck = ({ on }: { on: boolean }) => (
  <span
    className={`ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
      on ? 'animate-pop border-emerald-600 bg-emerald-600' : 'border-slate-300 bg-white'
    }`}
  >
    {on && <Check className="h-3.5 w-3.5 text-white" />}
  </span>
)

/** Check mark inside a correctly filled text field */
const FieldCheck = ({ show }: { show: boolean }) =>
  show ? (
    <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2">
      <Check className="h-5 w-5 animate-pop" />
    </span>
  ) : null

/** Budget bucket that backs the full IAB (IAB ≤ 50 % of the cost → 2 × IAB) */
function recommendedBudget(iab: number): string | null {
  if (iab <= 0) return null
  const need = iab * 2
  return need <= 50000 ? 'lt50' : need <= 100000 ? '50-100' : need <= 200000 ? '100-200' : 'gt200'
}

/** With a known deadline the timing question is answered already */
function timingFor(year: number): string {
  return year + 3 <= new Date().getFullYear() ? 'dieses-jahr' : 'naechstes-jahr'
}

export function LeadForm({ preselected, options, source, iabAmount, year, offer, submitLabel, partner, defaults }: LeadFormProps) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()

  const askCategory = !offer && preselected.length === 0
  const [step, setStep] = useState<Step>(askCategory ? 'kategorie' : 'iab')
  const [done, setDone] = useState<null | { shared: boolean }>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [error, setError] = useState('')
  const [summary, setSummary] = useState<Summary | null>(null)

  // Answers – kept in state, so „Zurück“ loses nothing
  const [selected, setSelected] = useState<string[]>(offer ? [offer.categorySlug] : preselected)
  const [iabText, setIabText] = useState(iabAmount ? iabAmount.toLocaleString('de-DE') : '')
  const [noIab, setNoIab] = useState(iabAmount === 0)
  const [yearChoice, setYearChoice] = useState<number | null>(year ?? null)
  const [budget, setBudget] = useState('')
  const [timing, setTiming] = useState('')
  const [callback, setCallback] = useState('')
  const [phoneHint, setPhoneHint] = useState('')
  // Contact fields filled in correctly (green + check mark while typing)
  const [ok, setOk] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(Object.entries(VALID).map(([k, f]) => [k, f(String(defaults?.[k as keyof typeof defaults] ?? ''))])),
  )
  const checkField = (e: ChangeEvent<HTMLInputElement>) => {
    const v = VALID[e.target.name]?.(e.target.value) ?? false
    if (v !== ok[e.target.name]) setOk({ ...ok, [e.target.name]: v })
  }

  const iabEur = noIab ? 0 : euroIn(iabText)
  // Until the user picks one, the bucket that backs the full IAB counts as chosen (shown with „passt“)
  const budgetValue = budget || recommendedBudget(iabEur) || ''
  const deadlineKnown = !noIab && yearChoice != null
  // With a known deadline the timing question answers itself
  const steps: Step[] = [
    ...(askCategory ? (['kategorie'] as const) : []),
    'iab',
    'budget',
    ...(deadlineKnown && iabEur > 0 ? [] : (['zeitpunkt'] as const)),
    'kontakt',
  ]
  const stepNo = Math.max(0, steps.indexOf(step))

  // Summary with own data for the contact step
  useEffect(() => {
    if (step !== 'kontakt') return
    let alive = true
    getInquirySummary(selected).then((s) => alive && setSummary(s)).catch(() => {})
    return () => {
      alive = false
    }
  }, [step, selected])

  // Attribution (campaign, Google Ads, partner) – kept for the session
  const attrRef = useRef<Record<string, string>>({})
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    let stored: Record<string, string> = {}
    try {
      stored = JSON.parse(sessionStorage.getItem(ATTR_STORE) ?? '{}')
    } catch {}
    const fromUrl = Object.fromEntries(ATTR_KEYS.map((k) => [k, params.get(k) ?? '']).filter(([, v]) => v))
    try {
      if (Object.keys(fromUrl).length) sessionStorage.setItem(ATTR_STORE, JSON.stringify(fromUrl))
    } catch {}
    attrRef.current = { ...(Object.keys(fromUrl).length ? fromUrl : stored), ...(partner ? { utm_source: `partner:${partner}` } : {}) }
  }, [partner])
  const renderedAt = useRef(0)
  useEffect(() => {
    renderedAt.current = Date.now()
  }, [])

  // On a phone the next question can start above the fold – bring the top of the form back into view
  const boxRef = useRef<HTMLDivElement>(null)
  const moved = useRef(false)
  useEffect(() => {
    if (!moved.current) return
    const el = boxRef.current
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [step, done])

  // Pending auto-advance from a single-choice tile
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current)
  }, [])

  const clearErrors = () => {
    if (Object.keys(errors).length || error) {
      setErrors({})
      setError('')
    }
  }

  const goTo = (s: Step | undefined) => {
    if (!s) return
    if (timer.current) clearTimeout(timer.current)
    moved.current = true
    setErrors({})
    setError('')
    setStep(s)
    track('Wizard Schritt', { schritt: steps.indexOf(s) + 1, name: s, source })
  }

  // ── Checks per step – nothing is sent before the last one ──
  const next = () => {
    const e: Record<string, string> = {}
    if (step === 'kategorie' && selected.length === 0) e.categories = 'Bitte wählen Sie mindestens ein Investitionsgut.'
    if (step === 'iab' && !noIab) {
      if (iabEur > 0 && !yearChoice) e.iab = 'Bitte wählen Sie noch das Jahr, für das der IAB gebildet wurde.'
      if (iabEur === 0) e.iab = 'Bitte geben Sie den Betrag ein – oder wählen Sie „Noch kein IAB gebildet“.'
    }
    if (step === 'budget' && !budgetValue) e.budget = 'Bitte wählen Sie Ihr Budget.'
    setErrors(e)
    setError('')
    if (Object.keys(e).length) return
    goTo(steps[stepNo + 1])
  }
  /** Single-choice tiles move on by themselves – the short pause lets the check mark show */
  const autoNext = () => {
    if (timer.current) clearTimeout(timer.current)
    const to = steps[stepNo + 1]
    timer.current = setTimeout(() => goTo(to), 280)
  }

  // ── Last step: the one and only save ─────────────────────
  const submit = (form: HTMLFormElement) => {
    const fd = new FormData(form)
    fd.set('source', source)
    fd.set('_t', String(renderedAt.current))
    fd.set('landing_path', window.location.pathname)
    for (const [k, v] of Object.entries(attrRef.current)) fd.set(k, v)
    for (const slug of selected) fd.append('categories', slug)
    if (offer) fd.set('offer_id', offer.id)
    fd.set('iab_amount_eur', noIab ? '0' : String(iabEur))
    if (deadlineKnown && iabEur > 0) fd.set('iab_year', String(yearChoice))
    fd.set('budget', budgetValue)
    const t = deadlineKnown && iabEur > 0 ? timingFor(yearChoice!) : timing
    if (t) fd.set('invest_timing', t)
    if (callback) fd.set('callback_time', callback)
    startTransition(async () => {
      const r = await submitInquiry(fd)
      if (!r.ok) {
        setErrors(r.fieldErrors ?? {})
        setError(r.error ?? '')
        if (r.fieldErrors?.categories && askCategory) setStep('kategorie')
        else if (r.fieldErrors?.budget) setStep('budget')
        return
      }
      track('Lead', { source, kategorie: selected.join(','), weitergabe: r.shared ? 'ja' : 'nein' })
      moved.current = true
      setDone({ shared: Boolean(r.shared) })
      // With consent the inquiry unlocks all offer details (cookie) – refresh so listings show them
      router.refresh()
    })
  }

  // ── Done ─────────────────────────────────────────────────
  if (done) {
    const after: [string, string, string][] = done.shared
      ? [
          ['✉️', 'E-Mail bestätigen', 'Wir haben Ihnen einen Link geschickt. Erst danach geben wir etwas weiter.'],
          ['📞', 'Kurzer Rückruf', 'Meist am nächsten Werktag, zu Budget und Frist.'],
          ['📄', 'Unterlagen & Kalkulation', 'Passende Projekte mit allen Zahlen. Die Projektdetails sind schon jetzt freigeschaltet.'],
        ]
      : [
          ['📞', 'Kurzer Rückruf', 'Meist am nächsten Werktag. Wir besprechen Budget, Frist und passende Projekte.'],
          ['🔒', 'Keine Weitergabe', 'Ihre Angaben bleiben bei uns. Unterlagen von Anbietern gibt es erst, wenn Sie zustimmen.'],
        ]
    return (
      <div ref={boxRef} className="scroll-mt-24 text-center">
        <div className="relative mx-auto flex h-16 w-16 items-center justify-center">
          <span className="animate-ping-once absolute inset-0 rounded-full bg-emerald-400/50" />
          <span className="animate-pop relative flex h-16 w-16 items-center justify-center rounded-full bg-emerald-600 shadow-lg shadow-emerald-600/30">
            <Check className="h-8 w-8 text-white" />
          </span>
        </div>
        <p className="animate-fade-up mt-4 text-xl font-bold text-slate-900">Geschafft! Ihre Anfrage ist da.</p>
        <p className="animate-fade-up mt-1 text-sm text-slate-500">So geht es weiter:</p>
        <ol className="mt-4 space-y-2.5 text-left">
          {after.map(([icon, t, d], i) => (
            <li key={t} className="animate-fade-up flex gap-3 rounded-xl bg-slate-50 p-3" style={{ animationDelay: `${150 + i * 120}ms` }}>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-lg shadow-sm">{icon}</span>
              <span>
                <span className="block text-sm font-semibold text-slate-900">
                  {i + 1}. {t}
                </span>
                <span className="block text-sm text-slate-500">{d}</span>
              </span>
            </li>
          ))}
        </ol>
        <Link href="/angebote" className="mt-4 inline-flex min-h-12 items-center text-base font-semibold text-emerald-700 underline underline-offset-2">
          Aktuelle Projekte ansehen →
        </Link>
      </div>
    )
  }

  const pool = options ? CATEGORIES.filter((c) => options.includes(c.slug)) : CATEGORIES
  const live = pool.filter((c) => !c.comingSoon)
  const later = pool.filter((c) => c.comingSoon)
  const err = (k: string) =>
    errors[k] && (
      <p role="alert" className="animate-fade-up mt-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
        {errors[k]}
      </p>
    )
  const recommended = recommendedBudget(iabEur)
  const head = STEP_HEAD[step]
  const left = steps.length - stepNo - 1
  const catName = (slug: string) => CATEGORIES.find((c) => c.slug === slug)

  const toggle = (slug: string) => {
    clearErrors()
    setSelected((s) => (s.includes(slug) ? s.filter((x) => x !== slug) : [...s, slug]))
  }
  const catTile = (c: (typeof CATEGORIES)[number]) => {
    const on = selected.includes(c.slug)
    return (
      <button key={c.slug} type="button" aria-pressed={on} onClick={() => toggle(c.slug)} className={tile(on)}>
        <span className={`text-2xl transition-transform duration-200 ${on ? 'scale-125' : ''}`} aria-hidden>
          {c.icon}
        </span>
        <span className="min-w-0 leading-tight">{c.name}</span>
        <TileCheck on={on} />
      </button>
    )
  }

  // Answers so far – tappable chips that jump back to the question
  const answered: [Step, string][] = []
  if (askCategory && selected.length && stepNo > steps.indexOf('kategorie'))
    answered.push([
      'kategorie',
      selected.length === 1 ? `${catName(selected[0])?.icon ?? ''} ${catName(selected[0])?.name ?? ''}` : `${selected.map((s) => catName(s)?.icon ?? '').join('')} ${selected.length} Investitionsgüter`,
    ])
  if (stepNo > steps.indexOf('iab')) answered.push(['iab', noIab ? 'Noch kein IAB' : `IAB ${formatEuro(iabEur)}${yearChoice ? ` · ${yearChoice}` : ''}`])
  if (stepNo > steps.indexOf('budget') && budgetValue) answered.push(['budget', BUDGETS.find((b) => b.value === budgetValue)?.label ?? ''])
  if (steps.includes('zeitpunkt') && stepNo > steps.indexOf('zeitpunkt') && timing)
    answered.push(['zeitpunkt', investTimings().find((t) => t.value === timing)?.label ?? ''])

  return (
    <div ref={boxRef} className="scroll-mt-24">
      {/* Progress: one segment per question */}
      <div className="mb-4">
        <div className="flex min-h-11 items-center justify-between gap-2 text-sm">
          {stepNo > 0 ? (
            <button type="button" onClick={() => goTo(steps[stepNo - 1])} className="-ml-2 flex min-h-11 items-center rounded-lg px-2 font-medium text-slate-500 hover:text-slate-900">
              ← Zurück
            </button>
          ) : (
            <span className="font-medium text-slate-500">⚡ Dauert unter 1 Minute</span>
          )}
          <span className="text-xs font-semibold text-slate-500">
            {left === 0 ? 'Letzter Schritt 🎉' : left === 1 ? 'Noch 1 Frage' : `Noch ${left} Fragen`}
          </span>
        </div>
        <div className="mt-1 flex gap-1.5" aria-hidden>
          {steps.map((s, i) => (
            <span key={s} className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
              <span className={`block h-full rounded-full bg-emerald-500 transition-all duration-500 ${i <= stepNo ? 'w-full' : 'w-0'}`} />
            </span>
          ))}
        </div>
        {answered.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {answered.map(([s, text]) => (
              <button
                key={s}
                type="button"
                onClick={() => goTo(s)}
                title="Ändern"
                className="animate-pop-soft flex min-h-8 items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800 ring-1 ring-emerald-200 hover:bg-emerald-100"
              >
                <Check className="h-3 w-3" /> {text}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Question */}
      <div key={`q-${step}`} className="animate-slide-in mb-4 flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-2xl" aria-hidden>
          {head.emoji}
        </span>
        <div>
          <p className="text-lg font-bold leading-snug text-slate-900">{head.q}</p>
          <p className="mt-0.5 text-sm text-slate-500">
            {step === 'kontakt' && summary && summary.count > 0 ? (
              <>
                <strong className="text-emerald-700">
                  {summary.count} passende {summary.count === 1 ? 'Projekt' : 'Projekte'}
                </strong>
                {summary.minEntry ? `, Einstieg ab ${formatEuro(summary.minEntry)}` : ''}
                {summary.fast ? `, ${summary.fast} kurzfristig lieferbar` : ''}
              </>
            ) : (
              head.hint
            )}
          </p>
        </div>
      </div>

      {step !== 'kontakt' && (
        <form
          key={step}
          noValidate
          onSubmit={(e) => {
            e.preventDefault()
            next()
          }}
          className="animate-slide-in"
        >
          {step === 'kategorie' && (
            <div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">{live.map(catTile)}</div>
              {later.length > 0 && (
                <details className="mt-2 text-sm" open={later.some((c) => selected.includes(c.slug))}>
                  <summary className="flex min-h-11 cursor-pointer items-center text-slate-500">Weitere (bald verfügbar, vormerken)</summary>
                  <div className="mt-1 grid grid-cols-1 gap-2 sm:grid-cols-2">{later.map(catTile)}</div>
                </details>
              )}
              {err('categories')}
              <button type="submit" className={`${primary} mt-4`}>
                Weiter{selected.length > 0 ? ` mit ${selected.length}` : ''} →
              </button>
            </div>
          )}

          {step === 'iab' && (
            <div className="space-y-4">
              <div>
                <span className={label}>IAB-Betrag</span>
                <div className="relative">
                  <input
                    inputMode="numeric"
                    enterKeyHint="next"
                    value={iabText}
                    aria-label="IAB-Betrag"
                    onChange={(e) => {
                      clearErrors()
                      setNoIab(false)
                      setIabText(e.target.value ? euroIn(e.target.value).toLocaleString('de-DE') : '')
                    }}
                    placeholder="z. B. 50.000"
                    className={`${inputOk(iabEur > 0)} pr-14 text-lg font-semibold`}
                  />
                  <span className="pointer-events-none absolute right-3.5 top-1/2 flex -translate-y-1/2 items-center gap-1.5 text-base text-slate-400">
                    €{iabEur > 0 && <Check className="h-5 w-5" />}
                  </span>
                </div>
                <div className="mt-2 grid grid-cols-4 gap-1.5">
                  {QUICK_IAB.map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => {
                        clearErrors()
                        setNoIab(false)
                        setIabText(v.toLocaleString('de-DE'))
                      }}
                      className={`${pill(!noIab && iabEur === v)} min-h-11 text-sm`}
                    >
                      {v.toLocaleString('de-DE')}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className={label}>Gebildet für das Jahr</span>
                <div className="grid grid-cols-4 gap-1.5">
                  {iabYears().map((y) => (
                    <button
                      key={y}
                      type="button"
                      aria-pressed={!noIab && yearChoice === y}
                      onClick={() => {
                        clearErrors()
                        setNoIab(false)
                        setYearChoice(yearChoice === y ? null : y)
                      }}
                      className={pill(!noIab && yearChoice === y)}
                    >
                      {y}
                    </button>
                  ))}
                </div>
              </div>

              {iabEur > 0 && yearChoice && !noIab && (
                <div key={`${iabEur}-${yearChoice}`} className="animate-pop-soft flex items-center gap-3 rounded-xl bg-linear-to-r from-emerald-600 to-emerald-500 px-4 py-3 text-white shadow-sm">
                  <span className="text-2xl" aria-hidden>
                    ⏳
                  </span>
                  <p className="text-sm leading-snug">
                    Ihre Frist: <strong>{formatDeadline(yearChoice)}</strong>
                    <br />
                    Investieren Sie mindestens <strong>{formatEuro(iabEur * 2)}</strong> netto
                  </p>
                </div>
              )}
              {err('iab')}

              <button type="submit" className={primary}>
                Weiter →
              </button>
              <button
                type="button"
                onClick={() => {
                  setNoIab(true)
                  setYearChoice(null)
                  setIabText('')
                  goTo('budget')
                }}
                className="flex min-h-12 w-full items-center justify-center rounded-xl border-2 border-dashed border-slate-300 text-[15px] font-medium text-slate-600 hover:border-slate-400"
              >
                Noch kein IAB gebildet
              </button>
            </div>
          )}

          {step === 'budget' && (
            <div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {BUDGETS.map((b) => {
                  const on = budgetValue === b.value
                  return (
                    <button
                      key={b.value}
                      type="button"
                      aria-pressed={on}
                      onClick={() => {
                        clearErrors()
                        setBudget(b.value)
                        autoNext()
                      }}
                      className={tile(on)}
                    >
                      <span>{b.label}</span>
                      {recommended === b.value && (
                        <span className="shrink-0 rounded-full bg-emerald-600 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">passt</span>
                      )}
                      <TileCheck on={on} />
                    </button>
                  )
                })}
              </div>
              {err('budget')}
              {budgetValue && (
                <button type="submit" className={`${primary} mt-4`}>
                  Weiter →
                </button>
              )}
            </div>
          )}

          {step === 'zeitpunkt' && (
            <div>
              <div className="grid grid-cols-2 gap-2">
                {investTimings().map((t) => {
                  const on = timing === t.value
                  return (
                    <button
                      key={t.value}
                      type="button"
                      aria-pressed={on}
                      onClick={() => {
                        setTiming(t.value)
                        autoNext()
                      }}
                      className={`${tile(on)} justify-center text-center`}
                    >
                      {t.label}
                    </button>
                  )
                })}
              </div>
              <button type="submit" className="mt-3 flex min-h-11 w-full items-center justify-center text-sm font-medium text-slate-500 hover:text-slate-900">
                {timing ? 'Weiter →' : 'Überspringen'}
              </button>
            </div>
          )}
        </form>
      )}

      {/* ── Kontakt & Einwilligungen – saved only on submit ── */}
      {step === 'kontakt' && (
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault()
            submit(e.currentTarget)
          }}
          className="animate-slide-in"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block">
              <span className={label}>Vor- und Nachname</span>
              <span className="relative block">
                <input name="name" defaultValue={defaults?.name ?? undefined} autoComplete="name" enterKeyHint="next" onChange={checkField} className={inputOk(ok.name)} />
                <FieldCheck show={ok.name} />
              </span>
              {err('name')}
            </label>
            <label className="block">
              <span className={label}>Telefon</span>
              <span className="relative block">
                <input
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  enterKeyHint="next"
                  defaultValue={defaults?.phone ?? undefined}
                  autoComplete="tel"
                  placeholder="0171 1234567"
                  onBlur={(e) => {
                    const digits = e.target.value.replace(/[^0-9]/g, '')
                    setPhoneHint(e.target.value && (digits.length < 6 || !/^[0+]/.test(e.target.value.trim())) ? 'Bitte Nummer prüfen.' : '')
                  }}
                  onChange={checkField}
                  className={inputOk(ok.phone)}
                />
                <FieldCheck show={ok.phone} />
              </span>
              {errors.phone ? err('phone') : phoneHint && <p className="mt-1 text-sm text-amber-700">{phoneHint}</p>}
            </label>
            <label className="block sm:col-span-2">
              <span className={label}>E-Mail</span>
              <span className="relative block">
                <input
                  name="email"
                  type="email"
                  inputMode="email"
                  enterKeyHint="done"
                  defaultValue={defaults?.email ?? undefined}
                  autoComplete="email"
                  onChange={checkField}
                  className={inputOk(ok.email)}
                />
                <FieldCheck show={ok.email} />
              </span>
              {err('email')}
            </label>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          </div>

          <div className="mt-4">
            <span className={label}>Rückruf am besten (optional)</span>
            <div className="grid grid-cols-3 gap-1.5">
              {CALLBACK_TIMES.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  aria-pressed={callback === c.value}
                  onClick={() => setCallback(callback === c.value ? '' : c.value)}
                  className={`${pill(callback === c.value)} text-sm`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
          <details className="mt-2 text-sm">
            <summary className="flex min-h-11 cursor-pointer items-center text-slate-500">+ Firma angeben (optional)</summary>
            <div className="mt-1 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <input name="company" defaultValue={defaults?.company ?? undefined} placeholder="Firma" autoComplete="organization" className={input} />
              <select name="legal_form" defaultValue="" className={input} aria-label="Rechtsform">
                <option value="">Rechtsform</option>
                {LEGAL_FORMS.map((f) => (
                  <option key={f.value} value={f.value}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>
          </details>

          {/* Consents – none pre-ticked; passing on is recommended, not required. The whole row is the tap target. */}
          <div className="mt-3 space-y-1 border-t border-slate-100 pt-3 text-sm text-slate-700">
            <label className="flex cursor-pointer items-start gap-3 rounded-lg p-2 hover:bg-slate-50">
              <input type="checkbox" name="consent_share" className="mt-0.5 h-5 w-5 shrink-0 accent-emerald-600" />
              <span>
                {SHARE_LABEL} <span className="font-medium text-emerald-700">(empfohlen)</span>
              </span>
            </label>
            <label className="flex cursor-pointer items-start gap-3 rounded-lg p-2 hover:bg-slate-50">
              <input type="checkbox" name="consent_call" onChange={clearErrors} className="mt-0.5 h-5 w-5 shrink-0 accent-emerald-600" />
              <span>
                {CALL_LABEL} *{' '}
                <details className="inline">
                  <summary className="inline cursor-pointer text-slate-500 underline">Details</summary>
                  <span className="mt-1 block text-xs text-slate-500">{CONSENT_CALL_TEXT}</span>
                </details>
              </span>
            </label>
            {err('consent_call')}
            <label className="flex cursor-pointer items-start gap-3 rounded-lg p-2 hover:bg-slate-50">
              <input type="checkbox" name="consent_privacy" onChange={clearErrors} className="mt-0.5 h-5 w-5 shrink-0 accent-emerald-600" />
              <span>
                Ich akzeptiere die{' '}
                <Link href="/datenschutz" target="_blank" className="underline">
                  Datenschutzerklärung
                </Link>
                . *
              </span>
            </label>
            {err('consent_privacy')}
          </div>

          {error && <p className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          <button type="submit" disabled={pending} className={`${primary} mt-4`}>
            {pending ? 'Einen Moment…' : submitLabel && !/unterlagen & kalkulation anfordern/i.test(submitLabel) ? submitLabel : 'Kostenlos anfordern'}
          </button>
          <p className="mt-2 text-center text-xs text-slate-500">🔒 Kostenlos · kein Passwort · Weitergabe nur mit Ihrer Zustimmung</p>
        </form>
      )}
    </div>
  )
}
