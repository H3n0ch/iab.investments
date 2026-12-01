import type { Metadata } from 'next'
import { RechnerPage } from '@/components/rechner/RechnerPage'

export const revalidate = 300

export const metadata: Metadata = {
  title: { absolute: 'IAB-Rechner 2026: Investitionsabzugsbetrag berechnen' },
  description:
    'IAB-Rechner mit Beispiel: Steuerersparnis durch den Investitionsabzugsbetrag live berechnen, inkl. Soli, Kirchensteuer und Verteilung auf mehrere Jahre.',
  alternates: { canonical: '/iab-rechner' },
}

export default function IabRechnerPage() {
  return <RechnerPage />
}
