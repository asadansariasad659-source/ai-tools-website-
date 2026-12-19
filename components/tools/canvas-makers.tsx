'use client'

import { useEffect, useRef, useState } from 'react'
import { ChoiceGroup, DownloadButton, Field, ResultPanel, downloadCanvas, wrapText } from '@/components/tools/shared'

const HEADING = '"Bricolage Grotesque", "Arial Black", sans-serif'
const BODY = '"Plus Jakarta Sans", Arial, sans-serif'
const SERIF = 'Georgia, "Times New Roman", serif'

function useCanvas(draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void, deps: unknown[], w: number, h: number) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')!
    const run = () => {
      ctx.clearRect(0, 0, w, h)
      draw(ctx, w, h)
    }
    run()
    document.fonts?.ready.then(run)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return ref
}

function Preview({ canvasRef, label, filename, ratio }: { canvasRef: React.RefObject<HTMLCanvasElement | null>; label: string; filename: string; ratio: string }) {
  return (
    <ResultPanel>
      <canvas ref={canvasRef} role="img" aria-label={label} className="h-auto w-full rounded-xl shadow-md" style={{ aspectRatio: ratio }} />
      <DownloadButton onClick={() => downloadCanvas(canvasRef.current, filename)} label="Download PNG" />
    </ResultPanel>
  )
}

function fitText(ctx: CanvasRenderingContext2D, text: string, font: (size: number) => string, maxW: number, maxH: number, start: number, lineH = 1.1) {
  let size = start
  let lines: string[] = []
  while (size > 16) {
    ctx.font = font(size)
    lines = wrapText(ctx, text, maxW)
    if (lines.length * size * lineH <= maxH && lines.every((l) => ctx.measureText(l).width <= maxW)) break
    size -= 4
  }
  return { size, lines }
}

const thumbStyles = {
  Bold: { bg: ['#ff1f3d', '#ff8a00'], text: '#ffffff', stroke: '#000000', accent: '#ffe600' },
  Gaming: { bg: ['#0f0c29', '#7b2ff7'], text: '#39ff14', stroke: '#000000', accent: '#ff00d4' },
  Clean: { bg: ['#ffffff', '#dbe4ff'], text: '#1a1d2e', stroke: '#ffffff', accent: '#3b5bdb' },
  Money: { bg: ['#064e3b', '#10b981'], text: '#fff700', stroke: '#000000', accent: '#ffffff' },
} as const

export function YoutubeThumbnailMaker() {
  const [title, setTitle] = useState('I Tried This For 30 Days')
  const [tag, setTag] = useState('SHOCKING!')
  const [style, setStyle] = useState<keyof typeof thumbStyles>('Bold')
  const ref = useCanvas(
    (ctx, w, h) => {
      const s = thumbStyles[style]
      const g = ctx.createLinearGradient(0, 0, w, h)
      g.addColorStop(0, s.bg[0])
      g.addColorStop(1, s.bg[1])
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)
      ctx.globalAlpha = 0.12
      ctx.fillStyle = s.accent
      for (let i = -h; i < w; i += 90) {
        ctx.beginPath()
        ctx.moveTo(i, 0)
        ctx.lineTo(i + 40, 0)
        ctx.lineTo(i + 40 + h, h)
        ctx.lineTo(i + h, h)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      const { size, lines } = fitText(ctx, title.toUpperCase(), (n) => `800 ${n}px ${HEADING}`, w - 140, h - 260, 150)
      ctx.textBaseline = 'top'
      ctx.lineJoin = 'round'
      const top = (h - lines.length * size * 1.05) / 2 + 30
      lines.forEach((line, i) => {
        const y = top + i * size * 1.05
        ctx.lineWidth = size / 6
        ctx.strokeStyle = s.stroke
        ctx.strokeText(line, 70, y)
        ctx.fillStyle = i === lines.length - 1 ? s.accent : s.text
        ctx.fillText(line, 70, y)
      })
      if (tag) {
        ctx.font = `800 52px ${HEADING}`
        const tw = ctx.measureText(tag.toUpperCase()).width + 48
        ctx.save()
        ctx.translate(70, 60)
        ctx.rotate(-0.04)
        ctx.fillStyle = s.accent
        ctx.fillRect(0, 0, tw, 76)
        ctx.fillStyle = style === 'Clean' ? '#ffffff' : '#000000'
        ctx.fillText(tag.toUpperCase(), 24, 12)
        ctx.restore()
      }
    },
    [title, tag, style],
    1280,
    720,
  )
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="title" label="Video title" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={80} />
        <Field id="tag" label="Badge text (optional)" value={tag} onChange={(e) => setTag(e.target.value)} maxLength={20} />
      </div>
      <ChoiceGroup label="Style" value={style} onChange={setStyle} options={Object.keys(thumbStyles) as (keyof typeof thumbStyles)[]} />
      <Preview canvasRef={ref} label={`YouTube thumbnail: ${title}`} filename="youtube-thumbnail.png" ratio="16 / 9" />
    </div>
  )
}

const cardThemes = {
  'Muslim / Nikah': { bg: '#0b3d2e', frame: '#d4af37', text: '#fdf6e3', sub: '#e9d9a6', heading: 'Nikah Ceremony', top: 'بسم الله الرحمن الرحيم', invite: 'With the blessings of Allah, we invite you to the Nikah of' },
  'Hindu / Shaadi': { bg: '#8b0000', frame: '#ffb627', text: '#fff4e0', sub: '#ffd27a', heading: 'Shubh Vivah', top: '॥ श्री गणेशाय नमः ॥', invite: 'With the blessings of Lord Ganesha, we invite you to the wedding of' },
  'Christian / Wedding': { bg: '#f7f4ef', frame: '#9a8c73', text: '#2f2a24', sub: '#6d6356', heading: 'Holy Matrimony', top: 'What God has joined together', invite: 'Together with their families, request the honour of your presence at the marriage of' },
  Western: { bg: '#1f2a44', frame: '#e6c79c', text: '#ffffff', sub: '#e6c79c', heading: 'Save the Date', top: 'We are getting married', invite: 'Please join us to celebrate the wedding of' },
} as const

export function WeddingCardMaker() {
  const [theme, setTheme] = useState<keyof typeof cardThemes>('Muslim / Nikah')
  const [groom, setGroom] = useState('Ahmed')
  const [bride, setBride] = useState('Fatima')
  const [date, setDate] = useState('2026-12-25')
  const [place, setPlace] = useState('Pearl Continental, Lahore')
  const ref = useCanvas(
    (ctx, w, h) => {
      const t = cardThemes[theme]
      ctx.fillStyle = t.bg
      ctx.fillRect(0, 0, w, h)
      ctx.strokeStyle = t.frame
      ctx.lineWidth = 6
      ctx.strokeRect(40, 40, w - 80, h - 80)
      ctx.lineWidth = 2
      ctx.strokeRect(60, 60, w - 120, h - 120)
      for (const [x, y] of [[60, 60], [w - 60, 60], [60, h - 60], [w - 60, h - 60]]) {
        ctx.beginPath()
        ctx.arc(x, y, 18, 0, Math.PI * 2)
        ctx.fillStyle = t.frame
        ctx.fill()
      }
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      const cx = w / 2
      ctx.fillStyle = t.sub
      ctx.font = `italic 34px ${SERIF}`
      ctx.fillText(t.top, cx, 170)
      ctx.fillStyle = t.frame
      ctx.font = `700 64px ${SERIF}`
      ctx.fillText(t.heading, cx, 270)
      ctx.fillStyle = t.text
      ctx.font = `26px ${BODY}`
      wrapText(ctx, t.invite, w - 260).forEach((l, i) => ctx.fillText(l, cx, 370 + i * 38))
      ctx.fillStyle = t.text
      ctx.font = `italic 700 96px ${SERIF}`
      ctx.fillText(groom || 'Groom', cx, 560)
      ctx.fillStyle = t.frame
      ctx.font = `italic 56px ${SERIF}`
      ctx.fillText('&', cx, 660)
      ctx.fillStyle = t.text
      ctx.font = `italic 700 96px ${SERIF}`
      ctx.fillText(bride || 'Bride', cx, 760)
      ctx.strokeStyle = t.frame
      ctx.beginPath()
      ctx.moveTo(cx - 160, 860)
      ctx.lineTo(cx + 160, 860)
      ctx.stroke()
      const d = date ? new Date(`${date}T00:00:00`) : null
      ctx.fillStyle = t.sub
      ctx.font = `600 34px ${BODY}`
      ctx.fillText(d ? d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : 'Date', cx, 930)
      ctx.fillStyle = t.text
      ctx.font = `30px ${BODY}`
      wrapText(ctx, place || 'Venue', w - 260).forEach((l, i) => ctx.fillText(l, cx, 1000 + i * 42))
    },
    [theme, groom, bride, date, place],
    900,
    1200,
  )
  return (
    <div className="flex flex-col gap-6">
      <ChoiceGroup label="Card type" value={theme} onChange={setTheme} options={Object.keys(cardThemes) as (keyof typeof cardThemes)[]} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="groom" label="Groom name" value={groom} onChange={(e) => setGroom(e.target.value)} maxLength={40} />
        <Field id="bride" label="Bride name" value={bride} onChange={(e) => setBride(e.target.value)} maxLength={40} />
        <Field id="date" label="Date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <Field id="place" label="Venue" value={place} onChange={(e) => setPlace(e.target.value)} maxLength={80} />
      </div>
      <div className="mx-auto w-full max-w-md">
        <Preview canvasRef={ref} label={`Wedding card for ${groom} and ${bride}`} filename="wedding-card.png" ratio="3 / 4" />
      </div>
    </div>
  )
}

const posterThemes = {
  Red: ['#e11d48', '#fde047', '#ffffff'],
  Blue: ['#1d4ed8', '#22d3ee', '#ffffff'],
  Green: ['#15803d', '#bef264', '#ffffff'],
  Black: ['#111827', '#f59e0b', '#ffffff'],
} as const

export function PosterMaker() {
  const [shop, setShop] = useState('Ali Fashion House')
  const [offer, setOffer] = useState('50% OFF')
  const [details, setDetails] = useState('On all summer collection. This weekend only!')
  const [contact, setContact] = useState('0300 1234567')
  const [theme, setTheme] = useState<keyof typeof posterThemes>('Red')
  const ref = useCanvas(
    (ctx, w, h) => {
      const [bg, accent, text] = posterThemes[theme]
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = accent
      ctx.globalAlpha = 0.18
      for (let r = 0; r < 6; r++) {
        ctx.beginPath()
        ctx.arc(w / 2, h * 0.46, 180 + r * 120, 0, Math.PI * 2)
        ctx.lineWidth = 30
        ctx.strokeStyle = accent
        ctx.stroke()
      }
      ctx.globalAlpha = 1
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillStyle = text
      ctx.font = `800 64px ${HEADING}`
      wrapText(ctx, shop.toUpperCase(), w - 120).slice(0, 2).forEach((l, i) => ctx.fillText(l, w / 2, 130 + i * 72))
      ctx.fillStyle = accent
      ctx.fillRect(w / 2 - 170, 250, 340, 64)
      ctx.fillStyle = bg
      ctx.font = `800 40px ${HEADING}`
      ctx.fillText('MEGA SALE', w / 2, 284)
      const { size, lines } = fitText(ctx, offer.toUpperCase(), (n) => `800 ${n}px ${HEADING}`, w - 120, 380, 240, 1)
      ctx.font = `800 ${size}px ${HEADING}`
      ctx.fillStyle = accent
      const top = 560 - ((lines.length - 1) * size) / 2
      lines.forEach((l, i) => ctx.fillText(l, w / 2, top + i * size))
      ctx.fillStyle = text
      ctx.font = `600 38px ${BODY}`
      wrapText(ctx, details, w - 160).slice(0, 3).forEach((l, i) => ctx.fillText(l, w / 2, 840 + i * 50))
      ctx.fillStyle = text
      ctx.fillRect(0, h - 120, w, 120)
      ctx.fillStyle = bg
      ctx.font = `800 44px ${HEADING}`
      ctx.fillText(contact ? `Call / WhatsApp: ${contact}` : 'Visit us today!', w / 2, h - 60)
    },
    [shop, offer, details, contact, theme],
    1080,
    1350,
  )
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="shop" label="Shop name" value={shop} onChange={(e) => setShop(e.target.value)} maxLength={40} />
        <Field id="offer" label="Main offer" value={offer} onChange={(e) => setOffer(e.target.value)} maxLength={24} />
        <Field id="details" label="Details" value={details} onChange={(e) => setDetails(e.target.value)} maxLength={100} />
        <Field id="contact" label="Phone (optional)" value={contact} onChange={(e) => setContact(e.target.value)} maxLength={24} />
      </div>
      <ChoiceGroup label="Colour" value={theme} onChange={setTheme} options={Object.keys(posterThemes) as (keyof typeof posterThemes)[]} />
      <div className="mx-auto w-full max-w-md">
        <Preview canvasRef={ref} label={`Sale poster for ${shop}`} filename="sale-poster.png" ratio="4 / 5" />
      </div>
    </div>
  )
}

const logoPalettes = ['#3b5bdb', '#7048e8', '#e8590c', '#0ca678', '#c2255c', '#1a1d2e'] as const
const logoShapes = ['Circle', 'Rounded', 'Hexagon'] as const

export function LogoMaker() {
  const [name, setName] = useState('Nova Studio')
  const [tagline, setTagline] = useState('Design that speaks')
  const [color, setColor] = useState<string>(logoPalettes[0])
  const [shape, setShape] = useState<(typeof logoShapes)[number]>('Rounded')
  const ref = useCanvas(
    (ctx, w, h) => {
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, w, h)
      const cx = w / 2
      const cy = 330
      const r = 170
      ctx.fillStyle = color
      ctx.beginPath()
      if (shape === 'Circle') ctx.arc(cx, cy, r, 0, Math.PI * 2)
      else if (shape === 'Rounded') ctx.roundRect(cx - r, cy - r, r * 2, r * 2, 70)
      else for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i - Math.PI / 2
        ctx[i ? 'lineTo' : 'moveTo'](cx + r * Math.cos(a), cy + r * Math.sin(a))
      }
      ctx.closePath()
      ctx.fill()
      ctx.fillStyle = '#ffffff'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.font = `800 210px ${HEADING}`
      ctx.fillText((name.trim()[0] ?? 'A').toUpperCase(), cx, cy + 12)
      ctx.fillStyle = '#1a1d2e'
      const { size } = fitText(ctx, name, (n) => `800 ${n}px ${HEADING}`, w - 100, 100, 92)
      ctx.font = `800 ${size}px ${HEADING}`
      ctx.fillText(name || 'Brand', cx, 640)
      ctx.fillStyle = '#6b7280'
      ctx.font = `500 34px ${BODY}`
      ctx.fillText(tagline.toUpperCase(), cx, 720)
    },
    [name, tagline, color, shape],
    1000,
    820,
  )
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label="Business name" value={name} onChange={(e) => setName(e.target.value)} maxLength={30} />
        <Field id="tagline" label="Tagline" value={tagline} onChange={(e) => setTagline(e.target.value)} maxLength={40} />
      </div>
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-sm font-medium">Colour</legend>
        <div className="flex flex-wrap gap-2">
          {logoPalettes.map((c) => (
            <button
              key={c}
              type="button"
              aria-label={`Colour ${c}`}
              aria-pressed={color === c}
              onClick={() => setColor(c)}
              className="size-10 rounded-full border-4 border-card ring-2 ring-transparent aria-pressed:ring-primary"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </fieldset>
      <ChoiceGroup label="Shape" value={shape} onChange={setShape} options={logoShapes} />
      <div className="mx-auto w-full max-w-md">
        <Preview canvasRef={ref} label={`Logo for ${name}`} filename="logo.png" ratio="1000 / 820" />
      </div>
    </div>
  )
}
