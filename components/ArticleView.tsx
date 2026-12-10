import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { anchor, ArticleSections } from '@/components/ArticleSections'
import { AuthorBox, AuthorByline } from '@/components/AuthorBox'
import { CategoryCard } from '@/components/CategoryCard'
import { Faq } from '@/components/Faq'
import { GuideCards } from '@/components/GuideCards'
import { LeadForm } from '@/components/LeadForm'
import { RichText } from '@/components/RichText'
import { KeyFacts } from '@/components/seo/Blocks'
import { AUTHOR } from '@/lib/author'
import { CATEGORIES } from '@/lib/categories'
import { articlePath, guidesBySlug, isoMonth, readingMinutes, UPDATED, type Article } from '@/lib/wissen'

// Article layout for /ratgeber/[slug] and the root-level keyword pages (/iab-photovoltaik …).

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'https://iab.investments'

export function articleMetadata(a: Article): Metadata {
  return {
    // Absolute: seoTitle is written to fit Google's ~60 characters; the " | iab.investments" suffix would push it over
    title: { absolute: a.seoTitle },
    description: a.description,
    alternates: { canonical: articlePath(a) },
    openGraph: { type: 'article', title: a.seoTitle, description: a.description },
    ...(a.noindex && { robots: { index: false, follow: true } }),
  }
}

/** tool: optional interactive block (e.g. the AfA calculator), shown right after the table of contents */
export function ArticleView({ article: a, tool }: { article: Article; tool?: ReactNode }) {
  const categories = CATEGORIES.filter((c) => a.categories.includes(c.slug)).slice(0, 3)
  // Offer the article's categories in the form; articles without categories offer all live ones
  const formOptions = a.categories.length ? a.categories : CATEGORIES.filter((c) => !c.comingSoon).map((c) => c.slug)
  const related = guidesBySlug(a.related)
  const url = `${APP_URL}${articlePath(a)}`
  const updated = a.updated ?? UPDATED
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: a.title,
      description: a.description,
      inLanguage: 'de-DE',
      mainEntityOfPage: url,
      // Freshness signal for Google, matches the visible "Stand"
      ...(isoMonth(updated) ? { dateModified: isoMonth(updated) } : {}),
      author: { '@type': 'Person', name: AUTHOR.name, jobTitle: AUTHOR.role, ...(AUTHOR.image ? { image: `${APP_URL}${AUTHOR.image}` } : {}) },
      publisher: { '@type': 'Organization', name: 'iab.investments', url: APP_URL },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Start', item: APP_URL },
        { '@type': 'ListItem', position: 2, name: 'Wissen', item: `${APP_URL}/ratgeber` },
        { '@type': 'ListItem', position: 3, name: a.title, item: url },
      ],
    },
  ]

  return (
    <>
      <article className="mx-auto max-w-3xl px-4 py-12">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
        <nav className="text-xs text-slate-400">
          <Link href="/" className="hover:text-slate-700">Start</Link> / <Link href="/ratgeber" className="hover:text-slate-700">Wissen</Link> / {a.title}
        </nav>
        <h1 className="break-words hyphens-auto sm:hyphens-manual mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">{a.title}</h1>
        <AuthorByline>
          {' '}· {readingMinutes(a)} Min. Lesezeit · Stand: {updated}
        </AuthorByline>
        <p className="mt-5 text-lg leading-8 text-slate-600 sm:text-xl sm:leading-9">
          <RichText text={a.intro} />
        </p>

        {a.keyFacts && (
          <div className="mt-8">
            <KeyFacts items={a.keyFacts.map((f, i) => <RichText key={i} text={f} />)} />
          </div>
        )}

        {/* Table of contents: collapsed, so long articles start with text instead of a wall of links */}
        <nav aria-label="Inhalt" className="mt-8">
          <details className="group rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-slate-700 [&::-webkit-details-marker]:hidden">
              Inhalt ({a.sections.length + 1} Abschnitte)
              <span aria-hidden className="text-slate-400 transition-transform group-open:rotate-45">+</span>
            </summary>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm">
              {a.sections.map((s) => (
                <li key={s.h}>
                  <a href={`#${anchor(s.h)}`} className="text-slate-700 hover:text-emerald-700 hover:underline">{s.h}</a>
                </li>
              ))}
              <li>
                <a href="#fragen" className="text-slate-700 hover:text-emerald-700 hover:underline">Häufige Fragen</a>
              </li>
            </ol>
          </details>
        </nav>

        {tool && <div className="mt-8">{tool}</div>}

        <div className="mt-12 space-y-14 text-[17px] leading-8 text-slate-700">
          <ArticleSections sections={a.sections} />

          {/* Every guide converts on the page itself: inquiry wizard for the article's categories */}
          <div id="anfrage" className="scroll-mt-20 text-base leading-relaxed rounded-2xl border-2 border-emerald-500 bg-white p-5 shadow-sm sm:p-6">
            <p className="text-lg font-bold text-slate-900">Unterlagen & Kalkulation anfordern</p>
            <p className="mb-4 mt-1 text-sm text-slate-500">
              Passende Projekte für Ihren IAB, kostenlos und unverbindlich. Wir melden uns persönlich.
            </p>
            <LeadForm preselected={[]} options={formOptions} source="ratgeber" />
          </div>

          <section id="fragen" className="scroll-mt-20">
            <h2 className="mb-5 text-2xl font-bold tracking-tight text-slate-900">Häufige Fragen</h2>
            <Faq items={a.faq} />
            <Link href="/ratgeber/iab-faq" className="mt-4 inline-block text-sm font-semibold text-emerald-700 hover:underline">
              Alle Fragen zum IAB →
            </Link>
          </section>

          <AuthorBox updated={updated} />

          {a.sources && a.sources.length > 0 && (
            <p className="text-xs leading-relaxed text-slate-500">
              <span className="font-semibold">Quellen: </span>
              {a.sources.map((src, i) => (
                <span key={src.url}>
                  {i > 0 && ' · '}
                  <a href={src.url} target="_blank" rel="noopener nofollow" className="underline decoration-slate-300 underline-offset-2 hover:text-slate-700">
                    {src.label}
                  </a>
                </span>
              ))}
            </p>
          )}

          <p className="text-xs text-slate-400">
            Dieser Artikel dient der allgemeinen Information und ersetzt keine Steuerberatung. Ob ein Wirtschaftsgut für Ihren IAB
            geeignet ist, klären Sie bitte mit Ihrem Steuerberater. Stand: {updated}.
          </p>
        </div>
      </article>

      <section className="mx-auto max-w-6xl px-4 pb-6">
        <h2 className="mb-5 text-xl font-bold tracking-tight text-slate-900">Weiterlesen</h2>
        <GuideCards guides={related} columns={2} />
      </section>

      {categories.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-8">
          <h2 className="mb-5 text-xl font-bold tracking-tight text-slate-900">Passende Investitionsgüter</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <CategoryCard key={c.slug} category={c} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}
