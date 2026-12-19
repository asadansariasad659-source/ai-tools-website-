'use client'

import { useMemo, useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  AreaField,
  ChoiceGroup,
  CopyButton,
  DownloadButton,
  Field,
  ImageDrop,
  ResultPanel,
  SubmitButton,
  downloadBlob,
} from '@/components/tools/shared'

export function ResumeMaker() {
  const [r, setR] = useState({
    name: 'Ayesha Khan',
    job: 'Marketing Executive',
    email: 'ayesha@example.com',
    phone: '+92 300 1234567',
    summary: 'Creative marketing professional with 4 years of experience growing brands on social media and driving measurable sales.',
    skills: 'Social Media Marketing, Content Writing, Canva, Google Ads, SEO, Team Leadership',
    experience: 'Marketing Executive - Bright Retail (2023 - Present)\nGrew Instagram following from 5k to 60k in 18 months.\nManaged a PKR 2M monthly ad budget with 4x return.\n\nMarketing Assistant - Nova Foods (2021 - 2023)\nPlanned 20+ product launch campaigns.',
    education: 'BBA Marketing - University of the Punjab (2021)',
  })
  const set = (k: keyof typeof r) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setR({ ...r, [k]: e.target.value })
  const skills = r.skills.split(',').map((s) => s.trim()).filter(Boolean)

  const download = async () => {
    const { jsPDF } = await import('jspdf')
    const doc = new jsPDF({ unit: 'pt', format: 'a4' })
    const W = doc.internal.pageSize.getWidth()
    const M = 48
    let y = 0
    doc.setFillColor(59, 91, 219)
    doc.rect(0, 0, W, 110, 'F')
    doc.setTextColor(255, 255, 255)
    doc.setFont('helvetica', 'bold').setFontSize(26).text(r.name, M, 52)
    doc.setFont('helvetica', 'normal').setFontSize(13).text(r.job, M, 74)
    doc.setFontSize(10).text([r.email, r.phone].filter(Boolean).join('   |   '), M, 94)
    y = 145
    const section = (title: string) => {
      if (y > 760) { doc.addPage(); y = 60 }
      doc.setTextColor(59, 91, 219).setFont('helvetica', 'bold').setFontSize(12).text(title.toUpperCase(), M, y)
      doc.setDrawColor(220, 224, 235).line(M, y + 6, W - M, y + 6)
      y += 24
      doc.setTextColor(30, 30, 40).setFont('helvetica', 'normal').setFontSize(10.5)
    }
    const para = (text: string, bold = false) => {
      doc.setFont('helvetica', bold ? 'bold' : 'normal')
      const lines = doc.splitTextToSize(text, W - M * 2)
      for (const line of lines) {
        if (y > 790) { doc.addPage(); y = 60 }
        doc.text(line, M, y)
        y += 15
      }
    }
    if (r.summary) { section('Profile'); para(r.summary); y += 10 }
    if (skills.length) { section('Skills'); para(skills.join('  •  ')); y += 10 }
    if (r.experience) {
      section('Experience')
      r.experience.split('\n').forEach((line, i, arr) => {
        if (!line.trim()) { y += 8; return }
        const isTitle = i === 0 || !arr[i - 1].trim()
        para(isTitle ? line : `•  ${line}`, isTitle)
      })
      y += 10
    }
    if (r.education) { section('Education'); para(r.education) }
    doc.save(`${r.name.replace(/\s+/g, '-').toLowerCase() || 'resume'}-resume.pdf`)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="name" label="Full name" value={r.name} onChange={set('name')} />
          <Field id="job" label="Job title" value={r.job} onChange={set('job')} />
          <Field id="email" label="Email" type="email" value={r.email} onChange={set('email')} />
          <Field id="phone" label="Phone" value={r.phone} onChange={set('phone')} />
        </div>
        <AreaField id="summary" label="Short profile" value={r.summary} onChange={set('summary')} />
        <Field id="skills" label="Skills (comma separated)" value={r.skills} onChange={set('skills')} />
        <AreaField id="experience" label="Experience (job title line, then achievements; blank line between jobs)" value={r.experience} onChange={set('experience')} className="[&_textarea]:min-h-44" />
        <Field id="education" label="Education" value={r.education} onChange={set('education')} />
      </div>
      <ResultPanel title="Resume preview" className="lg:sticky lg:top-24 lg:self-start">
        <article className="overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm">
          <header className="bg-primary p-5 text-primary-foreground">
            <h2 className="font-heading text-2xl font-extrabold">{r.name || 'Your Name'}</h2>
            <p>{r.job}</p>
            <p className="text-sm opacity-85">{[r.email, r.phone].filter(Boolean).join(' | ')}</p>
          </header>
          <div className="flex flex-col gap-4 p-5 text-sm leading-relaxed">
            {r.summary && <section><h3 className="mb-1 text-xs font-bold tracking-wide text-primary uppercase">Profile</h3><p>{r.summary}</p></section>}
            {skills.length > 0 && (
              <section>
                <h3 className="mb-2 text-xs font-bold tracking-wide text-primary uppercase">Skills</h3>
                <ul className="flex flex-wrap gap-1.5">{skills.map((s) => <li key={s} className="rounded-md bg-accent px-2 py-0.5 text-accent-foreground">{s}</li>)}</ul>
              </section>
            )}
            {r.experience && <section><h3 className="mb-1 text-xs font-bold tracking-wide text-primary uppercase">Experience</h3><p className="whitespace-pre-line">{r.experience}</p></section>}
            {r.education && <section><h3 className="mb-1 text-xs font-bold tracking-wide text-primary uppercase">Education</h3><p>{r.education}</p></section>}
          </div>
        </article>
        <DownloadButton onClick={download} label="Download PDF" />
      </ResultPanel>
    </div>
  )
}

type Item = { id: number; desc: string; qty: number; price: number }

export function InvoiceMaker() {
  const [business, setBusiness] = useState('Ali Traders')
  const [customer, setCustomer] = useState('Bilal Ahmed')
  const [currency, setCurrency] = useState('PKR')
  const [taxRate, setTaxRate] = useState(0)
  const [number] = useState(() => `INV-${Date.now().toString().slice(-6)}`)
  const [items, setItems] = useState<Item[]>([{ id: 1, desc: 'Website design', qty: 1, price: 45000 }])
  const subtotal = items.reduce((s, i) => s + (i.qty || 0) * (i.price || 0), 0)
  const tax = (subtotal * (taxRate || 0)) / 100
  const total = subtotal + tax
  const fmt = (n: number) => `${currency} ${n.toLocaleString('en-US', { maximumFractionDigits: 2 })}`
  const update = (id: number, patch: Partial<Item>) => setItems(items.map((i) => (i.id === id ? { ...i, ...patch } : i)))

  const download = async () => {
    const { jsPDF } = await import('jspdf')
    const doc = new jsPDF({ unit: 'pt', format: 'a4' })
    const W = doc.internal.pageSize.getWidth()
    const M = 48
    doc.setFont('helvetica', 'bold').setFontSize(28).setTextColor(59, 91, 219).text('INVOICE', M, 70)
    doc.setFontSize(11).setTextColor(30, 30, 40).text(business, W - M, 56, { align: 'right' })
    doc.setFont('helvetica', 'normal').setFontSize(10).setTextColor(110, 110, 120)
    doc.text(`Invoice #: ${number}`, W - M, 72, { align: 'right' })
    doc.text(`Date: ${new Date().toLocaleDateString('en-GB')}`, W - M, 86, { align: 'right' })
    doc.text('BILL TO', M, 120)
    doc.setFont('helvetica', 'bold').setFontSize(12).setTextColor(30, 30, 40).text(customer, M, 138)
    let y = 180
    doc.setFillColor(237, 242, 255).rect(M, y - 16, W - M * 2, 26, 'F')
    doc.setFontSize(10).setTextColor(59, 91, 219)
    doc.text('Description', M + 10, y)
    doc.text('Qty', W - 250, y, { align: 'right' })
    doc.text('Price', W - 160, y, { align: 'right' })
    doc.text('Amount', W - M - 10, y, { align: 'right' })
    doc.setFont('helvetica', 'normal').setTextColor(30, 30, 40)
    y += 28
    for (const i of items) {
      doc.text(doc.splitTextToSize(i.desc || '-', 260)[0], M + 10, y)
      doc.text(String(i.qty), W - 250, y, { align: 'right' })
      doc.text(fmt(i.price), W - 160, y, { align: 'right' })
      doc.text(fmt(i.qty * i.price), W - M - 10, y, { align: 'right' })
      doc.setDrawColor(230, 230, 236).line(M, y + 10, W - M, y + 10)
      y += 28
    }
    y += 10
    const row = (label: string, value: string, bold = false) => {
      doc.setFont('helvetica', bold ? 'bold' : 'normal').setFontSize(bold ? 13 : 10)
      doc.text(label, W - 200, y)
      doc.text(value, W - M - 10, y, { align: 'right' })
      y += bold ? 24 : 18
    }
    row('Subtotal', fmt(subtotal))
    if (taxRate) row(`Tax (${taxRate}%)`, fmt(tax))
    doc.setTextColor(59, 91, 219)
    row('Total', fmt(total), true)
    doc.setFont('helvetica', 'normal').setFontSize(10).setTextColor(110, 110, 120).text('Thank you for your business!', M, 800)
    doc.save(`${number}.pdf`)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Field id="business" label="Your business" value={business} onChange={(e) => setBusiness(e.target.value)} />
        <Field id="customer" label="Customer" value={customer} onChange={(e) => setCustomer(e.target.value)} />
        <Field id="currency" label="Currency" value={currency} onChange={(e) => setCurrency(e.target.value.toUpperCase().slice(0, 4))} />
        <Field id="tax" label="Tax %" type="number" min={0} max={100} value={taxRate} onChange={(e) => setTaxRate(Number(e.target.value))} />
      </div>
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-2 text-sm font-medium">Items</legend>
        {items.map((i, idx) => (
          <div key={i.id} className="grid grid-cols-[1fr_5rem_7rem_auto] items-end gap-2">
            <Field id={`d${i.id}`} label={idx === 0 ? 'Description' : ' '} aria-label="Description" value={i.desc} onChange={(e) => update(i.id, { desc: e.target.value })} />
            <Field id={`q${i.id}`} label={idx === 0 ? 'Qty' : ' '} aria-label="Quantity" type="number" min={0} value={i.qty} onChange={(e) => update(i.id, { qty: Number(e.target.value) })} />
            <Field id={`p${i.id}`} label={idx === 0 ? 'Price' : ' '} aria-label="Price" type="number" min={0} value={i.price} onChange={(e) => update(i.id, { price: Number(e.target.value) })} />
            <Button type="button" variant="ghost" size="icon-lg" className="mb-1" aria-label="Remove item" disabled={items.length === 1} onClick={() => setItems(items.filter((x) => x.id !== i.id))}>
              <Trash2 aria-hidden="true" />
            </Button>
          </div>
        ))}
        <Button type="button" variant="outline" size="lg" className="h-10 self-start" onClick={() => setItems([...items, { id: Date.now(), desc: '', qty: 1, price: 0 }])}>
          <Plus aria-hidden="true" /> Add item
        </Button>
      </fieldset>
      <ResultPanel>
        <dl className="grid gap-2 text-sm sm:max-w-xs sm:self-end">
          <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd className="tabular-nums">{fmt(subtotal)}</dd></div>
          {taxRate > 0 && <div className="flex justify-between"><dt className="text-muted-foreground">Tax ({taxRate}%)</dt><dd className="tabular-nums">{fmt(tax)}</dd></div>}
          <div className="flex justify-between font-heading text-xl font-extrabold text-primary"><dt>Total</dt><dd className="tabular-nums">{fmt(total)}</dd></div>
        </dl>
        <div className="flex flex-wrap gap-2">
          <CopyButton text={`${number} | ${business} -> ${customer} | Total ${fmt(total)}`} label="Copy summary" />
          <DownloadButton onClick={download} label="Download PDF" />
        </div>
      </ResultPanel>
    </div>
  )
}

const keywordsList = [
  'managed', 'led', 'developed', 'improved', 'increased', 'reduced', 'achieved', 'created', 'designed', 'launched',
  'implemented', 'analyzed', 'delivered', 'optimized', 'collaborated', 'trained', 'negotiated', 'built', 'organized', 'coordinated',
]

export function AtsResumeChecker() {
  const [text, setText] = useState('')
  const [job, setJob] = useState('')
  const [checked, setChecked] = useState(false)

  const result = useMemo(() => {
    const lower = text.toLowerCase()
    const words = lower.match(/[a-z0-9+#.]+/g) ?? []
    const wc = words.length
    const checks: { ok: boolean; points: number; tip: string }[] = []
    const hasEmail = /[\w.+-]+@[\w-]+\.[\w.]+/.test(text)
    const hasPhone = /(\+?\d[\d\s-]{8,}\d)/.test(text)
    checks.push({ ok: hasEmail && hasPhone, points: 10, tip: 'Add both a professional email address and a phone number at the top.' })
    const sections = ['experience', 'education', 'skills', 'summary|profile|objective']
    const found = sections.filter((s) => new RegExp(`\\b(${s})\\b`).test(lower)).length
    checks.push({ ok: found === 4, points: found * 5, tip: 'Use standard section headings: Summary, Experience, Education and Skills.' })
    checks.push({ ok: wc >= 300 && wc <= 900, points: wc >= 300 && wc <= 900 ? 15 : wc >= 150 ? 8 : 2, tip: `Aim for 300-900 words. Yours has ${wc}.` })
    const verbs = keywordsList.filter((v) => lower.includes(v)).length
    checks.push({ ok: verbs >= 6, points: Math.min(15, verbs * 2.5), tip: 'Start bullet points with strong action verbs like Led, Built, Increased, Delivered.' })
    const numbers = (text.match(/\d+(\.\d+)?\s?(%|k|m|\+|x|years?|months?|pkr|usd|\$)/gi) ?? []).length
    checks.push({ ok: numbers >= 4, points: Math.min(15, numbers * 3.75), tip: 'Add numbers to prove impact, e.g. "increased sales by 35%".' })
    let jdScore = 15
    let missing: string[] = []
    if (job.trim()) {
      const stop = new Set(['the', 'and', 'for', 'with', 'you', 'our', 'are', 'will', 'have', 'this', 'that', 'from', 'your', 'who', 'job', 'work', 'team', 'role', 'able', 'must', 'can'])
      const jd = Array.from(new Set((job.toLowerCase().match(/[a-z][a-z0-9+#.]{2,}/g) ?? []).filter((w) => !stop.has(w))))
      const hit = jd.filter((w) => lower.includes(w))
      missing = jd.filter((w) => !lower.includes(w)).slice(0, 8)
      jdScore = jd.length ? Math.round((hit.length / jd.length) * 25) : 15
      checks.push({ ok: jdScore >= 18, points: jdScore, tip: `Add keywords from the job description such as: ${missing.join(', ') || 'none missing'}.` })
    } else {
      checks.push({ ok: false, points: 12, tip: 'Paste the job description to see which keywords you are missing.' })
    }
    const special = (text.match(/[│┃■◆★●▪]/g) ?? []).length
    checks.push({ ok: special < 3, points: special < 3 ? 5 : 0, tip: 'Avoid tables, icons and special symbols. ATS reads plain text best.' })
    const score = Math.min(100, Math.round(checks.reduce((s, c) => s + c.points, 0)))
    const tips = [...checks.filter((c) => !c.ok), ...checks.filter((c) => c.ok)].map((c) => c.tip)
    const extra = ['Save your resume as a simple PDF or DOCX with a clear file name.', 'Keep fonts standard (Arial, Calibri) and size 10-12.', 'Tailor your summary to every job you apply for.']
    return { score, tips: [...tips, ...extra].slice(0, 5), missing }
  }, [text, job])

  const color = result.score >= 75 ? 'text-chart-2' : result.score >= 50 ? 'text-primary' : 'text-destructive'
  return (
    <div className="flex flex-col gap-6">
      <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); if (text.trim().length < 50) return toast.error('Please paste your full resume text.'); setChecked(true) }}>
        <AreaField id="resume" label="Paste your resume text" value={text} onChange={(e) => { setText(e.target.value); setChecked(false) }} className="[&_textarea]:min-h-56" />
        <AreaField id="job" label="Job description (optional, for keyword match)" value={job} onChange={(e) => { setJob(e.target.value); setChecked(false) }} />
        <SubmitButton>Check ATS score</SubmitButton>
      </form>
      {checked && (
        <ResultPanel>
          <div className="flex items-center gap-5">
            <div className="flex size-28 shrink-0 flex-col items-center justify-center rounded-full border-8 border-accent bg-card">
              <span className={`font-heading text-4xl font-extrabold tabular-nums ${color}`}>{result.score}</span>
              <span className="text-xs text-muted-foreground">out of 100</span>
            </div>
            <p className="leading-relaxed">
              {result.score >= 75 ? 'Great! Your resume is ATS friendly.' : result.score >= 50 ? 'Good start. Fix the tips below to pass more filters.' : 'Your resume may be filtered out. Follow these tips.'}
            </p>
          </div>
          <h3 className="font-semibold">5 tips to improve</h3>
          <ol className="flex list-decimal flex-col gap-2 ps-5 leading-relaxed">
            {result.tips.map((t) => <li key={t}>{t}</li>)}
          </ol>
          <CopyButton text={`ATS score: ${result.score}/100\n${result.tips.map((t, i) => `${i + 1}. ${t}`).join('\n')}`} label="Copy report" />
        </ResultPanel>
      )}
    </div>
  )
}

export function PdfTools() {
  const [mode, setMode] = useState<'Image to PDF' | 'PDF Compressor'>('Image to PDF')
  const [images, setImages] = useState<File[]>([])
  const [busy, setBusy] = useState(false)
  const [pdfInfo, setPdfInfo] = useState<{ before: number; after: number; blob: Blob; name: string } | null>(null)

  const imagesToPdf = async () => {
    setBusy(true)
    try {
      const { PDFDocument } = await import('pdf-lib')
      const pdf = await PDFDocument.create()
      for (const f of images) {
        const bmp = await createImageBitmap(f)
        const canvas = document.createElement('canvas')
        const scale = Math.min(1, 2000 / Math.max(bmp.width, bmp.height))
        canvas.width = bmp.width * scale
        canvas.height = bmp.height * scale
        canvas.getContext('2d')!.drawImage(bmp, 0, 0, canvas.width, canvas.height)
        const bytes = await (await fetch(canvas.toDataURL('image/jpeg', 0.85))).arrayBuffer()
        const img = await pdf.embedJpg(bytes)
        const page = pdf.addPage([595, 842])
        const s = Math.min(555 / img.width, 802 / img.height)
        page.drawImage(img, { x: (595 - img.width * s) / 2, y: (842 - img.height * s) / 2, width: img.width * s, height: img.height * s })
      }
      const out = await pdf.save()
      downloadBlob(new Blob([out as BlobPart], { type: 'application/pdf' }), 'images.pdf')
    } catch (e) {
      console.error('[pdf]', e)
      toast.error('Could not create PDF from these images.')
    } finally {
      setBusy(false)
    }
  }

  const compressPdf = async (file: File) => {
    setBusy(true)
    setPdfInfo(null)
    try {
      const { PDFDocument } = await import('pdf-lib')
      const src = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true })
      const out = await PDFDocument.create()
      const pages = await out.copyPages(src, src.getPageIndices())
      pages.forEach((p) => out.addPage(p))
      const bytes = await out.save({ useObjectStreams: true })
      const blob = new Blob([bytes as BlobPart], { type: 'application/pdf' })
      setPdfInfo({ before: file.size, after: Math.min(blob.size, file.size), blob: blob.size < file.size ? blob : file, name: file.name })
    } catch (e) {
      console.error('[pdf]', e)
      toast.error('Could not read this PDF. It may be password protected.')
    } finally {
      setBusy(false)
    }
  }

  const kb = (n: number) => `${(n / 1024).toFixed(0)} KB`
  return (
    <div className="flex flex-col gap-6">
      <ChoiceGroup label="Tool" value={mode} onChange={setMode} options={['Image to PDF', 'PDF Compressor'] as const} />
      {mode === 'Image to PDF' ? (
        <>
          <ImageDrop multiple onFiles={(f) => setImages((prev) => [...prev, ...f])} label="Add images (JPG, PNG)" />
          {images.length > 0 && (
            <ResultPanel>
              <ul className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                {images.map((f, i) => (
                  <li key={`${f.name}-${i}`} className="relative">
                    <img src={URL.createObjectURL(f)} alt={`Page ${i + 1}: ${f.name}`} className="aspect-[3/4] w-full rounded-lg border object-cover" />
                    <span className="absolute start-1 top-1 rounded bg-primary px-1.5 text-xs text-primary-foreground">{i + 1}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                <DownloadButton onClick={imagesToPdf} disabled={busy} label={busy ? 'Creating PDF...' : `Download PDF (${images.length} pages)`} />
                <Button variant="outline" size="lg" className="h-10" onClick={() => setImages([])}>Clear</Button>
              </div>
            </ResultPanel>
          )}
        </>
      ) : (
        <>
          <ImageDrop accept="application/pdf" onFile={compressPdf} label="Upload a PDF to compress" />
          {busy && <p className="text-sm text-muted-foreground">Compressing...</p>}
          {pdfInfo && (
            <ResultPanel>
              <p>
                Original <strong>{kb(pdfInfo.before)}</strong> → Compressed <strong>{kb(pdfInfo.after)}</strong>{' '}
                <span className="font-semibold text-primary">({Math.round((1 - pdfInfo.after / pdfInfo.before) * 100)}% smaller)</span>
              </p>
              <p className="text-sm text-muted-foreground">Already optimised PDFs may not shrink much. Your file never leaves your device.</p>
              <DownloadButton onClick={() => downloadBlob(pdfInfo.blob, `compressed-${pdfInfo.name}`)} />
            </ResultPanel>
          )}
        </>
      )}
    </div>
  )
}
