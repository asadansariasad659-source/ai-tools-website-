'use client'

import Link from 'next/link'
import { Check, Star } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { buttonVariants } from '@/components/ui/button'
import { useLang } from '@/lib/i18n'
import { cn } from '@/lib/utils'

const reviews = [
  {
    name: 'Ayesha K.',
    place: 'Lahore',
    text: 'I made my Nikah card and our shop poster in ten minutes. Everything downloads in perfect quality.',
  },
  {
    name: 'Rahul S.',
    place: 'Pune',
    text: 'The ATS checker told me exactly what to fix. Two days later I got my first interview call.',
  },
  {
    name: 'Omar F.',
    place: 'Dubai',
    text: 'I check AED to PKR every week before sending money home. Fast, simple and no ads in the way.',
  },
  {
    name: 'Sarah M.',
    place: 'London',
    text: 'The background remover runs right in the browser. My product photos look professional now.',
  },
  {
    name: 'Bilal A.',
    place: 'Karachi',
    text: 'Zakat calculator explained everything clearly. My whole family uses it every Ramadan.',
  },
  {
    name: 'Priya N.',
    place: 'Delhi',
    text: 'YouTube title and thumbnail makers together saved me hours. My views went up too.',
  },
]

const faqs = [
  {
    q: 'Are all tools really free?',
    a: 'Yes. All 30 tools are free to use with no sign-up. The optional Pro plan removes ads and adds priority support.',
  },
  {
    q: 'Are my photos and files safe?',
    a: 'Image tools like Background Remover, Photo Enhancer, Image Compressor and PDF Tools run fully inside your browser, so your files never leave your device. AI text tools send only the text you type to generate a result.',
  },
  {
    q: 'Does it work on mobile?',
    a: 'Yes. Every tool is designed mobile first and works on Android, iPhone, tablets and computers.',
  },
  {
    q: 'Can I use the results for my business?',
    a: 'Yes. Posters, logos, invoices, captions and everything else you create are yours to use for personal or commercial work.',
  },
  {
    q: 'Is the currency rate live?',
    a: 'Rates come from a public exchange rate feed and refresh every hour, so they are a close live approximation of the market rate.',
  },
  {
    q: 'Is the website available in Urdu?',
    a: 'Yes. Use the language button at the top to switch the interface between English and Urdu.',
  },
]

export function TrustBar() {
  const { t } = useLang()
  return (
    <section aria-label="Trust" className="border-y bg-card">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-3 px-4 py-6 text-center sm:flex-row sm:gap-6">
        <div className="flex items-center gap-1 text-primary" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="size-5 fill-current" aria-hidden="true" />
          ))}
        </div>
        <p className="font-heading text-lg font-bold">{t('trusted')}</p>
        <p className="text-sm text-muted-foreground">30 tools · No sign-up · Works on every phone</p>
      </div>
    </section>
  )
}

export function Reviews() {
  const { t } = useLang()
  return (
    <section aria-labelledby="reviews-heading" className="mx-auto max-w-6xl px-4 py-16">
      <h2 id="reviews-heading" className="mb-8 text-center text-3xl font-extrabold tracking-tight text-balance md:text-4xl">
        {t('reviewsTitle')}
      </h2>
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((r) => (
          <li key={r.name}>
            <figure className="flex h-full flex-col gap-4 rounded-2xl border bg-card p-6">
              <div className="flex gap-0.5 text-primary" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="leading-relaxed">{`“${r.text}”`}</blockquote>
              <figcaption className="mt-auto text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">{r.name}</span> · {r.place}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Faq() {
  const { t } = useLang()
  return (
    <section aria-labelledby="faq-heading" className="mx-auto max-w-3xl px-4 py-16">
      <h2 id="faq-heading" className="mb-8 text-center text-3xl font-extrabold tracking-tight md:text-4xl">
        {t('faqTitle')}
      </h2>
      <Accordion className="rounded-2xl border bg-card px-5">
        {faqs.map((f) => (
          <AccordionItem key={f.q} value={f.q}>
            <AccordionTrigger className="text-base">{f.q}</AccordionTrigger>
            <AccordionContent className="leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}

export function GoPro() {
  const { t } = useLang()
  const perks = ['Unlimited Tools', 'No Ads', 'PDF Download', 'Priority Support']
  return (
    <section aria-labelledby="pro-heading" className="mx-auto max-w-6xl px-4 pb-20">
      <div className="flex flex-col items-start gap-8 rounded-3xl bg-linear-to-br from-hero-from to-hero-to p-8 text-primary-foreground md:flex-row md:items-center md:justify-between md:p-12">
        <div className="flex flex-col gap-4">
          <h2 id="pro-heading" className="text-3xl font-extrabold tracking-tight md:text-4xl">
            {t('goPro')}
          </h2>
          <p className="flex items-baseline gap-1">
            <span className="font-heading text-5xl font-extrabold">$9</span>
            <span className="text-primary-foreground/80">/month</span>
          </p>
          <ul className="grid gap-2 sm:grid-cols-2">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Check className="size-4" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <Link
          href="/contact?plan=pro"
          className={cn(
            buttonVariants({ size: 'lg' }),
            'h-12 bg-card px-8 text-base font-semibold text-primary hover:bg-card/90',
          )}
        >
          {t('goPro')}
        </Link>
      </div>
    </section>
  )
}
