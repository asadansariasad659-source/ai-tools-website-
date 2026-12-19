'use client'

import { Heart } from 'lucide-react'
import { useFavorites } from '@/lib/use-favorites'
import { useLang } from '@/lib/i18n'
import { cn } from '@/lib/utils'

export function FavoriteButton({ slug, name, withLabel = false }: { slug: string; name: string; withLabel?: boolean }) {
  const { isFavorite, toggle } = useFavorites()
  const { t } = useLang()
  const active = isFavorite(slug)

  return (
    <button
      type="button"
      onClick={() => toggle(slug)}
      aria-pressed={active}
      aria-label={`${active ? t('removeFavorite') : t('addFavorite')}: ${name}`}
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-2.5 py-2 text-sm font-medium transition-colors hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
        active ? 'border-brand-purple/40 text-brand-purple' : 'text-muted-foreground',
      )}
    >
      <Heart className={cn('size-4', active && 'fill-current')} aria-hidden="true" />
      {withLabel && <span>{active ? t('favorites') : t('addFavorite')}</span>}
    </button>
  )
}
