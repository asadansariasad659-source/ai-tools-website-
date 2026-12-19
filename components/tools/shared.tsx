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

export function CopyButton({ text, label = 'Copy', className }: { text: string; label?: string; className?: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      className={cn('h-10 px-4', className)}
      disabled={!text}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text)
          setCopied(true)
          toast.success('Copied to clipboard')
          setTimeout(() => setCopied(false), 1500)
        } catch {
          toast.error('Could not copy. Please select the text and copy manually.')
        }
      }}
    >
      {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      {copied ? 'Copied' : label}
    </Button>
  )
}

export function DownloadButton({
  onClick,
  label = 'Download',
  disabled,
  className,
}: {
  onClick: () => void
  label?: string
  disabled?: boolean
  className?: string
}) {
  return (
    <Button type="button" size="lg" className={cn('h-10 px-4', className)} disabled={disabled} onClick={onClick}>
      <Download aria-hidden="true" />
      {label}
    </Button>
  )
}

export function SubmitButton({ loading, children, disabled }: { loading?: boolean; children: React.ReactNode; disabled?: boolean }) {
  return (
    <Button type="submit" size="lg" className="h-11 w-full px-6 text-base sm:w-auto" disabled={loading || disabled}>
      {loading && <Loader2 className="animate-spin" aria-hidden="true" />}
      {children}
    </Button>
  )
}

export function Field({
  id,
  label,
  className,
  ...props
}: { id: string; label: string; className?: string } & React.ComponentProps<typeof Input>) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} className="h-11 text-base md:text-sm" {...props} />
    </div>
  )
}

export function AreaField({
  id,
  label,
  className,
  ...props
}: { id: string; label: string; className?: string } & React.ComponentProps<typeof Textarea>) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <Label htmlFor={id}>{label}</Label>
      <Textarea id={id} className="min-h-28 text-base md:text-sm" {...props} />
    </div>
  )
}

export function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  className,
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  options: readonly string[] | { value: string; label: string }[]
  className?: string
}) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <Label htmlFor={id}>{label}</Label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full rounded-lg border border-input bg-transparent px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:bg-input/30"
      >
        {options.map((o) => {
          const opt = typeof o === 'string' ? { value: o, label: o } : o
          return (
            <option key={opt.value} value={opt.value} className="bg-popover text-popover-foreground">
              {opt.label}
            </option>
          )
        })}
      </select>
    </div>
  )
}

export function ChoiceGroup<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string
  value: T
  onChange: (v: T) => void
  options: readonly T[]
}) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-sm font-medium">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={value === o}
            onClick={() => onChange(o)}
            className={cn(
              'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
              value === o ? 'border-primary bg-primary text-primary-foreground' : 'hover:bg-secondary',
            )}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export function ResultPanel({ children, className, title = 'Result' }: { children: React.ReactNode; className?: string; title?: string }) {
  return (
    <section aria-live="polite" aria-label={title} className={cn('flex flex-col gap-4 rounded-2xl border bg-secondary/50 p-5', className)}>
      {children}
    </section>
  )
}

export function Stat({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className={cn('flex flex-col gap-1 rounded-xl border bg-card p-4', highlight && 'border-primary/40')}>
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className={cn('font-heading text-2xl font-extrabold tabular-nums', highlight && 'text-primary')}>{value}</span>
    </div>
  )
}

export function ImageDrop({ onFile, accept = 'image/*', label = 'Upload a photo', multiple = false, onFiles }: {
  onFile?: (f: File) => void
  onFiles?: (f: File[]) => void
  accept?: string
  label?: string
  multiple?: boolean
}) {
  const [dragging, setDragging] = useState(false)
  const handle = (list: FileList | null) => {
    if (!list || list.length === 0) return
    const files = Array.from(list)
    onFiles?.(files)
    onFile?.(files[0])
  }
  return (
    <label
      onDragOver={(e) => {
        e.preventDefault()
        setDragging(true)
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragging(false)
        handle(e.dataTransfer.files)
      }}
      className={cn(
        'flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-8 text-center transition-colors focus-within:ring-3 focus-within:ring-ring/50 hover:bg-secondary',
        dragging && 'border-primary bg-accent',
      )}
    >
      <span className="font-semibold">{label}</span>
      <span className="text-sm text-muted-foreground">Tap to choose or drag and drop</span>
      <input type="file" accept={accept} multiple={multiple} className="sr-only" onChange={(e) => handle(e.target.files)} />
    </label>
  )
}

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

export async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  if (!res.ok) {
    const data = await res.json().catch(() => null)
    throw new Error(data?.error ?? 'Something went wrong. Please try again.')
  }
  return res.json()
}

export function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const words = text.split(/\s+/).filter(Boolean)
  const lines: string[] = []
  let line = ''
  for (const w of words) {
    const test = line ? `${line} ${w}` : w
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line)
      line = w
    } else line = test
  }
  if (line) lines.push(line)
  return lines
}
