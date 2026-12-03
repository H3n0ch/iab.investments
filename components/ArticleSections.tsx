import { RichText } from '@/components/RichText'
import type { ArticleSection } from '@/lib/wissen'

// Section body shared by ArticleView and the hand-built guides (/ratgeber/iab-frist, /ratgeber/iab-faq)

export const anchor = (h: string) =>
  h
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export function ArticleSections({ sections }: { sections: ArticleSection[] }) {
  return (
    <>
      {sections.map((s) => (
        <section key={s.h} id={anchor(s.h)} className="scroll-mt-20">
          <h2 className="break-words hyphens-auto sm:hyphens-manual text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px] sm:leading-9">{s.h}</h2>
          {s.p.map((p, i) => (
            <p key={i} className="mt-5 max-w-[70ch]">
              <RichText text={p} />
            </p>
          ))}
          {s.list && (
            <ul className="mt-5 max-w-[70ch] list-disc space-y-2.5 pl-5 marker:text-emerald-600">
              {s.list.map((l, i) => (
                <li key={i}>
                  <RichText text={l} />
                </li>
              ))}
            </ul>
          )}
          {s.table && (
            <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 leading-6">
              <table className="w-full min-w-[28rem] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    {s.table.head.map((h) => (
                      <th key={h} scope="col" className="px-3 py-2 font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {s.table.rows.map((row, i) => (
                    <tr key={i}>
                      {row.map((cell, j) => (
                        <td key={j} className={`px-3 py-2 align-top ${j === 0 ? 'font-medium text-slate-900' : 'tabular-nums'}`}>
                          <RichText text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              {s.table.note && <p className="border-t border-slate-100 px-3 py-2 text-xs text-slate-500">{s.table.note}</p>}
            </div>
          )}
          {s.after?.map((p, i) => (
            <p key={i} className="mt-5 max-w-[70ch]">
              <RichText text={p} />
            </p>
          ))}
          {s.sub?.map((x) => (
            <div key={x.h} className="mt-8">
              <h3 className="break-words hyphens-auto sm:hyphens-manual text-xl font-semibold tracking-tight text-slate-900">{x.h}</h3>
              {x.p.map((p, i) => (
                <p key={i} className="mt-3 max-w-[70ch]">
                  <RichText text={p} />
                </p>
              ))}
              {x.list && (
                <ul className="mt-4 max-w-[70ch] list-disc space-y-2.5 pl-5 marker:text-emerald-600">
                  {x.list.map((l, i) => (
                    <li key={i}>
                      <RichText text={l} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      ))}
    </>
  )
}
