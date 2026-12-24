"use client"
import { useState, useEffect } from "react"
async function translateToEnglish(text:string){
  try{
    const r = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=auto|en`)
    const j = await r.json()
    const t = j?.responseData?.translatedText
    if(t && t.toLowerCase()!==text.toLowerCase()) return t
  }catch(e){}
  const D:any={ek:"a",larki:"girl",larka:"boy",billi:"cat",kutta:"dog",phool:"flower",ghar:"house",sarak:"street",chand:"moon",suraj:"sun",pani:"water",darakht:"tree",pahari:"mountain",samandar:"sea",bacha:"child",dulhan:"bride",shadi:"wedding",gadi:"car",sher:"lion",pyara:"beautiful",bara:"big",chota:"small",lal:"red",neela:"blue",safed:"white",raat:"night",barish:"rain",sheher:"city",gao:"village",khush:"happy"}
  return text.split(" ").map(w=>D[w.toLowerCase()]||w).join(" ")
}
const STYLES=[{name:"Realistic",suffix:", ultra realistic, 8k, professional photography"},{name:"Cartoon",suffix:", cartoon style, vibrant colors"},{name:"3D",suffix:", 3D render, pixar style"},{name:"Anime",suffix:", anime style, studio ghibli"},{name:"Cyberpunk",suffix:", cyberpunk, neon lights, cinematic"},{name:"Watercolor",suffix:", watercolor painting"}]
const SIZES=[{name:"Square 1:1",w:1024,h:1024},{name:"Portrait 9:16",w:768,h:1344},{name:"Landscape 16:9",w:1344,h:768}]
const EXAMPLES=["A cute cat wearing sunglasses on beach at sunset","A beautiful girl in traditional Pakistani dress, wedding","A lion sitting on mountain, cinematic","A cozy coffee shop in mountains, rain outside","A luxury sports car in Dubai, night"]
export default function Page(){
const [prompt,setPrompt]=useState(""); const [neg,setNeg]=useState(""); const [style,setStyle]=useState(0); const [size,setSize]=useState(0); const [loading,setLoading]=useState(false); const [status,setStatus]=useState(""); const [img,setImg]=useState(""); const [history,setHistory]=useState<string[]>([]); const [finalPrompt,setFinalPrompt]=useState("")
useEffect(()=>{const h=localStorage.getItem("wit-ai-img"); if(h) setHistory(JSON.parse(h))},[])
const tryLoad=(url:string)=>new Promise<boolean>((res)=>{const im=new Image(); im.onload=()=>res(true); im.onerror=()=>res(false); im.src=url; setTimeout(()=>res(false),12000)})
const generate=async(p=prompt)=>{
if(!p.trim()) return alert("Please write prompt first!")
setLoading(true); setImg(""); setStatus("Translating your prompt... 🌍")
const eng=await translateToEnglish(p)
const full=eng+STYLES[style].suffix+(neg?`, avoid ${neg}`:""); setFinalPrompt(full)
const seed=Math.floor(Math.random()*999999)
const urls=[
`https://image.pollinations.ai/prompt/${encodeURIComponent(full)}?width=${SIZES[size].w}&height=${SIZES[size].h}&seed=${seed}&model=turbo&nologo=true`,
`https://image.pollinations.ai/prompt/${encodeURIComponent(full)}?width=${SIZES[size].w}&height=${SIZES[size].h}&seed=${seed+1}&model=flux&nologo=true`,
`https://image.pollinations.ai/prompt/${encodeURIComponent(full)}?width=${SIZES[size].w}&height=${SIZES[size].h}&seed=${seed+2}&nologo=true`,
]
for(let i=0;i<urls.length;i++){
setStatus(i===0?"Creating your image... ✨":`First server busy, trying server ${i+1}... Please wait ⏳`)
const ok=await tryLoad(urls[i])
if(ok){setImg(urls[i]); const nh=[urls[i],...history].slice(0,12); setHistory(nh); localStorage.setItem("wit-ai-img",JSON.stringify(nh)); setLoading(false); setStatus("Done! ✅"); return}
}
setLoading(false); setStatus("All servers busy, please tap Generate again - it will work in 10 seconds.")
}
const download=async()=>{const r=await fetch(img); const b=await r.blob(); const u=URL.createObjectURL(b); const a=document.createElement("a"); a.href=u; a.download="world-ai-tools.png"; a.click()}
return (<div className="max-w-6xl mx-auto px-4 py-6"><h1 className="text-3xl md:text-5xl font-black">AI Image Generator <span className="text-pink-500">ULTRA PRO MAX</span></h1><p className="text-gray-500 mt-2">Write in ANY Language - Urdu, Roman Urdu, Punjabi, Sindhi, Hindi, English - Tool will understand automatically. No Busy Error - Auto Retry.</p><div className="bg-white border rounded-3xl p-5 mt-6 shadow"><label className="font-bold">Describe Your Image ✨ - Kisi Bhi Zaban Me Likhein</label><textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="Example: ek pyari larki gulabi dress me... / ایک پیاری لڑکی / A beautiful girl..." className="w-full border rounded-xl p-3 mt-2 min-h-[90px]" /><label className="font-bold text-sm mt-4 block">Negative Prompt (What NOT to include)</label><input value={neg} onChange={e=>setNeg(e.target.value)} placeholder="blurry, low quality..." className="w-full border rounded-xl p-3 mt-1" /><div className="mt-4"><p className="font-bold text-sm">Choose Style:</p><div className="flex flex-wrap gap-2 mt-2">{STYLES.map((s,i)=>(<button key={s.name} onClick={()=>setStyle(i)} className={`px-4 py-2 rounded-full text-sm font-bold border ${style===i?"bg-black text-white":"bg-gray-100"}`}>{s.name}</button>))}</div></div><div className="mt-4"><p className="font-bold text-sm">Choose Size:</p><div className="flex flex-wrap gap-2 mt-2">{SIZES.map((s,i)=>(<button key={s.name} onClick={()=>setSize(i)} className={`px-4 py-2 rounded-full text-sm font-bold border ${size===i?"bg-violet-600 text-white":"bg-gray-100"}`}>{s.name}</button>))}</div></div><button onClick={()=>generate()} disabled={loading} className="w-full md:w-auto bg-gradient-to-r from-violet-600 to-pink-600 text-white px-8 py-3.5 rounded-full font-black mt-5 disabled:opacity-50">{loading?"Please Wait... ⏳":"Generate Image 🚀"}</button>{status && <p className="text-sm font-bold text-violet-600 mt-3">{status}</p>}{finalPrompt && <p className="text-xs text-gray-400 mt-2">AI Understood As: {finalPrompt}</p>}{img && (<div className="mt-6 text-center"><img src={img} className="w-full max-w-[600px] mx-auto rounded-2xl border shadow" /><div className="flex flex-wrap justify-center gap-2 mt-4"><button onClick={download} className="bg-black text-white px-5 py-2.5 rounded-full font-bold">⬇ Download PNG</button><button onClick={()=>{navigator.clipboard.writeText(prompt); alert("Prompt Copied!")}} className="bg-gray-100 px-5 py-2.5 rounded-full font-bold">📋 Copy Prompt</button></div></div>)}</div><div className="mt-6"><h3 className="font-black text-lg">Try 1-Click Examples 👇</h3><div className="grid md:grid-cols-2 gap-2 mt-3">{EXAMPLES.map(e=>(<button key={e} onClick={()=>{setPrompt(e); generate(e)}} className="text-left bg-gray-50 border rounded-xl p-3 text-sm">✨ {e}</button>))}</div></div>{history.length>0 && (<div className="mt-6"><h3 className="font-black text-lg">Your History 🕒</h3><div className="grid grid-cols-3 md:grid-cols-4 gap-2 mt-3">{history.map((h,i)=>(<img key={i} src={h} onClick={()=>setImg(h)} className="rounded-xl cursor-pointer border aspect-square object-cover" />))}</div></div>)}</div>)}
