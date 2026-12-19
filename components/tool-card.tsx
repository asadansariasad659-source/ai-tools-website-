'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { FavoriteButton } from '@/components/favorite-button'
import { useLang } from '@/lib/i18n'
import { categoryLabels, type Tool } from '@/lib/tools'

export function ToolCard({ tool }: { tool: Tool }) {
  const { lang } = useLang()
  const Icon = tool.icon
  const name = lang === 'ur' ? tool.nameUr : tool.name

  return (
    <article className="group relative flex flex-col gap-4 rounded-2xl border bg-card p-5 text-card-foreground shadow-xs transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <div className="relative z-10">
          <FavoriteButton slug={tool.slug} name={tool.name} />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold uppercase tracking-wide text-primary">
          {categoryLabels[tool.category][lang]}
        </span>
        <h3 className="text-lg font-bold leading-snug">
          <Link href={`/tools/${tool.slug}`} className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none">
            {name}
          </Link>
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {lang === 'ur' ? tool.descriptionUr : tool.description}
        </p>
      </div>
      <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary" aria-hidden="true">
        {lang === 'ur' ? 'کھولیں' : 'Open tool'}
        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </article>
  )
}
