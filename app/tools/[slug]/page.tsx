import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { AdSlot } from '@/components/ad-slot'
import { RelatedTools } from '@/components/related-tools'
import { ToolPageHeader } from '@/components/tool-page-header'
import { ToolRenderer } from '@/components/tools/tool-renderer'
import type { Rates } from '@/components/tools/calculators'
import { siteConfig, tools } from '@/lib/tools'

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const tool = tools.find((t) => t.slug === slug)
  if (!tool) return {}
  const title = `Free ${tool.name} Online`
  return {
    title,
    description: `${tool.description} 100% free, no sign up. ${tool.about.slice(0, 90)}...`,
    keywords: tool.keywords,
    alternates: { canonical: `/tools/${tool.slug}` },
    openGraph: { title: `${title} | ${siteConfig.name}`, description: tool.description, url: `/tools/${tool.slug}`, type: 'website' },
  }
}

async function getRates(): Promise<Rates> {
  try {
    const res = await fetch('https://open.er-api.com/v6/latest/USD', { next: { revalidate: 3600 } })
    if (!res.ok) throw new Error(String(res.status))
    const data = await res.json()
    return { rates: data.rates ?? {}, updated: data.time_last_update_utc ? new Date(data.time_last_update_utc).toUTCString().slice(0, 16) : null }
  } catch {
    return { rates: {}, updated: null }
  }
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const tool = tools.find((t) => t.slug === slug)
  if (!tool) notFound()
  const initialRates = slug === 'currency-converter' ? await getRates() : undefined
  const related = tools.filter((t) => t.category === tool.category && t.slug !== tool.slug).slice(0, 3)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: tool.name,
        url: `${siteConfig.url}/tools/${tool.slug}`,
        description: tool.description,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@type': 'HowTo',
        name: `How to use the ${tool.name}`,
        step: tool.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, text: s })),
      },
    ],
  }

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 py-8 md:py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <ToolPageHeader slug={tool.slug} />

      <section aria-label={`${tool.name} tool`} className="rounded-3xl border bg-card p-5 text-card-foreground shadow-sm md:p-8">
        <ToolRenderer slug={tool.slug} initialRates={initialRates} />
      </section>

      <AdSlot slot="inline" />

      <article className="grid gap-10 md:grid-cols-[1fr_18rem]">
        <div className="flex flex-col gap-8">
          <section className="flex flex-col gap-3">
            <h2 className="font-heading text-2xl font-extrabold">What is the {tool.name}?</h2>
            <p className="leading-relaxed text-pretty text-muted-foreground">{tool.about}</p>
          </section>
          <section className="flex flex-col gap-3">
            <h2 className="font-heading text-2xl font-extrabold">How to use it</h2>
            <ol className="flex flex-col gap-3">
              {tool.steps.map((s, i) => (
                <li key={s} className="flex gap-3 leading-relaxed">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </section>
        </div>
        <aside className="flex flex-col gap-3 self-start rounded-2xl bg-secondary p-5">
          <h2 className="font-heading text-lg font-extrabold">Pro tips</h2>
          <ul className="flex list-disc flex-col gap-2 ps-5 text-sm leading-relaxed">
            {tool.tips.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </aside>
      </article>

      {related.length > 0 && (
        <section className="flex flex-col gap-4">
          <h2 className="font-heading text-2xl font-extrabold">Related tools</h2>
          <RelatedTools slugs={related.map((t) => t.slug)} />
        </section>
      )}
    </main>
  )
}
