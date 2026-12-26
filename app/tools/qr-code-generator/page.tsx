"use client"
import { useState, useRef } from "react"
export default function QRPro() {
  const [type, setType] = useState("Link")
  const [text, setText] = useState("https://google.com")
  const [wifiName, setWifiName] = useState("My WiFi")
  const [wifiPass, setWifiPass] = useState("12345678")
  const [wifiType, setWifiType] = useState("WPA")
  const [phone, setPhone] = useState("03123456789")
  const [email, setEmail] = useState("test@email.com")
  const [wa, setWa] = useState("923123456789")
  const [waMsg, setWaMsg] = useState("Hi! I saw your QR")
  const [name, setName] = useState("Asad Ali")
  const [fg, setFg] = useState("#000000")
  const [bg, setBg] = useState("#ffffff")
  const [size, setSize] = useState(600)
  const [margin, setMargin] = useState(10)
  const [frame, setFrame] = useState("Scan Me")
  const [frameOn, setFrameOn] = useState(true)
  const [logo, setLogo] = useState("")
  const [history, setHistory] = useState<string[]>([])
  const [msg, setMsg] = useState("")
  const getData = () => {
    if (type === "Link" || type === "Text") return text
    if (type === "WhatsApp") return `https://wa.me/${wa}?text=${encodeURIComponent(waMsg)}`
    if (type === "WiFi") return `WIFI:T:${wifiType};S:${wifiName};P:${wifiPass};;`
    if (type === "Phone") return `tel:${phone}`
    if (type === "Email") return `mailto:${email}`
    if (type === "Contact") return `BEGIN:VCARD\nVERSION:3.0\nFN:${name}\nTEL:${phone}\nEMAIL:${email}\nEND:VCARD`
    return text
  }
  const data = getData()
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&margin=${margin}&color=${fg.replace("#", "")}&bgcolor=${bg.replace("#", "")}&data=${encodeURIComponent(data)}`
  const onLogo = (e: any) => { const f = e.target.files?.[0]; if (!f) return; const r = new FileReader(); r.onload = () => setLogo(String(r.result)); r.readAsDataURL(f) }
  const download = async (format: string) => {
    try {
      const img = new Image(); img.crossOrigin = "anonymous"; img.src = qrUrl
      await new Promise((res, rej) => { img.onload = res; img.onerror = rej })
      const pad = frameOn ? 60 : 0
      const c = document.createElement("canvas"); c.width = size; c.height = size + pad
      const ctx = c.getContext("2d")!; ctx.fillStyle = bg; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0, size, size)
      if (logo) { const li = new Image(); li.src = logo; await new Promise(r => { li.onload = r }); const ls = size * 0.22; const lx = (size - ls) / 2; const ly = (size - ls) / 2; ctx.fillStyle = "#fff"; ctx.fillRect(lx - 6, ly - 6, ls + 12, ls + 12); ctx.save(); ctx.beginPath(); ctx.arc(size / 2, size / 2, ls / 2, 0, Math.PI * 2); ctx.clip(); ctx.drawImage(li, lx, ly, ls, ls); ctx.restore() }
      if (frameOn && frame) { ctx.fillStyle = fg; ctx.font = `bold ${Math.floor(size * 0.05)}px Arial`; ctx.textAlign = "center"; ctx.fillText(frame, size / 2, size + 42) }
      const a = document.createElement("a"); a.download = `qr-${type}-${Date.now()}.${format === "svg" ? "png" : format}`; a.href = c.toDataURL(format === "jpg" ? "image/jpeg" : "image/png"); a.click()
      setHistory([data, ...history].slice(0, 5)); setMsg("Downloaded - HD QR Saved!")
    } catch { window.open(qrUrl, "_blank") }
  }
  const inp = "w-full bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-black outline-none"
  const types = ["Link", "Text", "WhatsApp", "WiFi", "Phone", "Email", "Contact"]
  return (
    <div className="min-h-screen bg-purple-50 pb-20">
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-4"><h1 className="text-lg font-black">QR Code Generator - Ultra Pro Max</h1><p className="text-xs opacity-80">7 Types - Logo - Colors - HD Download - 100% Free</p></div>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-4 p-4">
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-4 space-y-3 shadow"><h2 className="font-black text-black">1. QR Type - Kya Banana Hai?</h2><div className="flex flex-wrap gap-2">{types.map(t => <button key={t} onClick={() => setType(t)} className={`px-3 py-2 rounded-full text-xs font-bold ${type === t ? "bg-black text-white" : "bg-gray-100 text-black"}`}>{t}</button>)}</div>
            {type === "Link" && <input className={inp} value={text} onChange={e => setText(e.target.value)} placeholder="https://yourwebsite.com" />}
            {type === "Text" && <textarea className={inp} rows={3} value={text} onChange={e => setText(e.target.value)} placeholder="Koi bhi Text likho" />}
            {type === "WhatsApp" && <><input className={inp} value={wa} onChange={e => setWa(e.target.value)} placeholder="WhatsApp Number - 92312..." /><input className={inp} value={waMsg} onChange={e => setWaMsg(e.target.value)} placeholder="Message" /></>}
            {type === "WiFi" && <><input className={inp} value={wifiName} onChange={e => setWifiName(e.target.value)} placeholder="WiFi Name" /><input className={inp} value={wifiPass} onChange={e => setWifiPass(e.target.value)} placeholder="WiFi Password" /><select value={wifiType} onChange={e => setWifiType(e.target.value)} className={inp}><option>WPA</option><option>WEP</option><option>nopass</option></select><p className="text-xs text-gray-500">Scan karte hi WiFi Connect ho jayega - Password likhne ki zaroorat nahi!</p></>}
            {type === "Phone" && <input className={inp} value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone Number" />}
            {type === "Email" && <input className={inp} value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />}
            {type === "Contact" && <><input className={inp} value={name} onChange={e => setName(e.target.value)} placeholder="Name" /><input className={inp} value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone" /><input className={inp} value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" /><p className="text-xs text-gray-500">Scan karte hi Contact Save ho jayega!</p></>}
          </div>
          <div className="bg-white rounded-2xl p-4 space-y-3 shadow"><h2 className="font-black text-black">2. Design - Color / Size / Logo</h2>
            <div className="grid grid-cols-2 gap-3"><div><label className="text-xs font-black text-black">QR Color</label><div className="flex gap-2 items-center mt-1"><input type="color" value={fg} onChange={e => setFg(e.target.value)} className="w-10 h-10 rounded-full" /><span className="text-xs font-bold text-black">{fg}</span></div></div><div><label className="text-xs font-black text-black">Background Color</label><div className="flex gap-2 items-center mt-1"><input type="color" value={bg} onChange={e => setBg(e.target.value)} className="w-10 h-10 rounded-full" /><span className="text-xs font-bold text-black">{bg}</span></div></div></div>
            <div><label className="text-xs font-black text-black">Size - {size}px - {size >= 1000 ? "Ultra HD" : size >= 600 ? "HD" : "Normal"}</label><input type="range" min={200} max={2000} step={100} value={size} onChange={e => setSize(Number(e.target.value))} className="w-full" /></div>
            <div><label className="text-xs font-black text-black">White Border (Margin) - {margin}</label><input type="range" min={0} max={30} value={margin} onChange={e => setMargin(Number(e.target.value))} className="w-full" /></div>
            <div className="flex gap-2 items-center"><label className="bg-gray-100 px-4 py-2.5 rounded-full text-xs font-bold text-black cursor-pointer">Upload Logo - Beech Me<input type="file" accept="image/*" className="hidden" onChange={onLogo} /></label>{logo && <button onClick={() => setLogo("")} className="text-xs font-bold text-red-500">Remove Logo</button>}</div>
            <div className="flex gap-2 items-center"><input type="checkbox" checked={frameOn} onChange={e => setFrameOn(e.target.checked)} /><input className={inp} value={frame} onChange={e => setFrame(e.target.value)} placeholder="Frame Text - Scan Me" /></div>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow"><h2 className="font-black text-black mb-2">3. Download - HD</h2><div className="grid grid-cols-3 gap-2"><button onClick={() => download("png")} className="bg-black text-white py-3 rounded-full font-bold text-sm">Download PNG</button><button onClick={() => download("jpg")} className="bg-gray-100 text-black py-3 rounded-full font-bold text-sm">Download JPG</button><button onClick={() => { navigator.clipboard.writeText(data); setMsg("Copied!") }} className="bg-purple-100 text-purple-700 py-3 rounded-full font-bold text-sm">Copy Link</button></div>{msg && <p className="text-center text-xs font-bold text-green-600 mt-2">{msg}</p>}</div>
          {history.length > 0 && <div className="bg-white rounded-2xl p-4 shadow"><h2 className="font-black text-black text-sm">Recent QRs</h2>{history.map((h, i) => <p key={i} className="text-xs text-gray-600 truncate mt-1">{h}</p>)}</div>}
        </div>
        <div><div className="bg-white rounded-2xl shadow p-6 sticky top-4 text-center"><p className="text-xs font-black text-gray-500 mb-3">LIVE PREVIEW - Phone se Scan karke Test Karo</p><div className="inline-block p-4 rounded-2xl" style={{ background: bg }}><div className="relative inline-block"><img src={qrUrl} alt="QR" style={{ width: 260, height: 260, display: "block" }} />{logo && <img src={logo} style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: 56, height: 56, borderRadius: "50%", objectFit: "cover", border: "4px solid white", background: "white" }} />}</div>{frameOn && <p className="font-black mt-2" style={{ color: fg }}>{frame}</p>}</div><p className="text-xs text-gray-500 mt-3 break-all">{data}</p><button onClick={() => download("png")} className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3.5 rounded-full font-bold text-sm mt-4">Download HD QR - FREE</button></div></div>
      </div>
    </div>
  )
}
