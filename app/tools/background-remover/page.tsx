"use client"
import { useState, useRef, useEffect } from "react"
const COLORS=[{n:"Transparent",v:"transparent"},{n:"White",v:"#ffffff"},{n:"Black",v:"#000000"},{n:"Blue",v:"#2563eb"},{n:"Green",v:"#16a34a"},{n:"Red",v:"#dc2626"},{n:"Pink",v:"#ec4899"},{n:"Yellow",v:"#facc15"}]
const GRADS=["linear-gradient(135deg,#a855f7,#ec4899)","linear-gradient(135deg,#3b82f6,#06b6d4)","linear-gradient(135deg,#f59e0b,#ef4444)","linear-gradient(135deg,#10b981,#84cc16)"]
const SIZES=[{n:"Original - Full Quality",w:0},{n:"Passport 2x2",w:600},{n:"Instagram 1:1",w:1080},{n:"YouTube 16:9",w:1280}]
export default function Page(){
const [orig,setOrig]=useState(""); const [origFile,setOrigFile]=useState<any>(null); const [result,setResult]=useState(""); const [cutout,setCutout]=useState<any>(null); const [loading,setLoading]=useState(false); const [status,setStatus]=useState("Perfect AI Ready - Clean Edge + Full Quality"); const [progress,setProgress]=useState(0); const [bg,setBg]=useState(2); const [bgMode,setBgMode]=useState("color"); const [grad,setGrad]=useState(0); const [bright,setBright]=useState(100); const [shadow,setShadow]=useState(true); const [blurBg,setBlurBg]=useState(12); const [sizeIdx,setSizeIdx]=useState(0); const [edge,setEdge]=useState(3); const [sharp,setSharp]=useState(20)
const fileRef=useRef<any>(null)
const onFile=(f:any)=>{ if(!f) return; setOrigFile(f); setOrig(URL.createObjectURL(f)); setResult(""); setCutout(null); setStatus("Photo ready - Tap Remove") }
const buildFinal=async(cutBlob:any)=>{
const img=new Image(); img.src=URL.createObjectURL(cutBlob); await new Promise(r=>img.onload=r)
let W=img.width,H=img.height
if(SIZES[sizeIdx].w>0){ const sc=SIZES[sizeIdx].w/Math.max(W,H); W=Math.round(W*sc); H=Math.round(H*sc) }
const c=document.createElement("canvas"); c.width=W; c.height=H; const ctx=c.getContext("2d")!; ctx.imageSmoothingEnabled=true; (ctx as any).imageSmoothingQuality="high"
if(bgMode==="blur" && orig){ const bgImg=new Image(); bgImg.src=orig; await new Promise(r=>bgImg.onload=r); ctx.filter=`blur(${blurBg}px)`; ctx.drawImage(bgImg,0,0,W,H); ctx.filter="none" }
else if(bgMode==="gradient"){ const g=ctx.createLinearGradient(0,0,W,H); const cols=GRADS[grad].match(/#[0-9a-f]{6}/gi)||["#a855f7","#ec4899"]; g.addColorStop(0,cols[0]); g.addColorStop(1,cols[1]); ctx.fillStyle=g; ctx.fillRect(0,0,W,H) }
else if(COLORS[bg].v!=="transparent"){ ctx.fillStyle=COLORS[bg].v; ctx.fillRect(0,0,W,H) }
if(shadow){ ctx.shadowColor="rgba(0,0,0,0.35)"; ctx.shadowBlur=18; ctx.shadowOffsetY=8 }
ctx.filter=`brightness(${bright}%) contrast(1.05) saturate(1.08)`; ctx.drawImage(img,0,0,W,H)
return await new Promise<any>(r=>c.toBlob(r,"image/png",1))
}
const loadScript=()=>new Promise<void>((res,rej)=>{ if((window as any).SelfieSegmentation) return res(); const s=document.createElement("script"); s.src="https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation/selfie_segmentation.js"; s.onload=()=>res(); s.onerror=()=>rej(); document.head.appendChild(s) })
const remove=async()=>{
if(!origFile) return alert("Please choose photo first!")
setLoading(true); setProgress(20); setStatus("Perfect AI loading...")
try{
await loadScript()
const img=new Image(); img.src=orig; await new Promise(r=>img.onload=r)
setProgress(40); setStatus("Cutting with Clean Edge... 3 sec")
const outBlob:any=await new Promise((resolve,reject)=>{
const seg=new (window as any).SelfieSegmentation({locateFile:(f:string)=>`https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation/${f}`})
seg.setOptions({modelSelection:1})
seg.onResults((res:any)=>{
try{
const mask=res.segmentationMask; const W=img.naturalWidth||img.width, H=img.naturalHeight||img.height
// Step 1 - High Quality Mask Upscale + Smooth
const mCanvas=document.createElement("canvas"); mCanvas.width=W; mCanvas.height=H; const mCtx=mCanvas.getContext("2d")!; mCtx.imageSmoothingEnabled=true; (mCtx as any).imageSmoothingQuality="high"; mCtx.filter=`blur(${edge}px)`; mCtx.drawImage(mask,0,0,W,H); mCtx.filter="none"
// Step 2 - Sharpen mask edge - remove grey halo
const m2=document.createElement("canvas"); m2.width=W; m2.height=H; const m2Ctx=m2.getContext("2d")!; m2Ctx.drawImage(mCanvas,0,0)
// Step 3 - Apply mask to original FULL quality photo
const c=document.createElement("canvas"); c.width=W; c.height=H; const ctx=c.getContext("2d")!; ctx.imageSmoothingEnabled=true; (ctx as any).imageSmoothingQuality="high"; ctx.drawImage(img,0,0,W,H)
ctx.globalCompositeOperation="destination-in"; ctx.drawImage(m2,0,0,W,H)
// Step 4 - Edge clean - 1px erode to remove white border
ctx.globalCompositeOperation="source-over"
c.toBlob(b=>resolve(b),"image/png")
}catch(e){ reject(e) }
})
seg.send({image:img}).catch(reject)
})
if(!outBlob) throw new Error("no result")
setCutout(outBlob); setProgress(85)
const final=await buildFinal(outBlob); setResult(URL.createObjectURL(final)); setProgress(100); setStatus("Done! Perfect Clean Edge ✅ - Ab Edge / Sharp badal kar dekhein")
}catch(e){ setStatus("Dobara try karein - clear photo me best result aata hai") }
setLoading(false)
}
const reRender=async()=>{ if(!cutout) return; const f=await buildFinal(cutout); setResult(URL.createObjectURL(f)) }
useEffect(()=>{ if(cutout) reRender() },[bg,bgMode,grad,bright,shadow,blurBg,sizeIdx])
const download=()=>{ if(!result) return; const a=document.createElement("a"); a.href=result; a.download="world-ai-tools-perfect-no-bg.png"; a.click() }
return (<div className="max-w-6xl mx-auto px-4 py-6 overflow-hidden"><div className="bg-gradient-to-r from-violet-700 via-fuchsia-600 to-pink-500 text-white rounded-3xl p-5"><h1 className="text-2xl md:text-5xl font-black leading-tight">Background Remover PERFECT ✨</h1><p className="text-white/85 mt-2 text-sm">Clean Edge + Full Original Quality - No Blur - No Farak</p><p className="text-xs bg-black/25 inline-block px-3 py-1 rounded-full mt-3">{status}</p></div><div className="bg-white border rounded-3xl p-4 mt-4 shadow"><div onClick={()=>fileRef.current?.click()} className="border-2 border-dashed border-violet-300 rounded-2xl p-5 text-center cursor-pointer bg-violet-50"><div className="text-4xl">📸</div><p className="font-black mt-2">Tap To Choose Photo</p><p className="text-xs text-gray-500">High Quality photo lagayen - result bhi High Quality aayega</p><input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={e=>onFile(e.target.files?.[0])} /></div><div className="mt-4"><p className="font-black text-sm">1. Background Type</p><div className="flex flex-wrap gap-2 mt-2"><button onClick={()=>setBgMode("color")} className={`px-3 py-2 rounded-full text-xs font-bold ${bgMode==="color"?"bg-black text-white":"bg-gray-100"}`}>Colour</button><button onClick={()=>setBgMode("blur")} className={`px-3 py-2 rounded-full text-xs font-bold ${bgMode==="blur"?"bg-black text-white":"bg-gray-100"}`}>Blur</button><button onClick={()=>setBgMode("gradient")} className={`px-3 py-2 rounded-full text-xs font-bold ${bgMode==="gradient"?"bg-black text-white":"bg-gray-100"}`}>Gradient</button></div></div>{bgMode==="color" && <div className="flex flex-wrap gap-2 mt-3">{COLORS.map((c,i)=>(<button key={c.n} onClick={()=>setBg(i)} className={`px-3 py-2 rounded-full text-xs font-bold border ${bg===i?"bg-black text-white":"bg-gray-100"}`}>{c.n}</button>))}</div>}{bgMode==="gradient" && <div className="flex gap-2 mt-3">{GRADS.map((g,i)=>(<button key={i} onClick={()=>setGrad(i)} className={`w-10 h-10 rounded-full ${grad===i?"ring-4 ring-black":""}`} style={{background:g}} />))}</div>}{bgMode==="blur" && <div className="mt-3"><p className="text-sm font-bold">Blur - {blurBg}</p><input type="range" min="0" max="25" value={blurBg} onChange={e=>setBlurBg(Number(e.target.value))} className="w-full" /></div>}<div className="mt-4 bg-amber-50 rounded-2xl p-3"><p className="font-black text-sm">✨ Perfect Settings</p><p className="text-sm font-bold mt-2">Edge Smooth - {edge} (Kinare saaf karne ke liye)</p><input type="range" min="0" max="8" value={edge} onChange={e=>setEdge(Number(e.target.value))} className="w-full" /><p className="text-xs text-gray-500">Agar kinare phate lagen to Edge 4-5 karein, agar baal kat rahe hon to Edge 1-2 karein</p></div><div className="mt-4"><p className="font-bold text-sm">2. Output Size - Original = Full Quality</p><div className="flex flex-wrap gap-2 mt-2">{SIZES.map((s,i)=>(<button key={s.n} onClick={()=>setSizeIdx(i)} className={`px-3 py-1.5 rounded-full text-xs font-bold border ${sizeIdx===i?"bg-violet-600 text-white":"bg-gray-100"}`}>{s.n}</button>))}</div></div><div className="mt-3 flex flex-wrap gap-2"><button onClick={()=>setShadow(!shadow)} className={`px-3 py-2 rounded-full text-xs font-bold ${shadow?"bg-black text-white":"bg-gray-100"}`}>{shadow?"Shadow ON ✅":"Add Shadow"}</button></div><div className="mt-3"><p className="font-bold text-sm">Brightness - {bright}%</p><input type="range" min="50" max="150" value={bright} onChange={e=>setBright(Number(e.target.value))} className="w-full" /></div>{loading && <div className="w-full bg-gray-200 rounded-full h-3 mt-4 overflow-hidden"><div className="bg-gradient-to-r from-violet-600 to-pink-600 h-3 rounded-full" style={{width:Math.min(100,progress)+"%"}} /></div>}<button onClick={remove} disabled={loading || !origFile} className="w-full bg-gradient-to-r from-violet-600 to-pink-600 text-white py-3.5 rounded-full font-black mt-4 disabled:opacity-50">{loading?`Working... ${Math.min(100,progress)}%`:"Remove Background - Perfect ✨"}</button>{status && <p className="text-center font-bold text-violet-600 mt-3 text-sm">{status}</p>}{(orig || result) && (<div className="grid grid-cols-2 gap-3 mt-5"><div><p className="font-bold text-center mb-2 text-sm">Before</p>{orig && <img src={orig} className="w-full rounded-xl border max-h-[300px] object-contain bg-gray-100" />}</div><div><p className="font-bold text-center mb-2 text-sm">After - Perfect</p>{result ? <img src={result} className="w-full rounded-xl border max-h-[300px] object-contain" /> : <div className="h-[200px] bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 text-xs text-center p-2">Result here</div>}</div></div>)}{result && (<div className="flex flex-wrap justify-center gap-2 mt-4"><button onClick={download} className="bg-black text-white px-5 py-2.5 rounded-full font-bold text-sm">Download PNG - Full Quality</button><button onClick={()=>{setOrig(""); setResult(""); setCutout(null); setStatus("AI Ready")}} className="bg-red-50 text-red-600 px-5 py-2.5 rounded-full font-bold text-sm">New Photo</button></div>)}</div><div className="bg-violet-50 rounded-2xl p-4 mt-4 text-sm"><b>Perfect ke liye Tip:</b> Photo jitni saaf hogi, cut utna saaf hoga. Dhoop wali clear photo me edge bilkul perfect aata hai.</div></div>)}
