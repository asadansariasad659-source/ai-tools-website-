'use client'

import { useEffect, useRef, useState } from 'react'
import { Mic, Play, RefreshCw, Square } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import {
  AreaField,
  CopyButton,
  DownloadButton,
  ResultPanel,
  SelectField,
  SubmitButton,
  downloadBlob,
  downloadDataUrl,
  downloadText,
} from '@/components/tools/shared'

const sets = {
  upper: 'ABCDEFGHJKLMNPQRSTUVWXYZ',
  lower: 'abcdefghijkmnopqrstuvwxyz',
  digits: '23456789',
  symbols: '!@#$%^&*()-_=+[]{}?',
}

function makePassword(length: number, opts: Record<keyof typeof sets, boolean>) {
  const active = (Object.keys(sets) as (keyof typeof sets)[]).filter((k) => opts[k])
  const pool = active.map((k) => sets[k]).join('') || sets.lower
  const rand = (max: number) => {
    const buf = new Uint32Array(1)
    const limit = Math.floor(0xffffffff / max) * max
    do crypto.getRandomValues(buf)
    while (buf[0] >= limit)
    return buf[0] % max
  }
  const chars = active.map((k) => sets[k][rand(sets[k].length)])
  while (chars.length < length) chars.push(pool[rand(pool.length)])
  for (let i = chars.length - 1; i > 0; i--) {
    const j = rand(i + 1)
    ;[chars[i], chars[j]] = [chars[j], chars[i]]
  }
  return chars.slice(0, length).join('')
}

export function PasswordGenerator() {
  const [length, setLength] = useState(12)
  const [opts, setOpts] = useState({ upper: true, lower: true, digits: true, symbols: true })
  const [pw, setPw] = useState('')
  const generate = () => setPw(makePassword(length, opts))
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <Label htmlFor="len" className="flex justify-between">Length <span className="tabular-nums text-muted-foreground">{length}</span></Label>
        <Slider id="len" min={8} max={32} value={[length]} onValueChange={(v) => setLength(Array.isArray(v) ? v[0] : v)} aria-label="Password length" />
      </div>
      <fieldset className="flex flex-wrap gap-4">
        <legend className="sr-only">Character types</legend>
        {(Object.keys(sets) as (keyof typeof sets)[]).map((k) => (
          <label key={k} className="flex items-center gap-2 text-sm capitalize">
            <input type="checkbox" className="size-4 accent-primary" checked={opts[k]} onChange={(e) => setOpts({ ...opts, [k]: e.target.checked })} />
            {k === 'digits' ? 'Numbers' : k}
          </label>
        ))}
      </fieldset>
      <Button type="button" size="lg" className="h-11 self-start px-6 text-base" onClick={generate}>
        <RefreshCw aria-hidden="true" /> Generate strong password
      </Button>
      {pw && (
        <ResultPanel>
          <output className="rounded-xl border bg-card p-4 text-center font-mono text-2xl font-semibold tracking-wider break-all">{pw}</output>
          <div className="flex flex-wrap gap-2">
            <CopyButton text={pw} />
            <DownloadButton onClick={() => downloadText(pw, 'password.txt')} />
          </div>
        </ResultPanel>
      )}
    </div>
  )
}

export function QrCodeGenerator() {
  const [text, setText] = useState('https://worldaitools.com')
  const [url, setUrl] = useState<string | null>(null)
  useEffect(() => {
    let cancelled = false
    if (!text.trim()) { setUrl(null); return }
    import('qrcode').then((QR) =>
      QR.toDataURL(text, { width: 800, margin: 2, errorCorrectionLevel: 'M', color: { dark: '#1a1d2e', light: '#ffffff' } }).then((u) => !cancelled && setUrl(u)),
    )
    return () => { cancelled = true }
  }, [text])
  return (
    <div className="flex flex-col gap-6">
      <AreaField id="qr" label="Link or text" value={text} onChange={(e) => setText(e.target.value)} maxLength={1500} />
      {url && (
        <ResultPanel>
          <img src={url} alt={`QR code for ${text}`} className="mx-auto w-full max-w-64 rounded-xl border" />
          <div className="flex flex-wrap justify-center gap-2">
            <CopyButton text={text} label="Copy text" />
            <DownloadButton onClick={() => downloadDataUrl(url, 'qr-code.png')} label="Download PNG" />
          </div>
        </ResultPanel>
      )}
    </div>
  )
}

const voices = ['alloy', 'nova', 'shimmer', 'echo', 'onyx', 'fable'] as const

export function TextToSpeech() {
  const [text, setText] = useState('Welcome to World AI Tools. All the tools you need, in one free website.')
  const [voice, setVoice] = useState<string>('nova')
  const [audio, setAudio] = useState<{ blob: Blob; url: string } | null>(null)
  const [loading, setLoading] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  return (
    <div className="flex flex-col gap-6">
      <form
        className="flex flex-col gap-4"
        onSubmit={async (e) => {
          e.preventDefault()
          setLoading(true)
          try {
            const res = await fetch('/api/tts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text, voice }) })
            if (!res.ok) throw new Error((await res.json().catch(() => null))?.error ?? 'Failed')
            const blob = await res.blob()
            setAudio({ blob, url: URL.createObjectURL(blob) })
            setTimeout(() => audioRef.current?.play(), 50)
          } catch (err) {
            toast.error(err instanceof Error ? err.message : 'Failed')
            if ('speechSynthesis' in window) speechSynthesis.speak(new SpeechSynthesisUtterance(text))
          } finally {
            setLoading(false)
          }
        }}
      >
        <AreaField id="tts" label="Text" value={text} onChange={(e) => setText(e.target.value)} maxLength={2000} required />
        <SelectField id="voice" label="Voice" value={voice} onChange={setVoice} options={voices.map((v) => ({ value: v, label: v[0].toUpperCase() + v.slice(1) }))} className="sm:max-w-xs" />
        <SubmitButton loading={loading}><Play aria-hidden="true" /> Play</SubmitButton>
      </form>
      {audio && (
        <ResultPanel>
          <audio ref={audioRef} src={audio.url} controls className="w-full" />
          <div className="flex flex-wrap gap-2">
            <CopyButton text={text} label="Copy text" />
            <DownloadButton onClick={() => downloadBlob(audio.blob, 'speech.mp3')} label="Download MP3" />
          </div>
        </ResultPanel>
      )}
    </div>
  )
}

type Recognition = {
  lang: string
  continuous: boolean
  interimResults: boolean
  start: () => void
  stop: () => void
  onresult: (e: { resultIndex: number; results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void
  onerror: (e: { error: string }) => void
  onend: () => void
}

export function SpeechToText() {
  const [text, setText] = useState('')
  const [interim, setInterim] = useState('')
  const [listening, setListening] = useState(false)
  const [lang, setLang] = useState('en-US')
  const recRef = useRef<Recognition | null>(null)

  const start = () => {
    const w = window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition }
    const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition
    if (!Ctor) return toast.error('Your browser does not support voice typing. Please use Chrome, Edge or Safari.')
    const rec = new Ctor()
    rec.lang = lang
    rec.continuous = true
    rec.interimResults = true
    rec.onresult = (e) => {
      let finalText = ''
      let interimText = ''
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i]
        if (r.isFinal) finalText += r[0].transcript + ' '
        else interimText += r[0].transcript
      }
      if (finalText) setText((t) => (t + ' ' + finalText).trim() + ' ')
      setInterim(interimText)
    }
    rec.onerror = (e) => {
      if (e.error === 'not-allowed') toast.error('Please allow microphone access to use voice typing.')
    }
    rec.onend = () => { setListening(false); setInterim('') }
    recRef.current = rec
    rec.start()
    setListening(true)
  }

  useEffect(() => () => recRef.current?.stop(), [])

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end gap-4">
        <SelectField id="lang" label="Language" value={lang} onChange={setLang} options={[{ value: 'en-US', label: 'English' }, { value: 'ur-PK', label: 'Urdu' }, { value: 'hi-IN', label: 'Hindi' }, { value: 'ar-SA', label: 'Arabic' }]} className="w-48" />
        <Button
          type="button"
          size="lg"
          variant={listening ? 'destructive' : 'default'}
          className="h-14 gap-2 rounded-full px-8 text-base"
          onClick={() => (listening ? recRef.current?.stop() : start())}
          aria-pressed={listening}
        >
          {listening ? <Square aria-hidden="true" /> : <Mic aria-hidden="true" />}
          {listening ? 'Stop' : 'Start speaking'}
        </Button>
      </div>
      <ResultPanel>
        <label htmlFor="stt" className="sr-only">Transcript</label>
        <textarea
          id="stt"
          value={text + interim}
          onChange={(e) => setText(e.target.value)}
          placeholder={listening ? 'Listening... speak now' : 'Press the mic and start speaking. Your words appear here.'}
          className="min-h-48 w-full rounded-xl border bg-card p-4 text-base leading-relaxed outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        />
        <div className="flex flex-wrap gap-2">
          <CopyButton text={text} />
          <DownloadButton onClick={() => downloadText(text, 'transcript.txt')} disabled={!text} />
          <Button variant="ghost" size="lg" className="h-10" onClick={() => setText('')}>Clear</Button>
        </div>
      </ResultPanel>
    </div>
  )
}
