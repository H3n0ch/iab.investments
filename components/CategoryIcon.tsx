import type { ReactNode } from 'react'

// Line icons per investment good (the emoji in lib/categories.ts stays for other places)
const CATEGORY_ICONS: Record<string, ReactNode> = {
  'photovoltaik-iab': (
    <>
      <path d="M3 17l2.5-9h13L21 17z" />
      <path d="M4.3 12.5h15.4M9 8l-1 9M15 8l1 9M12 17v4M8.5 21h7" />
    </>
  ),
  'batteriespeicher-iab': (
    <>
      <rect x="6" y="4" width="12" height="17" rx="2" />
      <path d="M10 2.5h4M12.5 9l-2 3.5h3l-2 3.5" />
    </>
  ),
  'tiny-house-iab': (
    <>
      <path d="M3 11l9-7 9 7" />
      <path d="M5 9.5V18h14V9.5M10 18v-4.5h4V18M3 21h18" />
      <circle cx="7.5" cy="20" r="1" />
      <circle cx="16.5" cy="20" r="1" />
    </>
  ),
  'ladeinfrastruktur-iab': (
    <>
      <rect x="4" y="3" width="10" height="18" rx="2" />
      <path d="M2.5 21h13M14 9h2.5a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-2-2M9.5 7.5l-2 3.5h3l-2 3.5" />
    </>
  ),
  'mietcontainer-iab': (
    <>
      <rect x="2.5" y="6" width="19" height="12" rx="1" />
      <path d="M6.5 9v6M10 9v6M14 9v6M17.5 9v6" />
    </>
  ),
  'werbeflaechen-iab': (
    <>
      <rect x="3" y="3.5" width="18" height="12" rx="1.5" />
      <path d="M12 15.5V21M8 21h8M7 7.5h6M7 10.5h10" />
    </>
  ),
}

export function CategoryIcon({ slug, className = 'h-4 w-4' }: { slug: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      {CATEGORY_ICONS[slug] ?? <circle cx="12" cy="12" r="8" />}
    </svg>
  )
}
