"use client"

const PRESETS = [
  { n: "White Studio", type: "Color", v: "#ffffff" },
  { n: "Black Studio", type: "Color", v: "#000000" },
  { n: "Light Gray", type: "Color", v: "#e5e7eb" },
  { n: "Dark Gray", type: "Color", v: "#374151" },
  { n: "Yellow", type: "Color", v: "#facc15" },
  { n: "Mustard", type: "Color", v: "#eab308" },
  { n: "Sky Blue", type: "Color", v: "#38bdf8" },
  { n: "Royal Blue", type: "Color", v: "#2563eb" },
  { n: "Navy", type: "Color", v: "#1e3a8a" },
  { n: "Green", type: "Color", v: "#22c55e" },
  { n: "Dark Green", type: "Color", v: "#14532d" },
  { n: "Pink", type: "Color", v: "#ec4899" },
  { n: "Red", type: "Color", v: "#ef4444" },
  { n: "Purple", type: "Color", v: "#8b5cf6" },
  { n: "Orange", type: "Color", v: "#f97316" },
  { n: "Blue-Pink", type: "Gradient", v: "#3b82f6", v2: "#ec4899" },
  { n: "Purple-Orange", type: "Gradient", v: "#8b5cf6", v2: "#f97316" },
  { n: "Green-Yellow", type: "Gradient", v: "#22c55e", v2: "#facc15" },
  { n: "Sunset", type: "Gradient", v: "#f97316", v2: "#ef4444" },
  { n: "Ocean", type: "Gradient", v: "#06b6d4", v2: "#2563eb" },
  { n: "Neon Night", type: "Gradient", v: "#0f172a", v2: "#d946ef" },
  { n: "Aesthetic Pink", type: "Gradient", v: "#f9a8d4", v2: "#c084fc" },
  { n: "Aesthetic Blue", type: "Gradient", v: "#bae6fd", v2: "#818cf8" },
  { n: "Gold Luxury", type: "Gradient", v: "#fde68a", v2: "#b45309" },
  { n: "Black-Gold", type: "Gradient", v: "#000000", v2: "#eab308" },
  { n: "Mint", type: "Gradient", v: "#a7f3d0", v2: "#38bdf8" },
  { n: "Peach", type: "Gradient", v: "#fed7aa", v2: "#fda4af" },
  { n: "Lavender", type: "Gradient", v: "#ddd6fe", v2: "#f0abfc" },
  { n: "Teal", type: "Gradient", v: "#5eead4", v2: "#0ea5e9" },
  { n: "Rose", type: "Gradient", v: "#fecdd3", v2: "#fb7185" },
  { n: "Beach", type: "Image", v: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80" },
  { n: "Mountain", type: "Image", v: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80" },
  { n: "Garden", type: "Image", v: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80" },
  { n: "Sunset Sky", type: "Image", v: "https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=800&q=80" },
  { n: "City Night", type: "Image", v: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800&q=80" },
  { n: "Dubai City", type: "Image", v: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80" },
  { n: "Mosque", type: "Image", v: "https://images.unsplash.com/photo-1564769625905-50e93615e769?w=800&q=80" },
  { n: "Madina", type: "Image", v: "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?w=800&q=80" },
  { n: "Islamic Arch", type: "Image", v: "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?w=800&q=80" },
  { n: "Desert", type: "Image", v: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&q=80" },
  { n: "Forest", type: "Image", v: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80" },
  { n: "Flowers", type: "Image", v: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=80" },
  { n: "Neon City", type: "Image", v: "https://images.unsplash.com/photo-1533709752211-118fcaf03312?w=800&q=80" },
  { n: "Office", type: "Image", v: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80" },
  { n: "Library", type: "Image", v: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&q=80" },
  { n: "Coffee Shop", type: "Image", v: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80" },
  { n: "Luxury Home", type: "Image", v: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80" },
  { n: "Studio Light", type: "Image", v: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80" },
  { n: "Eid Lights", type: "Image", v: "https://images.unsplash.com/photo-1519791883288-dc8bd696e667?w=800&q=80" },
  { n: "Ajrak Red", type: "Gradient", v: "#7f1d1d", v2: "#ef4444" },
  { n: "Ajrak Blue", type: "Gradient", v: "#1e3a8a", v2: "#dc2626" },
  { n: "Sindhi Style", type: "Gradient", v: "#991b1b", v2: "#f59e0b" },
  { n: "Royal Palace", type: "Image", v: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800&q=80" },
  { n: "Sky Clouds", type: "Image", v: "https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=800&q=80" },
  { n: "River", type: "Image", v: "https://images.unsplash.com/photo-1439066615861-d1afb1b9e4b8?w=800&q=80" },
  { n: "Snow", type: "Image", v: "https://images.unsplash.com/photo-1418985991508-e47386d96a71?w=800&q=80" },
  { n: "Stadium", type: "Image", v: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&q=80" },
  { n: "Car Showroom", type: "Image", v: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80" },
  { n: "Wedding", type: "Image", v: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80" }
]

import { useState, useRef } from "react"
export default function Page() {
  const [orig, setOrig] = useState("")
  const [origFile, setOrigFile] = useState(null as any)
  const [result, setResult] = useState("")
  const [preview, setPreview] = useState("")
  const [bgType, setBgType] = useState("Color")
  const [bgColor, setBgColor] = useState("#facc15")
  const [bgColor2, setBgColor2] = useState("#ec4899")
  const [bgImage, setBgImage] = useState("")
  const [blur, setBlur] = useState(10)
  const [size, setSize] = useState("Original")
  const [shadow, setShadow] = useState(true)
  const [shadowBlur, setShadowBlur] = useState(20)
  const [shadowY, setShadowY] = useState(10)
  const [brightness, setBrightness] = useState(100)
  const [contrast, setContrast] = useState(100)
  const [saturate, setSaturate] = useState(100)
  const [flip, setFlip] = useState(false)
  const [rotate, setRotate] = useState(0)
  const [scale, setScale] = useState(100)
  const [posX, setPosX] = useState(0)
  const [posY, setPosY] = useState(0)
  const [opacity, setOpacity] = useState(100)
  const [border, setBorder] = useState(0)
  const [borderColor, setBorderColor] = useState("#ffffff")
  const [radius, setRadius] = useState(0)
  const [fit, setFit] = useState("Fit")
  const [realistic, setRealistic] = useState(false)
  const [sharp, setSharp] = useState(0)
  const [msg, setMsg] = useState("")
  const [loading, setLoading] = useState(false)
  const [progress, setProgress] = useState(0)
  const fileRef = useRef(null)
  const bgRef = useRef(null)
  const onFile = (e: any) => {
    const f = e.target.files?.[0]
    if (!f) return
    setOrigFile(f)
    const r = new FileReader()
    r.onload = () => { setOrig(r.result as string); setResult(""); setPreview(""); setMsg(""); setProgress(0) }
    r.readAsDataURL(f)
  }
  const onBgFile = (e: any) => {
    const f = e.target.files?.[0]
    if (!f) return
    const r = new FileReader()
    r.onload = () => { setBgImage(r.result as string); setBgType("Image") }
    r.readAsDataURL(f)
  }
  const process = async () => {
    if (!origFile) { setMsg("Please upload a photo first!"); return }
    setLoading(true)
    setProgress(20)
    setMsg("AI is loading... First time 20 sec, next time 5-10 sec - Model saved in browser!")
    try {
      const mod: any = await import(/* webpackIgnore: true */ "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2/dist/transformers.min.js")
      setProgress(50)
      const pipe = await mod.pipeline("image-segmentation", "briaai/RMBG-1.4", { dtype: "q8" })
      setProgress(70)
      setMsg("AI is removing background... Please wait...")
      let smallOrig = orig
      const tmpIm = new Image()
      tmpIm.src = orig
      await new Promise((r) => { tmpIm.onload = () => r(1) })
      if (tmpIm.width > 768) {
        const sc = 768 / tmpIm.width
        const tc = document.createElement("canvas")
        tc.width = Math.round(tmpIm.width * sc); tc.height = Math.round(tmpIm.height * sc)
        const tctx = tc.getContext("2d") as any
        tctx.drawImage(tmpIm, 0, 0, tc.width, tc.height)
        smallOrig = tc.toDataURL("image/jpeg", 0.85)
      }
      const out = await pipe(smallOrig)
      const mask = out[0].mask
      const mw = mask.width, mh = mask.height
      const mData = mask.data
      const c = document.createElement("canvas")
      const im = new Image()
      im.src = orig
      await new Promise((r) => { im.onload = () => r(1) })
      c.width = im.width; c.height = im.height
      const ctx = c.getContext("2d") as any
      ctx.drawImage(im, 0, 0)
      const imgData = ctx.getImageData(0, 0, c.width, c.height)
      const isGray = mData.length === mw * mh
      for (let y = 0; y < c.height; y++) {
        for (let x = 0; x < c.width; x++) {
          const mx = Math.min(mw - 1, Math.floor(x * mw / c.width))
          const my = Math.min(mh - 1, Math.floor(y * mh / c.height))
          const mi = my * mw + mx
          const alpha = isGray ? mData[mi] : mData[mi * 4]
          const idx = (y * c.width + x) * 4
          imgData.data[idx + 3] = alpha
        }
      }
      ctx.putImageData(imgData, 0, 0)
      const blob: any = await new Promise((r) => c.toBlob((b: any) => r(b), "image/png"))
      const url = URL.createObjectURL(blob)
      setResult(url); setPreview("")
      setProgress(100)
      setMsg("AI removed background - Now customize and Download in HD!")
    } catch (err) {
      setMsg("AI failed - " + (err as any)?.message)
    }
    setLoading(false)
  }
  const getFinal = async (format: string) => {
    if (!result) return ""
    return new Promise<string>((res) => {
      const fg = new Image()
      fg.crossOrigin = "anonymous"
      fg.src = result
      fg.onload = () => {
        const c = document.createElement("canvas")
        let w = fg.width, h = fg.height
        if (size === "Passport") { w = 600; h = 600 }
        if (size === "Instagram") { w = 1080; h = 1080 }
        if (size === "YouTube") { w = 1280; h = 720 }
        if (size === "WhatsApp DP") { w = 1080; h = 1080 }
        if (size === "Facebook Cover") { w = 1920; h = 1080 }
        c.width = w; c.height = h
        const ctx = c.getContext("2d") as any
        const drawFg = () => {
          let baseScale = 1
          if (fit === "Fit") { baseScale = Math.min(w / fg.width, h / fg.height) }
          if (fit === "Fill") { baseScale = Math.max(w / fg.width, h / fg.height) }
          const s = baseScale * (scale / 100)
          const dw = fg.width * s, dh = fg.height * s
          const cx = w / 2 + (posX / 100) * w
          const cy = h / 2 + (posY / 100) * h
          const effBright = realistic ? brightness + 2 : brightness
          const effContrast = realistic ? contrast + 8 + sharp * 0.3 : contrast + sharp * 0.3
          ctx.filter = "brightness(" + effBright + "%) contrast(" + effContrast + "%) saturate(" + saturate + "%)"
          ctx.globalAlpha = opacity / 100
          const effShadowBlur = realistic ? 30 : shadowBlur
          const effShadowY = realistic ? 18 : shadowY
          if (shadow || realistic) { ctx.shadowColor = "rgba(0,0,0,0.45)"; ctx.shadowBlur = effShadowBlur; ctx.shadowOffsetY = effShadowY }
          ctx.save()
          ctx.translate(cx, cy)
          if (flip) { ctx.scale(-1, 1) }
          if (rotate) { ctx.rotate(rotate * Math.PI / 180) }
          if (radius > 0) { ctx.beginPath(); ctx.roundRect(-dw / 2, -dh / 2, dw, dh, radius); ctx.clip() }
          ctx.drawImage(fg, -dw / 2, -dh / 2, dw, dh)
          ctx.restore()
          ctx.globalAlpha = 1
          ctx.filter = "none"
          ctx.shadowColor = "transparent"; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0
          if (border > 0) { ctx.strokeStyle = borderColor; ctx.lineWidth = border; ctx.strokeRect(0, 0, w, h) }
          res(c.toDataURL(format === "png" ? "image/png" : format === "webp" ? "image/webp" : "image/jpeg", 1.0))
        }
        if (bgType === "Color") { ctx.fillStyle = bgColor; ctx.fillRect(0, 0, w, h); drawFg() }
        else if (bgType === "Gradient") { const g = ctx.createLinearGradient(0, 0, w, h); g.addColorStop(0, bgColor); g.addColorStop(1, bgColor2); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); drawFg() }
        else if (bgType === "Image" && bgImage) { const bi = new Image(); bi.crossOrigin = "anonymous"; bi.src = bgImage; bi.onload = () => { ctx.drawImage(bi, 0, 0, w, h); drawFg() } }
        else if (bgType === "Blur" && orig) { const oi = new Image(); oi.crossOrigin = "anonymous"; oi.src = orig; oi.onload = () => { ctx.filter = "blur(" + blur + "px)"; ctx.drawImage(oi, 0, 0, w, h); ctx.filter = "none"; drawFg() } }
        else { drawFg() }
      }
    })
  }
  const applyPreview = async () => { const u = await getFinal("png"); setPreview(u); setMsg("Preview Updated - Now Download in HD!") }
  const download = async (format: string) => {
    try {
      const url = await getFinal(format)
      if (!url) return
      const a = document.createElement("a")
      a.href = url
      a.download = "background-removed-hd." + format
      a.click()
      setMsg("Downloaded " + format.toUpperCase() + " - Full HD Original Quality!")
      return
    } catch (e) {
      if (preview) {
        const a = document.createElement("a")
        a.href = preview
        a.download = "background-removed-hd." + format
        a.click()
        setMsg("Downloaded from Preview - HD!")
        return
      }
      setMsg("Download blocked by background image - Please use Color / Gradient background or Upload your own image!")
    }
    return
  }
  let bgControls: any = null
  if (bgType === "Color") {
    bgControls = (<div className="mt-2"><div className="flex gap-2 flex-wrap"><button onClick={() => setBgColor("#ffffff")} className="px-3 py-2 rounded-full text-xs font-bold border bg-white text-black">White</button><button onClick={() => setBgColor("#000000")} className="px-3 py-2 rounded-full text-xs font-bold border bg-black text-white">Black</button><button onClick={() => setBgColor("#facc15")} className="px-3 py-2 rounded-full text-xs font-bold bg-yellow-400 text-black">Yellow</button><button onClick={() => setBgColor("#3b82f6")} className="px-3 py-2 rounded-full text-xs font-bold bg-blue-500 text-white">Blue</button><button onClick={() => setBgColor("#22c55e")} className="px-3 py-2 rounded-full text-xs font-bold bg-green-500 text-white">Green</button><button onClick={() => setBgColor("#ef4444")} className="px-3 py-2 rounded-full text-xs font-bold bg-red-500 text-white">Red</button><button onClick={() => setBgColor("#ec4899")} className="px-3 py-2 rounded-full text-xs font-bold bg-pink-500 text-white">Pink</button><button onClick={() => setBgColor("#8b5cf6")} className="px-3 py-2 rounded-full text-xs font-bold bg-violet-500 text-white">Purple</button></div><div className="flex items-center gap-2 mt-2"><label className="text-xs font-bold text-black">Custom:</label><input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} /></div></div>)
  }
  if (bgType === "Blur") {
    bgControls = (<div className="mt-2"><label className="text-xs font-bold text-black">Blur - {blur}px</label><input type="range" min={0} max={30} value={blur} onChange={(e) => setBlur(Number(e.target.value))} className="w-full" /></div>)
  }
  if (bgType === "Gradient") {
    bgControls = (<div className="flex gap-3 mt-2"><div className="flex items-center gap-2"><label className="text-xs font-bold text-black">Color 1</label><input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} /></div><div className="flex items-center gap-2"><label className="text-xs font-bold text-black">Color 2</label><input type="color" value={bgColor2} onChange={(e) => setBgColor2(e.target.value)} /></div></div>)
  }
  if (bgType === "Image") {
    bgControls = (<div className="mt-2"><button onClick={() => (bgRef.current as any)?.click()} className="bg-purple-600 text-white px-4 py-2 rounded-full text-xs font-bold">Upload Background Image</button><input ref={bgRef} type="file" accept="image/*" hidden onChange={onBgFile} /></div>)
  }
  const T = { color: "#000" } as any
  return (
    <div className="max-w-4xl mx-auto px-4 py-6" style={T}>
      <div className="bg-gradient-to-r from-fuchsia-600 via-purple-600 to-pink-600 text-white rounded-3xl p-5">
        <h1 className="text-2xl md:text-4xl font-black text-white">Background Remover AI - PRO MAX</h1>
        <p className="text-white text-sm mt-1">AI Works On Every Photo - Original Quality - Fast - Free - HD</p>
      </div>
      <div className="bg-white rounded-3xl p-4 shadow mt-4 space-y-4" style={T}>
        <button onClick={() => (fileRef.current as any)?.click()} className="w-full border-2 border-dashed border-fuchsia-400 rounded-3xl py-6 bg-purple-50 font-black text-black" style={T}>Upload Photo - Tap Here<br /><span className="text-xs font-normal">AI will auto-detect the person - No need to pick color</span></button>
        <input ref={fileRef} type="file" accept="image/*" hidden onChange={onFile} />
        {orig ? (<div className="grid grid-cols-2 gap-2"><div><p className="text-xs font-bold text-center mb-1 text-black">Before</p><img src={orig} className="w-full h-48 object-cover rounded-2xl border" /></div><div><p className="text-xs font-bold text-center mb-1 text-black">After - Preview</p>{preview || result ? (<img src={preview || result} className="w-full h-48 object-contain rounded-2xl bg-gray-200" />) : (<div className="w-full h-48 rounded-2xl bg-gray-100 flex items-center justify-center text-xs font-bold text-black">No Result Yet</div>)}</div></div>) : null}
        {loading ? (<div><div className="w-full bg-gray-200 rounded-full h-3"><div className="bg-fuchsia-600 h-3 rounded-full" style={{ width: progress + "%" }}></div></div><p className="text-xs font-bold text-center mt-1 text-black">AI Processing - {progress}%</p></div>) : null}
        <div><label className="text-xs font-black text-black">1. New Background Type</label><div className="flex gap-1 flex-wrap mt-1"><button onClick={() => setBgType("Color")} className="px-4 py-2 rounded-full text-xs font-bold bg-gray-100 text-black">Color</button><button onClick={() => setBgType("Blur")} className="px-4 py-2 rounded-full text-xs font-bold bg-gray-100 text-black">Blur</button><button onClick={() => setBgType("Gradient")} className="px-4 py-2 rounded-full text-xs font-bold bg-gray-100 text-black">Gradient</button><button onClick={() => setBgType("Transparent")} className="px-4 py-2 rounded-full text-xs font-bold bg-gray-100 text-black">Transparent</button><button onClick={() => setBgType("Image")} className="px-4 py-2 rounded-full text-xs font-bold bg-gray-100 text-black">Image</button></div>{bgControls}{bgImage ? (<img src={bgImage} className="w-24 h-16 object-cover rounded-xl mt-2" />) : null}</div>
        <div><label className="text-xs font-black text-black">Trending Backgrounds - 60 - Tap To Apply - No Watermark</label><div className="grid grid-cols-5 md:grid-cols-10 gap-2 mt-2">{PRESETS.map((p: any, i: number) => (<button key={i} onClick={() => { if (p.type === "Color") { setBgColor(p.v); setBgType("Color") } else if (p.type === "Gradient") { setBgColor(p.v); setBgColor2(p.v2); setBgType("Gradient") } else { setBgImage(p.v); setBgType("Image") } }} className="relative aspect-square rounded-xl overflow-hidden border" title={p.n}>{p.type === "Color" ? (<div className="w-full h-full" style={{ background: p.v }}></div>) : p.type === "Gradient" ? (<div className="w-full h-full" style={{ background: "linear-gradient(135deg," + p.v + "," + p.v2 + ")" }}></div>) : (<img src={p.v} className="w-full h-full object-cover" />)}<span className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-[8px] font-bold px-1 py-0.5 truncate">{p.n}</span></button>))}</div></div>
        <div><label className="text-xs font-black text-black">2. Output Size - HD</label><div className="flex gap-1 flex-wrap mt-1"><button onClick={() => setSize("Original")} className="px-3 py-2 rounded-full text-xs font-bold bg-gray-100 text-black">Original - Full Quality</button><button onClick={() => setSize("Passport")} className="px-3 py-2 rounded-full text-xs font-bold bg-gray-100 text-black">Passport 600x600</button><button onClick={() => setSize("Instagram")} className="px-3 py-2 rounded-full text-xs font-bold bg-gray-100 text-black">Instagram 1080x1080</button><button onClick={() => setSize("WhatsApp DP")} className="px-3 py-2 rounded-full text-xs font-bold bg-gray-100 text-black">WhatsApp DP</button><button onClick={() => setSize("YouTube")} className="px-3 py-2 rounded-full text-xs font-bold bg-gray-100 text-black">YouTube 1280x720</button><button onClick={() => setSize("Facebook Cover")} className="px-3 py-2 rounded-full text-xs font-bold bg-gray-100 text-black">Facebook Cover</button></div></div>
        <div><label className="text-xs font-black text-black">Realistic Mode - Bilkul Original Jaisa Lage</label><div className="flex gap-2 mt-2"><button onClick={() => { setRealistic(true); setSharp(20); setMsg("Realistic ON - Shadow + Light Matched - Ab bilkul original lagega!") }} className="flex-1 bg-green-600 text-white py-3 rounded-full font-bold text-sm">Realistic ON</button><button onClick={() => { setRealistic(false); setMsg("Realistic OFF") }} className="flex-1 bg-gray-100 text-black py-3 rounded-full font-bold text-sm">OFF</button></div><p className="text-[11px] text-gray-500 mt-1">ON = Neeche Shadow + Light Match + Background Soft - Banda sach me wahan khara lagega!</p></div>
        <div><label className="text-xs font-black text-black">Move + Size + Sharp</label><div className="grid grid-cols-3 gap-2 mt-2"><button onClick={() => setPosX(posX - 10)} className="bg-gray-100 py-3 rounded-full font-black text-sm text-black">Left</button><button onClick={() => setPosY(posY - 10)} className="bg-gray-100 py-3 rounded-full font-black text-sm text-black">Up</button><button onClick={() => setPosX(posX + 10)} className="bg-gray-100 py-3 rounded-full font-black text-sm text-black">Right</button><button onClick={() => setPosY(posY + 10)} className="bg-gray-100 py-3 rounded-full font-black text-sm text-black">Down</button><button onClick={() => { setPosX(0); setPosY(0) }} className="bg-black text-white py-3 rounded-full font-black text-sm">Center</button><button onClick={() => setScale(Math.min(200, scale + 10))} className="bg-gray-100 py-3 rounded-full font-black text-sm text-black">+ Bara</button></div><div className="flex gap-2 mt-2"><button onClick={() => setScale(Math.max(30, scale - 10))} className="flex-1 bg-gray-100 py-3 rounded-full font-black text-sm text-black">- Chota</button><button onClick={() => setSharp(70)} className="flex-1 bg-orange-500 text-white py-3 rounded-full font-bold text-sm">Make Sharp / Tez</button></div><div className="mt-2"><label className="text-xs font-bold text-black">Sharpness - {sharp}%</label><input type="range" min={0} max={100} value={sharp} onChange={(e) => setSharp(Number(e.target.value))} className="w-full" /></div></div>
        <div><label className="text-xs font-black text-black">3. Position & Zoom</label><div className="grid grid-cols-3 gap-3 mt-1"><div><label className="text-xs font-bold text-black">Zoom - {scale}%</label><input type="range" min={50} max={150} value={scale} onChange={(e) => setScale(Number(e.target.value))} className="w-full" /></div><div><label className="text-xs font-bold text-black">Left / Right - {posX}</label><input type="range" min={-40} max={40} value={posX} onChange={(e) => setPosX(Number(e.target.value))} className="w-full" /></div><div><label className="text-xs font-bold text-black">Up / Down - {posY}</label><input type="range" min={-40} max={40} value={posY} onChange={(e) => setPosY(Number(e.target.value))} className="w-full" /></div></div><div className="flex gap-1 flex-wrap mt-2"><button onClick={() => { setPosX(0); setPosY(0); setScale(100) }} className="px-3 py-2 rounded-full text-xs font-bold bg-gray-100 text-black">Center</button><button onClick={() => setFit("Fit")} className="px-3 py-2 rounded-full text-xs font-bold bg-gray-100 text-black">Fit - Full Person</button><button onClick={() => setFit("Fill")} className="px-3 py-2 rounded-full text-xs font-bold bg-gray-100 text-black">Fill - Full Frame</button></div></div>
        <div><label className="text-xs font-black text-black">4. Style - Shadow, Border, Opacity, Corners</label><div className="grid grid-cols-2 gap-3 mt-1"><label className="flex items-center gap-2 border rounded-full px-3 py-2 text-xs font-bold text-black"><input type="checkbox" checked={shadow} onChange={(e) => setShadow(e.target.checked)} /> Shadow ON</label><label className="flex items-center gap-2 border rounded-full px-3 py-2 text-xs font-bold text-black"><input type="checkbox" checked={flip} onChange={(e) => setFlip(e.target.checked)} /> Flip Horizontal</label></div><div className="grid grid-cols-3 gap-3 mt-2"><div><label className="text-xs font-bold text-black">Shadow Blur - {shadowBlur}</label><input type="range" min={0} max={50} value={shadowBlur} onChange={(e) => setShadowBlur(Number(e.target.value))} className="w-full" /></div><div><label className="text-xs font-bold text-black">Shadow Down - {shadowY}</label><input type="range" min={0} max={30} value={shadowY} onChange={(e) => setShadowY(Number(e.target.value))} className="w-full" /></div><div><label className="text-xs font-bold text-black">Opacity - {opacity}%</label><input type="range" min={30} max={100} value={opacity} onChange={(e) => setOpacity(Number(e.target.value))} className="w-full" /></div></div><div className="grid grid-cols-2 gap-3 mt-2"><div><label className="text-xs font-bold text-black">Border - {border}px</label><input type="range" min={0} max={20} value={border} onChange={(e) => setBorder(Number(e.target.value))} className="w-full" /></div><div><label className="text-xs font-bold text-black">Rounded Corners - {radius}</label><input type="range" min={0} max={80} value={radius} onChange={(e) => setRadius(Number(e.target.value))} className="w-full" /></div></div><div className="flex items-center gap-2 mt-2"><label className="text-xs font-bold text-black">Border Color:</label><input type="color" value={borderColor} onChange={(e) => setBorderColor(e.target.value)} /></div></div>
        <div><label className="text-xs font-black text-black">5. Filters - Quality Safe</label><div className="grid grid-cols-3 gap-3 mt-1"><div><label className="text-xs font-bold text-black">Brightness - {brightness}%</label><input type="range" min={50} max={150} value={brightness} onChange={(e) => setBrightness(Number(e.target.value))} className="w-full" /></div><div><label className="text-xs font-bold text-black">Contrast - {contrast}%</label><input type="range" min={50} max={150} value={contrast} onChange={(e) => setContrast(Number(e.target.value))} className="w-full" /></div><div><label className="text-xs font-bold text-black">Saturation - {saturate}%</label><input type="range" min={0} max={200} value={saturate} onChange={(e) => setSaturate(Number(e.target.value))} className="w-full" /></div></div></div>
        <div className="flex gap-2 items-center"><label className="text-xs font-bold text-black">Rotate:</label><button onClick={() => setRotate(0)} className="px-3 py-2 rounded-full text-xs font-bold bg-gray-100 text-black">0</button><button onClick={() => setRotate(90)} className="px-3 py-2 rounded-full text-xs font-bold bg-gray-100 text-black">90</button><button onClick={() => setRotate(180)} className="px-3 py-2 rounded-full text-xs font-bold bg-gray-100 text-black">180</button><button onClick={() => setRotate(270)} className="px-3 py-2 rounded-full text-xs font-bold bg-gray-100 text-black">270</button><button onClick={() => { setBrightness(100); setContrast(100); setSaturate(100); setScale(100); setPosX(0); setPosY(0); setRotate(0); setBorder(0); setRadius(0) }} className="px-3 py-2 rounded-full text-xs font-bold bg-red-50 text-red-600">Reset All</button></div>
        <button onClick={process} disabled={loading || !orig} className="w-full bg-gradient-to-r from-fuchsia-600 to-pink-600 text-white py-4 rounded-full font-black text-base">{loading ? "AI is Working... Please Wait..." : "Remove Background With AI"}</button>
        {msg ? (<p className="bg-emerald-50 text-emerald-700 rounded-2xl p-3 text-sm font-bold text-center">{msg}</p>) : null}
        {result ? (<button onClick={applyPreview} className="w-full bg-blue-600 text-white py-3 rounded-full font-bold text-sm">Apply All Changes - Show Preview</button>) : null}
        {result ? (<div className="grid grid-cols-2 md:grid-cols-4 gap-2"><button onClick={() => download("png")} className="bg-black text-white py-3 rounded-full font-bold text-sm">Download PNG - HD</button><button onClick={() => download("jpg")} className="bg-gray-100 text-black py-3 rounded-full font-bold text-sm">Download JPG - HD</button><button onClick={() => download("webp")} className="bg-purple-100 text-purple-700 py-3 rounded-full font-bold text-sm">Download WebP - HD</button><button onClick={() => { setOrig(""); setResult(""); setPreview(""); setMsg("") }} className="bg-red-50 text-red-600 py-3 rounded-full font-bold text-sm">Clear</button></div>) : null}
      </div>
    </div>
  )
}
