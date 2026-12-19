'use client'

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from 'react'

export type Lang = 'en' | 'ur'

const dict = {
  home: { en: 'Home', ur: 'ہوم' },
  tools: { en: 'Tools', ur: 'ٹولز' },
  blog: { en: 'Blog', ur: 'بلاگ' },
  about: { en: 'About', ur: 'ہمارے بارے میں' },
  contact: { en: 'Contact', ur: 'رابطہ' },
  heroTitle: { en: 'All Tools You Need. One Website. Free.', ur: 'آپ کے سارے ٹولز۔ ایک ویب سائٹ۔ مفت۔' },
  heroSubtitle: {
    en: '30 fast, free tools for images, writing, money and everyday tasks. No sign-up needed.',
    ur: 'تصاویر، تحریر، رقم اور روزمرہ کاموں کے لیے 30 تیز اور مفت ٹولز۔ کوئی سائن اپ نہیں۔',
  },
  searchPlaceholder: { en: 'Search 30 tools, e.g. "resume" or "zakat"', ur: '30 ٹولز تلاش کریں، مثلاً "زکوٰۃ"' },
  searchLabel: { en: 'Search tools', ur: 'ٹولز تلاش کریں' },
  noResults: { en: 'No tools match your search.', ur: 'کوئی ٹول نہیں ملا۔' },
  allTools: { en: 'All tools', ur: 'تمام ٹولز' },
  favorites: { en: 'Favorites', ur: 'پسندیدہ' },
  favoritesEmpty: {
    en: 'Tap the heart on any tool to save it here.',
    ur: 'کسی بھی ٹول پر دل کا نشان دبائیں تاکہ وہ یہاں محفوظ ہو جائے۔',
  },
  addFavorite: { en: 'Add to favorites', ur: 'پسندیدہ میں شامل کریں' },
  removeFavorite: { en: 'Remove from favorites', ur: 'پسندیدہ سے نکالیں' },
  openTool: { en: 'Open tool', ur: 'ٹول کھولیں' },
  back: { en: 'Back', ur: 'واپس' },
  trusted: { en: 'Trusted by 1M+ Users', ur: '10 لاکھ سے زائد صارفین کا اعتماد' },
  reviewsTitle: { en: 'Loved by people everywhere', ur: 'ہر جگہ لوگوں کی پسند' },
  faqTitle: { en: 'Frequently asked questions', ur: 'اکثر پوچھے گئے سوالات' },
  goPro: { en: 'Go Pro', ur: 'پرو بنیں' },
  darkMode: { en: 'Toggle dark mode', ur: 'ڈارک موڈ' },
  language: { en: 'اردو', ur: 'English' },
  footer: { en: '© 2026 World AI Tools - Made for Everyone', ur: '© 2026 ورلڈ اے آئی ٹولز - سب کے لیے' },
  privacy: { en: 'Privacy Policy', ur: 'پرائیویسی پالیسی' },
  terms: { en: 'Terms', ur: 'شرائط' },
  menu: { en: 'Menu', ur: 'مینو' },
} as const

export type DictKey = keyof typeof dict

const STORAGE_KEY = 'wat-lang'
const listeners = new Set<() => void>()

function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

function readLang(): Lang {
  return localStorage.getItem(STORAGE_KEY) === 'ur' ? 'ur' : 'en'
}

type LangContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: DictKey) => string
}

const LangContext = createContext<LangContextValue | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, readLang, () => 'en' as Lang)

  const setLang = useCallback((next: Lang) => {
    localStorage.setItem(STORAGE_KEY, next)
    listeners.forEach((l) => l())
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr'
  }, [lang])

  const t = useCallback((key: DictKey) => dict[key][lang], [lang])

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider')
  return ctx
}
