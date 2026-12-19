import type { Metadata } from 'next'
import { ToolsExplorer } from '@/components/tools-explorer'

export const metadata: Metadata = {
  title: 'All 30 Free Online Tools',
  description:
    'Browse all 30 free tools: AI image generator, background remover, resume maker, ATS checker, currency converter, Zakat calculator, QR code generator and more.',
  alternates: { canonical: '/tools' },
}

export default function ToolsPage() {
  return <ToolsExplorer showHero={false} />
}
