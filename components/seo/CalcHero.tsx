import Image from 'next/image'
import type { ReactNode } from 'react'

// Two-column hero with the calculator as the eye-catcher: text + fact tiles left, calculator card right.
// Shared by /iab-aufloesen and /iab-rechner.

export type HeroFact = { value: string; label: string; source?: string }

export function CalcHero({
  breadcrumb,
  kicker,
  title,
  intro,
  facts,
  children,
  tone = 'dark',
  bgImage,
}: {
  breadcrumb: ReactNode
  kicker: string
  title: ReactNode
  intro: ReactNode
  facts: HeroFact[]
  /** The calculator card */
  children: ReactNode
  /** light: friendly green-tinted background; the header then stays solid (no .hero-under-header) */
  tone?: 'dark' | 'light'
  /** Optional background photo (dark tone only), laid under a navy overlay */
  bgImage?: { src: string; alt?: string; position?: string }
}) {
  const light = tone === 'light'
  return (
    <section
      className={
        light
          ? 'border-b border-slate-200 bg-linear-to-br from-emerald-50 via-white to-slate-100'
          : 'hero-under-header relative overflow-hidden bg-linear-to-br from-hero to-hero-2'
      }
    >
      {!light && bgImage && (
        <div aria-hidden className="absolute inset-0">
          <Image
            src={bgImage.src}
            alt={bgImage.alt ?? ''}
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: bgImage.position ?? 'center' }}
          />
          {/* Mobile: even navy veil. lg+: solid behind the text, opening up towards the calculator */}
          <div className="absolute inset-0 bg-hero/85 lg:bg-transparent lg:bg-linear-to-r lg:from-hero lg:via-hero/80 lg:to-hero/40" />
        </div>
      )}
      <div className="relative mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:items-center">
        <div className="min-w-0">
          <nav className={`text-xs ${light ? 'text-slate-500' : 'text-slate-400'}`}>{breadcrumb}</nav>
          <p className={`mt-5 text-xs font-semibold uppercase tracking-widest ${light ? 'text-emerald-700' : 'text-emerald-400'}`}>{kicker}</p>
          <h1 className={`mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl ${light ? 'text-slate-900' : 'text-white'}`}>{title}</h1>
          <div className="mt-4">{intro}</div>
          <ul className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
            {facts.map((f) => (
              <li key={f.label} className={`rounded-xl p-3 sm:p-4 ${light ? 'bg-white shadow-sm ring-1 ring-slate-200' : 'bg-white/5 ring-1 ring-white/10'}`}>
                <p className={`text-xl font-extrabold sm:text-2xl ${light ? 'text-slate-900' : 'text-white'}`}>{f.value}</p>
                <p className={`mt-1 text-xs leading-snug ${light ? 'text-slate-600' : 'text-slate-300'}`}>{f.label}</p>
                {f.source && <p className={`mt-1.5 text-[10px] ${light ? 'text-slate-400' : 'text-slate-500'}`}>{f.source}</p>}
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}
