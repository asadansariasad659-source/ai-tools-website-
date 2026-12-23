"use client"
import { useState } from "react"
export function AiImageGenerator(){
 const [prompt,setPrompt]=useState("")
 const [style,setStyle]=useState("Realistic")
 const [img,setImg]=useState("")
 const [loading,setLoading]=useState(false)
 const generate=()=>{
  if(!prompt.trim()) return alert("Please write a prompt first")
  setLoading(true)
  const full=prompt+", "+style+" style, high quality, detailed"
  setImg("https://image.pollinations.ai/prompt/"+encodeURIComponent(full)+"?width=1024&height=1024&seed="+Math.floor(Math.random()*99999)+"&nologo=true")
  setTimeout(()=>setLoading(false),1500)
 }
 const download=async()=>{
  if(!img) return
  try{
   const r=await fetch(img); const b=await r.blob()
   const u=URL.createObjectURL(b); const a=document.createElement("a")
   a.href=u; a.download="ai-image.png"; a.click(); URL.revokeObjectURL(u)
  }catch{ window.open(img,"_blank") }
 }
 return (<div className="p-4 border rounded-xl bg-white">
  <h3 className="font-bold text-lg mb-2">AI Image Generator</h3>
  <textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="A cute cat on rooftop at sunset..." className="w-full border rounded-lg p-3 min-h-[90px]" />
  <div className="flex gap-2 mt-3 flex-wrap">{["Realistic","Cartoon","3D","Anime"].map(s=>(<button key={s} onClick={()=>setStyle(s)} className="px-3 py-1.5 rounded-full border">{s}</button>))}</div>
  <button onClick={generate} className="w-full mt-3 bg-purple-600 text-white py-2.5 rounded-lg font-bold">{loading?"Generating...":"Generate Image"}</button>
  {img && <div className="mt-4"><img src={img} className="w-full rounded-lg" alt="generated" /><button onClick={download} className="w-full mt-3 bg-black text-white py-2.5 rounded-lg font-bold">Download Image</button></div>}
 </div>)
}
