'use client'

import { useCallback, useSyncExternalStore } from 'react'

const STORAGE_KEY = 'wat-favorites'
const listeners = new Set<() => void>()
let cachedRaw: string | null = null
let cachedList: string[] = []
const EMPTY: string[] = []

function subscribe(cb: () => void) {
  listeners.add(cb)
  const onStorage = (e: StorageEvent) => e.key === STORAGE_KEY && cb()
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(cb)
    window.removeEventListener('storage', onStorage)
  }
}

function getSnapshot() {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (raw !== cachedRaw) {
    cachedRaw = raw
    try {
      const parsed = raw ? JSON.parse(raw) : []
      cachedList = Array.isArray(parsed) ? parsed.filter((s) => typeof s === 'string') : []
    } catch {
      cachedList = []
    }
  }
  return cachedList
}

export function useFavorites() {
  const favorites = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY)

  const toggle = useCallback((slug: string) => {
    const current = getSnapshot()
    const next = current.includes(slug) ? current.filter((s) => s !== slug) : [...current, slug]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    listeners.forEach((l) => l())
  }, [])

  const isFavorite = useCallback((slug: string) => favorites.includes(slug), [favorites])

  return { favorites, toggle, isFavorite }
}
