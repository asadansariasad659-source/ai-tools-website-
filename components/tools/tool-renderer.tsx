'use client'

import dynamic from 'next/dynamic'
import { Loader2 } from 'lucide-react'
import type { Rates } from '@/components/tools/calculators'

const loading = () => (
  <div className="flex min-h-64 items-center justify-center">
    <Loader2 className="size-6 animate-spin text-primary" aria-hidden="true" />
    <span className="sr-only">Loading tool</span>
  </div>
)

const ai = () => import('@/components/tools/ai-text-tools')
const img = () => import('@/components/tools/image-tools')
const canvas = () => import('@/components/tools/canvas-makers')
const docs = () => import('@/components/tools/document-tools')
const calc = () => import('@/components/tools/calculators')
const util = () => import('@/components/tools/utility-tools')


const registry: Record<string, React.ComponentType<{ initialRates?: Rates }>> = {
  'ai-image-generator': dynamic(() => img().then((m) => m.AiImageGenerator), { ssr: false, loading }),
  'background-remover': dynamic(() => img().then((m) => m.BackgroundRemover), { ssr: false, loading }),
  'photo-enhancer': dynamic(() => img().then((m) => m.PhotoEnhancer), { ssr: false, loading }),
  'image-compressor': dynamic(() => img().then((m) => m.ImageCompressor), { ssr: false, loading }),
  'youtube-thumbnail-maker': dynamic(() => canvas().then((m) => m.YoutubeThumbnailMaker), { ssr: false, loading }),
  'wedding-card-maker': dynamic(() => canvas().then((m) => m.WeddingCardMaker), { ssr: false, loading }),
  'poster-maker': dynamic(() => canvas().then((m) => m.PosterMaker), { ssr: false, loading }),
  'logo-maker': dynamic(() => canvas().then((m) => m.LogoMaker), { ssr: false, loading }),
  'youtube-title-generator': dynamic(() => ai().then((m) => m.YoutubeTitleGenerator), { ssr: false, loading }),
  'ai-story-essay-writer': dynamic(() => ai().then((m) => m.StoryEssayWriter), { ssr: false, loading }),
  'business-name-generator': dynamic(() => ai().then((m) => m.BusinessNameGenerator), { ssr: false, loading }),
  'baby-name-generator': dynamic(() => ai().then((m) => m.BabyNameGenerator), { ssr: false, loading }),
  'caption-generator': dynamic(() => ai().then((m) => m.CaptionGenerator), { ssr: false, loading }),
  'application-writer': dynamic(() => ai().then((m) => m.ApplicationWriter), { ssr: false, loading }),
  'whatsapp-message-maker': dynamic(() => ai().then((m) => m.WhatsappMessageMaker), { ssr: false, loading }),
  'resume-maker': dynamic(() => docs().then((m) => m.ResumeMaker), { ssr: false, loading }),
  'ats-resume-checker': dynamic(() => docs().then((m) => m.AtsResumeChecker), { ssr: false, loading }),
  'invoice-maker': dynamic(() => docs().then((m) => m.InvoiceMaker), { ssr: false, loading }),
  'pdf-tools': dynamic(() => docs().then((m) => m.PdfTools), { ssr: false, loading }),
  'currency-converter': dynamic(() => calc().then((m) => m.CurrencyConverter), { ssr: false, loading }),
  'zakat-calculator': dynamic(() => calc().then((m) => m.ZakatCalculator), { ssr: false, loading }),
  'loan-emi-calculator': dynamic(() => calc().then((m) => m.LoanEmiCalculator), { ssr: false, loading }),
  'tip-calculator': dynamic(() => calc().then((m) => m.TipCalculator), { ssr: false, loading }),
  'age-calculator': dynamic(() => calc().then((m) => m.AgeCalculator), { ssr: false, loading }),
  'bmi-calculator': dynamic(() => calc().then((m) => m.BmiCalculator), { ssr: false, loading }),
  'unit-converter': dynamic(() => calc().then((m) => m.UnitConverter), { ssr: false, loading }),
  'password-generator': dynamic(() => util().then((m) => m.PasswordGenerator), { ssr: false, loading }),
  'qr-code-generator': dynamic(() => util().then((m) => m.QrCodeGenerator), { ssr: false, loading }),
  'text-to-speech': dynamic(() => util().then((m) => m.TextToSpeech), { ssr: false, loading }),
  'speech-to-text': dynamic(() => util().then((m) => m.SpeechToText), { ssr: false, loading }),
}

export function ToolRenderer({ slug, initialRates }: { slug: string; initialRates?: Rates }) {
  const Component = registry[slug]
  if (!Component) return null
  return <Component initialRates={initialRates} />
}
