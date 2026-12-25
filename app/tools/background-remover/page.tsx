"use client"
import { useState, useRef } from "react"
export default function Page() {
  const [orig, setOrig] = useState("")
  const [result, setResult] = useState("")
  const [pickColor, setPickColor] = useState("#ffffff")
  const [tolerance, setTolerance] = useState(80)
  const [bgType, setBgType] = useState("Color")
  const [bgColor, setBgColor] = useState("#3b82f6")
  const [bgColor2, setBgColor2] = useState("#ec4899")
  const [bgImage, setBgImage] = useState("")
  const [blur, setBlur] = useState(10)
  const [size, setSize] = useState("Original")
  const [shadow, setShadow] = useState(false)
  const [brightness, setBrightness] = useState(100)
  const [contrast, setContrast] = useState(100)
  const [saturate, setSaturate] = useState(100)
  const [flip, setFlip] = useState(false)
  const [rotate, setRotate] = useState(0)
  const [msg, setMsg] = useState("")
  const [loading, setLoading] = useState(false)
  const fileRef = useRef(null)
  const bgRef = useRef(null)
  const onFile = (e: any) => {
    const f = e.target.files?.[0]
    if (!f) return
    const r = new FileReader()
    r.onload = () => { setOrig(r.result as string); setResult(""); setMsg("") }
    r.readAsDataURL(f)
  }
  const onBgFile = (e: any) => {
    const f = e.target.files?.[0]
    if (!f) return
    const r = new FileReader()
    r.onload = () => { setBgImage(r.result as string); setBgType("Image") }
    r.readAsDataURL(f)
  }
  const hexToRgb = (h: string) => {
    const n = parseInt(h.slice(1), 16)
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }
  }
  const pickFromPhoto = (e: any) => {
    if (!orig) return
    const img = new Image()
    img.src = orig
    img.onload = () => {
      const rect = e.currentTarget.getBoundingClientRect()
      const x = Math.floor((e.clientX - rect.left) / rect.width * img.width)
      const y = Math.floor((e.clientY - rect.top) / rect.height * img.height)
      const c = document.createElement("canvas")
      c.width = img.width; c.height = img.height
      const ctx = c.getContext("2d") as any
      ctx.drawImage(img, 0, 0)
      const p = ctx.getImageData(x, y, 1, 1).data
      const hex = "#" + ((1 << 24) + (p[0] << 16) + (p[1] << 8) + p[2]).toString(16).slice(1)
      setPickColor(hex)
      setMsg("Picked Color " + hex + " - Ab Remove dabao")
    }
  }
  const process = async () => {
    if (!orig) { setMsg("Pehle photo upload karo!"); return }
    setLoading(true)
    setMsg("Removing background...")
    const img = new Image()
    img.src = orig
    await new Promise((res) => { img.onload = res })
    const c = document.createElement("canvas")
    c.width = img.width; c.height = img.height
    const ctx = c.getContext("2d", { willReadFrequently: true }) as any
    ctx.drawImage(img, 0, 0)
    const data = ctx.getImageData(0, 0, c.width, c.height)
    const target = hexToRgb(pickColor)
    for (let i = 0; i < data.data.length; i += 4) {
      const dr = Math.abs(data.data[i] - target.r)
      const dg = Math.abs(data.data[i + 1] - target.g)
      const db = Math.abs(data.data[i + 2] - target.b)
      const dist = Math.sqrt(dr * dr + dg * dg + db * db)
      if (dist < tolerance) { data.data[i + 3] = 0 }
      else if (dist < tolerance + 40) { data.data[i + 3] = Math.round((dist - tolerance) / 40 * 255) }
    }
    ctx.putImageData(data, 0, 0)
    setResult(c.toDataURL("image/png"))
    setMsg("Background Removed - Ab Download karo")
    setLoading(false)
  }
  const getFinal = async (format: string) => {
    if (!result) return ""
    return new Promise<string>((res) => {
      const fg = new Image()
      fg.src = result
      fg.onload = () => {
        const c = document.createElement("canvas")
        let w = fg.width, h = fg.height
        if (size === "Passport") { w = 600; h = 600 }
        if (size === "Instagram") { w = 1080; h = 1080 }
        if (size === "YouTube") { w = 1280; h = 720 }
        c.width = w; c.height = h
        const ctx = c.getContext("2d") as any
        const drawFg = () => {
          const scale = Math.min(w / fg.width, h / fg.height)
          const dw = fg.width * scale, dh = fg.height * scale
          ctx.filter = "brightness(" + brightness + "%) contrast(" + contrast + "%) saturate(" + saturate + "%)"
          if (shadow) { ctx.shadowColor = "rgba(0,0,0,0.4)"; ctx.shadowBlur = 20; ctx.shadowOffsetY = 10 }
          ctx.save()
          if (flip) { ctx.translate(w, 0); ctx.scale(-1, 1) }
          if (rotate) { ctx.translate(w / 2, h / 2); ctx.rotate(rotate * Math.PI / 180); ctx.translate(-w / 2, -h / 2) }
          ctx.drawImage(fg, (w - dw) / 2, (h - dh) / 2, dw, dh)
          ctx.restore()
          res(c.toDataURL(format === "png" ? "image/png" : "image/jpeg", 0.95))
        }
        if (bgType === "Color") { ctx.fillStyle = bgColor; ctx.fillRect(0, 0, w, h); drawFg() }
        else if (bgType === "Gradient") { const g = ctx.createLinearGradient(0, 0, w, h); g.addColorStop(0, bgColor); g.addColorStop(1, bgColor2); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); drawFg() }
        else if (bgType === "Image" && bgImage) { const bi = new Image(); bi.src = bgImage; bi.onload = () => { ctx.drawImage(bi, 0, 0, w, h); drawFg() } }
        else if (bgType === "Blur" && orig) { const oi = new Image(); oi.src = orig; oi.onload = () => { ctx.filter = "blur(" + blur + "px)"; ctx.drawImage(oi, 0, 0, w, h); ctx.filter = "none"; drawFg() } }
        else { drawFg() }
      }
    })
  }
  const download = async (format: string) => {
    const url = await getFinal(format)
    if (!url) return
    const a = document.createElement("a")
    a.href = url
    a.download = "background-removed." + format
    a.click()
    setMsg("Downloaded " + format.toUpperCase() + " - Ho Gaya!")
  }
  const T = { color: "#000" } as any
  return (
    <div className="max-w-4xl mx-auto px-4 py-6" style={T}>
      <div className="bg-gradient-to-r from-fuchsia-600 via-purple-600 to-pink-600 text-white rounded-3xl p-5 shadow-lg">
        <h1 className="text-2xl md:text-4xl font-black text-white">Background Remover ULTRA PRO MAX</h1>
        <p className="text-white text-sm mt-1">Click Color To Remove - Gradient - Blur - Passport - Full Quality - 100% Free</p>
      </div>
      <div className="bg-white rounded-3xl p-4 shadow mt-4 space-y-4" style={T}>
        <button onClick={() => (fileRef.current as any)?.click()} className="w-full border-2 border-dashed border-fuchsia-400 rounded-3xl py-6 bg-purple-50 font-black text-black" style={T}>Upload Photo - Tap Here<br /><span className="text-xs font-normal" style={T}>Photo pe click karke background color pick karo</span></button>
        <input ref={fileRef} type="file" accept="image/*" hidden onChange={onFile} />
        {orig && (<div className="grid grid-cols-2 gap-2"><div><p className="text-xs font-bold text-center mb-1" style={T}>Before - Background pe Click Karo</p><img src={orig} onClick={pickFromPhoto} className="w-full h-48 object-cover rounded-2xl cursor-crosshair border" /></div><div><p className="text-xs font-bold text-center mb-1" style={T}>After - Transparent</p>{result ? (<img src={result} className="w-full h-48 object-contain rounded-2xl bg-gray-200" />) : (<div className="w-full h-48 rounded-2xl bg-gray-100 flex items-center justify-center text-xs font-bold" style={T}>No Result Yet</div>)}</div></div>)}
        <div className="grid grid-cols-2 gap-3">
          <div><label className="text-xs font-black" style={T}>Remove Karne Wala Color - {pickColor}</label><div className="flex items-center gap-2 mt-1"><input type="color" value={pickColor} onChange={(e) => setPickColor(e.target.value)} className="w-12 h-10" /><div className="flex gap-1 flex-wrap">{["#ffffff", "#000000", "#22c55e", "#3b82f6", "#f8fafc", "#e5e7eb"].map((cc) => (<button key={cc} onClick={() => setPickColor(cc)} className="w-8 h-8 rounded-full border-2 border-gray-300" style={{ background: cc }}></button>))}</div></div></div>
          <div><label className="text-xs font-black" style={T}>Tolerance - {tolerance}</label><input type="range" min={10} max={200} value={tolerance} onChange={(e) => setTolerance(Number(e.target.value))} className="w-full accent-pink-600 mt-2" /></div>
        </div>
        <div><label className="text-xs font-black" style={T}>1. Naya Background Type</label><div className="flex gap-1 flex-wrap mt-1">{["Color", "Blur", "Gradient", "Transparent", "Image"].map((t) => (<button key={t} onClick={() => setBgType(t)} className={"px-4 py-2 rounded-full text-xs font-bold " + (bgType === t ? "bg-black text-white" : "bg-gray-100 text-black")}>{t}</button>))}</div>
        {bgType === "Color" && (<div className="flex gap-1 flex-wrap mt-2">{["#ffffff", "#000000", "#3b82f6", "#22c55e", "#ef4444", "#ec4899", "#eab308"].map((cc) => (<button key={cc} onClick={() => setBgColor(cc)} className="px-3 py-2 rounded-full text-xs font-bold border" style={{ background: cc, color: cc === "#ffffff" ? "#000" : "#fff" }}>{cc === "#ffffff" ? "White" : cc === "#000000" ? "Black" : cc}</button>))}<div className="flex items-center gap-2 mt-2"><label className="text-xs font-bold" style={T}>Custom:</label><input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} /></div>)}
        {bgType === "Blur" && (<div className="mt-2"><label className="text-xs font-bold" style={T}>Blur - {blur}px</label><input type="range" min={0} max={30} value={blur} onChange={(e) => setBlur(Number(e.target.value))} className="w-full accent-pink-600" /></div>)}
        {bgType === "Gradient" && (<div className="flex gap-3 mt-2"><div className="flex items-center gap-2"><label className="text-xs font-bold" style={T}>Color 1</label><input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} /></div><div className="flex items-center gap-2"><label className="text-xs font-bold" style={T}>Color 2</label><input type="color" value={bgColor2} onChange={(e) => setBgColor2(e.target.value)} /></div></div>)}
        {bgType === "Image" && (<div className="mt-2"><button onClick={() => (bgRef.current as any)?.click()} className="bg-purple-600 text-white px-4 py-2 rounded-full text-xs font-bold">Upload Background Image</button><input ref={bgRef} type="file" accept="image/*" hidden onChange={onBgFile} />{bgImage && (<img src={bgImage} className="w-24 h-16 object-cover rounded-xl mt-2" />)}</div>)}
        </div>
        <div><label className="text-xs font-black" style={T}>2. Output Size</label><div className="flex gap-1 flex-wrap mt-1">{["Original", "Passport", "Instagram", "YouTube"].map((s) => (<button key={s} onClick={() => setSize(s)} className={"px-3 py-2 rounded-full text-xs font-bold " + (size === s ? "bg-purple-600 text-white" : "bg-gray-100 text-black")}>{s === "Original" ? "Original - Full Quality" : s === "Passport" ? "Passport 2x2" : s === "Instagram" ? "Instagram 1:1" : "YouTube 16:9"}</button>))}</div></div>
        <div className="grid grid-cols-2 gap-3"><label className="flex items-center gap-2 border rounded-full px-3 py-2 text-xs font-bold" style={T}><input type="checkbox" checked={shadow} onChange={(e) => setShadow(e.target.checked)} /> Add Shadow</label><label className="flex items-center gap-2 border rounded-full px-3 py-2 text-xs font-bold" style={T}><input type="checkbox" checked={flip} onChange={(e) => setFlip(e.target.checked)} /> Flip Horizontal</label></div>
        <div className="grid grid-cols-3 gap-3"><div><label className="text-xs font-bold" style={T}>Brightness - {brightness}%</label><input type="range" min={50} max={150} value={brightness} onChange={(e) => setBrightness(Number(e.target.value))} className="w-full accent-pink-600" /></div><div><label className="text-xs font-bold" style={T}>Contrast - {contrast}%</label><input type="range" min={50} max={150} value={contrast} onChange={(e) => setContrast(Number(e.target.value))} className="w-full accent-pink-600" /></div><div><label className="text-xs font-bold" style={T}>Saturation - {saturate}%</label><input type="range" min={0} max={200} value={saturate} onChange={(e) => setSaturate(Number(e.target.value))} className="w-full accent-pink-600" /></div></div>
        <div className="flex gap-2 items-center"><label className="text-xs font-bold" style={T}>Rotate:</label>{[0, 90, 180, 270].map((r) => (<button key={r} onClick={() => setRotate(r)} className={"px-3 py-2 rounded-full text-xs font-bold " + (rotate === r ? "bg-black text-white" : "bg-gray-100 text-black")}>{r}°</button>))}</div>
        <button onClick={process} disabled={loading || !orig} className="w-full bg-gradient-to-r from-fuchsia-600 to-pink-600 text-white py-4 rounded-full font-black text-base disabled:opacity-50">{loading ? "Removing Background... Wait..." : "Remove Background"}</button>
        {msg && (<p className="bg-emerald-50 text-emerald-700 rounded-2xl p-3 text-sm font-bold text-center">{msg}</p>)}
        {result && (<div className="grid grid-cols-2 md:grid-cols-4 gap-2"><button onClick={() => download("png")} className="bg-black text-white py-3 rounded-full font-bold text-sm">Download PNG</button><button onClick={() => download("jpg")} className="bg-gray-100 text-black py-3 rounded-full font-bold text-sm">Download JPG</button><button onClick={() => window.open("https://wa.me/?text=" + encodeURIComponent("Check my photo - Background Removed!"), "_blank")} className="bg-green-600 text-white py-3 rounded-full font-bold text-sm">Share WhatsApp</button><button onClick={() => { setOrig(""); setResult(""); setMsg("") }} className="bg-red-50 text-red-600 py-3 rounded-full font-bold text-sm">Clear / Reset</button></div>)}
      </div>
    </div>
  )
}
