'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { signOut } from '@/lib/actions/auth'
import { createClient } from '@/lib/supabase/client'
import { formatDeadline, fristPath, iabYears } from '@/lib/iab'

const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY)

/** Client-side so the header doesn't make every (static) page dynamic. */
export function AuthNav() {
  const pathname = usePathname()
  const [email, setEmail] = useState<string | null>(null)

  useEffect(() => {
    if (!configured) return
    const supabase = createClient()
    supabase.auth.getUser().then(({ data }) => setEmail(data.user?.email ?? null))
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => setEmail(session?.user.email ?? null))
    return () => sub.subscription.unsubscribe()
  }, [])

  if (email) {
    return (
      <form action={signOut} className="flex items-center gap-2">
        <span className={`${pill} hidden max-w-56 md:flex`}>
          <UserIcon />
          <span className="truncate">{email}</span>
        </span>
        <button type="submit" aria-label="Abmelden" title="Abmelden" className={`${pill} w-11 justify-center px-0 lg:w-12`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-4 w-4" aria-hidden>
            <path d="M12 3v8M6.3 7.3a8 8 0 1 0 11.4 0" />
          </svg>
        </button>
      </form>
    )
  }

  const redirect = pathname && !['/login', '/registrieren'].includes(pathname) ? `?redirectTo=${encodeURIComponent(pathname)}` : ''
  return (
    <>
      {/* No account is needed to inquire – the login only serves returning visitors, so it is named after what they find */}
      <Link
        href={`/login${redirect}`}
        aria-label="Meine Anfragen"
        title="Meine Anfragen"
        className={`${pill} w-11 justify-center px-0 lg:w-12 2xl:w-auto 2xl:px-5`}
      >
        <UserIcon />
        <span className="hidden 2xl:inline">Meine Anfragen</span>
      </Link>
      {/* The one main action across the site: the deadline check. Phones: in the header's menu instead. */}
      <Link href={fristCheckHref()} className={`${register} hidden sm:flex`}>
        <HeaderCtaContent />
      </Link>
    </>
  )
}

/** Deadline check of the oldest running IAB vintage – the site's main action */
export const fristCheckHref = () => fristPath(iabYears()[0])
export const fristCheckTitle = () => `Frist-Check: IAB ${iabYears()[0]} läuft am ${formatDeadline(iabYears()[0])} ab`

// Solid emerald pill: the one primary button in the header. Without display so callers pick flex/hidden.
export const register =
  'h-11 items-center gap-2 whitespace-nowrap rounded-full bg-emerald-600 px-5 lg:px-4 xl:px-5 text-[15px] font-semibold text-white shadow-lg shadow-emerald-950/20 transition-colors hover:bg-emerald-500 lg:h-12'

export function HeaderCtaContent() {
  return (
    <>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 shrink-0 lg:hidden xl:block" aria-hidden>
        <rect x="3" y="4.5" width="18" height="16" rx="2.5" />
        <path d="M3 9.5h18M8 2.5v4M16 2.5v4M9 15l2 2 4-4" />
      </svg>
      Frist-Check starten
    </>
  )
}

// Outlined pill on the navy/transparent header (like Milk the Sun's "Mein Konto")
const pill =
  'flex h-11 items-center gap-2 rounded-full px-5 text-[15px] font-semibold text-white ring-[1.5px] ring-white/50 transition-colors hover:bg-white/10 lg:h-12'

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-4 w-4 shrink-0" aria-hidden>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
  )
}
