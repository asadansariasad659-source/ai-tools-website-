'use client'

import { useState } from 'react'
import { Sparkles, Copy, Download } from 'lucide-react'
import { toast } from 'sonner'
import {
  AreaField,
  ChoiceGroup,
  CopyButton,
  DownloadButton,
  ResultPanel,
  SelectField,
  SubmitButton,
  downloadText,
  postJson,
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

function useRun<T>() {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<T | null>(null)
  const run = async (body: unknown, url = '/api/ai') => {
    setLoading(true)
    try {
      const res = await postJson<{ result?: T; output?: T; text?: T }>(url, body)
      const out = (res.result ?? res.output ?? res.text) as T
      if (!out) throw new Error('No result')
      setData(out)
      return out
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'AI failed, try again')
      return null
    } finally { setLoading(false) }
  }
  return { loading, data, setData, run }
}

function AiBox({ label, placeholder, button, onRun, loading, result, filename }: { label: string; placeholder: string; button: string; onRun: (text: string) => void; loading: boolean; result: string | null; filename: string }) {
  const [text, setText] = useState('')
  return (
    <div className="flex flex-col gap-4">
      <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); if (!text.trim()) return toast.error('Pehle text likho'); onRun(text) }}>
        <AreaField id={label} label={label} value={text} onChange={(e) => setText(e.target.value)} placeholder={placeholder} required />
        <p className="text-xs text-muted-foreground">{text.length} characters • {text.trim() ? text.trim().split(/\s+/).length : 0} words</p>
        <SubmitButton loading={loading}><Sparkles /> {button}</SubmitButton>
      </form>
      {result && (
        <ResultPanel>
          <p className="whitespace-pre-wrap leading-relaxed">{result}</p>
          <div className="flex flex-wrap gap-2"><CopyButton text={result} /><DownloadButton onClick={() => downloadText(result, filename)} /></div>
        </ResultPanel>
      )}
    </div>
  )
}

export function TextSummarizer() {
  const { loading, data, run } = useRun<string>()
  const [len, setLen] = useState('short')
  return (
    <Card emoji="✨" title="AI Summarizer" sub="Lamba text, chhota summary - 1 tap me">
      <ChoiceGroup label="Summary Length" value={len} onChange={setLen} options={[{ value: 'short', label: 'Short' }, { value: 'medium', label: 'Medium' }, { value: 'long', label: 'Detailed' }]} />
      <AiBox label="Your Text" placeholder="Yahan lamba paragraph paste karo..." button="Summarize Now" loading={loading} result={data} filename="summary.txt" onRun={(t) => run({ task: 'summarize', text: t, length: len })} />
    </Card>
  )
}

export function Paraphraser() {
  const { loading, data, run } = useRun<string>()
  const [tone, setTone] = useState('simple')
  return (
    <Card emoji="🔄" title="AI Paraphraser" sub="Wahi baat, naye alfaaz me - plagiarism free">
      <ChoiceGroup label="Tone" value={tone} onChange={setTone} options={[{ value: 'simple', label: 'Simple' }, { value: 'formal', label: 'Formal' }, { value: 'creative', label: 'Creative' }]} />
      <AiBox label="Original Text" placeholder="Jis text ko dobara likhna hai wo yahan likho..." button="Paraphrase Now" loading={loading} result={data} filename="paraphrased.txt" onRun={(t) => run({ task: 'paraphrase', text: t, tone })} />
    </Card>
  )
}

export function GrammarChecker() {
  const { loading, data, run } = useRun<string>()
  return (
    <Card emoji="✅" title="AI Grammar Fixer" sub="Spelling + Grammar dono theek karo">
      <AiBox label="Your Text" placeholder="Yahan galti wala text likho..." button="Fix Grammar" loading={loading} result={data} filename="fixed.txt" onRun={(t) => run({ task: 'grammar', text: t })} />
    </Card>
  )
}

export function Translator() {
  const { loading, data, run } = useRun<string>()
  const [from, setFrom] = useState('English')
  const [to, setTo] = useState('Urdu')
  const langs = ['English', 'Urdu', 'Hindi', 'Arabic', 'French', 'German', 'Spanish', 'Chinese']
  return (
    <Card emoji="🌍" title="AI Translator" sub="Kisi bhi zuban me translate karo">
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField id="from" label="From" value={from} onChange={setFrom} options={langs.map((l) => ({ value: l, label: l }))} />
        <SelectField id="to" label="To" value={to} onChange={setTo} options={langs.map((l) => ({ value: l, label: l }))} />
      </div>
      <AiBox label="Text to Translate" placeholder="Translate karne wala text yahan likho..." button="Translate Now" loading={loading} result={data} filename="translation.txt" onRun={(t) => run({ task: 'translate', text: t, from, to })} />
    </Card>
  )
}

export function AiWriter() {
  const { loading, data, run } = useRun<string>()
  const [type, setType] = useState('caption')
  return (
    <Card emoji="✍️" title="AI Writer" sub="Caption, bio, email - sab kuch likhwayen">
      <ChoiceGroup label="Kya likhna hai?" value={type} onChange={setType} options={[{ value: 'caption', label: 'Caption' }, { value: 'bio', label: 'Bio' }, { value: 'email', label: 'Email' }, { value: 'story', label: 'Story' }]} />
      <AiBox label="Topic / Idea" placeholder="e.g. Meri chai wali dukaan ke liye funny caption..." button="Write Now" loading={loading} result={data} filename="ai-writing.txt" onRun={(t) => run({ task: 'write', text: t, type })} />
    </Card>
  )
}
