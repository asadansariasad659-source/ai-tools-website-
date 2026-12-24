"use client"
import { useState } from "react"
export function AiImageGenerator(){
const [prompt,setPrompt]=useState("")
const [style,setStyle]=useState("Realistic")
const [size,setSize]=useState("Square 1:1")
const [img,setImg]=useState("")
const [hist,setHist]=useState<string[]>([])
const [loading,setLoading]=useState(false)
const [copied,setCopied]=useState(false)
const styles=["Realistic","Cartoon","3D Pixar","Anime","Cinematic","Oil Painting"]
const sizes:any={"Square 1:1":"1024x1024","Portrait 9:16":"768x1344","Landscape 16:9":"1344x768"}
const examples=["A cute boy in sherwani at a wedding, golden lights, ultra realistic","A lion in the desert at sunset, cinematic","A beautiful bride in golden dress with jewelry","Futuristic Karachi city at night, neon lights","A cute cat astronaut floating in space, colorful","A luxury house with swimming pool at sunset"]
const gen=()=>{
if(!prompt.trim()) return alert("Please enter a prompt first.")
setLoading(true)
const full=prompt+", "+style+" style, high quality, ultra detailed, 8k, professional lighting, sharp focus"
const wh=sizes[size].split("x")
const url="https://image.pollinations.ai/prompt/"+encodeURIComponent(full)+"?width="+wh[0]+"&height="+wh[1]+"&seed="+Math.floor(Math.random()*99999)+"&nologo=true"
setImg(url); setHist(h=>[url,...h].slice(0,9)); setTimeout(()=>setLoading(false),1500)
}
const download=async()=>{ if(!img) return; try{ const r=await fetch(img); const b=await r.blob(); const u=URL.createObjectURL(b); const a=document.createElement("a"); a.href=u; a.download="toolswallah-ai-image.png"; a.click(); URL.revokeObjectURL(u)}catch{ window.open(img,"_blank") } }
const copyPrompt=()=>{ navigator.clipboard.writeText(prompt); setCopied(true); setTimeout(()=>setCopied(false),1500) }
const share=()=>{ if(navigator.share) navigator.share({title:"My AI Image",text:prompt,url:img}); else { navigator.clipboard.writeText(img); alert("Image link copied!") } }
const enhance=()=>{ if(!prompt) return; setPrompt(prompt+", highly detailed, beautiful lighting, professional photography, 8k quality, vibrant colors") }
return (<div className="p-4 md:p-6 rounded-3xl bg-white shadow-xl max-w-4xl mx-auto text-black">
<div className="flex justify-between items-center"><h2 className="font-black text-2xl md:text-3xl">AI Image Generator <span className="bg-gradient-to-r from-violet-600 to-pink-600 bg-clip-text text-transparent">ULTRA PRO MAX</span></h2><span className="bg-yellow-300 text-xs font-black px-3 py-1 rounded-full">ULTRA PRO MAX</span></div>
<p className="text-sm text-gray-500 mt-1">Create stunning HD AI images in seconds. No signup. No watermark. 100% Free.</p>
<label className="font-bold text-sm mt-5 block">Enter Your Prompt</label>
<textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="Describe your image... Example: A cute boy in sherwani at a wedding..." className="w-full border-2 rounded-2xl p-3 min-h-[100px] focus:border-violet-600 outline-none" />
<div className="flex gap-2 mt-2 flex-wrap"><button onClick={enhance} className="text-xs bg-violet-100 font-bold px-3 py-2 rounded-full">✨ Enhance Prompt</button><button onClick={copyPrompt} className="text-xs bg-gray-100 font-bold px-3 py-2 rounded-full">{copied?"Copied!":"📋 Copy Prompt"}</button><button onClick={()=>setPrompt("")} className="text-xs bg-red-50 font-bold px-3 py-2 rounded-full">Clear</button></div>
<p className="font-bold text-sm mt-4">Try Examples:</p><div className="flex flex-wrap gap-2 mt-2">{examples.map(e=>(<button key={e} onClick={()=>setPrompt(e)} className="text-xs bg-violet-50 border border-violet-100 px-3 py-2 rounded-full text-left">💡 {e.slice(0,38)}...</button>))}</div>
<div className="grid md:grid-cols-2 gap-4 mt-5"><div><label className="font-bold text-sm">Select Style</label><div className="flex flex-wrap gap-2 mt-2">{styles.map(s=>(<button key={s} onClick={()=>setStyle(s)} className={"px-4 py-2 rounded-full border text-xs font-bold "+(style===s?"bg-violet-600 text-white border-violet-600":"bg-white")}>{s}</button>))}</div></div><div><label className="font-bold text-sm">Select Size</label><select value={size} onChange={e=>setSize(e.target.value)} className="w-full border-2 rounded-xl p-2.5 mt-2 font-bold">{Object.keys(sizes).map(s=>(<option key={s}>{s}</option>))}</select><p className="text-xs text-gray-500 mt-2">Style: <b>{style}</b> | Size: <b>{size}</b> | Quality: <b>HD 8K</b></p></div></div>
<button onClick={gen} className="w-full mt-5 bg-gradient-to-r from-violet-600 to-pink-600 text-white py-4 rounded-2xl font-black text-lg shadow-lg">{loading?"Generating Your Masterpiece... Please Wait":"Generate Ultra Pro Max Image"}</button>
{img ? <div className="mt-5"><img src={img} className="w-full rounded-3xl shadow-xl" alt="Generated AI Image" /><div className="grid grid-cols-3 gap-2 mt-3"><button onClick={download} className="bg-black text-white py-3 rounded-xl font-bold text-sm">Download HD</button><button onClick={share} className="bg-violet-600 text-white py-3 rounded-xl font-bold text-sm">Share Image</button><button onClick={()=>{setPrompt("");setImg("")}} className="bg-gray-100 py-3 rounded-xl font-bold text-sm">Create New</button></div><p className="text-xs text-gray-500 mt-3 text-center">{prompt} - {style} - {size}</p></div> : <div className="mt-5 bg-gray-50 rounded-2xl p-8 text-center text-gray-400">Your generated image will appear here in HD quality.</div>}
{hist.length>0 && <div><h3 className="font-black mt-6">Your Recent Creations</h3><div className="grid grid-cols-3 gap-2 mt-2">{hist.map((h,i)=>(<img key={i} src={h} onClick={()=>setImg(h)} className="rounded-xl cursor-pointer w-full h-28 object-cover border" />))}</div><p className="text-xs text-gray-400 mt-1">Click any image to view it again.</p></div>}
<div className="bg-violet-50 rounded-2xl p-4 mt-6 text-sm"><b>How to use?</b><p className="text-gray-600 mt-1">1. Write your prompt 2. Select Style & Size 3. Click Generate 4. Download HD Image. No signup needed.</p></div>
</div>)
}
