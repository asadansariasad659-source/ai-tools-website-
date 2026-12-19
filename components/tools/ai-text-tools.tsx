'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import {
  AreaField,
  ChoiceGroup,
  CopyButton,
  DownloadButton,
  Field,
  ResultPanel,
  SubmitButton,
  downloadText,
  postJson,
} from '@/components/tools/shared'

function useRun<T>() {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<T | null>(null)
  const run = async (body: unknown, url = '/api/ai') => {
    setLoading(true)
    try {
      setData(await postJson<T>(url, body))
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }
  return { loading, data, run }
}

function ListResult({ items, filename }: { items: string[]; filename: string }) {
  const all = items.join('\n')
  return (
    <ResultPanel>
      <ol className="flex flex-col gap-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-start justify-between gap-3 rounded-xl border bg-card p-3">
            <span className="leading-relaxed">
              <span className="me-2 font-semibold text-primary tabular-nums">{i + 1}.</span>
              {item}
            </span>
            <CopyButton text={item} label="Copy" className="h-8 shrink-0 px-2.5" />
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap gap-2">
        <CopyButton text={all} label="Copy all" />
        <DownloadButton onClick={() => downloadText(all, filename)} />
      </div>
    </ResultPanel>
  )
}

function TextResult({ text, filename }: { text: string; filename: string }) {
  return (
    <ResultPanel>
      <div className="max-h-[32rem] overflow-y-auto rounded-xl border bg-card p-4 leading-relaxed whitespace-pre-wrap">{text}</div>
      <div className="flex flex-wrap gap-2">
        <CopyButton text={text} />
        <DownloadButton onClick={() => downloadText(text, filename)} />
      </div>
    </ResultPanel>
  )
}

export function YoutubeTitleGenerator() {
  const [topic, setTopic] = useState('')
  const { loading, data, run } = useRun<{ items: string[] }>()
  return (
    <div className="flex flex-col gap-6">
      <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); run({ kind: 'youtube-titles', topic }) }}>
        <Field id="topic" label="Video topic" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. how to save money as a student" required maxLength={300} />
        <SubmitButton loading={loading}>Generate 10 titles</SubmitButton>
      </form>
      {data && <ListResult items={data.items} filename="youtube-titles.txt" />}
    </div>
  )
}

export function StoryEssayWriter() {
  const [topic, setTopic] = useState('')
  const [type, setType] = useState<'Story' | 'Essay'>('Story')
  const [words, setWords] = useState(400)
  const { loading, data, run } = useRun<{ text: string }>()
  return (
    <div className="flex flex-col gap-6">
      <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); run({ kind: 'story', topic, type, words }) }}>
        <ChoiceGroup label="Type" value={type} onChange={setType} options={['Story', 'Essay'] as const} />
        <Field id="topic" label="Topic" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. A brave girl who saves her village" required maxLength={300} />
        <Field id="words" label="Number of words (100 - 1500)" type="number" min={100} max={1500} step={50} value={words} onChange={(e) => setWords(Number(e.target.value))} required />
        <SubmitButton loading={loading}>Write {type.toLowerCase()}</SubmitButton>
      </form>
      {data && <TextResult text={data.text} filename={`${type.toLowerCase()}.txt`} />}
    </div>
  )
}

export function BusinessNameGenerator() {
  const [business, setBusiness] = useState('')
  const { loading, data, run } = useRun<{ items: string[] }>()
  return (
    <div className="flex flex-col gap-6">
      <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); run({ kind: 'business-names', business }) }}>
        <Field id="business" label="Type of business" value={business} onChange={(e) => setBusiness(e.target.value)} placeholder="e.g. organic bakery, mobile repair shop" required maxLength={300} />
        <SubmitButton loading={loading}>Generate 20 names</SubmitButton>
      </form>
      {data && <ListResult items={data.items} filename="business-names.txt" />}
    </div>
  )
}

export function BabyNameGenerator() {
  const [religion, setReligion] = useState<'Muslim' | 'Hindu' | 'Christian' | 'Modern'>('Muslim')
  const [gender, setGender] = useState<'Boy' | 'Girl'>('Boy')
  const { loading, data, run } = useRun<{ names: { name: string; meaning: string }[] }>()
  const text = data?.names.map((n) => `${n.name} - ${n.meaning}`).join('\n') ?? ''
  return (
    <div className="flex flex-col gap-6">
      <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); run({ kind: 'baby-names', religion, gender }) }}>
        <ChoiceGroup label="Origin" value={religion} onChange={setReligion} options={['Muslim', 'Hindu', 'Christian', 'Modern'] as const} />
        <ChoiceGroup label="Gender" value={gender} onChange={setGender} options={['Boy', 'Girl'] as const} />
        <SubmitButton loading={loading}>Find 10 names</SubmitButton>
      </form>
      {data && (
        <ResultPanel>
          <ul className="grid gap-2 sm:grid-cols-2">
            {data.names.map((n) => (
              <li key={n.name} className="rounded-xl border bg-card p-4">
                <p className="font-heading text-lg font-bold">{n.name}</p>
                <p className="text-sm text-muted-foreground">{n.meaning}</p>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2">
            <CopyButton text={text} label="Copy all" />
            <DownloadButton onClick={() => downloadText(text, 'baby-names.txt')} />
          </div>
        </ResultPanel>
      )}
    </div>
  )
}

export function CaptionGenerator() {
  const [product, setProduct] = useState('')
  const { loading, data, run } = useRun<{ items: string[] }>()
  return (
    <div className="flex flex-col gap-6">
      <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); run({ kind: 'captions', product }) }}>
        <Field id="product" label="Product or post" value={product} onChange={(e) => setProduct(e.target.value)} placeholder="e.g. handmade leather wallets" required maxLength={300} />
        <SubmitButton loading={loading}>Generate 10 captions</SubmitButton>
      </form>
      {data && <ListResult items={data.items} filename="captions.txt" />}
    </div>
  )
}

export function ApplicationWriter() {
  const [name, setName] = useState('')
  const [type, setType] = useState<'Leave' | 'Job' | 'Fee'>('Leave')
  const [reason, setReason] = useState('')
  const { loading, data, run } = useRun<{ text: string }>()
  return (
    <div className="flex flex-col gap-6">
      <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); run({ kind: 'application', name, type, reason }) }}>
        <Field id="name" label="Your name" value={name} onChange={(e) => setName(e.target.value)} required maxLength={300} />
        <ChoiceGroup label="Application type" value={type} onChange={setType} options={['Leave', 'Job', 'Fee'] as const} />
        <AreaField id="reason" label="Reason / details" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. 3 days sick leave from 5 to 7 March, class 9-B" required maxLength={1000} />
        <SubmitButton loading={loading}>Write application</SubmitButton>
      </form>
      {data && <TextResult text={data.text} filename={`${type.toLowerCase()}-application.txt`} />}
    </div>
  )
}

export function WhatsappMessageMaker() {
  const [business, setBusiness] = useState('')
  const [offer, setOffer] = useState('')
  const { loading, data, run } = useRun<{ text: string }>()
  return (
    <div className="flex flex-col gap-6">
      <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); run({ kind: 'whatsapp', business, offer }) }}>
        <Field id="business" label="Business name" value={business} onChange={(e) => setBusiness(e.target.value)} required maxLength={300} />
        <AreaField id="offer" label="Offer" value={offer} onChange={(e) => setOffer(e.target.value)} placeholder="e.g. 30% off all shoes this weekend" required maxLength={500} />
        <SubmitButton loading={loading}>Create message</SubmitButton>
      </form>
      {data && (
        <>
          <TextResult text={data.text} filename="whatsapp-message.txt" />
          <a
            href={`https://wa.me/?text=${encodeURIComponent(data.text)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            Open in WhatsApp
          </a>
        </>
      )}
    </div>
  )
}
