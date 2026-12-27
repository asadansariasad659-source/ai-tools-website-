import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from 'next/font/google'
import Script from 'next/script'
import { Providers } from '@/components/providers'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { siteConfig } from '@/lib/tools'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' })
const bricolage = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage', display: 'swap' })
const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: 'World AI Tools - 30 Free AI & Online Tools in One Website', template: '%s | World AI Tools' },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  generator: 'v0.app',
  keywords: ['free ai tools', 'online tools', 'ai image generator', 'resume maker', 'zakat calculator', 'usd to pkr'],
  openGraph: { type: 'website', siteName: siteConfig.name, url: siteConfig.url },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/' },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION, other: { monetag: '60d467cca93fae72693d116242ec4d39' } },
  icons: { icon: [{ url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' }, { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' }, { url: '/icon.svg', type: 'image/svg+xml' }] },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: [{ media: '(prefers-color-scheme: light)', color: '#ffffff' }, { media: '(prefers-color-scheme: dark)', color: '#000000' }],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${jakarta.variable} ${bricolage.variable} bg-background`}>
      <script src="https://quge5.com/88/tag.min.js" data-zone="328283" async data-cfasync="false"></script>
      <body className="font-sans antialiased">
        {adsenseClient ? <Script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`} crossOrigin="anonymous" strategy="afterInteractive" /> : null}
        <Providers>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  )
}
