'use client'

import { useDeferredValue, useMemo, useState } from 'react'
import { Heart, Search } from 'lucide-react'
import { ToolCard } from '@/components/tool-card'
import { useLang } from '@/lib/i18n'
import { useFavorites } from '@/lib/use-favorites'
import { categoryLabels, tools, type ToolCategory } from '@/lib/tools'
import { cn } from '@/lib/utils'

type Filter = 'all' | 'favorites' | ToolCategory

export function ToolsExplorer({ showHero = true }: { showHero?: boolean }) {
  const { t, lang } = useLang()
  const { favorites } = useFavorites()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  const deferredQuery = useDeferredValue(query)

  const results = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase()
    return tools.filter((tool) => {
      if (filter === 'favorites' && !favorites.includes(tool.slug)) return false
      if (filter !== 'all' && filter !== 'favorites' && tool.category !== filter) return false
      if (!q) return true
      return [tool.name, tool.nameUr, tool.description, ...tool.keywords].some((s) => s.toLowerCase().includes(q))
    })
  }, [deferredQuery, filter, favorites])

  const filters: { id: Filter; label: string }[] = [
    { id: 'all', label: t('allTools') },
    { id: 'favorites', label: `${t('favorites')} (${favorites.length})` },
    ...(Object.keys(categoryLabels) as ToolCategory[]).map((c) => ({ id: c, label: categoryLabels[c][lang] })),
  ]

  const searchBox = (
    <div className="relative w-full max-w-2xl">
      <label htmlFor="tool-search" className="sr-only">
        {t('searchLabel')}
      </label>
      <Search
        className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <input
        id="tool-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t('searchPlaceholder')}
        autoComplete="off"
        className="h-14 w-full rounded-2xl border border-transparent bg-card ps-12 pe-4 text-base text-card-foreground shadow-lg outline-none placeholder:text-muted-foreground focus-visible:ring-4 focus-visible:ring-primary-foreground/40"
      />
    </div>
  )

  return (
    <>
      {showHero ? (
        <section className="bg-linear-to-br from-hero-from to-hero-to text-primary-foreground">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 pt-16 pb-20 text-center md:pt-24 md:pb-28">
            <p className="rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-1.5 text-sm font-medium">
              {t('trusted')}
            </p>
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-balance md:text-6xl">
              {t('heroTitle')}
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-pretty text-primary-foreground/85">{t('heroSubtitle')}</p>
            {searchBox}
          </div>
        </section>
      ) : (
        <section className="border-b bg-linear-to-br from-hero-from to-hero-to text-primary-foreground">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-4 py-12 text-center">
            <h1 className="text-3xl font-extrabold tracking-tight md:text-5xl">{t('allTools')}</h1>
            {searchBox}
          </div>
        </section>
      )}

      <section id="tools" aria-labelledby="tools-heading" className="mx-auto max-w-6xl px-4 py-12">
        <h2 id="tools-heading" className="sr-only">
          {t('tools')}
        </h2>
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter tools">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              aria-pressed={filter === f.id}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                filter === f.id ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:bg-secondary',
              )}
            >
              {f.id === 'favorites' && <Heart className="size-3.5" aria-hidden="true" />}
              {f.label}
            </button>
          ))}
        </div>

        <p className="sr-only" aria-live="polite">
          {results.length} tools
        </p>

        {results.length === 0 ? (
          <p className="rounded-2xl border border-dashed p-10 text-center text-muted-foreground">
            {filter === 'favorites' && favorites.length === 0 ? t('favoritesEmpty') : t('noResults')}
          </p>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((tool) => (
              <li key={tool.slug} className="flex">
                <div className="flex w-full flex-col [&>article]:flex-1">
                  <ToolCard tool={tool} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}
