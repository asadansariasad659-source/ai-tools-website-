'use client'

import { useEffect, useRef, useState } from 'react'
import { Mic, Play, RefreshCw, Square, ShieldCheck, QrCode, Volume2 } from 'lucide-react'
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

function Card({ emoji, title, sub, children }: { emoji: string; title: string; sub: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-2xl shadow-lg shadow-violet-200">{emoji}</span>
        <div><h2 className="text-lg font-extrabold leading-tight">{title}</h2><p className="text-sm text-muted-foreground">{sub}</p></div>
      </div>
      {children}
    </div>
  )
}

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
  const [password, setPassword] = useState(() => makePassword(12, { upper: true, lower: true, digits: true, symbols: true }))
  const strength = length < 8 ? 'Weak' : length < 12 ? 'Good' : 'Strong 💪'
  const gen = () => setPassword(makePassword(length, opts))
  useEffect(() => { gen() }, [length, opts])
  return (
    <Card emoji="🔐" title="Password Generator" sub="Strong, safe & unique password in 1 tap">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <Label className="font-semibold">Length: {length}</Label>
          <Slider min={6} max={32} step={1} value={[length]} onValueChange={([v]) => setLength(v)} />
          <div className="flex justify-between text-xs text-muted-foreground"><span>6 - Short</span><span>32 - Super Strong</span></div>
        </div>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(sets) as (keyof typeof sets)[]).map((k) => (
            <button key={k} type="button" onClick={() => setOpts({ ...opts, [k]: !opts[k] })} aria-pressed={opts[k]} className={`rounded-full border-2 px-4 py-2 text-sm font-semibold transition-all active:scale-95 ${opts[k] ? 'border-violet-600 bg-violet-600 text-white shadow-md' : 'border-slate-200 bg-white'}`}>
              {k === 'upper' ? 'ABC' : k === 'lower' ? 'abc' : k === 'digits' ? '123' : '#$&'} {opts[k] ? '✓' : ''}
            </button>
          ))}
        </div>
        <Button type="button" onClick={gen} className="h-12 w-full rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 font-bold shadow-lg shadow-violet-200 active:scale-[0.98] sm:w-auto sm:px-10"><RefreshCw /> New Password</Button>
      </div>
      <ResultPanel>
        <p className="text-sm text-muted-foreground">Your password - Strength: <strong className="text-violet-700">{strength}</strong></p>
        <p className="break-all rounded-2xl bg-white p-4 font-mono text-lg font-bold shadow-sm sm:text-xl">{password}</p>
        <div className="flex flex-wrap gap-2"><CopyButton text={password} /><DownloadButton onClick={() => downloadText(password, 'password.txt')} label="Download" /></div>
        <p className="text-xs text-muted-foreground">⚠️ Never share your password with anyone. This is generated on your device only.</p>
      </ResultPanel>
    </Card>
  )
}

export function QrCodeGenerator() {
  const [text, setText] = useState('https://example.com')
  const [size, setSize] = useState(256)
  const [fg, setFg] = useState('#7c3aed')
  const url = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&color=${fg.replace('#', '')}&data=${encodeURIComponent(text || ' ')}`
  return (
    <Card emoji="📷" title="QR Code Generator" sub="Link, text ya number ka QR banao">
      <AreaField id="qr-text" label="Text / Link" value={text} onChange={(e) => setText(e.target.value)} placeholder="https://your-link.com" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2"><Label className="font-semibold">Size: {size}px</Label><Slider min={128} max={512} step={32} value={[size]} onValueChange={([v]) => setSize(v)} /></div>
        <div className="flex flex-col gap-2"><Label htmlFor="qr-color" className="font-semibold">QR Colour</Label><input id="qr-color" type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="h-12 w-full cursor-pointer rounded-2xl border-2 bg-white p-1" /></div>
      </div>
      <ResultPanel>
        <div className="flex flex-col items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt="QR Code" width={size} height={size} className="rounded-2xl border-2 border-violet-100 bg-white p-3 shadow-md" />
          <div className="flex flex-wrap justify-center gap-2">
            <CopyButton text={text} label="Copy text" />
            <DownloadButton onClick={async () => { try { const r = await fetch(url); downloadBlob(await r.blob(), 'qr-code.png') } catch { toast.error('Download failed') } }} label="Download QR" />
          </div>
        </div>
      </ResultPanel>
    </Card>
  )
}

export function TextToSpeech() {
  const [text, setText] = useState('Hello! Welcome to my website. This is a free text to speech tool.')
  const [voice, setVoice] = useState('female')
  const [loading, setLoading] = useState(false)
  const [audio, setAudio] = useState<{ blob: Blob; url: string } | null>(null)
  const audioRef = useRef<HTMLAudioElement>(null)
  const voices = ['female', 'male']
  return (
    <Card emoji="🔊" title="Text to Speech" sub="Text likho, awaz suno">
      <form className="flex flex-col gap-4" onSubmit={async (e) => {
        e.preventDefault()
        if (!text.trim()) return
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
        } finally { setLoading(false) }
      }}>
        <AreaField id="tts" label="Text" value={text} onChange={(e) => setText(e.target.value)} maxLength={2000} required />
        <SelectField id="voice" label="Voice" value={voice} onChange={setVoice} options={voices.map((v) => ({ value: v, label: v[0].toUpperCase() + v.slice(1) }))} className="sm:max-w-xs" />
        <p className="text-xs text-muted-foreground">{text.length} / 2000 characters</p>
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
    </Card>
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
  const [lang, setLang] = useState('ur-PK')
  const recRef = useRef<Recognition | null>(null)
  const start = () => {
    const W = window as unknown as { webkitSpeechRecognition?: new () => Recognition; SpeechRecognition?: new () => Recognition }
    const Ctor = W.SpeechRecognition || W.webkitSpeechRecognition
    if (!Ctor) { toast.error('Your browser does not support speech recognition. Try Chrome.'); return }
    const rec = new Ctor()
    rec.lang = lang
    rec.continuous = true
    rec.interimResults = true
    rec.onresult = (e) => {
      let final = ''
      let inter = ''
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i]
        if (r.isFinal) final += r[0].transcript
        else inter += r[0].transcript
      }
      if (final) setText((t) => t + final)
      setInterim(inter)
    }
    rec.onerror = (e) => { toast.error('Mic error: ' + e.error); setListening(false) }
    rec.onend = () => setListening(false)
    recRef.current = rec
    rec.start()
    setListening(true)
  }
  const stop = () => { recRef.current?.stop(); setListening(false); setInterim('') }
  return (
    <Card emoji="🎤" title="Speech to Text" sub="Bolo, likha hua aa jayega - Urdu + English">
      <SelectField id="stt-lang" label="Language" value={lang} onChange={setLang} options={[{ value: 'ur-PK', label: 'Urdu (Pakistan)' }, { value: 'en-US', label: 'English (US)' }, { value: 'en-GB', label: 'English (UK)' }]} className="sm:max-w-xs" />
      <div className="flex flex-wrap gap-2">
        {!listening ? (
          <Button type="button" onClick={start} className="h-12 rounded-full bg-gradient-to-r from-red-500 to-rose-600 px-8 font-bold shadow-lg shadow-red-200 active:scale-95"><Mic /> Start Listening</Button>
        ) : (
          <Button type="button" onClick={stop} variant="destructive" className="h-12 rounded-full px-8 font-bold active:scale-95"><Square /> Stop</Button>
        )}
        {text && <Button type="button" variant="outline" onClick={() => { setText(''); setInterim('') }} className="h-12 rounded-full px-6 font-semibold">Clear</Button>}
      </div>
      {listening && <p className="animate-pulse text-sm font-semibold text-red-600">🔴 Listening... bolo abhi</p>}
      <ResultPanel>
        <p className="min-h-[100px] whitespace-pre-wrap leading-relaxed">{text}{interim && <span className="text-muted-foreground">{interim}</span>}{!text && !interim && 'Yahan tumhari awaz likhi hui aayegi...'}</p>
        <div className="flex flex-wrap gap-2"><CopyButton text={text} /><DownloadButton onClick={() => downloadText(text, 'speech-to-text.txt')} /></div>
      </ResultPanel>
    </Card>
  )
}
