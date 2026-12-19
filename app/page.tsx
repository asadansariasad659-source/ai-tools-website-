import { Faq, GoPro, Reviews, TrustBar } from '@/components/home-sections'
import { ToolsExplorer } from '@/components/tools-explorer'
import { siteConfig } from '@/lib/tools'

export default function HomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ToolsExplorer />
      <TrustBar />
      <Reviews />
      <Faq />
      <GoPro />
    </>
  )
}
