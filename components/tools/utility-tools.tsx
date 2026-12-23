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

export function TextToSpeech() {
  const [text, setText] = useState('Hello! Welcome to my website. This is a free text to speech tool.')
  const [voice, setVoice] = useState('female')
  const [loading, setLoading] = useState(false)
  const [audio, setAudio] = useState<{ blob: Blob; url: string } | null>(null)
  const audioRef = useRef<HTMLAudioElement>(null)
  const voices = ['female', 'male']
  return (
    <Card emoji="🔊" title="Text to Speech" sub="Text enter, awaz suno">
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


export function QrCodeGenerator(){
const [qrType,setQrType]=useState("link");
const [text,setText]=useState("https://worldaitools.com");
const [wifiName,setWifiName]=useState("My WiFi");
const [wifiPass,setWifiPass]=useState("12345678");
const [phone,setPhone]=useState("+971501234567");
const [waMsg,setWaMsg]=useState("Hello, I want to order");
const [vName,setVName]=useState("Asad Ali");
const [vPhone,setVPhone]=useState("+971501234567");
const [vEmail,setVEmail]=useState("asad.ali@gmail.com");
const [fg,setFg]=useState("#000000");
const [bg,setBg]=useState("#ffffff");
const [size,setSize]=useState("512");
const [frame,setFrame]=useState("border");
const [margin,setMargin]=useState("10");
function getData(){
if(qrType==="link"||qrType==="text") return text||"https://worldaitools.com";
if(qrType==="wifi") return `WIFI:T:WPA;S:${wifiName};P:${wifiPass};;`;
if(qrType==="whatsapp") return `https://wa.me/${phone.replace(/[^0-9]/g,"")}?text=${encodeURIComponent(waMsg)}`;
if(qrType==="phone") return `tel:${phone}`;
if(qrType==="vcard") return `BEGIN:VCARD\nVERSION:3.0\nFN:${vName}\nTEL:${vPhone}\nEMAIL:${vEmail}\nEND:VCARD`;
return text;
}
const data=getData();
const fgClean=fg.replace("#","");
const bgClean=bg.replace("#","");
const qrUrl=`https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&margin=${margin}&color=${fgClean}&bgcolor=${bgClean}&data=${encodeURIComponent(data)}`;
async function downloadQR(){
try{
const res=await fetch(qrUrl);
const blob=await res.blob();
const url=URL.createObjectURL(blob);
const a=document.createElement("a");
a.href=url; a.download=`qr-code-${qrType}.png`; a.click();
URL.revokeObjectURL(url);
}catch(e){ window.open(qrUrl,"_blank"); }
}
function copyLink(){ navigator.clipboard?.writeText(data); alert("Copied"); }
const inputCls="w-full border p-3 rounded-xl text-sm";
const types=[["link","Link"],["text","Text"],["wifi","WiFi"],["whatsapp","WhatsApp"],["phone","Phone"],["vcard","Contact Card"]];
const frameCls=frame==="border"?"border-4 border-black rounded-2xl p-3 bg-white":frame==="scan"?"border-4 border-dashed border-black rounded-2xl p-3 bg-white":"";
return <div className="min-h-screen bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-500 p-3 sm:p-6 -m-4"><div className="max-w-5xl mx-auto"><div className="text-center text-white mb-5"><div className="inline-flex items-center gap-2 bg-white/20 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest">100% FREE - NO WATERMARK - HD DOWNLOAD</div><h1 className="text-3xl sm:text-5xl font-black mt-4">QR Code Generator <span className="text-yellow-300">Pro</span></h1><p className="text-white/90 mt-2 text-sm">Create Link, WiFi, WhatsApp, Phone & Contact QR in seconds.</p></div><div className="bg-white rounded-[24px] shadow-2xl p-4 sm:p-6"><div className="grid md:grid-cols-2 gap-6"><div className="space-y-4"><div><p className="font-bold text-sm mb-2">QR Type</p><div className="flex gap-2 flex-wrap">{types.map(([k,label]:any)=><button key={k} onClick={()=>setQrType(k)} className={qrType===k?"px-4 py-2 rounded-full bg-black text-white text-xs font-bold":"px-4 py-2 rounded-full border text-xs font-bold"}>{label}</button>)}</div></div>{(qrType==="link"||qrType==="text") && <input value={text} onChange={e=>setText(e.target.value)} placeholder={qrType==="link"?"Enter Link - https://...":"Enter Text"} className={inputCls}/>}{qrType==="wifi" && <><input value={wifiName} onChange={e=>setWifiName(e.target.value)} placeholder="WiFi Name" className={inputCls}/><input value={wifiPass} onChange={e=>setWifiPass(e.target.value)} placeholder="WiFi Password" className={inputCls}/></>}{qrType==="whatsapp" && <><input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="WhatsApp Number - +971..." className={inputCls}/><input value={waMsg} onChange={e=>setWaMsg(e.target.value)} placeholder="Message" className={inputCls}/></>}{qrType==="phone" && <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Phone Number" className={inputCls}/>}{qrType==="vcard" && <><input value={vName} onChange={e=>setVName(e.target.value)} placeholder="Full Name" className={inputCls}/><input value={vPhone} onChange={e=>setVPhone(e.target.value)} placeholder="Phone" className={inputCls}/><input value={vEmail} onChange={e=>setVEmail(e.target.value)} placeholder="Email" className={inputCls}/></>}<div className="grid grid-cols-2 gap-3"><div><label className="text-xs font-bold">QR Colour</label><div className="flex gap-2 items-center mt-1"><input type="color" value={fg} onChange={e=>setFg(e.target.value)} className="w-12 h-10 rounded cursor-pointer"/><span className="text-xs font-bold">{fg}</span></div></div><div><label className="text-xs font-bold">Background</label><div className="flex gap-2 items-center mt-1"><input type="color" value={bg} onChange={e=>setBg(e.target.value)} className="w-12 h-10 rounded cursor-pointer"/><span className="text-xs font-bold">{bg}</span></div></div></div><div className="grid grid-cols-2 gap-3"><div><label className="text-xs font-bold">Size</label><select value={size} onChange={e=>setSize(e.target.value)} className={inputCls}><option value="256">256 x 256</option><option value="512">512 x 512 - HD</option><option value="1024">1024 x 1024 - Print</option></select></div><div><label className="text-xs font-bold">Frame</label><select value={frame} onChange={e=>setFrame(e.target.value)} className={inputCls}><option value="none">No Frame</option><option value="border">Black Border</option><option value="scan">Dashed Frame</option></select></div></div><div className="flex gap-2"><button onClick={downloadQR} className="flex-1 bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white py-3.5 rounded-2xl font-black">Download PNG - FREE</button><button onClick={copyLink} className="px-5 py-3.5 rounded-2xl border font-bold">Copy Data</button></div><p className="text-xs text-gray-500 text-center">Tip: WiFi QR ko scan karte hi phone WiFi se connect ho jayega.</p></div><div className="bg-gray-50 rounded-2xl p-5 flex flex-col items-center justify-center"><div className={frameCls}><img src={qrUrl} alt="QR Code" className="w-[260px] h-[260px] sm:w-[300px] sm:h-[300px] object-contain" /></div>{frame==="scan" && <p className="font-black text-sm mt-3 tracking-widest">SCAN ME</p>}<p className="text-xs text-gray-500 mt-3 break-all text-center max-w-[280px]">{data}</p><p className="text-xs font-bold mt-2">Size: {size} x {size} | Type: {qrType}</p></div></div></div></div></div>}

export const QRCodeGenerator = QrCodeGenerator;
