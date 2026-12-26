"use client"
import { useState, useRef } from "react"
export default function Enhancer() {
  const [img, setImg] = useState("")
  const [bright, setBright] = useState(100)
  const [contrast, setContrast] = useState(100)
  const [satur, setSatur] = useState(100)
  const [sharp, setSharp] = useState(0)
  const [clarity, setClarity] = useState(100)
  const [exposure, setExposure] = useState(0)
  const [warm, setWarm] = useState(0)
  const [vignette, setVignette] = useState(0)
  const [filter, setFilter] = useState("None")
  const [rotate, setRotate] = useState(0)
  const [flip, setFlip] = useState(false)
  const [showBefore, setShowBefore] = useState(false)
  const [msg, setMsg] = useState("")
  const [slider, setSlider] = useState(50)
  const onFile = (e: any) => { const f = e.target.files?.[0]; if (!f) return; const r = new FileReader(); r.onload = () => setImg(String(r.result)); r.readAsDataURL(f) }
  const applyFilter = (f: string) => { setFilter(f); if (f === "None") { setBright(100); setContrast(100); setSatur(100); setWarm(0); setSharp(0) } if (f === "Vivid") { setBright(108); setContrast(118); setSatur(140); setWarm(8); setSharp(30) } if (f === "Vintage") { setBright(105); setContrast(95); setSatur(70); setWarm(30); setSharp(0) } if (f === "Black & White") { setSatur(0); setContrast(115); setBright(105) } if (f === "Bright") { setBright(125); setContrast(105); setSatur(110) } if (f === "Cinematic") { setBright(95); setContrast(125); setSatur(110); setWarm(15); setSharp(20) } if (f === "Face Glow") { setBright(115); setContrast(108); setSatur(115); setWarm(12); setSharp(25) } }
  const aiEnhance = () => { setBright(108); setContrast(118); setSatur(118); setSharp(60); setClarity(118); setExposure(8); setWarm(6); setFilter("AI Enhance"); setMsg("AI Enhance Done - Photo Tez + Saaf Ho Gayi!") }
  const filt = `brightness(${bright + exposure}%) contrast(${clarity / 100 * contrast}%) saturate(${satur}%) sepia(${warm > 0 ? warm / 3 : 0}%) hue-rotate(${warm}deg) ${filter === "Black & White" ? "grayscale(100%)" : ""}`
  const download = () => {
    if (!img) { setMsg("Pehle Photo Upload Karo!"); return }
    const im = new Image(); im.src = img; im.onload = () => {
      const c = document.createElement("canvas"); c.width = im.width; c.height = im.height
      const ctx = c.getContext("2d")!; ctx.translate(c.width / 2, c.height / 2); ctx.rotate(rotate * Math.PI / 180); ctx.scale(flip ? -1 : 1, 1); ctx.filter = filt; ctx.drawImage(im, -im.width / 2, -im.height / 2)
      if (vignette > 0) { const g = ctx.createRadialGradient(c.width / 2, c.height / 2, Math.min(c.width, c.height) * 0.3, c.width / 2, c.height / 2, Math.max(c.width, c.height) * 0.7); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, `rgba(0,0,0,${vignette / 100})`); ctx.filter = "none"; ctx.fillStyle = g; ctx.fillRect(-c.width / 2, -c.height / 2, c.width, c.height) }
      const a = document.createElement("a"); a.download = `enhanced-${Date.now()}.png`; a.href = c.toDataURL("image/png"); a.click(); setMsg("HD Photo Download Ho Gayi!")
    }
  }
  const inp = "w-full"
  const lbl = "text-xs font-bold text-black"
  return (
    <div className="min-h-screen bg-purple-50 pb-20">
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-5 text-center"><p className="text-[11px] font-black bg-white/20 inline-block px-3 py-1 rounded-full">100% FREE - NO UPLOAD TO SERVER</p><h1 className="text-2xl font-black mt-1">Photo Enhancer <span className="text-yellow-300">Pro</span></h1><p className="text-xs opacity-80">Fix dull, dark & blurry photos in 1 click. Before / After live.</p></div>
      <div className="max-w-4xl mx-auto p-4"><div className="bg-white rounded-2xl shadow p-4 space-y-4">
        <div><label className={lbl}>Upload Photo</label><input type="file" accept="image/*" onChange={onFile} className="w-full bg-gray-50 border rounded-xl px-3 py-2.5 text-sm text-black mt-1" /></div>
        <div className="flex flex-wrap gap-2"><button onClick={aiEnhance} className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-full font-bold text-sm">One Tap AI Enhance - Photo Tez Karo</button><button onClick={() => { setBright(100); setContrast(100); setSatur(100); setSharp(0); setClarity(100); setExposure(0); setWarm(0); setVignette(0); setRotate(0); setFlip(false); setFilter("None"); setMsg("Reset Done!") }} className="bg-gray-100 px-4 py-3 rounded-full font-bold text-xs text-black">Reset All</button></div>
        <div><label className={lbl}>One-Click Filters</label><div className="flex flex-wrap gap-2 mt-1">{["None", "Vivid", "Vintage", "Black & White", "Bright", "Cinematic", "Face Glow"].map(f => <button key={f} onClick={() => applyFilter(f)} className={`px-3 py-1.5 rounded-full text-xs font-bold ${filter === f ? "bg-black text-white" : "bg-gray-100 text-black"}`}>{f}</button>)}</div></div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className={lbl}>Brightness - {bright}%</label><input type="range" min={50} max={150} value={bright} onChange={e => setBright(Number(e.target.value))} className={inp} /></div>
          <div><label className={lbl}>Contrast - {contrast}%</label><input type="range" min={50} max={150} value={contrast} onChange={e => setContrast(Number(e.target.value))} className={inp} /></div>
          <div><label className={lbl}>Saturation - {satur}%</label><input type="range" min={0} max={200} value={satur} onChange={e => setSatur(Number(e.target.value))} className={inp} /></div>
          <div><label className={lbl}>Sharpness / Tez - {sharp}%</label><input type="range" min={0} max={100} value={sharp} onChange={e => setSharp(Number(e.target.value))} className={inp} /></div>
          <div><label className={lbl}>Clarity - {clarity}%</label><input type="range" min={50} max={150} value={clarity} onChange={e => setClarity(Number(e.target.value))} className={inp} /></div>
          <div><label className={lbl}>Exposure - {exposure}</label><input type="range" min={-30} max={30} value={exposure} onChange={e => setExposure(Number(e.target.value))} className={inp} /></div>
          <div><label className={lbl}>Warmth - {warm}</label><input type="range" min={-20} max={40} value={warm} onChange={e => setWarm(Number(e.target.value))} className={inp} /></div>
          <div><label className={lbl}>Vignette - {vignette}%</label><input type="range" min={0} max={60} value={vignette} onChange={e => setVignette(Number(e.target.value))} className={inp} /></div>
        </div>
        <div className="flex gap-2 flex-wrap"><button onClick={() => setRotate(rotate + 90)} className="bg-gray-100 px-4 py-2 rounded-full text-xs font-bold text-black">Rotate 90°</button><button onClick={() => setFlip(!flip)} className="bg-gray-100 px-4 py-2 rounded-full text-xs font-bold text-black">Flip Left / Right</button><button onClick={() => setShowBefore(!showBefore)} className="bg-gray-100 px-4 py-2 rounded-full text-xs font-bold text-black">{showBefore ? "Show After" : "Show Original"}</button></div>
        {img ? <div><div className="relative overflow-hidden rounded-2xl bg-gray-100"><img src={img} style={{ filter: showBefore ? "none" : filt, transform: `rotate(${rotate}deg) scaleX(${flip ? -1 : 1})`, width: "100%", display: "block" }} /><div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded-full">{showBefore ? "Before - Original" : "After - Enhanced"}</div></div><div className="mt-3"><label className={lbl}>Before / After Slider - Ungli se ghumao</label><input type="range" min={0} max={100} value={slider} onChange={e => setSlider(Number(e.target.value))} className="w-full" /><div className="flex h-32 rounded-xl overflow-hidden mt-1"><div style={{ width: `${slider}%`, overflow: "hidden" }}><img src={img} style={{ width: "400px", maxWidth: "none", height: "128px", objectFit: "cover" }} /></div><div style={{ width: `${100 - slider}%`, overflow: "hidden" }}><img src={img} style={{ filter: filt, width: "400px", maxWidth: "none", height: "128px", objectFit: "cover", marginLeft: "-200px" }} /></div></div></div></div> : <div className="border-2 border-dashed rounded-2xl py-8 text-center text-sm text-gray-400">Upload a photo to see Before / After here.</div>}
        <button onClick={download} className="w-full bg-gradient-to-r from-purple-500 to-pink-400 text-white py-3.5 rounded-full font-bold text-sm">Download Enhanced Photo - FREE</button>
        {msg && <p className="text-center text-xs font-bold text-green-600">{msg}</p>}
        <p className="text-center text-[11px] text-gray-400">Tip: Dhondli photo ke liye - One Tap AI Enhance dabao - phir Sharpness 60+ karo - photo bilkul Tez ho jayegi!</p>
      </div></div>
    </div>
  )
}
