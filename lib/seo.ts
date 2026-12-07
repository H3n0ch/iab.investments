import type { FaqItem } from './faq'

// Structured data (schema.org) for the guide template: Article, BreadcrumbList, FAQPage.

export const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'https://iab.investments'

export function articleLd(a: { title: string; description: string; path: string; modified: string; reviewer?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    inLanguage: 'de-DE',
    mainEntityOfPage: `${APP_URL}${a.path}`,
    dateModified: a.modified,
    author: { '@type': 'Organization', name: 'iab.investments', url: APP_URL },
    publisher: { '@type': 'Organization', name: 'iab.investments', url: APP_URL },
    ...(a.reviewer ? { reviewedBy: { '@type': 'Person', name: a.reviewer } } : {}),
  }
}

/** Site-wide entity for the home page: who runs the site (E-E-A-T) and the site name shown in results */
export function organizationLd() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${APP_URL}/#organization`,
      name: 'iab.investments',
      url: APP_URL,
      logo: `${APP_URL}/icon.svg`,
      email: 'info@iab.investments',
      description: 'Marktplatz für bewegliche Wirtschaftsgüter, mit denen Unternehmer einen Investitionsabzugsbetrag (§ 7g EStG) fristgerecht nutzen.',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${APP_URL}/#website`,
      name: 'iab.investments',
      url: APP_URL,
      inLanguage: 'de-DE',
      publisher: { '@id': `${APP_URL}/#organization` },
    },
  ]
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${APP_URL}${it.path}` })),
  }
}

const AVAILABILITY = {
  aktiv: 'https://schema.org/InStock',
  planung: 'https://schema.org/PreOrder',
  ausverkauft: 'https://schema.org/SoldOut',
} as const

/**
 * Offer detail page: the project as a Product with its entry ticket as Offer.
 * Prices marked as estimates are left out – structured data must match a firm price, not "ca.".
 */
export function productLd(p: {
  name: string
  description?: string | null
  path: string
  category: string
  images: string[]
  sku: string
  status: keyof typeof AVAILABILITY
  priceEuro?: number | null
}) {
  const url = `${APP_URL}${p.path}`
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    ...(p.description ? { description: p.description } : {}),
    category: p.category,
    sku: p.sku,
    url,
    ...(p.images.length ? { image: p.images.map((src) => (src.startsWith('http') ? src : `${APP_URL}${src}`)) } : {}),
    ...(p.priceEuro != null
      ? {
          offers: {
            '@type': 'Offer',
            url,
            price: p.priceEuro,
            priceCurrency: 'EUR',
            priceSpecification: { '@type': 'PriceSpecification', price: p.priceEuro, priceCurrency: 'EUR', valueAddedTaxIncluded: false },
            availability: AVAILABILITY[p.status],
            businessFunction: 'https://purl.org/goodrelations/v1#Sell',
          },
        }
      : {}),
  }
}

export function faqLd(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
}

/** Serialised for a <script type="application/ld+json"> tag, safe against </script> injection */
export function ldJson(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
