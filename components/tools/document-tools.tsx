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

export function ResumeMaker(){
const [name,setName]=useState("Asad Ali");
const [title,setTitle]=useState("Store Manager");
const [phone,setPhone]=useState("+971 50 123 4567");
const [email,setEmail]=useState("asad.ali@gmail.com");
const [city,setCity]=useState("Dubai, UAE");
const [linkedin,setLinkedin]=useState("linkedin.com/in/asad-ali");
const [website,setWebsite]=useState("asadali.portfolio.com");
const [photo,setPhoto]=useState("");
const [summary,setSummary]=useState("Results-driven Retail Manager with 3+ years of international experience in Dubai retail, sales growth, stock management and premium customer service. Focused on increasing revenue and delivering world-class shopping experience.");
const [skills,setSkills]=useState("Customer Service, Sales Management, Inventory Control, POS Billing, Team Leadership, MS Office");
const [exp1,setExp1]=useState("Store Manager - Lulu Hypermarket, Dubai (2023 - Present) | Managing daily sales, team of 8 staff and inventory of 5000+ products. Increased monthly sales by 18%.");
const [exp2,setExp2]=useState("Sales Associate - Carrefour, Dubai (2021 - 2023) | Handled billing, customer support and product display management.");
const [edu1,setEdu1]=useState("High School Diploma - Cambridge International (2020)");
const [edu2,setEdu2]=useState("Diploma in Retail Management - Dubai (2021)");
const [lang,setLang]=useState("English, Arabic, Urdu");
const [cert,setCert]=useState("Retail Management Diploma, Customer Service Excellence Certificate");
const [theme,setTheme]=useState("blue");
const [template,setTemplate]=useState("modern");
const [fontSize,setFontSize]=useState("medium");
const colors:any={blue:"#2563eb",violet:"#7c3aed",black:"#111827",green:"#059669",red:"#dc2626",orange:"#ea580c"};
const c=colors[theme]||colors.blue;
const fs:any={small:"13px",medium:"14px",large:"16px"};
const f=fs[fontSize]||fs.medium;
function onPhoto(e:any){ const file=e.target.files?.[0]; if(!file) return; const r=new FileReader(); r.onload=()=>setPhoto(String(r.result)); r.readAsDataURL(file); }
function printCV(){
const skillHtml=skills.split(",").map((s:string)=>`<span style="display:inline-block;background:#fff;color:${c};border:2px solid ${c};padding:5px 12px;border-radius:999px;font-size:12px;font-weight:bold;margin:0 6px 6px 0;">${s.trim()}</span>`).join("");
const photoHtml=photo?`<img src="${photo}" style="width:110px;height:110px;object-fit:cover;border-radius:50%;border:4px solid ${c};" />`:"";
const expHtml=[exp1,exp2].filter(Boolean).map((x:string)=>`<p style="font-size:14px;line-height:1.6;margin:6px 0;">${x}</p>`).join("");
const eduHtml=[edu1,edu2].filter(Boolean).map((x:string)=>`<p style="font-size:14px;margin:6px 0;">${x}</p>`).join("");
const html=`<html><head><title>CV - ${name}</title></head><body style="font-family:Arial,sans-serif;padding:40px;max-width:800px;margin:0 auto;"><div style="border-top:8px solid ${c};padding-top:20px;"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:20px;"><div><h1 style="font-size:34px;margin:0;">${name}</h1><p style="font-weight:bold;color:${c};font-size:18px;margin:8px 0 4px;">${title}</p><p style="color:#555;font-size:13px;">${phone} | ${email} | ${city}<br/>${linkedin} | ${website}</p></div>${photoHtml}</div><h2 style="color:${c};letter-spacing:2px;font-size:14px;margin-top:24px;">SUMMARY</h2><p style="font-size:14px;line-height:1.6;">${summary}</p><h2 style="color:${c};letter-spacing:2px;font-size:14px;margin-top:24px;">SKILLS</h2><div style="margin-top:10px;">${skillHtml}</div><h2 style="color:${c};letter-spacing:2px;font-size:14px;margin-top:24px;">EXPERIENCE</h2>${expHtml}<h2 style="color:${c};letter-spacing:2px;font-size:14px;margin-top:24px;">EDUCATION</h2>${eduHtml}<h2 style="color:${c};letter-spacing:2px;font-size:14px;margin-top:24px;">LANGUAGES</h2><p style="font-size:14px;">${lang}</p><h2 style="color:${c};letter-spacing:2px;font-size:14px;margin-top:24px;">CERTIFICATIONS</h2><p style="font-size:14px;">${cert}</p></div></body></html>`;
const w=window.open("","_blank"); if(!w) return; w.document.write(html); w.document.close(); w.focus(); setTimeout(()=>{w.print();},300);
}
const inputCls="w-full border p-3 rounded-xl text-sm";
return <div className="min-h-screen bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-500 p-3 sm:p-6 -m-4"><div className="max-w-5xl mx-auto"><div className="text-center text-white mb-5"><div className="inline-flex items-center gap-2 bg-white/20 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest">100% FREE - NO WATERMARK - ATS FRIENDLY</div><h1 className="text-3xl sm:text-5xl font-black mt-4">Resume Maker <span className="text-yellow-300">Pro</span></h1><p className="text-white/90 mt-2 text-sm">Professional CV in 2 minutes. Fill, Preview, Download.</p></div><div className="bg-white rounded-[24px] shadow-2xl p-4 sm:p-6 space-y-5"><div className="grid sm:grid-cols-2 gap-3"><input value={name} onChange={e=>setName(e.target.value)} placeholder="Full Name" className={inputCls}/><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Job Title" className={inputCls}/><input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Phone" className={inputCls}/><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className={inputCls}/><input value={city} onChange={e=>setCity(e.target.value)} placeholder="City" className={inputCls}/><input value={linkedin} onChange={e=>setLinkedin(e.target.value)} placeholder="LinkedIn" className={inputCls}/><input value={website} onChange={e=>setWebsite(e.target.value)} placeholder="Website / Portfolio" className={inputCls}/><div><label className="text-xs font-bold">Your Photo</label><input type="file" accept="image/*" onChange={onPhoto} className={inputCls}/></div></div><textarea value={summary} onChange={e=>setSummary(e.target.value)} placeholder="Professional Summary" className={inputCls} rows={3}/><textarea value={skills} onChange={e=>setSkills(e.target.value)} placeholder="Skills - comma separated" className={inputCls} rows={2}/><textarea value={exp1} onChange={e=>setExp1(e.target.value)} placeholder="Experience 1" className={inputCls} rows={2}/><textarea value={exp2} onChange={e=>setExp2(e.target.value)} placeholder="Experience 2" className={inputCls} rows={2}/><div className="grid sm:grid-cols-2 gap-3"><input value={edu1} onChange={e=>setEdu1(e.target.value)} placeholder="Education 1" className={inputCls}/><input value={edu2} onChange={e=>setEdu2(e.target.value)} placeholder="Education 2" className={inputCls}/><input value={lang} onChange={e=>setLang(e.target.value)} placeholder="Languages" className={inputCls}/><input value={cert} onChange={e=>setCert(e.target.value)} placeholder="Certifications" className={inputCls}/></div><div className="grid sm:grid-cols-3 gap-3"><div><p className="font-bold text-sm mb-2">Template</p><div className="flex gap-2">{["modern","classic","minimal"].map(k=><button key={k} onClick={()=>setTemplate(k)} className={template===k?"px-3 py-2 rounded-full bg-black text-white text-xs font-bold capitalize":"px-3 py-2 rounded-full border text-xs capitalize"}>{k}</button>)}</div></div><div><p className="font-bold text-sm mb-2">CV Colour</p><div className="flex gap-2 flex-wrap">{Object.keys(colors).map(k=><button key={k} onClick={()=>setTheme(k)} className={theme===k?"px-3 py-2 rounded-full bg-black text-white text-xs font-bold capitalize":"px-3 py-2 rounded-full border text-xs capitalize"}>{k}</button>)}</div></div><div><p className="font-bold text-sm mb-2">Font Size</p><div className="flex gap-2">{["small","medium","large"].map(k=><button key={k} onClick={()=>setFontSize(k)} className={fontSize===k?"px-3 py-2 rounded-full bg-black text-white text-xs font-bold capitalize":"px-3 py-2 rounded-full border text-xs capitalize"}>{k}</button>)}</div></div></div><div className="border rounded-2xl overflow-hidden bg-white"><div className="p-6" style={{borderTop:`8px solid ${c}`, fontSize:f}}><div className="flex justify-between items-start gap-4"><div><h1 className="text-3xl font-black">{name}</h1><p className="font-bold" style={{color:c}}>{title}</p><p className="text-xs text-gray-600 mt-1">{phone} | {email} | {city}<br/>{linkedin} | {website}</p></div>{photo && <img src={photo} className="w-[90px] h-[90px] object-cover rounded-full" style={{border:`3px solid ${c}`}} />}</div><h2 className="font-black mt-5 text-sm tracking-widest" style={{color:c}}>SUMMARY</h2><p className="text-sm mt-1 leading-relaxed">{summary}</p><h2 className="font-black mt-5 text-sm tracking-widest" style={{color:c}}>SKILLS</h2><div className="flex flex-wrap gap-2 mt-2">{skills.split(",").map((s:string,i:number)=><span key={i} className="px-3 py-1 rounded-full text-xs font-bold" style={{color:c,border:`2px solid ${c}`}}>{s.trim()}</span>)}</div><h2 className="font-black mt-5 text-sm tracking-widest" style={{color:c}}>EXPERIENCE</h2><p className="text-sm mt-1 leading-relaxed">{exp1}</p><p className="text-sm mt-2 leading-relaxed">{exp2}</p><h2 className="font-black mt-5 text-sm tracking-widest" style={{color:c}}>EDUCATION</h2><p className="text-sm mt-1">{edu1}</p><p className="text-sm mt-1">{edu2}</p><h2 className="font-black mt-5 text-sm tracking-widest" style={{color:c}}>LANGUAGES</h2><p className="text-sm mt-1">{lang}</p><h2 className="font-black mt-5 text-sm tracking-widest" style={{color:c}}>CERTIFICATIONS</h2><p className="text-sm mt-1">{cert}</p></div></div><button onClick={printCV} className="block w-full text-center bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white px-4 py-4 rounded-2xl font-black text-lg shadow-xl">Download / Print CV - FREE</button></div></div></div>}


export function AtsResumeChecker(){
const [resume,setResume]=useState("");
const [job,setJob]=useState("Shop Manager");
const [score,setScore]=useState(0);
const [tips,setTips]=useState<string[]>([]);
const [missing,setMissing]=useState<string[]>([]);
const [checked,setChecked]=useState(false);
function check(){
const r=resume.toLowerCase();
let s=30;
let t:string[]=[];
let miss:string[]=[];
const keywords=["experience","skills","education","team","managed","increased","sales","customer","project","achieved","leadership","communication"];
keywords.forEach(k=>{ if(r.includes(k)) s+=4; else miss.push(k); });
if(/\d+%/.test(resume) || /\d+/.test(resume)) s+=8; else t.push("Add numbers and results - e.g. Increased sales by 30%");
if(r.includes("experience")) s+=5; else t.push("Add an Experience section with job title, company and dates.");
if(r.includes("education")) s+=5; else t.push("Add an Education section.");
if(r.includes("skill")) s+=5; else t.push("Add a Skills section with 8-10 relevant skills.");
if(resume.length>500) s+=5; else t.push("Your resume is too short. Add more details about your work.");
if(resume.length>2000) s+=3;
if(!r.includes("email") && !r.includes("@")) t.push("Add your email and phone number at the top.");
if(/table|image|photo/.test(r)) t.push("Remove tables and images - ATS cannot read them.");
if(t.length===0) t.push("Great resume! Just tailor keywords to the job description.");
if(miss.length>6) t.push("Add missing keywords: "+miss.slice(0,5).join(", "));
setScore(Math.min(100,Math.max(20,s)));
setTips(t);
setMissing(miss);
setChecked(true);
}
const color=score>=80?"text-green-600":score>=60?"text-yellow-600":"text-red-600";
const barColor=score>=80?"bg-green-500":score>=60?"bg-yellow-500":"bg-red-500";
return <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 p-3 sm:p-6 -m-4"><div className="max-w-5xl mx-auto"><div className="text-center text-white mb-5"><div className="inline-flex items-center gap-2 bg-white/20 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest">100% FREE - ATS SCORE / 100 - NO SIGNUP</div><h1 className="text-3xl sm:text-5xl font-black mt-4">ATS Resume Checker <span className="text-yellow-300">Pro</span></h1><p className="text-white/90 mt-2 text-sm">Check your resume the way companies check it. Get score + fixes.</p></div><div className="bg-white rounded-[24px] shadow-2xl p-4 sm:p-6 space-y-4"><input value={job} onChange={e=>setJob(e.target.value)} placeholder="Job Title - e.g. Shop Manager, Teacher, Accountant" className="w-full border p-3 rounded-xl text-sm font-bold"/><textarea value={resume} onChange={e=>setResume(e.target.value)} placeholder="Paste your full resume text here..." rows={10} className="w-full border p-3 rounded-xl text-sm"/><button onClick={check} className="w-full bg-gradient-to-r from-blue-600 to-violet-600 text-white py-4 rounded-2xl font-black text-lg shadow-xl">Check My Score - FREE</button>{checked && <div className="space-y-4"><div className="text-center bg-gray-50 rounded-2xl p-5"><p className="text-sm font-bold text-gray-500">YOUR ATS SCORE FOR {job.toUpperCase()}</p><p className={`text-6xl font-black ${color}`}>{score}<span className="text-2xl">/100</span></p><div className="w-full bg-gray-200 h-3 rounded-full mt-3 overflow-hidden"><div className={`h-3 rounded-full ${barColor}`} style={{width:score+"%"}}></div></div><p className="text-sm font-bold mt-2">{score>=80?"Excellent - Ready to Apply!":score>=60?"Good - Fix 2-3 Things Below":"Needs Improvement - Fix Tips Below"}</p></div><div><p className="font-bold text-sm mb-2">5 Fixes To Improve Your Score</p><div className="space-y-2">{tips.map((tip:string,i:number)=><div key={i} className="border rounded-xl p-3 text-sm bg-yellow-50 flex gap-2"><span className="font-black">{i+1}.</span><span>{tip}</span></div>)}</div></div><div><p className="font-bold text-sm mb-2">Missing Keywords</p><div className="flex gap-2 flex-wrap">{missing.length===0?<span className="text-sm text-green-600 font-bold">All keywords found! Great job.</span>:missing.map((k:string)=><span key={k} className="px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs font-bold">{k}</span>)}</div></div></div>}{!checked && <p className="text-center text-sm text-gray-500 py-2">Paste your resume and click Check to get your ATS score.</p>}</div></div></div>}
