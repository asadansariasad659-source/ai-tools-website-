'use client'

import { useEffect, useRef } from 'react'

const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT
const slots: Record<string, string | undefined> = {
  header: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HEADER,
  tool: process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOOL,
}

declare global {
  interface Window {
    adsbygoogle?: unknown[]
  }
}

/** Renders a Google AdSense unit only when NEXT_PUBLIC_ADSENSE_CLIENT and the slot ID are configured. */
export function AdSlot({ slot }: { slot: keyof typeof slots }) {
  const pushed = useRef(false)
  const slotId = slots[slot]

  useEffect(() => {
    if (!client || !slotId || pushed.current) return
    pushed.current = true
    try {
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch {}
  }, [slotId])

  if (!client || !slotId) return null

  return (
    <div className="mx-auto flex max-w-6xl justify-center px-4 py-2" aria-label="Advertisement">
      <ins
        className="adsbygoogle block w-full"
        data-ad-client={client}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  )
}
