'use client'
import { useState } from 'react'
import { Sparkles, FileText, Type, AlignLeft } from 'lucide-react'
import { toast } from 'sonner'
import { AreaField, ChoiceGroup, CopyButton, DownloadButton, ResultPanel, SubmitButton, downloadText } from '@/components/tools/shared'

function Card({ emoji, title, sub, children }: { emoji: string; title: string; sub: string; children: React.ReactNode }) {
  return (<div className="flex flex-col gap-6"><div className="flex items-center gap-3"><span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-2xl shadow-lg shadow-violet-200">{emoji}</span><div><h2 className="text-lg font-extrabold">{title}</h2><p className="text-sm text-muted-foreground">{sub}</p></div></div>{children}</div>)
}

export function WordCounter() {
  const [text, setText] = useState('')
  const words = text.trim() ? text.trim().split(/\s+/).length : 0
  const chars = text.length
  const charsNoSpace = text.replace(/\s/g, '').length
  const sentences = text.trim() ? text.split(/[.!?]+/).filter((s) => s.trim()).length : 0
  const paragraphs = text.trim() ? text.split(/\n\s*\n/).filter((p) => p.trim()).length : 0
  const reading = Math.max(1, Math.ceil(words / 200))
  const speaking = Math.max(1, Math.ceil(words / 130))
  const stats = [{ label: 'Words', value: words, icon: '📝', color: 'bg-violet-100 text-violet-700' }, { label: 'Characters', value: chars, icon: '🔤', color: 'bg-blue-100 text-blue-700' }, { label: 'Characters (No Space)', value: charsNoSpace, icon: '🔡', color: 'bg-green-100 text-green-700' }, { label: 'Sentences', value: sentences, icon: '💬', color: 'bg-amber-100 text-amber-700' }, { label: 'Paragraphs', value: paragraphs, icon: '📄', color: 'bg-pink-100 text-pink-700' }, { label: 'Reading Time', value: `${reading} min`, icon: '📖', color: 'bg-cyan-100 text-cyan-700' }, { label: 'Speaking Time', value: `${speaking} min`, icon: '🎤', color: 'bg-rose-100 text-rose-700' }, { label: 'Avg Word Length', value: words ? (charsNoSpace / words).toFixed(1) : '0', icon: '📏', color: 'bg-orange-100 text-orange-700' }]
  return (<Card emoji="📝" title="Word Counter" sub="Count words, characters, sentences & reading time - Free"><AreaField id="wc" label="Your Text - Type or Paste Here" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type or paste your text here... e.g. My essay, assignment, blog post..." rows={8} /><div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{stats.map((s) => (<div key={s.label} className="rounded-2xl border bg-white p-4 text-center shadow-sm"><div className={`mx-auto mb-2 flex size-10 items-center justify-center rounded-full ${s.color} text-lg`}>{s.icon}</div><p className="text-xl font-extrabold">{s.value}</p><p className="text-xs font-medium text-muted-foreground">{s.label}</p></div>))}</div><div className="flex flex-wrap gap-2"><CopyButton text={text} label="Copy Text" /><DownloadButton onClick={() => downloadText(text, 'my-text.txt')} label="Download Text" /><button type="button" onClick={() => setText('')} className="h-10 rounded-full border-2 px-5 text-sm font-semibold active:scale-95">Clear All</button></div></Card>)
}

export function CaseConverter() {
  const [text, setText] = useState('Hello World! This is a sample text.')
  const [result, setResult] = useState('')
  const convert = (mode: string) => {
    if (!text.trim()) return toast.error('Please enter text first')
    let out = text
    if (mode === 'upper') out = text.toUpperCase()
    if (mode === 'lower') out = text.toLowerCase()
    if (mode === 'title') out = text.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())
    if (mode === 'sentence') out = text.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase())
    if (mode === 'camel') out = text.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase()).replace(/^[A-Z]/, (c) => c.toLowerCase())
    if (mode === 'pascal') out = text.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase()).replace(/^[a-z]/, (c) => c.toUpperCase())
    if (mode === 'snake') out = text.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')
    if (mode === 'kebab') out = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    if (mode === 'alternating') out = text.split('').map((c, i) => (i % 2 === 0 ? c.toLowerCase() : c.toUpperCase())).join('')
    if (mode === 'inverse') out = text.split('').map((c) => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase())).join('')
    setResult(out)
  }
  return (<Card emoji="🔤" title="Case Converter" sub="UPPER, lower, Title, Sentence, camelCase - All in one"><AreaField id="cc" label="Your Text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type your text here..." /><div className="flex flex-wrap gap-2">{[{ v: 'upper', l: 'UPPER CASE' }, { v: 'lower', l: 'lower case' }, { v: 'title', l: 'Title Case' }, { v: 'sentence', l: 'Sentence case' }, { v: 'camel', l: 'camelCase' }, { v: 'pascal', l: 'PascalCase' }, { v: 'snake', l: 'snake_case' }, { v: 'kebab', l: 'kebab-case' }, { v: 'alternating', l: 'aLtErNaTiNg' }, { v: 'inverse', l: 'InVeRsE' }].map((b) => (<button key={b.v} type="button" onClick={() => convert(b.v)} className="rounded-full border-2 bg-white px-4 py-2 text-sm font-bold active:scale-95 hover:border-violet-500 hover:bg-violet-50">{b.l}</button>))}</div>{result && <ResultPanel><p className="whitespace-pre-wrap leading-relaxed">{result}</p><div className="flex flex-wrap gap-2"><CopyButton text={result} /><DownloadButton onClick={() => downloadText(result, 'converted-text.txt')} /></div></ResultPanel>}</Card>)
}
export function LoremIpsumGenerator() {
  const [paras, setParas] = useState(3)
  const [wordsPerPara, setWordsPerPara] = useState('medium')
  const [startWith, setStartWith] = useState(true)
  const [result, setResult] = useState('')
  const words = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum perspiciatis unde omnis iste natus error voluptatem accusantium doloremque laudantium totam rem aperiam eaque ab illo inventore veritatis quasi architecto beatae vitae dicta explicabo nemo enim ipsam voluptatem quia voluptas aspernatur odit aut fugit consequuntur magni dolores eos ratione sequi nesciunt neque porro quisquam dolorem numquam eius modi tempora incidunt magnam quaerat'.split(' ')
  const generate = () => { const per = wordsPerPara === 'short' ? 30 : wordsPerPara === 'medium' ? 60 : 100; let out: string[] = []; for (let p = 0; p < paras; p++) { let sent: string[] = []; for (let i = 0; i < per; i++) sent.push(words[Math.floor(Math.random() * words.length)]); let para = sent.join(' '); para = para.charAt(0).toUpperCase() + para.slice(1) + '.'; if (p === 0 && startWith) para = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ' + para; out.push(para) } setResult(out.join('\n\n')) }
  return (<Card emoji="📄" title="Lorem Ipsum Generator" sub="Dummy text for website, design & mockups - 1 tap"><div className="grid gap-4 sm:grid-cols-2"><div className="flex flex-col gap-2"><label className="text-sm font-semibold">Paragraphs: {paras}</label><input type="range" min={1} max={20} value={paras} onChange={(e) => setParas(Number(e.target.value))} className="w-full accent-violet-600" /></div><ChoiceGroup label="Paragraph Length" value={wordsPerPara} onChange={setWordsPerPara} options={[{ value: 'short', label: 'Short' }, { value: 'medium', label: 'Medium' }, { value: 'long', label: 'Long' }]} /></div><label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={startWith} onChange={(e) => setStartWith(e.target.checked)} className="size-4 accent-violet-600" /> Start with Lorem ipsum dolor sit amet</label><SubmitButton onClick={generate}><Sparkles /> Generate Dummy Text</SubmitButton>{result && <ResultPanel><p className="whitespace-pre-wrap leading-relaxed">{result}</p><p className="text-sm font-semibold text-violet-700">{result.split(/\s+/).length} words - {paras} paragraphs</p><div className="flex flex-wrap gap-2"><CopyButton text={result} /><DownloadButton onClick={() => downloadText(result, 'lorem-ipsum.txt')} /></div></ResultPanel>}</Card>)
}

export function TextCleaner() {
  const [text, setText] = useState('')
  const [result, setResult] = useState('')
  const [options, setOptions] = useState({ extraSpaces: true, emptyLines: true, duplicateLines: true, trim: true })
  const clean = () => { if (!text.trim()) return toast.error('Please enter text first'); let out = text; if (options.trim) out = out.split('\n').map((l) => l.trim()).join('\n'); if (options.extraSpaces) out = out.replace(/[ \t]+/g, ' '); if (options.emptyLines) out = out.replace(/\n\s*\n+/g, '\n'); if (options.duplicateLines) { const seen = new Set<string>(); out = out.split('\n').filter((l) => { if (seen.has(l)) return false; seen.add(l); return true }).join('\n') } setResult(out); toast.success('Text cleaned!') }
  return (<Card emoji="🧹" title="Text Cleaner" sub="Remove extra spaces, empty lines & duplicate lines"><AreaField id="tc" label="Messy Text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Paste messy text here..." rows={6} /><div className="flex flex-wrap gap-2">{(Object.keys(options) as (keyof typeof options)[]).map((k) => (<button key={k} type="button" onClick={() => setOptions({ ...options, [k]: !options[k] })} className={`rounded-full border-2 px-4 py-2 text-sm font-semibold active:scale-95 ${options[k] ? 'border-violet-600 bg-violet-600 text-white' : 'bg-white'}`}>{k === 'extraSpaces' ? 'Remove Extra Spaces' : k === 'emptyLines' ? 'Remove Empty Lines' : k === 'duplicateLines' ? 'Remove Duplicate Lines' : 'Trim Lines'} {options[k] ? '✓' : ''}</button>))}</div><SubmitButton onClick={clean}><Sparkles /> Clean Text Now</SubmitButton>{result && <ResultPanel><p className="whitespace-pre-wrap leading-relaxed">{result}</p><div className="flex flex-wrap gap-2"><CopyButton text={result} /><DownloadButton onClick={() => downloadText(result, 'cleaned-text.txt')} /></div></ResultPanel>}</Card>)
}

export function PdfTools() {
  return (<Card emoji="📕" title="PDF Tools" sub="Merge, Split & Compress PDF - Free & Private"><div className="rounded-2xl bg-violet-50 p-5 text-sm leading-relaxed"><strong className="text-base">How to use PDF Tools:</strong><br /><br />• <strong>Merge PDF:</strong> Open <strong>ilovepdf.com</strong> - Select Merge PDF - Upload files - Merge<br />• <strong>Split PDF:</strong> Open <strong>ilovepdf.com</strong> - Select Split PDF - Choose pages<br />• <strong>Compress PDF:</strong> Open <strong>ilovepdf.com</strong> - Select Compress - Upload - Download<br />• <strong>PDF to Word:</strong> Open <strong>ilovepdf.com</strong> - Select PDF to Word<br /><br />All tools are 100% Free & your files stay private.</div><a href="https://www.ilovepdf.com" target="_blank" rel="noreferrer" className="flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 font-bold text-white shadow-lg active:scale-[0.98]"><FileText /> Open iLovePDF - Free PDF Tools</a><p className="text-center text-xs text-muted-foreground">We will add built-in PDF tools soon. Stay tuned!</p></Card>)
}

export function ResumeBuilder() {
  const [name, setName] = useState('')
  const [title, setTitle] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [skills, setSkills] = useState('')
  const [exp, setExp] = useState('')
  const resume = `RESUME\n\n${name.toUpperCase()}\n${title}\nPhone: ${phone} | Email: ${email}\n\nSKILLS\n${skills}\n\nEXPERIENCE\n${exp}\n\nGenerated with Free Tools`
  return (<Card emoji="📋" title="Resume Builder" sub="Professional CV in 2 minutes - Free"><div className="grid gap-3 sm:grid-cols-2"><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name - e.g. Asad Ali" className="h-12 rounded-2xl border-2 px-4 outline-none focus:border-violet-500" /><input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Job Title - e.g. Web Developer" className="h-12 rounded-2xl border-2 px-4 outline-none focus:border-violet-500" /><input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone - e.g. 0300-1234567" className="h-12 rounded-2xl border-2 px-4 outline-none focus:border-violet-500" /><input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email - e.g. you@gmail.com" className="h-12 rounded-2xl border-2 px-4 outline-none focus:border-violet-500" /></div><AreaField id="skills" label="Skills (One per line)" value={skills} onChange={(e) => setSkills(e.target.value)} placeholder={'HTML\nCSS\nJavaScript'} rows={3} /><AreaField id="exp" label="Experience" value={exp} onChange={(e) => setExp(e.target.value)} placeholder="Write your work experience here..." rows={4} />{(name || title) && <ResultPanel><pre className="whitespace-pre-wrap font-sans leading-relaxed">{resume}</pre><div className="flex flex-wrap gap-2"><CopyButton text={resume} /><DownloadButton onClick={() => downloadText(resume, 'my-resume.txt')} label="Download Resume" /></div></ResultPanel>}</Card>)
}
