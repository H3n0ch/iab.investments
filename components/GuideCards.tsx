import Image from 'next/image'
import Link from 'next/link'
import type { GuideLink } from '@/lib/wissen'

export function GuideCards({ guides, columns = 3 }: { guides: GuideLink[]; columns?: 2 | 3 }) {
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 ${columns === 3 ? 'lg:grid-cols-3' : ''}`}>
      {guides.map((g) => (
        <li key={g.slug}>
          <Link
            href={g.href}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-emerald-500 hover:shadow-md"
          >
            {/* Cover: photo (decorative, the title says it all) or a brand gradient as fallback */}
            <div className="relative aspect-16/9 overflow-hidden bg-linear-to-br from-emerald-100 to-slate-200">
              {g.image && (
                <Image
                  src={g.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              )}
              <span className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-xl shadow-md" aria-hidden>
                {g.icon}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <span className="font-semibold text-slate-900 group-hover:text-emerald-800">{g.title}</span>
              <span className="mt-1 text-sm leading-relaxed text-slate-500">{g.teaser}</span>
              <span className="mt-auto pt-3 text-sm font-semibold text-emerald-700">Weiterlesen →</span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}
