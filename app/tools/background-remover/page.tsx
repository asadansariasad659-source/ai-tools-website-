"use client"
import { useState, useRef } from "react"
export default function Page() {
  const [orig, setOrig] = useState("")
  const [result, setResult] = useState("")
  const [pickColor, setPickColor] = useState("#ffffff")
  const [tolerance, setTolerance] = useState(60)
  const [bgColor, setBgColor] = useState("#000000")
  const [msg, setMsg] = useState("")
  const [loading, setLoading] = useState(false)
  const fileRef = useRef(null)
  const onFile = (e: any) => {
    const f = e.target.files?.[0]
    if (!f) return
    const r = new FileReader()
    r.onload = () => { setOrig(r.result as string); setResult(""); setMsg("") }
    r.readAsDataURL(f)
  }
  const hexToRgb = (h: string) => {
    const n = parseInt(h.slice(1), 16)
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }
  }
  const process = async () => {
    if (!orig) { setMsg("Please upload a photo first!"); return }
    setLoading(true)
    setMsg("Removing background...")
    const img = new Image()
    img.src = orig
    await new Promise((res) => { img.onload = res })
    const c = document.createElement("canvas")
    c.width = img.width
    c.height = img.height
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
    }
    ctx.putImageData(data, 0, 0)
    setResult(c.toDataURL("image/png"))
    setMsg("Background Removed - Now Download PNG")
    setLoading(false)
  }
  const download = () => {
    if (!result) return
    const fg = new Image()
    fg.src = result
    fg.onload = () => {
      const c = document.createElement("canvas")
      c.width = fg.width
      c.height = fg.height
      const ctx = c.getContext("2d") as any
      ctx.fillStyle = bgColor
      ctx.fillRect(0, 0, c.width, c.height)
      ctx.drawImage(fg, 0, 0)
      const a = document.createElement("a")
      a.href = c.toDataURL("image/png")
      a.download = "background-removed.png"
      a.click()
      setMsg("Downloaded PNG")
    }
  }
  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <div className="bg-gradient-to-r from-fuchsia-600 to-pink-600 text-white rounded-3xl p-5">
        <h1 className="text-2xl font-black">Background Remover PRO</h1>
        <p className="text-sm">Click Color To Remove - Full Quality - Free</p>
      </div>
      <div className="bg-white border rounded-3xl p-4 shadow mt-4 space-y-4">
        <button onClick={() => (fileRef.current as any)?.click()} className="w-full border-2 border-dashed rounded-3xl py-6 bg-purple-50 font-black">Upload Photo</button>
        <input ref={fileRef} type="file" accept="image/*" hidden onChange={onFile} />
        {orig && (<div className="grid grid-cols-2 gap-2"><img src={orig} className="w-full h-48 object-cover rounded-2xl" /><div>{result ? (<img src={result} className="w-full h-48 object-contain rounded-2xl bg-gray-200" />) : (<div className="w-full h-48 rounded-2xl bg-gray-100 flex items-center justify-center text-xs">No Result Yet</div>)}</div></div>)}
        <div className="flex items-center gap-2"><label className="text-xs font-bold">Remove Color:</label><input type="color" value={pickColor} onChange={(e) => setPickColor(e.target.value)} /><span className="text-xs font-bold">{pickColor}</span></div>
        <div><label className="text-xs font-bold">Tolerance - {tolerance}</label><input type="range" min={10} max={200} value={tolerance} onChange={(e) => setTolerance(Number(e.target.value))} className="w-full" /></div>
        <div className="flex items-center gap-2"><label className="text-xs font-bold">New Background Color:</label><input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} /></div>
        <button onClick={process} disabled={loading || !orig} className="w-full bg-fuchsia-600 text-white py-4 rounded-full font-black">{loading ? "Removing..." : "Remove Background"}</button>
        {msg && (<p className="bg-emerald-50 text-emerald-700 rounded-2xl p-3 text-sm font-bold text-center">{msg}</p>)}
        {result && (<button onClick={download} className="w-full bg-black text-white py-3 rounded-full font-bold">Download PNG</button>)}
      </div>
    </div>
  )
}
