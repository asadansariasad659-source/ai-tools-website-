"use client"
import { useState, useRef } from "react"
const STYLES=["Realistic","Cartoon","3D","Anime","Cyberpunk","Watercolor","Oil Painting","Fantasy"]
const SIZES=[{n:"Square 1:1",w:1024,h:1024},{n:"Portrait 9:16",w:768,h:1344},{n:"Landscape 16:9",w:1344,h:768},{n:"Story 9:16 HD",w:1080,h:1920}]
const BACKGROUNDS=["Dubai Burj Khalifa","Beach Sunset","Paris Eiffel Tower","Mountains Snow","Luxury Car Showroom","Wedding Stage","City Night Lights","Forest","Neon City","White Studio","Black Studio","Lahore Badshahi Mosque"]
export default function Page(){
const [mode,setMode]=useState("new")
const [prompt,setPrompt]=useState(""); const [neg,setNeg]=useState("blurry, low quality, extra fingers"); const [style,setStyle]=useState(0); const [size,setSize]=useState(0); const [img,setImg]=useState(""); const [loading,setLoading]=useState(false); const [status,setStatus]=useState("")
const [myPhoto,setMyPhoto]=useState(""); const [myFile,setMyFile]=useState<any>(null); const [editPrompt,setEditPrompt]=useState(""); const [bgSel,setBgSel]=useState(0)
const fileRef=useRef<any>(null)
const genNew=async()=>{
if(!prompt.trim()) return alert("Pehle likhein kya banana hai!")
setLoading(true); setStatus("AI bana raha hai... 10 sec")
const full=`${prompt}, ${STYLES[style]} style, high quality, detailed, ${neg?`avoid ${neg}`:""}`
const url=`https://image.pollinations.ai/prompt/${encodeURIComponent(full)}?width=${SIZES[size].w}&height=${SIZES[size].h}&seed=${Math.floor(Math.random()*99999)}&nologo=true`
setImg(url); setStatus("Ho gaya! ✅"); setLoading(false)
}
const loadScript=()=>new Promise<void>((res,rej)=>{ if((window as any).SelfieSegmentation) return res(); const s=document.createElement("script"); s.src="https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation/selfie_segmentation.js"; s.onload=()=>res(); s.onerror=()=>rej(); document.head.appendChild(s) })
const genEdit=async()=>{
if(!myFile) return alert("Pehle apni photo upload karein!")
setLoading(true); setStatus("Aap ko nikal rahe hain... 3 sec")
try{
await loadScript()
const oImg=new Image(); oImg.src=myPhoto; await new Promise(r=>oImg.onload=r)
const cutBlob:any=await new Promise((resolve,reject)=>{
const seg=new (window as any).SelfieSegmentation({locateFile:(f:string)=>`https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation/${f}`})
seg.setOptions({modelSelection:1})
seg.onResults((res:any)=>{ const mask=res.segmentationMask; const W=oImg.naturalWidth,H=oImg.naturalHeight; const mc=document.createElement("canvas"); mc.width=W; mc.height=H; const mctx=mc.getContext("2d")!; mctx.drawImage(mask,0,0,W,H); const c=document.createElement("canvas"); c.width=W; c.height=H; const ctx=c.getContext("2d")!; ctx.drawImage(oImg,0,0,W,H); ctx.globalCompositeOperation="destination-in"; ctx.drawImage(mc,0,0,W,H); c.toBlob(b=>resolve(b),"image/png") })
seg.send({image:oImg}).catch(reject)
})
setStatus("Naya Background bana rahe hain... 10 sec")
const bgText=editPrompt.trim() || BACKGROUNDS[bgSel]
const bgUrl=`https://image.pollinations.ai/prompt/${encodeURIComponent(`beautiful background scene, ${bgText}, ${STYLES[style]} style, high quality, no person, empty background, photorealistic`)}?width=1024&height=1024&seed=${Math.floor(Math.random()*99999)}&nologo=true`
const bgImg=new Image(); bgImg.crossOrigin="anonymous"; bgImg.src=bgUrl; await new Promise(r=>{bgImg.onload=r; bgImg.onerror=r})
const person=new Image(); person.src=URL.createObjectURL(cutBlob); await new Promise(r=>person.onload=r)
const c=document.createElement("canvas"); c.width=1024; c.height=1024; const ctx=c.getContext("2d")!
ctx.drawImage(bgImg,0,0,1024,1024)
// Person bottom center - full body fit
const scale=Math.min(1024/person.width, 980/person.height); const pw=person.width*scale, ph=person.height*scale; const px=(1024-pw)/2, py=1024-ph
ctx.shadowColor="rgba(0,0,0,0.4)"; ctx.shadowBlur=20; ctx.shadowOffsetY=8; ctx.drawImage(person,px,py,pw,ph)
const final=await new Promise<any>(r=>c.toBlob(r,"image/png"))
setImg(URL.createObjectURL(final)); setStatus("Ho gaya! Aap naye background me! ✅")
}catch(e){ setStatus("Dobara try karein - clear person photo lagayen") }
setLoading(false)
}
const download=()=>{ if(!img) return; const a=document.createElement("a"); a.href=img; a.download="world-ai-tools-generated.png"; a.click() }
return (<div className="max-w-4xl mx-auto px-4 py-6"><div className="bg-gradient-to-r from-violet-700 via-fuchsia-600 to-pink-500 text-white rounded-3xl p-5"><h1 className="text-2xl md:text-4xl font-black">AI Image Generator ULTRA PRO MAX</h1><p className="text-white/85 text-sm mt-1">Ab 2 tarike - Nayi Photo banayen YA Apni Photo kisi bhi jagah lagayen!</p></div>
<div className="flex gap-2 mt-4"><button onClick={()=>setMode("new")} className={`flex-1 py-3 rounded-full font-black text-sm ${mode==="new"?"bg-black text-white":"bg-gray-100"}`}>✨ Nayi Photo Banayen</button><button onClick={()=>setMode("edit")} className={`flex-1 py-3 rounded-full font-black text-sm ${mode==="edit"?"bg-violet-600 text-white":"bg-gray-100"}`}>📸 Meri Photo + Naya Background</button></div>
{mode==="new" ? (<div className="bg-white border rounded-3xl p-4 mt-4 shadow"><p className="font-black text-sm">Describe Your Image - Kisi bhi zuban me likhein</p><textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="Example: A beautiful girl in pink dress flying in sky... YA apni zuban me likhein..." className="w-full border rounded-2xl p-3 mt-2 min-h-[90px] text-sm" /><p className="font-bold text-sm mt-3">Negative - Kya NAHI chahiye</p><input value={neg} onChange={e=>setNeg(e.target.value)} className="w-full border rounded-full px-3 py-2 mt-1 text-sm" placeholder="blurry, low quality..." /><p className="font-bold text-sm mt-3">Style</p><div className="flex flex-wrap gap-2 mt-1">{STYLES.map((s,i)=>(<button key={s} onClick={()=>setStyle(i)} className={`px-3 py-1.5 rounded-full text-xs font-bold ${style===i?"bg-black text-white":"bg-gray-100"}`}>{s}</button>))}</div><p className="font-bold text-sm mt-3">Size</p><div className="flex flex-wrap gap-2 mt-1">{SIZES.map((s,i)=>(<button key={s.n} onClick={()=>setSize(i)} className={`px-3 py-1.5 rounded-full text-xs font-bold ${size===i?"bg-violet-600 text-white":"bg-gray-100"}`}>{s.n}</button>))}</div><button onClick={genNew} disabled={loading} className="w-full bg-gradient-to-r from-violet-600 to-pink-600 text-white py-3.5 rounded-full font-black mt-4 disabled:opacity-50">{loading?"Bana rahe hain...":"Generate Image 🚀"}</button></div>) : (<div className="bg-white border rounded-3xl p-4 mt-4 shadow"><div onClick={()=>fileRef.current?.click()} className="border-2 border-dashed border-violet-300 rounded-2xl p-5 text-center cursor-pointer bg-violet-50"><div className="text-4xl">📸</div><p className="font-black mt-1">Apni Photo Upload Karein</p><p className="text-xs text-gray-500">Poora banda wali clear photo - best result</p><input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={e=>{const f=e.target.files?.[0]; if(f){setMyFile(f); setMyPhoto(URL.createObjectURL(f))}}} />{myPhoto && <img src={myPhoto} className="w-32 h-32 object-cover rounded-2xl mx-auto mt-2 border" />}</div><p className="font-black text-sm mt-4">Kahan lagana hai? - Likh dein ya neeche se chunein</p><input value={editPrompt} onChange={e=>setEditPrompt(e.target.value)} placeholder="Example: Mujhe Dubai me Burj Khalifa ke samne khara kar do..." className="w-full border rounded-full px-3 py-2.5 mt-1 text-sm" /><div className="flex flex-wrap gap-2 mt-3">{BACKGROUNDS.map((b,i)=>(<button key={b} onClick={()=>{setBgSel(i); setEditPrompt(b)}} className={`px-3 py-1.5 rounded-full text-xs font-bold ${bgSel===i && !editPrompt?"bg-violet-600 text-white":"bg-gray-100"}`}>{b}</button>))}</div><p className="font-bold text-sm mt-3">Style</p><div className="flex flex-wrap gap-2 mt-1">{STYLES.map((s,i)=>(<button key={s} onClick={()=>setStyle(i)} className={`px-3 py-1.5 rounded-full text-xs font-bold ${style===i?"bg-black text-white":"bg-gray-100"}`}>{s}</button>))}</div><button onClick={genEdit} disabled={loading} className="w-full bg-gradient-to-r from-violet-600 to-pink-600 text-white py-3.5 rounded-full font-black mt-4 disabled:opacity-50">{loading?"Laga rahe hain...":"Meri Photo Lagao 🚀"}</button><p className="text-xs text-gray-500 text-center mt-2">AI pehle aap ko kaat kar, phir naye background me lagayega</p></div>)}
{status && <p className="text-center font-bold text-violet-600 mt-3 text-sm">{status}</p>}
{img && (<div className="bg-white border rounded-3xl p-4 mt-4 text-center shadow"><img src={img} className="w-full rounded-2xl max-h-[600px] object-contain" /><div className="flex justify-center gap-2 mt-3"><button onClick={download} className="bg-black text-white px-5 py-2.5 rounded-full font-bold text-sm">Download PNG</button><button onClick={()=>{setImg(""); setStatus("")}} className="bg-red-50 text-red-600 px-5 py-2.5 rounded-full font-bold text-sm">New Image</button></div></div>)}
<div className="bg-violet-50 rounded-2xl p-4 mt-4 text-sm"><b>Try karein:</b> Apni photo + likhein <b>"Mujhe beach par sunset me"</b> - AI aap ko beach par laga dega! Ya <b>"Mujhe shaadi wale stage par"</b> - stage par laga dega!</div></div>)}
