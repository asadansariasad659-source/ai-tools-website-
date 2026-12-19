'use client'

import { ToolCard } from '@/components/tool-card'
import { tools } from '@/lib/tools'

export function RelatedTools({ slugs }: { slugs: string[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tools.filter((t) => slugs.includes(t.slug)).map((t) => <ToolCard key={t.slug} tool={t} />)}
    </div>
  )
}
