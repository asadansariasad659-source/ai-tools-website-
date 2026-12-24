"use client"
import { useState, useRef, useEffect } from "react"
const COLORS=[{n:"Transparent",v:"transparent"},{n:"White",v:"#ffffff"},{n:"Black",v:"#000000"},{n:"Blue",v:"#2563eb"},{n:"Green",v:"#16a34a"},{n:"Red",v:"#dc2626"},{n:"Pink",v:"#ec4899"},{n:"Yellow",v:"#facc15"}]
const GRADS=["linear-gradient(135deg,#a855f7,#ec4899)","linear-gradient(135deg,#3b82f6,#06b6d4)","linear-gradient(135deg,#f59e0b,#ef4444)","linear-gradient(135deg,#10b981,#84cc16)"]
const SIZES=[{n:"Original",w:0},{n:"Passport 2x2",w:600},{n:"Instagram 1:1",w:1080},{n:"YouTube 16:9",w:1280}]
async function fileToBase64(f:any){ return new Promise<string>((res)=>{ const r=new FileReader(); r.onload=()=>res(r.result as string); r.readAsDataURL(f) }) }
export default function Page(){
const [orig,setOrig]=useState(""); const [origFile,setOrigFile]=useState<any>(null); const [result,setResult]=useState(""); const [cutoutUrl,setCutoutUrl]=useState(""); const [loading,setLoading]=useState(false); const [status,setStatus]=useState("AI Ready - Super Fast"); const [progress,setProgress]=useState(0); const [bg,setBg]=useState(1); const [bgMode,setBgMode]=useState("color"); const [grad,setGrad]=useState(0); const [bright,setBright]=useState(100); const [shadow,setShadow]=useState(false); const [blurBg,setBlurBg]=useState(12); const [sizeIdx,setSizeIdx]=useState(0); const [hd,setHd]=useState(true)
const fileRef=useRef<any>(null)
const onFile=(f:any)=>{ if(!f) return; setOrigFile(f); setOrig(URL.createObjectURL(f)); setResult(""); setCutoutUrl(""); setStatus("Photo ready - Tap Remove") }
const buildFinal=async(cutUrl:string)=>{
const img=new Image(); img.crossOrigin="anonymous"; img.src=cutUrl; await new Promise(r=>{img.onload=r; img.onerror=r})
let W=img.naturalWidth||800,H=img.naturalHeight||800
if(SIZES[sizeIdx].w>0){ const sc=SIZES[sizeIdx].w/Math.max(W,H); W=Math.round(W*sc); H=Math.round(H*sc) }
if(hd){ W=W*2; H=H*2 }
const c=document.createElement("canvas"); c.width=W; c.height=H; const ctx=c.getContext("2d")!
if(bgMode==="blur" && orig){ const bgImg=new Image(); bgImg.src=orig; await new Promise(r=>{bgImg.onload=r; bgImg.onerror=r}); ctx.filter=`blur(${blurBg}px)`; ctx.drawImage(bgImg,0,0,W,H); ctx.filter="none" }
else if(bgMode==="gradient"){ const g=ctx.createLinearGradient(0,0,W,H); const cols=GRADS[grad].match(/#[0-9a-f]{6}/gi)||["#a855f7","#ec4899"]; g.addColorStop(0,cols[0]); g.addColorStop(1,cols[1]); ctx.fillStyle=g; ctx.fillRect(0,0,W,H) }
else if(COLORS[bg].v!=="transparent"){ ctx.fillStyle=COLORS[bg].v; ctx.fillRect(0,0,W,H) }
if(shadow){ ctx.shadowColor="rgba(0,0,0,0.4)"; ctx.shadowBlur=25; ctx.shadowOffsetY=12 }
ctx.filter=`brightness(${bright}%)`; ctx.drawImage(img,0,0,W,H)
return await new Promise<any>(r=>c.toBlob(r,"image/png"))
}
const remove=async()=>{
if(!origFile) return alert("Please choose photo first!")
setLoading(true); setProgress(20); setStatus("Uploading to AI Server...")
try{
const b64=await fileToBase64(origFile)
setProgress(40); setStatus("AI is removing background... 5-10 sec")
// Try HF Gradio RMBG - Free Server API
const callRes=await fetch("https://briaai-rmbg-1-4.hf.space/gradio_api/call/predict",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({data:[b64]})})
const callJson=await callRes.json(); const eventId=callJson.event_id
let outUrl=""
for(let i=0;i<25;i++){
await new Promise(r=>setTimeout(r,1500)); setProgress(Math.min(95,40+i*2))
const poll=await fetch(`https://briaai-rmbg-1-4.hf.space/gradio_api/call/predict/${eventId}`)
const txt=await poll.text()
if(txt.includes("data:")){ try{ const lines=txt.split("\n").filter(l=>l.startsWith("data:")); const last=lines[lines.length-1].replace("data:","").trim(); const j=JSON.parse(last); if(j && j[0] && j[0].url){ outUrl=j[0].url; break } if(j && j[0] && typeof j[0]==="string" && j[0].startsWith("http")){ outUrl=j[0]; break } }catch(e){} }
}
if(!outUrl) throw new Error("Server busy")
const fullUrl=outUrl.startsWith("http")?outUrl:`https://briaai-rmbg-1-4.hf.space/file=${outUrl}`
setCutoutUrl(fullUrl); setProgress(90); setStatus("Applying background...")
const final=await buildFinal(fullUrl); setResult(URL.createObjectURL(final)); setProgress(100); setStatus("Done! 100% Working ✅ - Ab Colour / Blur / Gradient badal kar dekhein")
}catch(e){ setStatus("Server busy - Please tap Remove again, 2nd time ho jayega.") }
setLoading(false)
}
const reRender=async()=>{ if(!cutoutUrl) return; const f=await buildFinal(cutoutUrl); setResult(URL.createObjectURL(f)) }
useEffect(()=>{ if(cutoutUrl) reRender() },[bg,bgMode,grad,bright,shadow,blurBg,sizeIdx,hd])
const download=()=>{ if(!result) return; const a=document.createElement("a"); a.href=result; a.download="world-ai-tools-hd-no-bg.png"; a.click() }
return (<div className="max-w-6xl mx-auto px-4 py-6 overflow-hidden"><div className="bg-gradient-to-r from-violet-700 via-fuchsia-600 to-pink-500 text-white rounded-3xl p-5"><h1 className="text-2xl md:text-5xl font-black leading-tight">Background Remover ULTRA PRO MAX</h1><p className="text-white/85 mt-2 text-sm">100% Working - Server AI - All Options Working - HD Quality</p><p className="text-xs bg-black/25 inline-block px-3 py-1 rounded-full mt-3">{status}</p></div><div className="bg-white border rounded-3xl p-4 mt-4 shadow"><div onClick={()=>fileRef.current?.click()} className="border-2 border-dashed border-violet-300 rounded-2xl p-5 text-center cursor-pointer bg-violet-50"><div className="text-4xl">📸</div><p className="font-black mt-2">Tap To Choose Photo</p><p className="text-xs text-gray-500">Clear photo - Face clear ho to 100% result</p><input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={e=>onFile(e.target.files?.[0])} /></div><div className="mt-4"><p className="font-black text-sm">1. Background Type</p><div className="flex flex-wrap gap-2 mt-2"><button onClick={()=>setBgMode("color")} className={`px-3 py-2 rounded-full text-xs font-bold ${bgMode==="color"?"bg-black text-white":"bg-gray-100"}`}>Colour</button><button onClick={()=>setBgMode("blur")} className={`px-3 py-2 rounded-full text-xs font-bold ${bgMode==="blur"?"bg-black text-white":"bg-gray-100"}`}>Blur</button><button onClick={()=>setBgMode("gradient")} className={`px-3 py-2 rounded-full text-xs font-bold ${bgMode==="gradient"?"bg-black text-white":"bg-gray-100"}`}>Gradient</button></div></div>{bgMode==="color" && <div className="flex flex-wrap gap-2 mt-3">{COLORS.map((c,i)=>(<button key={c.n} onClick={()=>setBg(i)} className={`px-3 py-2 rounded-full text-xs font-bold border ${bg===i?"bg-black text-white":"bg-gray-100"}`}>{c.n}</button>))}</div>}{bgMode==="gradient" && <div className="flex gap-2 mt-3">{GRADS.map((g,i)=>(<button key={i} onClick={()=>setGrad(i)} className={`w-10 h-10 rounded-full ${grad===i?"ring-4 ring-black":""}`} style={{background:g}} />))}</div>}{bgMode==="blur" && <div className="mt-3"><p className="text-sm font-bold">Blur - {blurBg}</p><input type="range" min="0" max="25" value={blurBg} onChange={e=>setBlurBg(Number(e.target.value))} className="w-full" /></div>}<div className="mt-4"><p className="font-bold text-sm">2. Output Size</p><div className="flex flex-wrap gap-2 mt-2">{SIZES.map((s,i)=>(<button key={s.n} onClick={()=>setSizeIdx(i)} className={`px-3 py-1.5 rounded-full text-xs font-bold border ${sizeIdx===i?"bg-violet-600 text-white":"bg-gray-100"}`}>{s.n}</button>))}</div></div><div className="mt-3 flex flex-wrap gap-2"><button onClick={()=>setHd(!hd)} className={`px-3 py-2 rounded-full text-xs font-bold ${hd?"bg-emerald-600 text-white":"bg-gray-100"}`}>{hd?"HD 2x ON ✅":"HD OFF"}</button><button onClick={()=>setShadow(!shadow)} className={`px-3 py-2 rounded-full text-xs font-bold ${shadow?"bg-black text-white":"bg-gray-100"}`}>{shadow?"Shadow ON ✅":"Add Shadow"}</button></div><div className="mt-3"><p className="font-bold text-sm">Brightness - {bright}%</p><input type="range" min="50" max="150" value={bright} onChange={e=>setBright(Number(e.target.value))} className="w-full" /></div>{loading && <div className="w-full bg-gray-200 rounded-full h-3 mt-4 overflow-hidden"><div className="bg-gradient-to-r from-violet-600 to-pink-600 h-3 rounded-full" style={{width:Math.min(100,progress)+"%"}} /></div>}<button onClick={remove} disabled={loading || !origFile} className="w-full bg-gradient-to-r from-violet-600 to-pink-600 text-white py-3.5 rounded-full font-black mt-4 disabled:opacity-50">{loading?`Working... ${Math.min(100,progress)}%`:"Remove Background 🚀"}</button>{status && <p className="text-center font-bold text-violet-600 mt-3 text-sm">{status}</p>}{(orig || result) && (<div className="grid grid-cols-2 gap-3 mt-5"><div><p className="font-bold text-center mb-2 text-sm">Before</p>{orig && <img src={orig} className="w-full rounded-xl border max-h-[300px] object-contain bg-gray-100" />}</div><div><p className="font-bold text-center mb-2 text-sm">After - HD</p>{result ? <img src={result} className="w-full rounded-xl border max-h-[300px] object-contain" /> : <div className="h-[200px] bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 text-xs text-center p-2">Result here</div>}</div></div>)}{result && (<div className="flex flex-wrap justify-center gap-2 mt-4"><button onClick={download} className="bg-black text-white px-5 py-2.5 rounded-full font-bold text-sm">Download PNG HD</button><button onClick={()=>{setOrig(""); setResult(""); setCutoutUrl(""); setStatus("AI Ready")}} className="bg-red-50 text-red-600 px-5 py-2.5 rounded-full font-bold text-sm">New Photo</button></div>)}</div></div>)}
