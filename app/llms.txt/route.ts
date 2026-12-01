import { CATEGORIES } from '@/lib/categories'
import { FRIST_PAGE_YEARS, fristPath } from '@/lib/iab'
import { ARTICLES, STATIC_GUIDES, articlePath } from '@/lib/wissen'

// /llms.txt (llmstxt.org): a plain-text map of the site for AI search engines (ChatGPT, Perplexity, Google AI).
// Built from the same data as the pages and the sitemap, so it never goes stale.

export const dynamic = 'force-static'

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'https://iab.investments'

const link = (title: string, path: string, note?: string) => `- [${title}](${APP_URL}${path})${note ? `: ${note}` : ''}`

export function GET() {
  const iab = ARTICLES.filter((a) => !a.group)
  const more = ARTICLES.filter((a) => a.group === 'wissenswertes')

  const text = [
    '# iab.investments',
    '',
    '> Portal für Unternehmer in Deutschland, die einen Investitionsabzugsbetrag (IAB, § 7g EStG) gebildet haben und bis zum Fristende investieren müssen. Die Seite erklärt Fristen, Kosten der Auflösung und begünstigte Wirtschaftsgüter, bietet kostenlose Rechner und stellt Investitionsprojekte vor (u. a. Photovoltaik, Batteriespeicher, Tiny Houses). Interessenten fordern Unterlagen kostenlos an und werden mit dem Anbieter in Kontakt gebracht.',
    '',
    'Alle Inhalte sind allgemeine Informationen und keine Steuer- oder Anlageberatung. Stand der Rechtslage: siehe Datum auf der jeweiligen Seite.',
    '',
    '## Rechner und Fristen',
    link('IAB-Rechner', '/iab-rechner', 'Steuerersparnis durch den IAB berechnen: Tarif 2023–2026, Grenzsteuersatz-Kurve, Verteilung auf mehrere Jahre'),
    link('IAB auflösen: Kosten, Frist und Zinsen', '/iab-aufloesen', 'Fristcheck und was die Auflösung kostet (Nachzahlung plus 0,15 % Zinsen pro Monat), Teilinvestitions-Rechner, Auswege'),
    ...FRIST_PAGE_YEARS.map((y) => link(`Investitionsabzugsbetrag ${y}: Frist und Regeln`, fristPath(y), `Investitionsfrist für einen IAB aus ${y} endet am 31.12.${y + 3}`)),
    ...STATIC_GUIDES.map((g) => link(g.title, `/ratgeber/${g.slug}`, g.teaser)),
    '',
    '## Investitionsgüter für den IAB',
    link('Aktuelle Projekte', '/angebote', 'Marktplatz mit allen veröffentlichten Projekten'),
    ...CATEGORIES.map((c) => link(c.name, `/${c.slug}`, `${c.short}${c.comingSoon ? ' (noch keine Projekte, Vormerkung möglich)' : ''}`)),
    '',
    '## Ratgeber zum Investitionsabzugsbetrag',
    ...iab.map((a) => link(a.title, articlePath(a), a.description)),
    '',
    '## Wissenswertes',
    ...more.map((a) => link(a.title, articlePath(a), a.description)),
    '',
    '## Optional',
    link('So funktioniert es', '/so-funktionierts', 'Ablauf von der Anfrage bis zum Kontakt mit dem Anbieter'),
    link('Für Steuerberater', '/steuerberater', 'Partnerprogramm'),
    link('Für Anbieter', '/anbieter', 'Investitionsgüter einreichen'),
    link('Solarpark-Fläche verpachten', '/solarpark-flaeche-verpachten', 'Für Grundstückseigentümer'),
    link('Impressum', '/impressum'),
    '',
  ].join('\n')

  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
