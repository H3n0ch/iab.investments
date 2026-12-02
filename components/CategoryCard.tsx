import Image from 'next/image'
import Link from 'next/link'
import { formatEuro, type Category } from '@/lib/categories'
import type { CategoryEntry } from '@/lib/offer-ref'

/**
 * `entry` (optional): numbers from the real projects. With it, „ab …“ is the lowest entry ticket of the live projects,
 * and a category without live projects shows „Bald verfügbar“ – clicking „Projekte ansehen“ must never lead nowhere.
 */
export function CategoryCard({ category: c, entry }: { category: Category; entry?: CategoryEntry }) {
  const soon = c.comingSoon || entry?.live === 0
  const min = entry?.minEntry ?? c.minInvestment
  const status = soon ? 'Bald verfügbar' : c.popular ? 'Gefragt' : null

  return (
    <Link
      href={`/${c.slug}`}
      className={`group relative block aspect-3/4 overflow-hidden rounded-xl bg-linear-to-br ${c.gradient} ring-1 ring-black/5 transition-shadow duration-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600`}
    >
      {c.image && (
        <Image
          src={c.image.src}
          alt={c.image.alt}
          fill
          sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          style={{ objectPosition: c.image.position }}
        />
      )}
      <span className="absolute inset-0 bg-linear-to-b from-slate-950/60 via-slate-950/10 to-slate-950/70" />
      <span className="absolute inset-0 bg-slate-950/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />

      <div className="absolute inset-0 flex flex-col p-5 text-white">
        {/* Header – always visible */}
        <p className="text-[11px] font-medium uppercase tracking-wider text-white/70">
          Bewegliches WG{status && <span className="text-white/90"> · {status}</span>}
        </p>
        <h3 className="mt-1.5 text-xl font-semibold leading-tight">{c.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-white/75">{c.short}</p>

        {/* Details – on hover / focus */}
        {/* flex-1 + min-h-0: in narrow cards the details get clipped instead of pushing the button out of the card */}
        <div className="min-h-0 flex-1 overflow-hidden">
          <dl className="mt-4 divide-y divide-white/15 border-y border-white/15 text-[13px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
            {[
              ['Einstieg', `ab ${formatEuro(min)} netto`],
              ['IAB vorab (50 %)', `bis ${formatEuro(min / 2)} absetzbar`],
              ['Ertrag', c.yieldProfile],
              ...(c.cardFacts ?? []),
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-1.5">
                <dt className="text-white/60">{k}</dt>
                <dd className="text-right font-medium text-white/95">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Footer */}
        <div className="shrink-0 pt-3">
          <p className="mb-3 text-sm text-white/85 transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-0">
            {soon ? `typisch ab ${formatEuro(min)} netto` : `ab ${formatEuro(min)} netto`}
            {!soon && entry && entry.live > 0 && <span className="text-white/60"> · {entry.live} {entry.live === 1 ? 'Projekt' : 'Projekte'}</span>}
          </p>
          <span className="block rounded-md bg-white px-3 py-2 text-center text-sm font-medium text-slate-900 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
            {soon ? 'Vormerken' : 'Projekte ansehen'}
          </span>
        </div>
      </div>

      {c.image?.credit && (
        <span className="absolute bottom-0.5 right-1.5 text-[8px] text-white/60">{c.image.credit}</span>
      )}
    </Link>
  )
}
