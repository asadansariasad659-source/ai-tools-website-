"use client"
import { useState } from "react"
export function AiImageGenerator(){
const [prompt,setPrompt]=useState("")
const [style,setStyle]=useState("Realistic")
const [size,setSize]=useState("Square 1:1")
const [img,setImg]=useState("")
const [hist,setHist]=useState<string[]>([])
const [loading,setLoading]=useState(false)
const styles=["Realistic","Cartoon","3D Pixar","Anime","Cinematic","Oil Painting"]
const sizes:any={ "Square 1:1":"1024x1024", "Portrait 9:16":"768x1344", "Landscape 16:9":"1344x768" }
const examples=["A cute boy in sherwani at a wedding, golden lights, ultra realistic","A lion in the desert at sunset, cinematic","A beautiful bride in golden dress with jewelry","Futuristic Karachi city at night, neon lights","A cute cat astronaut floating in space, colorful"]
const gen=()=>{
if(!prompt.trim()) return alert("Please enter a prompt first.")
setLoading(true)
const full=prompt+", "+style+" style, high quality, detailed, 8k, beautiful lighting"
const wh=sizes[size].split("x")
const url="https://image.pollinations.ai/prompt/"+encodeURIComponent(full)+"?width="+wh[0]+"&height="+wh[1]+"&seed="+Math.floor(Math.random()*99999)+"&nologo=true"
setImg(url)
setHist(h=>[url,...h].slice(0,6))
setTimeout(()=>setLoading(false),1200)
}
const download=async()=>{
if(!img) return
try{ const r=await fetch(img); const b=await r.blob(); const u=URL.createObjectURL(b); const a=document.createElement("a"); a.href=u; a.download="ai-image-pro.png"; a.click(); URL.revokeObjectURL(u) }catch{ window.open(img,"_blank") }
}
return (<div className="p-4 rounded-2xl bg-white shadow-lg max-w-3xl mx-auto">
<div className="flex items-center justify-between"><h2 className="font-black text-2xl">AI Image Generator <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">ULTRA PRO</span></h2><span className="bg-yellow-200 text-xs font-bold px-3 py-1 rounded-full">ULTRA PRO</span></div>
<p className="text-sm text-gray-500 mt-1">Type anything and generate a high-quality AI image in seconds.</p>
<label className="font-bold text-sm mt-4 block">Enter Your Prompt:</label>
<textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="Example: A cute boy in sherwani at a wedding, golden lights..." className="w-full border-2 rounded-xl p-3 min-h-[90px] focus:border-purple-600 outline-none" />
<div className="flex flex-wrap gap-2 mt-2">{examples.map(e=>(<button key={e} onClick={()=>setPrompt(e)} className="text-xs bg-purple-50 border px-3 py-1.5 rounded-full">Try: {e.slice(0,32)}...</button>))}</div>
<div className="grid grid-cols-2 gap-3 mt-4">
<div><label className="font-bold text-sm">Style</label><div className="flex flex-wrap gap-1 mt-1">{styles.map(s=>(<button key={s} onClick={()=>setStyle(s)} className={"px-3 py-1.5 rounded-full border text-xs font-bold "+(style===s?"bg-purple-600 text-white":"bg-white")}>{s}</button>))}</div></div>
<div><label className="font-bold text-sm">Size</label><select value={size} onChange={e=>setSize(e.target.value)} className="w-full border-2 rounded-lg p-2 mt-1">{Object.keys(sizes).map(s=>(<option key={s}>{s}</option>))}</select>
<p className="text-xs text-gray-500 mt-2">Style: <b>{style}</b> • Size: <b>{size}</b></p></div>
</div>
<button onClick={gen} className="w-full mt-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3.5 rounded-xl font-black text-lg">{loading?"Generating... Please Wait":"Generate Ultra Pro Image"}</button>
{img ? <div className="mt-4 text-center"><img src={img} className="w-full rounded-2xl shadow-lg" alt="Generated AI Image" /><button onClick={download} className="w-full mt-3 bg-black text-white py-3 rounded-xl font-bold">Download HD Image</button><p className="text-xs text-gray-500 mt-2">{prompt} • {style}</p></div> : <div className="mt-4 bg-gray-50 rounded-xl p-6 text-center text-gray-400">Enter a prompt above and click Generate to create your image.</div>}
{hist.length>0 && <div><h3 className="font-bold mt-5">Recent Images</h3><div className="grid grid-cols-3 gap-2 mt-2">{hist.map((h,i)=>(<img key={i} src={h} onClick={()=>setImg(h)} className="rounded-lg cursor-pointer w-full h-24 object-cover" />))}</div></div>}
</div>)
}
