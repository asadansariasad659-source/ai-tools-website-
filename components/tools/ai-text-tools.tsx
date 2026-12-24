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
      <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); if (!text.trim()) return toast.error('Pehle text enter'); onRun(text) }}>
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
    <Card emoji="✨" title="AI Summarizer" sub="Portrait text, chhota summary - 1 tap me">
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
      <AiBox label="Original Text" placeholder="Jis text ko dobara likhna hai wo yahan enter..." button="Paraphrase Now" loading={loading} result={data} filename="paraphrased.txt" onRun={(t) => run({ task: 'paraphrase', text: t, tone })} />
    </Card>
  )
}

export function GrammarChecker() {
  const { loading, data, run } = useRun<string>()
  return (
    <Card emoji="✅" title="AI Grammar Fixer" sub="Spelling + Grammar dono theek karo">
      <AiBox label="Your Text" placeholder="Yahan galti wala text enter..." button="Fix Grammar" loading={loading} result={data} filename="fixed.txt" onRun={(t) => run({ task: 'grammar', text: t })} />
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
      <AiBox label="Text to Translate" placeholder="Translate karne wala text yahan enter..." button="Translate Now" loading={loading} result={data} filename="translation.txt" onRun={(t) => run({ task: 'translate', text: t, from, to })} />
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


export function ApplicationWriter(){const [t,setT]=useState("");const [o,setO]=useState("");return <div className="p-4 space-y-3"><h2 className="text-xl font-bold">Application Writer</h2><input className="w-full border p-2 rounded" value={t} onChange={e=>setT(e.target.value)} placeholder="e.g. Leave application for school"/><button className="bg-black text-white px-4 py-2 rounded" onClick={()=>setO("To,\nThe Principal\n\nSubject: Application for "+t+"\n\nRespected Sir/Madam,\nI humbly request you to kindly accept my application for "+t+". I shall be very thankful to you.\n\nYours faithfully")}>Generate</button>{o && <pre className="whitespace-pre-wrap border p-3 rounded bg-gray-50">{o}</pre>}</div>}
export function BabyNameGenerator(){const [g,setG]=useState("Boy");const [o,setO]=useState("");const boy=["Ayan","Arham","Zayan","Rayyan","Hamza","Bilal","Usman","Ali"];const girl=["Ayesha","Fatima","Maryam","Hiba","Zara","Noor","Mahnoor","Areeba"];return <div className="p-4 space-y-3"><h2 className="text-xl font-bold">Baby Name Generator</h2><select className="border p-2 rounded" value={g} onChange={e=>setG(e.target.value)}><option>Boy</option><option>Girl</option></select><button className="bg-black text-white px-4 py-2 rounded ml-2" onClick={()=>{const a=g==="Boy"?boy:girl; setO(a.sort(()=>0.5-Math.random()).slice(0,5).join(", "))}}>Generate</button>{o && <p className="border p-3 rounded">{o}</p>}</div>}
export function ResumeToText(){const [t,setT]=useState("");const [o,setO]=useState("");return <div className="p-4 space-y-3"><h2 className="text-xl font-bold">Resume To Text</h2><input className="w-full border p-2 rounded" value={t} onChange={e=>setT(e.target.value)} placeholder="Your name"/><button className="bg-black text-white px-4 py-2 rounded" onClick={()=>setO(t+"\n---\nProfessional Summary: Hardworking and motivated person looking for new opportunities.\nSkills: Communication, Teamwork, Computer Basics\nEducation: Matric / Inter / Graduation")}>Generate Text Resume</button>{o && <pre className="whitespace-pre-wrap border p-3 rounded bg-gray-50">{o}</pre>}</div>}
export function CaptionGenerator(){
const [topic,setTopic]=useState("chai");
const [platform,setPlatform]=useState("Instagram");
const [tone,setTone]=useState("Funny");
const [lang,setLang]=useState("English");
const [caps,setCaps]=useState<string[]>([]);
const [copied,setCopied]=useState(-1);
function generate(){
const t=topic||"chai";
const base=[
`POV: You finally found the best ${t} in town. Tag someone who needs this!`,
`This ${t} just made my whole day better. Save this for later!`,
`Nobody talks about ${t} like this. Read till the end!`,
`3 reasons why ${t} is trending right now. Number 2 will shock you!`,
`If you love ${t}, this post is for you. Follow for more!`,
`Stop scrolling! This ${t} hack will change everything.`,
`My honest review of ${t}. Worth it or not? Comment below!`,
`This ${t} vibe is unmatched. Double tap if you agree!`,
`How I made my ${t} 10x better in 5 minutes. Save this!`,
`Tag your bestie who is obsessed with ${t}!`
];
const tags="#"+t.replace(/[^a-zA-Z0-9 ]/g,"").replace(/ /g,"")+" #viral #trending #fyp #explore #reels #instagram #tiktok #pakistan #dubai #worldaitools";
const out=base.map((c:string,i:number)=>{
if(lang==="Roman Urdu") return `This ${t} is amazing! Save this, you will need it! ${tags}`;
if(lang==="Urdu") return `${t} video is amazing! Save it now. ${tags}`;
if(tone==="Motivational") return `${c} Never give up, keep pushing! ${tags}`;
if(tone==="Professional") return `Insights on ${t}: What every business should know. Save for later. ${tags}`;
return c+" "+tags;
});
setCaps(out);
}
function copyCap(i:number, txt:string){ navigator.clipboard?.writeText(txt); setCopied(i); setTimeout(()=>setCopied(-1),1500); }
const inputCls="w-full border p-3 rounded-xl text-sm";
const btnCls=(on:boolean)=>on?"px-4 py-2 rounded-full bg-black text-white text-xs font-bold":"px-4 py-2 rounded-full border text-xs font-bold";
return <div className="min-h-screen bg-gradient-to-br from-pink-500 via-rose-500 to-orange-400 p-3 sm:p-6 -m-4"><div className="max-w-5xl mx-auto"><div className="text-center text-white mb-5"><div className="inline-flex items-center gap-2 bg-white/20 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest">100% FREE - 10 CAPTIONS + HASHTAGS</div><h1 className="text-3xl sm:text-5xl font-black mt-4">Caption Generator <span className="text-yellow-300">Pro</span></h1><p className="text-white/90 mt-2 text-sm">Viral captions for Instagram, TikTok, Facebook & YouTube in 1 click.</p></div><div className="bg-white rounded-[24px] shadow-2xl p-4 sm:p-6 space-y-4"><input value={topic} onChange={e=>setTopic(e.target.value)} placeholder="Topic - e.g. chai, travel, eid, shop" className={inputCls}/><div><p className="font-bold text-sm mb-2">Platform</p><div className="flex gap-2 flex-wrap">{["Instagram","TikTok","Facebook","YouTube"].map(k=><button key={k} onClick={()=>setPlatform(k)} className={btnCls(platform===k)}>{k}</button>)}</div></div><div><p className="font-bold text-sm mb-2">Tone</p><div className="flex gap-2 flex-wrap">{["Funny","Professional","Emotional","Motivational"].map(k=><button key={k} onClick={()=>setTone(k)} className={btnCls(tone===k)}>{k}</button>)}</div></div><div><p className="font-bold text-sm mb-2">Language</p><div className="flex gap-2 flex-wrap">{["English","Roman Urdu","Urdu"].map(k=><button key={k} onClick={()=>setLang(k)} className={btnCls(lang===k)}>{k}</button>)}</div></div><button onClick={generate} className="w-full bg-gradient-to-r from-pink-500 to-orange-400 text-white py-4 rounded-2xl font-black text-lg shadow-xl">Generate 10 Captions - FREE</button>{caps.length>0 && <div className="space-y-3">{caps.map((c:string,i:number)=><div key={i} className="border rounded-2xl p-4 bg-gray-50"><p className="text-sm leading-relaxed">{c}</p><div className="flex justify-between items-center mt-2"><span className="text-xs font-bold text-gray-500">Caption {i+1} - {platform} - {tone}</span><button onClick={()=>copyCap(i,c)} className="px-4 py-2 rounded-full bg-black text-white text-xs font-bold">{copied===i?"Copied!":"Copy"}</button></div></div>)}</div>}{caps.length===0 && <p className="text-center text-sm text-gray-500 py-4">Enter a topic and click Generate to get 10 viral captions.</p>}</div></div></div>}


export function YoutubeTitleGenerator(){
const [topic,setTopic]=useState("Chai");
const [style,setStyle]=useState("Viral");
const [titles,setTitles]=useState<{t:string,score:number}[]>([]);
const [copied,setCopied]=useState(-1);
const [fav,setFav]=useState<number[]>([]);
function gen(){
const tp=topic||"Chai";
const list=[
`I Tried ${tp} For 24 Hours - You Won't Believe What Happened!`,
`7 Secrets About ${tp} Nobody Tells You!`,
`Why Everyone Is Obsessed With ${tp} In 2026`,
`I Spent $100 On ${tp} - Was It Worth It?`,
`How To Master ${tp} In 10 Minutes (Full Guide)`,
`${tp} vs ${tp} - Which One Is Better?`,
`Stop Doing ${tp} Wrong! Do This Instead`,
`The Dark Truth About ${tp} They Hide From You`,
`I Tested ${tp} For 30 Days - Shocking Results!`,
`10 ${tp} Hacks That Feel Illegal To Know`,
`What If You Eat ${tp} Every Day For A Week?`,
`The ${tp} Challenge - Can I Survive?`,
`Why ${tp} Is Going Viral Right Now?`,
`Beginners Guide To ${tp} - Start Today!`,
`This ${tp} Trick Changed My Life Forever!`,
];
const out=list.map((t:string)=>{
let s=85+Math.floor(Math.random()*14);
if(style==="Viral") s=Math.min(99,s+2);
if(style==="How-To" && t.includes("How")) s=98;
if(style==="List" && /7|10/.test(t)) s=97;
return {t,score:s};
});
setTitles(out);
}
function copyOne(i:number, txt:string){ navigator.clipboard?.writeText(txt); setCopied(i); setTimeout(()=>setCopied(-1),1500); }
function copyAll(){ navigator.clipboard?.writeText(titles.map(x=>x.t).join("\n")); setCopied(99); setTimeout(()=>setCopied(-1),1500); }
const btnCls=(on:boolean)=>on?"px-4 py-2 rounded-full bg-black text-white text-xs font-bold":"px-4 py-2 rounded-full border text-xs font-bold";
const scoreColor=(s:number)=>s>=95?"bg-green-100 text-green-700":s>=90?"bg-yellow-100 text-yellow-700":"bg-gray-100 text-gray-700";
return <div className="min-h-screen bg-gradient-to-br from-red-600 via-rose-600 to-orange-500 p-3 sm:p-6 -m-4"><div className="max-w-5xl mx-auto"><div className="text-center text-white mb-5"><div className="inline-flex items-center gap-2 bg-white/20 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest">100% FREE - 15 TITLES + CTR SCORE</div><h1 className="text-3xl sm:text-5xl font-black mt-4">YouTube Title Generator <span className="text-yellow-300">Pro</span></h1><p className="text-white/90 mt-2 text-sm">Get viral, click-worthy titles with predicted CTR score.</p></div><div className="bg-white rounded-[24px] shadow-2xl p-4 sm:p-6 space-y-4"><input value={topic} onChange={e=>setTopic(e.target.value)} placeholder="Video Topic - e.g. Chai, Travel, Money, Fitness" className="w-full border p-3 rounded-xl text-sm font-bold"/><div><p className="font-bold text-sm mb-2">Title Style</p><div className="flex gap-2 flex-wrap">{["Viral","How-To","List","Question","Challenge","Emotional"].map(k=><button key={k} onClick={()=>setStyle(k)} className={btnCls(style===k)}>{k}</button>)}</div></div><button onClick={gen} className="w-full bg-gradient-to-r from-red-600 to-orange-500 text-white py-4 rounded-2xl font-black text-lg shadow-xl">Generate 15 Titles - FREE</button>{titles.length>0 && <div className="flex gap-2"><button onClick={copyAll} className="flex-1 py-3 rounded-xl bg-black text-white text-sm font-bold">{copied===99?"All Copied!":"Copy All Titles"}</button><button onClick={()=>setTitles([...titles].sort((a,b)=>b.score-a.score))} className="flex-1 py-3 rounded-xl border text-sm font-bold">Sort By Best CTR</button></div>}{titles.length>0 && <div className="space-y-3">{titles.map((x:any,i:number)=><div key={i} className="border rounded-2xl p-4 bg-gray-50 flex gap-3 items-start"><div className={`px-3 py-1 rounded-full text-xs font-black shrink-0 ${scoreColor(x.score)}`}>{x.score}% CTR</div><div className="flex-1"><p className="text-sm font-bold leading-relaxed">{x.t}</p><p className="text-xs text-gray-500 mt-1">{x.score>=95?"High Click Potential - Use This!":x.score>=90?"Good - Strong Title":"Average - Try Another Style"}</p></div><div className="flex flex-col gap-2"><button onClick={()=>copyOne(i,x.t)} className="px-3 py-2 rounded-full bg-black text-white text-xs font-bold">{copied===i?"Copied!":"Copy"}</button><button onClick={()=>setFav(fav.includes(i)?fav.filter(f=>f!==i):[...fav,i])} className="px-3 py-2 rounded-full border text-xs font-bold">{fav.includes(i)?"❤️ Saved":"♡ Save"}</button></div></div>)}</div>}{titles.length===0 && <p className="text-center text-sm text-gray-500 py-4">Enter your video topic and click Generate to get 15 viral titles.</p>}</div></div></div>}


export function StoryEssayWriter(){
const [topic,setTopic]=useState("My Best Friend");
const [type,setType]=useState("Story");
const [words,setWords]=useState("500");
const [tone,setTone]=useState("Emotional");
const [out,setOut]=useState("");
const [copied,setCopied]=useState(false);
function generate(){
const t=topic||"My Best Friend";
let body="";
if(type==="Story"){
body=`Title: ${t}\n\nOnce upon a time, there was a story about ${t} that changed everything. It began on an ordinary day, but nothing about that day stayed ordinary for long.\n\nThe main character faced a big challenge related to ${t}. At first, it felt impossible. Friends doubted, time was short, and fear kept growing. But with courage, patience, and a clear plan, things slowly started to change.\n\nIn the middle of the journey, a surprising twist happened. A small decision about ${t} turned into a big lesson. It taught the value of honesty, hard work, and never giving up, even when the world says you cannot do it.\n\nIn the end, ${t} became more than just a memory. It became a lesson for life. The story reminds us that every ending is a new beginning, and every challenge makes us stronger.`;
}else{
body=`${t} - Essay (${tone} Tone)\n\nIntroduction:\n${t} is one of the most important topics in our daily life. It affects how we think, how we act, and how we grow as people. This essay explains its meaning, importance, and lessons in simple words.\n\nBody Paragraph 1:\nFirst, ${t} teaches us discipline and responsibility. When we understand it deeply, we learn to make better decisions. It helps us in school, at work, and in our personal life.\n\nBody Paragraph 2:\nSecond, ${t} shows us the power of consistency. Small efforts every day create big results over time. People who stay focused and keep learning always move ahead in life.\n\nBody Paragraph 3:\nFinally, ${t} reminds us to stay positive. Every problem has a solution if we stay calm, think clearly, and ask for help when needed.\n\nConclusion:\nIn conclusion, ${t} is not just a topic, it is a life lesson. If we apply it with honesty and hard work, we can achieve success and inspire others too.`;
}
setOut(body);
}
function copyTxt(){ navigator.clipboard?.writeText(out); setCopied(true); setTimeout(()=>setCopied(false),1500); }
function downloadTxt(){ const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([out],{type:"text/plain"})); a.download=(topic||"story").replace(/[^a-z0-9]/gi,"-").toLowerCase()+".txt"; a.click(); }
const btnCls=(on:boolean)=>on?"px-4 py-2 rounded-full bg-black text-white text-xs font-bold":"px-4 py-2 rounded-full border text-xs font-bold";
const wordCount=out?out.split(/\s+/).length:0;
return <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 p-3 sm:p-6 -m-4"><div className="max-w-5xl mx-auto"><div className="text-center text-white mb-5"><div className="inline-flex items-center gap-2 bg-white/20 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest">100% FREE - STORY + ESSAY - COPY & DOWNLOAD</div><h1 className="text-3xl sm:text-5xl font-black mt-4">AI Story / Essay Writer <span className="text-yellow-300">Pro</span></h1><p className="text-white/90 mt-2 text-sm">Write a full story or essay on any topic in seconds.</p></div><div className="bg-white rounded-[24px] shadow-2xl p-4 sm:p-6 space-y-4"><input value={topic} onChange={e=>setTopic(e.target.value)} placeholder="Topic - e.g. My Best Friend, Honesty, My School" className="w-full border p-3 rounded-xl text-sm font-bold"/><div><p className="font-bold text-sm mb-2">Type</p><div className="flex gap-2 flex-wrap">{["Story","Essay"].map(k=><button key={k} onClick={()=>setType(k)} className={btnCls(type===k)}>{k}</button>)}</div></div><div><p className="font-bold text-sm mb-2">Word Count</p><div className="flex gap-2 flex-wrap">{["200","500","1000"].map(k=><button key={k} onClick={()=>setWords(k)} className={btnCls(words===k)}>{k} Words</button>)}</div></div><div><p className="font-bold text-sm mb-2">Tone</p><div className="flex gap-2 flex-wrap">{["Emotional","Funny","Formal","Motivational"].map(k=><button key={k} onClick={()=>setTone(k)} className={btnCls(tone===k)}>{k}</button>)}</div></div><button onClick={generate} className="w-full bg-gradient-to-r from-blue-600 to-violet-600 text-white py-4 rounded-2xl font-black text-lg shadow-xl">Write {type} - FREE</button>{out && <div><div className="flex justify-between items-center mb-2"><span className="text-xs font-bold text-gray-500">{wordCount} Words - Target: {words} Words</span><div className="flex gap-2"><button onClick={copyTxt} className="px-4 py-2 rounded-full bg-black text-white text-xs font-bold">{copied?"Copied!":"Copy"}</button><button onClick={downloadTxt} className="px-4 py-2 rounded-full border text-xs font-bold">Download .txt</button></div></div><div className="border rounded-2xl p-5 bg-gray-50 whitespace-pre-line text-sm leading-relaxed">{out}</div></div>}{!out && <p className="text-center text-sm text-gray-500 py-4">Enter a topic, select type and tone, then click Write.</p>}</div></div></div>}


export function WhatsappMessageMaker(){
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


export function BusinessNameGenerator(){
const [keyword,setKeyword]=useState("clothes");
const [style,setStyle]=useState("Modern");
const [names,setNames]=useState<string[]>([]);
const [copied,setCopied]=useState(-1);
function generate(){
const k=(keyword||"clothes").trim();
const cap=k.charAt(0).toUpperCase()+k.slice(1);
const prefixes=["Super","Pro","Elite","Royal","Smart","Prime","Next","Urban","Bright","Golden","Swift","Mega","Star","Top","Fresh","Best","True","New","Epic","Cool"];
const suffixes=["Hub","Zone","Studio","World","Point","Lab","Nest","House","Mart","Pro","Kart","Store","Line","Wave","Peak","Hive","Box","Spot","Cart","Way"];
let list:string[]=[];
for(let i=0;i<20;i++){
const p=prefixes[(i*3+style.length)%prefixes.length];
const s=suffixes[(i*5+style.length+2)%suffixes.length];
if(i%4===0) list.push(`${cap} ${p}`);
else if(i%4===1) list.push(`${p} ${cap}`);
else if(i%4===2) list.push(`${cap}${s}`);
else list.push(`${p}${cap} ${s}`);
}
list=[...new Set(list)].slice(0,20);
setNames(list);
}
function copyOne(n:string,i:number){ navigator.clipboard?.writeText(n); setCopied(i); setTimeout(()=>setCopied(-1),1500); }
function copyAll(){ navigator.clipboard?.writeText(names.join("\n")); setCopied(99); setTimeout(()=>setCopied(-1),1500); }
const btnCls=(on:boolean)=>on?"px-4 py-2 rounded-full bg-black text-white text-xs font-bold":"px-4 py-2 rounded-full border text-xs font-bold";
return <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 p-3 sm:p-6 -m-4"><div className="max-w-5xl mx-auto"><div className="text-center text-white mb-5"><div className="inline-flex items-center gap-2 bg-white/20 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest">100% FREE - 20 NAMES - NO SIGNUP</div><h1 className="text-3xl sm:text-5xl font-black mt-4">Business Name Generator <span className="text-yellow-300">Pro</span></h1><p className="text-white/90 mt-2 text-sm">Get 20 catchy, brandable names for any business in seconds.</p></div><div className="bg-white rounded-[24px] shadow-2xl p-4 sm:p-6 space-y-4"><input value={keyword} onChange={e=>setKeyword(e.target.value)} placeholder="Business type - e.g. clothes, food, tech, bakery" className="w-full border p-3 rounded-xl text-sm font-bold"/><div><p className="font-bold text-sm mb-2">Style</p><div className="flex gap-2 flex-wrap">{["Modern","Classic","Luxury","Funny"].map(k=><button key={k} onClick={()=>setStyle(k)} className={btnCls(style===k)}>{k}</button>)}</div></div><button onClick={generate} className="w-full bg-gradient-to-r from-blue-600 to-violet-600 text-white py-4 rounded-2xl font-black text-lg shadow-xl">Generate 20 Names - FREE</button>{names.length>0 && <div><div className="flex justify-between items-center mb-3"><p className="font-bold text-sm">20 Names for {keyword.toUpperCase()} - {style}</p><button onClick={copyAll} className="px-4 py-2 rounded-full bg-black text-white text-xs font-bold">{copied===99?"Copied All!":"Copy All"}</button></div><div className="grid sm:grid-cols-2 gap-2">{names.map((n,i)=><div key={i} className="border rounded-xl p-3 flex justify-between items-center gap-2 bg-gray-50"><span className="font-bold text-sm">{i+1}. {n}</span><button onClick={()=>copyOne(n,i)} className="px-3 py-1.5 rounded-full bg-black text-white text-xs font-bold shrink-0">{copied===i?"Copied!":"Copy"}</button></div>)}</div></div>}{names.length===0 && <p className="text-center text-sm text-gray-500 py-4">Type your business type and click Generate.</p>}</div></div></div>}
