import Image from 'next/image'
import { AUTHOR, AUTHOR_INITIALS } from '@/lib/author'

function Avatar({ size }: { size: number }) {
  if (AUTHOR.image) {
    return <Image src={AUTHOR.image} alt={AUTHOR.name} width={size} height={size} className="shrink-0 rounded-full object-cover" />
  }
  return (
    <span
      aria-hidden
      style={{ width: size, height: size }}
      className="flex shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-800"
    >
      {AUTHOR_INITIALS}
    </span>
  )
}

/** Short byline under the headline */
export function AuthorByline({ children }: { children?: React.ReactNode }) {
  return (
    <p className="mt-3 flex items-center gap-2 text-xs text-slate-500">
      <Avatar size={24} />
      <span>
        Von <span className="font-semibold text-slate-700">{AUTHOR.name}</span>
        {children}
      </span>
    </p>
  )
}

/** Author box at the end of an article */
export function AuthorBox({ updated }: { updated: string }) {
  return (
    <aside aria-label="Über den Autor" className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-base leading-relaxed">
      <Avatar size={64} />
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Über den Autor</p>
        <p className="mt-1 font-bold text-slate-900">{AUTHOR.name}</p>
        <p className="text-sm text-slate-500">{AUTHOR.role}</p>
        <p className="mt-2 text-sm text-slate-600">{AUTHOR.bio}</p>
        <p className="mt-2 text-xs text-slate-400">Zuletzt aktualisiert: {updated}</p>
      </div>
    </aside>
  )
}
