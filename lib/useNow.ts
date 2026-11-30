'use client'

import { useSyncExternalStore } from 'react'

// Current time, ticking once a minute. null during server rendering and hydration, so the markup matches.
const subscribeMinute = (cb: () => void) => {
  const t = setInterval(cb, 60_000)
  return () => clearInterval(t)
}
const minuteSnapshot = () => Math.floor(Date.now() / 60_000) * 60_000
const serverSnapshot = () => null

export function useNow(): number | null {
  return useSyncExternalStore(subscribeMinute, minuteSnapshot, serverSnapshot)
}
