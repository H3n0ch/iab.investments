'use client'

import Link from 'next/link'
import { useEffect, useState, useSyncExternalStore } from 'react'

// Google Analytics 4, loaded only after explicit consent (TDDDG § 25, DSGVO Art. 6 Abs. 1 lit. a).
// Off entirely when NEXT_PUBLIC_GA_ID is unset: then no banner is shown either.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID
const STORAGE_KEY = 'iab_cookie_consent'
export const OPEN_COOKIE_SETTINGS = 'iab:open-cookie-settings'
const CHOICE_CHANGED = 'iab:cookie-choice-changed'

type Choice = 'granted' | 'denied'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

function readChoice(): Choice | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return v === 'granted' || v === 'denied' ? v : null
  } catch {
    return null
  }
}

function saveChoice(c: Choice) {
  try {
    localStorage.setItem(STORAGE_KEY, c)
  } catch {
    // Private mode: the banner simply shows again next visit
  }
  window.dispatchEvent(new Event(CHOICE_CHANGED))
}

function loadGa(id: string) {
  if (window.gtag) return
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    // gtag.js expects the arguments object itself, not an array
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', id)
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
  document.head.appendChild(s)
}

/** Removes GA cookies after consent is withdrawn (they are set on the top-level domain) */
function clearGaCookies() {
  const host = location.hostname
  for (const c of document.cookie.split(';')) {
    const name = c.split('=')[0].trim()
    if (!name.startsWith('_ga')) continue
    for (const domain of [host, `.${host}`, `.${host.split('.').slice(-2).join('.')}`]) {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`
    }
    document.cookie = `${name}=; Max-Age=0; path=/`
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange)
  window.addEventListener(CHOICE_CHANGED, onChange)
  return () => {
    window.removeEventListener('storage', onChange)
    window.removeEventListener(CHOICE_CHANGED, onChange)
  }
}

export function CookieConsent() {
  // undefined on the server and during hydration: render nothing until the stored choice is known
  const stored = useSyncExternalStore(subscribe, readChoice, () => undefined)
  const [reopened, setReopened] = useState(false)

  useEffect(() => {
    if (GA_ID && stored === 'granted') loadGa(GA_ID)
  }, [stored])

  useEffect(() => {
    const reopen = () => setReopened(true)
    window.addEventListener(OPEN_COOKIE_SETTINGS, reopen)
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS, reopen)
  }, [])

  if (!GA_ID || !(reopened || stored === null)) return null

  const decide = (c: Choice) => {
    const before = readChoice()
    saveChoice(c)
    setReopened(false)
    if (c === 'denied' && before === 'granted') {
      clearGaCookies()
      // gtag.js cannot be unloaded; a reload makes sure nothing is sent any more
      location.reload()
    }
  }

  return (
    <div role="dialog" aria-label="Cookie-Einstellungen" className="fixed inset-x-0 bottom-0 z-60 p-3 sm:p-4">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600 shadow-xl sm:flex-row sm:items-center sm:gap-5">
        <p className="flex-1 leading-relaxed">
          Wir möchten mit Google Analytics messen, welche Seiten hilfreich sind. Dafür setzen wir Cookies, aber nur mit Ihrer Zustimmung.
          Details in der{' '}
          <Link href="/datenschutz" className="font-semibold text-slate-900 underline">
            Datenschutzerklärung
          </Link>
          .
        </p>
        {/* Both buttons equally prominent: declining must be as easy as accepting */}
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={() => decide('denied')} className="flex-1 rounded-lg border border-slate-300 px-4 py-2 font-semibold text-slate-800 hover:bg-slate-50">
            Ablehnen
          </button>
          <button type="button" onClick={() => decide('granted')} className="flex-1 rounded-lg border border-slate-300 px-4 py-2 font-semibold text-slate-800 hover:bg-slate-50">
            Akzeptieren
          </button>
        </div>
      </div>
    </div>
  )
}

/** Footer link to change the decision later (consent must be as easy to withdraw as to give) */
export function CookieSettingsButton({ className }: { className?: string }) {
  if (!GA_ID) return null
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))} className={className}>
      Cookie-Einstellungen
    </button>
  )
}
