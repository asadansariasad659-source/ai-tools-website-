"use client"
import { useState, useEffect } from "react"
const STYLES = [
{name:"Realistic",suffix:", ultra realistic, 8k, professional photography, sharp details"},
{name:"Cartoon",suffix:", cartoon style, vibrant colors, animated"},
{name:"3D",suffix:", 3D render, pixar style, soft lighting, high quality"},
{name:"Anime",suffix:", anime style, studio ghibli, detailed"},
{name:"Cyberpunk",suffix:", cyberpunk, neon lights, futuristic, cinematic"},
{name:"Watercolor",suffix:", watercolor painting, artistic, soft brush"},
]
const SIZES = [{name:"Square 1:1",w:1024,h:1024},{name:"Portrait 9:16",w:768,h:1344},{name:"Landscape 16:9",w:1344,h:768},{name:"HD Wide",w:1536,h:864}]
const EXAMPLES = ["A cute cat wearing sunglasses on a beach at sunset","A futuristic city in Pakistan with flying cars, night","A beautiful girl with long hair in traditional Pakistani dress, wedding","A lion king sitting on mountain, cinematic, golden hour","A cozy coffee shop in mountains, rain outside, warm lights","Iron Man style robot in Karachi street, realistic","A magical forest with glowing butterflies, fantasy","A luxury sports car on road in Dubai, night, neon"]
export default function Page(){
const [prompt,setPrompt]=useState("")
const [neg,setNeg]=useState("")
const [style,setStyle]=useState(0)
const [size,setSize]=useState(0)
const [loading,setLoading]=useState(false)
const [img,setImg]=useState("")
const [history,setHistory]=useState<string[]>([])
useEffect(()=>{const h=localStorage.getItem("wit-ai-img"); if(h) setHistory(JSON.parse(h))},[])
const generate=(p=prompt)=>{
if(!p.trim()) return alert("Pehle prompt likhein bhai!")
setLoading(true)
const full = p + STYLES[style].suffix + (neg ? `, avoid ${neg}` : "")
const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(full)}?width=${SIZES[size].w}&height=${SIZES[size].h}&seed=${Math.floor(Math.random()*999999)}&model=turbo&nologo=true`
setImg(url)
const nh=[url,...history].slice(0,12); setHistory(nh); localStorage.setItem("wit-ai-img",JSON.stringify(nh))
setTimeout(()=>setLoading(false),2500)
}
const download=async()=>{const r=await fetch(img); const b=await r.blob(); const u=URL.createObjectURL(b); const a=document.createElement("a"); a.href=u; a.download="world-ai-tools.png"; a.click()}
return (<div className="max-w-6xl mx-auto px-4 py-6">
<h1 className="text-3xl md:text-5xl font-black">AI Image Generator <span className="text-pink-500">ULTRA PRO MAX</span></h1>
<p className="text-gray-500 mt-2">Turn a text prompt into an image in Realistic, Cartoon, 3D or Anime style. 100% Free - No Signup - HD Download.</p>
<div className="bg-white border rounded-3xl p-5 mt-6 shadow">
<label className="font-bold">Describe Your Image ✨</label>
<textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="Example: A cute cat wearing sunglasses on beach..." className="w-full border rounded-xl p-3 mt-2 min-h-[90px]" />
<label className="font-bold text-sm mt-4 block">Negative Prompt (Kya NAHI chahiye - Optional)</label>
<input value={neg} onChange={e=>setNeg(e.target.value)} placeholder="blurry, low quality, extra fingers..." className="w-full border rounded-xl p-3 mt-1" />
<div className="mt-4"><p className="font-bold text-sm">Choose Style:</p><div className="flex flex-wrap gap-2 mt-2">{STYLES.map((s,i)=>(<button key={s.name} onClick={()=>setStyle(i)} className={`px-4 py-2 rounded-full text-sm font-bold border ${style===i?"bg-black text-white":"bg-gray-100"}`}>{s.name}</button>))}</div></div>
<div className="mt-4"><p className="font-bold text-sm">Choose Size:</p><div className="flex flex-wrap gap-2 mt-2">{SIZES.map((s,i)=>(<button key={s.name} onClick={()=>setSize(i)} className={`px-4 py-2 rounded-full text-sm font-bold border ${size===i?"bg-violet-600 text-white":"bg-gray-100"}`}>{s.name}</button>))}</div></div>
<button onClick={()=>generate()} disabled={loading} className="w-full md:w-auto bg-gradient-to-r from-violet-600 to-pink-600 text-white px-8 py-3.5 rounded-full font-black mt-5">{loading?"Generating... Please Wait ⏳":"Generate Image 🚀"}</button>
{img && (<div className="mt-6 text-center"><img src={img} className="w-full max-w-[600px] mx-auto rounded-2xl border shadow" /><div className="flex flex-wrap justify-center gap-2 mt-4"><button onClick={download} className="bg-black text-white px-5 py-2.5 rounded-full font-bold">⬇ Download PNG</button><button onClick={()=>{navigator.clipboard.writeText(prompt); alert("Prompt Copied!")}} className="bg-gray-100 px-5 py-2.5 rounded-full font-bold">📋 Copy Prompt</button><button onClick={()=>{navigator.clipboard.writeText(img); alert("Image Link Copied!")}} className="bg-gray-100 px-5 py-2.5 rounded-full font-bold">🔗 Copy Link</button></div></div>)}
</div>
<div className="mt-6"><h3 className="font-black text-lg">Try 1-Click Examples 👇</h3><div className="grid md:grid-cols-2 gap-2 mt-3">{EXAMPLES.map(e=>(<button key={e} onClick={()=>{setPrompt(e); generate(e)}} className="text-left bg-gray-50 border rounded-xl p-3 text-sm hover:bg-violet-50">✨ {e}</button>))}</div></div>
{history.length>0 && (<div className="mt-6"><h3 className="font-black text-lg">Your History 🕒</h3><div className="grid grid-cols-3 md:grid-cols-4 gap-2 mt-3">{history.map((h,i)=>(<img key={i} src={h} onClick={()=>setImg(h)} className="rounded-xl cursor-pointer border aspect-square object-cover" />))}</div><button onClick={()=>{setHistory([]); localStorage.removeItem("wit-ai-img")}} className="text-red-500 text-sm font-bold mt-2">Clear History</button></div>)}
<div className="grid md:grid-cols-2 gap-4 mt-8"><div className="bg-blue-50 rounded-2xl p-5"><h3 className="font-black">What is AI Image Generator?</h3><p className="text-sm text-gray-600 mt-2">An AI image generator turns a short written description into a brand new picture. Describe exactly what you need, pick style, and model paints it in seconds. Perfect for social posts, school projects, blog covers and quick concept art.</p></div><div className="bg-pink-50 rounded-2xl p-5"><h3 className="font-black">Pro Tips 💡</h3><ul className="text-sm text-gray-600 mt-2 space-y-2"><li>• Mention lighting, colours and camera angle for more control.</li><li>• Keep one main subject per prompt for cleanest result.</li><li>• Try same prompt in every style to compare looks.</li><li>• Use Negative Prompt to remove blurry / bad quality.</li></ul></div></div>
</div>)
}
