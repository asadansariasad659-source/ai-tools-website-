"use client"
import { useState, useRef } from "react"
export default function ResumeMaker() {
  const [name, setName] = useState("Asad Ali")
  const [title, setTitle] = useState("Software Engineer")
  const [phone, setPhone] = useState("0312-3456789")
  const [email, setEmail] = useState("asad@email.com")
  const [address, setAddress] = useState("Karachi, Pakistan")
  const [linkedin, setLinkedin] = useState("")
  const [github, setGithub] = useState("")
  const [portfolio, setPortfolio] = useState("")
  const [summary, setSummary] = useState("Motivated and detail-oriented professional with strong skills in...")
  const [photo, setPhoto] = useState("")
  const [photoShape, setPhotoShape] = useState("Circle")
  const [photoSize, setPhotoSize] = useState(120)
  const [template, setTemplate] = useState("Modern")
  const [color, setColor] = useState("#2563eb")
  const [font, setFont] = useState("Modern")
  const [exps, setExps] = useState([{ job: "Software Developer", company: "ABC Company", years: "2022 - Present", desc: "Built web apps, improved performance by 40%." }])
  const [edus, setEdus] = useState([{ degree: "BS Computer Science", school: "Karachi University", years: "2018 - 2022" }])
  const [skills, setSkills] = useState([{ name: "JavaScript", level: "90" }, { name: "React", level: "85" }, { name: "Next.js", level: "80" }])
  const [langs, setLangs] = useState([{ name: "English", level: "Fluent" }, { name: "Urdu", level: "Native" }])
  const [certs, setCerts] = useState([{ name: "Google IT Support", year: "2023" }])
  const [projects, setProjects] = useState([{ name: "E-Commerce Website", desc: "Built full online store with cart & payment." }])
  const [hobbies, setHobbies] = useState("Reading, Cricket, Coding")
  const [refs, setRefs] = useState("Available on request")
  const ref = useRef(null)
  const fontFamily = font === "Classic" ? "Georgia, serif" : font === "Bold" ? "Arial Black, sans-serif" : "Arial, sans-serif"
  const ats = Math.min(100, 20 + (name ? 10 : 0) + (summary.length > 50 ? 15 : 0) + exps.length * 10 + skills.length * 5 + (photo ? 10 : 0) + (linkedin ? 10 : 0) + (certs.length * 5))
  const onPhoto = (e: any) => { const f = e.target.files?.[0]; if (!f) return; const r = new FileReader(); r.onload = () => setPhoto(String(r.result)); r.readAsDataURL(f) }
  const inp = "w-full bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-black outline-none focus:border-black"
  const lbl = "text-xs font-black text-black"
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-black text-white px-4 py-4 flex justify-between items-center"><div><h1 className="text-lg font-black">Resume Maker Pro - All Options</h1><p className="text-xs opacity-70">ATS Score: {ats}% - {ats >= 80 ? "Excellent" : ats >= 60 ? "Good" : "Add More Details"}</p></div><button onClick={() => window.print()} className="bg-white text-black px-4 py-2 rounded-full text-xs font-black">Download / Print CV - FREE</button></div>
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-4 p-4">
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-4 space-y-3 shadow"><h2 className="font-black text-black">1. Design - Template / Color / Font</h2>
            <div><label className={lbl}>Template</label><div className="flex gap-2 mt-1 flex-wrap">{["Modern", "Classic", "Minimal", "Professional"].map(t => <button key={t} onClick={() => setTemplate(t)} className={`px-3 py-2 rounded-full text-xs font-bold ${template === t ? "bg-black text-white" : "bg-gray-100 text-black"}`}>{t}</button>)}</div></div>
            <div><label className={lbl}>Theme Color</label><div className="flex gap-2 mt-1">{["#2563eb", "#000000", "#059669", "#dc2626", "#7c3aed", "#ea580c"].map(c => <button key={c} onClick={() => setColor(c)} style={{ background: c }} className={`w-8 h-8 rounded-full border-2 ${color === c ? "border-black" : "border-transparent"}`}></button>)}</div></div>
            <div><label className={lbl}>Font</label><div className="flex gap-2 mt-1">{["Modern", "Classic", "Bold"].map(f => <button key={f} onClick={() => setFont(f)} className={`px-3 py-2 rounded-full text-xs font-bold ${font === f ? "bg-black text-white" : "bg-gray-100 text-black"}`}>{f}</button>)}</div></div>
          </div>
          <div className="bg-white rounded-2xl p-4 space-y-3 shadow"><h2 className="font-black text-black">2. Personal Info + Photo + Social Links</h2>
            <input className={inp} value={name} onChange={e => setName(e.target.value)} placeholder="Full Name" />
            <input className={inp} value={title} onChange={e => setTitle(e.target.value)} placeholder="Job Title" />
            <div className="grid grid-cols-2 gap-2"><input className={inp} value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone" /><input className={inp} value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" /></div>
            <input className={inp} value={address} onChange={e => setAddress(e.target.value)} placeholder="Address / City" />
            <input className={inp} value={linkedin} onChange={e => setLinkedin(e.target.value)} placeholder="LinkedIn Link" />
            <div className="grid grid-cols-2 gap-2"><input className={inp} value={github} onChange={e => setGithub(e.target.value)} placeholder="GitHub Link" /><input className={inp} value={portfolio} onChange={e => setPortfolio(e.target.value)} placeholder="Portfolio / Website" /></div>
            <div className="flex gap-2 items-center"><label className="bg-gray-100 px-4 py-2 rounded-full text-xs font-bold text-black cursor-pointer">Choose Photo<input type="file" accept="image/*" className="hidden" onChange={onPhoto} /></label><button onClick={() => setPhoto("")} className="text-xs font-bold text-red-500">Remove Photo</button><select value={photoShape} onChange={e => setPhotoShape(e.target.value)} className={inp}><option>Circle</option><option>Square</option><option>No Photo</option></select></div>
            <div><label className={lbl}>Photo Size - {photoSize}px</label><input type="range" min={80} max={180} value={photoSize} onChange={e => setPhotoSize(Number(e.target.value))} className="w-full" /></div>
            <textarea className={inp} rows={3} value={summary} onChange={e => setSummary(e.target.value)} placeholder="Professional Summary" />
          </div>
          <div className="bg-white rounded-2xl p-4 space-y-3 shadow"><h2 className="font-black text-black">3. Experience</h2>
            {exps.map((x, i) => <div key={i} className="space-y-2 border p-3 rounded-xl"><input className={inp} value={x.job} onChange={e => { const n = [...exps]; n[i].job = e.target.value; setExps(n) }} placeholder="Job Title" /><div className="grid grid-cols-2 gap-2"><input className={inp} value={x.company} onChange={e => { const n = [...exps]; n[i].company = e.target.value; setExps(n) }} placeholder="Company" /><input className={inp} value={x.years} onChange={e => { const n = [...exps]; n[i].years = e.target.value; setExps(n) }} placeholder="Years" /></div><textarea className={inp} value={x.desc} onChange={e => { const n = [...exps]; n[i].desc = e.target.value; setExps(n) }} placeholder="What did you do?" /><button onClick={() => setExps(exps.filter((_, j) => j !== i))} className="text-xs font-bold text-red-500">Remove</button></div>)}
            <button onClick={() => setExps([...exps, { job: "", company: "", years: "", desc: "" }])} className="w-full bg-black text-white py-2 rounded-full text-xs font-bold">+ Add Experience</button>
          </div>
          <div className="bg-white rounded-2xl p-4 space-y-3 shadow"><h2 className="font-black text-black">4. Education + Skills + Languages</h2>
            {edus.map((x, i) => <div key={i} className="grid grid-cols-3 gap-2"><input className={inp} value={x.degree} onChange={e => { const n = [...edus]; n[i].degree = e.target.value; setEdus(n) }} placeholder="Degree" /><input className={inp} value={x.school} onChange={e => { const n = [...edus]; n[i].school = e.target.value; setEdus(n) }} placeholder="School" /><input className={inp} value={x.years} onChange={e => { const n = [...edus]; n[i].years = e.target.value; setEdus(n) }} placeholder="Years" /></div>)}
            <button onClick={() => setEdus([...edus, { degree: "", school: "", years: "" }])} className="w-full bg-gray-100 py-2 rounded-full text-xs font-bold text-black">+ Add Education</button>
            {skills.map((x, i) => <div key={i} className="flex gap-2"><input className={inp} value={x.name} onChange={e => { const n = [...skills]; n[i].name = e.target.value; setSkills(n) }} placeholder="Skill" /><input type="range" min={0} max={100} value={x.level} onChange={e => { const n = [...skills]; n[i].level = e.target.value; setSkills(n) }} className="w-32" /><span className="text-xs font-bold text-black">{x.level}%</span><button onClick={() => setSkills(skills.filter((_, j) => j !== i))} className="text-red-500 font-bold">x</button></div>)}
            <button onClick={() => setSkills([...skills, { name: "", level: "80" }])} className="w-full bg-gray-100 py-2 rounded-full text-xs font-bold text-black">+ Add Skill</button>
            {langs.map((x, i) => <div key={i} className="grid grid-cols-2 gap-2"><input className={inp} value={x.name} onChange={e => { const n = [...langs]; n[i].name = e.target.value; setLangs(n) }} placeholder="Language" /><input className={inp} value={x.level} onChange={e => { const n = [...langs]; n[i].level = e.target.value; setLangs(n) }} placeholder="Fluent / Native" /></div>)}
            <button onClick={() => setLangs([...langs, { name: "", level: "" }])} className="w-full bg-gray-100 py-2 rounded-full text-xs font-bold text-black">+ Add Language</button>
          </div>
          <div className="bg-white rounded-2xl p-4 space-y-3 shadow"><h2 className="font-black text-black">5. Certificates / Projects / Hobbies / References</h2>
            {certs.map((x, i) => <div key={i} className="grid grid-cols-2 gap-2"><input className={inp} value={x.name} onChange={e => { const n = [...certs]; n[i].name = e.target.value; setCerts(n) }} placeholder="Certificate" /><input className={inp} value={x.year} onChange={e => { const n = [...certs]; n[i].year = e.target.value; setCerts(n) }} placeholder="Year" /></div>)}
            <button onClick={() => setCerts([...certs, { name: "", year: "" }])} className="w-full bg-gray-100 py-2 rounded-full text-xs font-bold text-black">+ Add Certificate</button>
            {projects.map((x, i) => <div key={i} className="space-y-2"><input className={inp} value={x.name} onChange={e => { const n = [...projects]; n[i].name = e.target.value; setProjects(n) }} placeholder="Project Name" /><input className={inp} value={x.desc} onChange={e => { const n = [...projects]; n[i].desc = e.target.value; setProjects(n) }} placeholder="Project Details" /></div>)}
            <button onClick={() => setProjects([...projects, { name: "", desc: "" }])} className="w-full bg-gray-100 py-2 rounded-full text-xs font-bold text-black">+ Add Project</button>
            <input className={inp} value={hobbies} onChange={e => setHobbies(e.target.value)} placeholder="Hobbies" />
            <input className={inp} value={refs} onChange={e => setRefs(e.target.value)} placeholder="References" />
            <button onClick={() => { setName(""); setTitle(""); setSummary(""); setExps([]); setSkills([]) }} className="w-full bg-red-50 text-red-600 py-2 rounded-full text-xs font-bold">Clear All - New CV</button>
          </div>
        </div>
        <div><div ref={ref} className="bg-white rounded-2xl shadow p-6 sticky top-4" style={{ fontFamily }}><div className="flex gap-4 items-start pb-4" style={{ borderBottom: `3px solid ${color}` }}>{photo && photoShape !== "No Photo" && <img src={photo} style={{ width: photoSize, height: photoSize, borderRadius: photoShape === "Circle" ? "50%" : "12px", objectFit: "cover", border: `3px solid ${color}` }} />}{<div><h1 className="text-3xl font-black" style={{ color }}>{name || "Your Name"}</h1><p className="font-bold text-gray-700">{title}</p><p className="text-xs text-gray-500 mt-1">{phone} | {email} | {address}</p><p className="text-xs text-blue-600">{[linkedin, github, portfolio].filter(Boolean).join(" | ")}</p></div>}</div>{summary && <div className="mt-4"><h3 className="font-black text-sm" style={{ color }}>PROFESSIONAL SUMMARY</h3><p className="text-sm text-gray-700 mt-1">{summary}</p></div>}{exps.length > 0 && <div className="mt-4"><h3 className="font-black text-sm" style={{ color }}>WORK EXPERIENCE</h3>{exps.map((x, i) => <div key={i} className="mt-2"><p className="font-bold text-sm">{x.job} <span className="font-normal text-gray-500">- {x.company} ({x.years})</span></p><p className="text-sm text-gray-700">{x.desc}</p></div>)}</div>}{edus.length > 0 && <div className="mt-4"><h3 className="font-black text-sm" style={{ color }}>EDUCATION</h3>{edus.map((x, i) => <p key={i} className="text-sm"><b>{x.degree}</b> - {x.school} ({x.years})</p>)}</div>}{skills.length > 0 && <div className="mt-4"><h3 className="font-black text-sm" style={{ color }}>SKILLS</h3>{skills.map((x, i) => <div key={i} className="flex items-center gap-2 mt-1"><span className="text-xs w-28">{x.name}</span><div className="flex-1 bg-gray-100 h-2 rounded-full"><div className="h-2 rounded-full" style={{ width: x.level + "%", background: color }}></div></div><span className="text-xs">{x.level}%</span></div>)}</div>}{langs.length > 0 && <div className="mt-4"><h3 className="font-black text-sm" style={{ color }}>LANGUAGES</h3><p className="text-sm">{langs.map(x => `${x.name} (${x.level})`).join(" | ")}</p></div>}{certs.length > 0 && <div className="mt-4"><h3 className="font-black text-sm" style={{ color }}>CERTIFICATES</h3>{certs.map((x, i) => <p key={i} className="text-sm">{x.name} - {x.year}</p>)}</div>}{projects.length > 0 && <div className="mt-4"><h3 className="font-black text-sm" style={{ color }}>PROJECTS</h3>{projects.map((x, i) => <p key={i} className="text-sm"><b>{x.name}:</b> {x.desc}</p>)}</div>}{hobbies && <div className="mt-4"><h3 className="font-black text-sm" style={{ color }}>HOBBIES</h3><p className="text-sm">{hobbies}</p></div>}{refs && <div className="mt-4"><h3 className="font-black text-sm" style={{ color }}>REFERENCES</h3><p className="text-sm">{refs}</p></div>}</div><button onClick={() => window.print()} className="w-full bg-black text-white py-3 rounded-full font-bold text-sm mt-4">Download / Print CV - FREE</button></div>
      </div>
    </div>
  )
}
