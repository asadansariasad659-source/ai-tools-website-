'use client'

import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { FavoriteButton } from '@/components/favorite-button'
import { useLang } from '@/lib/i18n'
import { categoryLabels, tools } from '@/lib/tools'

export function ToolPageHeader({ slug }: { slug: string }) {
  const { lang } = useLang()
  const tool = tools.find((t) => t.slug === slug)!
  const Icon = tool.icon
  return (
    <header className="flex flex-col gap-5">
      <Link href="/tools" className="inline-flex items-center gap-1 self-start text-sm font-medium text-muted-foreground hover:text-foreground">
        <ChevronLeft className="size-4" aria-hidden="true" />
        {lang === 'ur' ? 'تمام ٹولز' : 'All tools'}
      </Link>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <Icon className="size-7" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold tracking-wide text-primary uppercase">{categoryLabels[tool.category][lang]}</span>
            <h1 className="font-heading text-3xl font-extrabold text-balance md:text-4xl">{lang === 'ur' ? tool.nameUr : tool.name}</h1>
            <p className="max-w-2xl leading-relaxed text-pretty text-muted-foreground">{lang === 'ur' ? tool.descriptionUr : tool.description}</p>
          </div>
        </div>
        <FavoriteButton slug={tool.slug} name={tool.name} withLabel />
      </div>
    </header>
  )
}
