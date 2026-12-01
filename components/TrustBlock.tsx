import Link from 'next/link'
import { FEE_NOTE } from '@/lib/consent'
import { CATEGORIES } from '@/lib/categories'
import { allGuides } from '@/lib/wissen'

// Trust without a person: real numbers and openness about how the site is paid.
// Counts come from the data so they never drift; the 7 matches the list on /anbieter#pruefkriterien.
// Deliberately light (no box): a quiet strip, not another card.

const FACTS: { value: string; title: string; href?: string }[] = [
  { value: String(CATEGORIES.length), title: 'Investmentarten' },
  { value: String(allGuides().length), title: 'Ratgeber zum IAB', href: '/ratgeber' },
  { value: '7', title: 'Prüfkriterien', href: '/anbieter#pruefkriterien' },
]

export function TrustBlock({ className = '' }: { className?: string }) {
  return (
    <section className={`border-y border-slate-200 py-8 ${className}`}>
      <h2 className="text-center text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
        Steuern sparen mit echten Sachwerten, geprüft und verständlich erklärt.
      </h2>

      <div className="mx-auto mt-6 grid max-w-2xl grid-cols-3 divide-x divide-slate-200">
        {FACTS.map((f) => {
          const body = (
            <>
              <span className="order-2 mt-1 text-xs text-slate-500 sm:text-sm">{f.title}</span>
              <span className="order-1 text-3xl font-bold tracking-tight text-emerald-700 sm:text-4xl">{f.value}</span>
            </>
          )
          const cell = 'flex flex-col items-center px-2 text-center'
          return f.href ? (
            <Link key={f.title} href={f.href} className={`${cell} group`}>
              {body}
              <span className="order-3 mt-0.5 text-xs font-medium text-emerald-700 opacity-0 transition group-hover:opacity-100">
                ansehen →
              </span>
            </Link>
          ) : (
            <div key={f.title} className={cell}>{body}</div>
          )
        })}
      </div>

      <p className="mx-auto mt-6 max-w-2xl text-center text-xs text-slate-500 sm:text-sm">
        {FEE_NOTE}{' '}
        <Link href="/anbieter#pruefkriterien" className="font-medium text-emerald-700 underline underline-offset-2 hover:text-emerald-900">
          So prüfen wir Anbieter
        </Link>
        .
      </p>
    </section>
  )
}
