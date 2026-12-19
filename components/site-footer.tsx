'use client'

import Link from 'next/link'
import { useLang } from '@/lib/i18n'
import { tools } from '@/lib/tools'

export function SiteFooter() {
  const { t, lang } = useLang()
  const popular = tools.slice(0, 10)

  return (
    <footer className="border-t bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-4">
        <div className="flex flex-col gap-3 md:col-span-2">
          <p className="font-heading text-lg font-bold">World AI Tools</p>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {lang === 'ur'
              ? 'تصاویر، تحریر، رقم اور روزمرہ کاموں کے لیے 30 مفت آن لائن ٹولز، ایک ہی جگہ پر۔'
              : '30 free online tools for images, writing, money and everyday tasks, all in one place.'}
          </p>
        </div>
        <nav aria-label="Popular tools">
          <p className="mb-3 text-sm font-semibold">{t('tools')}</p>
          <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
            {popular.map((tool) => (
              <li key={tool.slug}>
                <Link href={`/tools/${tool.slug}`} className="hover:text-foreground">
                  {lang === 'ur' ? tool.nameUr : tool.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company">
          <p className="mb-3 text-sm font-semibold">World AI Tools</p>
          <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
            <li><Link href="/about" className="hover:text-foreground">{t('about')}</Link></li>
            <li><Link href="/blog" className="hover:text-foreground">{t('blog')}</Link></li>
            <li><Link href="/contact" className="hover:text-foreground">{t('contact')}</Link></li>
            <li><Link href="/privacy" className="hover:text-foreground">{t('privacy')}</Link></li>
            <li><Link href="/terms" className="hover:text-foreground">{t('terms')}</Link></li>
            <li><Link href="/sitemap.xml" className="hover:text-foreground">Sitemap</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t">
        <p className="mx-auto max-w-6xl px-4 py-5 text-center text-sm text-muted-foreground">{t('footer')}</p>
      </div>
    </footer>
  )
}
