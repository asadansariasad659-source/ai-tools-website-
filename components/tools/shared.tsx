

















'use client'

import { useState } from 'react'
import { Check, Copy, Download, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function downloadText(text: string, filename: string) {
  downloadBlob(new Blob([text], { type: 'text/plain;charset=utf-8' }), filename)
}

export function downloadDataUrl(dataUrl: string, filename: string) {
  const a = document.createElement('a')
  a.href = dataUrl
  a.download = filename
  a.click()
}

export function downloadCanvas(canvas: HTMLCanvasElement | null, filename: string, type = 'image/png') {
  if (!canvas) return
  canvas.toBlob((blob) => blob && downloadBlob(blob, filename), type, 0.95)
}

export async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  if (!res.ok) throw new Error((await res.json().catch(() => null))?.error ?? 'Failed')
  return res.json()
}

export function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

export function wrapText(ctx: CanvasRenderingContext2D, text: string, maxW: number) {
  const words = text.split(' ')
  const lines: string[] = []
  let line = ''
  for (const w of words) {
    const test = line ? line + ' ' + w : w
    if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w }
    else line = test
  }
  if (line) lines.push(line)
  return lines
}

export function CopyButton({ text, label = 'Copy', className }: { text: string; label?: string; className?: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <Button type="button" variant="outline" size="lg" className={cn('h-11 rounded-full border-2 bg-white/80 font-semibold shadow-sm backdrop-blur transition-all duration-200 hover:-translate-y-[1px] hover:border-violet-300 hover:shadow-md active:translate-y-0 active:scale-95', copied && 'border-green-500 bg-green-50 text-green-700 shadow-green-100', className)} disabled={!text}
      onClick={async () => { try { await navigator.clipboard.writeText(text); setCopied(true); toast.success('Copied! ✅'); setTimeout(() => setCopied(false), 2000) } catch { toast.error('Copy failed') } }}>
      {copied ? <Check className="text-green-600" /> : <Copy />} {copied ? 'Copied!' : label}
    </Button>
  )
}

export function DownloadButton({ onClick, label = 'Download', className, disabled }: { onClick: () => void; label?: string; className?: string; disabled?: boolean }) {
  return (
    <Button type="button" size="lg" className={cn('h-11 rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 font-semibold text-white shadow-[0_10px_25px_rgba(139,92,246,0.35)] transition-all duration-200 hover:-translate-y-[1px] hover:shadow-[0_15px_30px_rgba(139,92,246,0.45)] active:translate-y-0 active:scale-95', className)} onClick={onClick} disabled={disabled}>
      <Download /> {label}
    </Button>
  )
}

export function SubmitButton({ children, loading, className }: { children: React.ReactNode; loading?: boolean; className?: string }) {
  return (
    <Button type="submit" size="lg" className={cn('h-12 w-full rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-base font-bold text-white shadow-[0_10px_25px_rgba(139,92,246,0.35)] transition-all duration-200 hover:-translate-y-[1px] hover:shadow-[0_15px_30px_rgba(139,92,246,0.45)] active:translate-y-0 active:scale-[0.98] sm:w-auto sm:px-10', className)} disabled={loading}>
      {loading && <Loader2 className="animate-spin" />} {loading ? 'Please wait...' : children}
    </Button>
  )
}

export function ResultPanel({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('animate-in fade-in slide-in-from-bottom-2 rounded-[28px] border border-white bg-white/80 p-4 shadow-[0_20px_50px_rgba(139,92,246,0.10)] backdrop-blur sm:p-6', className)}>{children}</div>
}

export function Stat({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="py-1">
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className={cn('text-2xl font-extrabold tracking-tight sm:text-[32px] sm:leading-[1.1]', highlight && 'bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 bg-clip-text text-transparent')}>{value}</p>
    </div>
  )
}

export function Field({ id, label, className, ...props }: { id: string; label: string; className?: string } & React.ComponentProps<typeof Input>) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <Label htmlFor={id} className="font-semibold text-slate-700">{label}</Label>
      <Input id={id} className="h-12 rounded-2xl border-2 border-slate-200 bg-white shadow-sm transition-all placeholder:text-slate-400 focus-visible:border-violet-500 focus-visible:ring-4 focus-visible:ring-violet-100" {...props} />
    </div>
  )
}

export function AreaField({ id, label, className, ...props }: { id: string; label: string; className?: string } & React.ComponentProps<typeof Textarea>) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <Label htmlFor={id} className="font-semibold text-slate-700">{label}</Label>
      <Textarea id={id} className="min-h-[120px] rounded-2xl border-2 border-slate-200 bg-white shadow-sm transition-all placeholder:text-slate-400 focus-visible:border-violet-500 focus-visible:ring-4 focus-visible:ring-violet-100" {...props} />
    </div>
  )
}

export function SelectField({ id, label, value, onChange, options, className }: { id: string; label: string; value: string; onChange: (v: string) => void; options: readonly string[] | { value: string; label: string }[]; className?: string }) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <Label htmlFor={id} className="font-semibold text-slate-700">{label}</Label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="flex h-12 w-full rounded-2xl border-2 border-slate-200 bg-white px-3 text-sm font-medium shadow-sm outline-none transition-all focus:border-violet-500 focus:ring-4 focus:ring-violet-100">
        {options.map((o, i) => typeof o === 'string' ? <option key={Math.random().toString(36).slice(2)} value={o}>{o}</option> : <option key={Math.random().toString(36).slice(2)} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  )
}

export function ChoiceGroup({ label, value, onChange, options, className }: { label: string; value: string; onChange: (v: string) => void; options: readonly string[]; className?: string }) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <div className="flex flex-wrap gap-2">
        {options.map((o, i) => (
          <button key={Math.random().toString(36).slice(2)} type="button" onClick={() => onChange(o)} aria-pressed={value === o} className={cn('rounded-full border-2 px-4 py-2 text-sm font-semibold shadow-sm transition-all duration-200 hover:-translate-y-[1px] hover:shadow-md active:translate-y-0 active:scale-95', value === o ? 'border-transparent bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-[0_8px_20px_rgba(139,92,246,0.35)]' : 'border-slate-200 bg-white hover:border-violet-300')}>
            {o}
          </button>
        ))}
      </div>
    </div>
  )
}

export function ImageDrop({ accept, onFile, label }: { accept?: string; onFile: (f: File) => void; label: string }) {
  return (
    <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[28px] border-2 border-dashed border-violet-300 bg-gradient-to-b from-violet-50/80 to-white p-8 text-center shadow-sm transition-all hover:border-violet-500 hover:shadow-[0_15px_30px_rgba(139,92,246,0.12)] active:scale-[0.99]">
      <span className="flex size-14 items-center justify-center rounded-2xl bg-violet-100 text-2xl">📁</span>
      <span className="font-semibold">{label}</span>
      <span className="text-sm text-slate-500">Tap to choose file</span>
      <input type="file" accept={accept} className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) onFile(f) }} />
    </label>
  )
}














export function SliderField({ label, value, min, max, step = 1, onChange, suffix = "" }: any) {
  return (
    <div className="w-full">
      <div className="flex justify-between text-sm mb-1">
        <span>{label}</span>
        <span className="font-semibold">{value}{suffix}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-violet-600"
      />
    </div>
  );
}
