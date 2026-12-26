"use client"
import { useState } from "react"
export default function CaptionGen() {
  const [topic, setTopic] = useState("chai")
  const [platform, setPlatform] = useState("Instagram")
  const [tone, setTone] = useState("Funny")
  const [lang, setLang] = useState("English")
  const [caps, setCaps] = useState<string[]>([])
  const [msg, setMsg] = useState("")
  const generate = () => {
    if (!topic.trim()) { setMsg("Pehle Topic likho - jaise chai, bike, rain"); return }
    const t = topic.trim()
    const en: any = {
      Funny: [`POV: ${t} without me? Impossible 😂`, `${t} is my therapy and my problem at the same time 😅`, `Nobody: Me at 3AM thinking about ${t} 🤣`, `My love language is ${t} ☕`, `Warning: ${t} makes me unstoppable 😎`, `Life is short, drink more ${t} 😂`, `${t} > Everything else, I said what I said!`, `Me + ${t} = Best combo ever 🔥`, `If ${t} was a person, I would marry it 😂`, `Day 1 of asking for unlimited ${t} 🙏`],
      Professional: [`The power of ${t} in building a better routine.`, `5 lessons ${t} taught me about consistency and focus.`, `Why ${t} matters more than you think - a short insight.`, `Mastering ${t}: A journey of patience and passion.`, `${t} is not just a habit, it is a lifestyle.`, `How ${t} helps me stay productive every single day.`, `The art of ${t} - simple, yet powerful.`, `Building success, one ${t} at a time.`, `${t} taught me discipline, focus and calm.`, `A professional take on why ${t} never goes out of style.`],
      Emotional: [`Some evenings, only ${t} understands me 🥺`, `${t} reminds me of the people I miss the most ❤️`, `In a world full of noise, ${t} is my peace.`, `Every sip of ${t} holds a memory I never want to forget.`, `${t} and old memories - a feeling words cannot explain.`, `Sometimes all you need is ${t} and a quiet evening.`, `My heart finds home in ${t} 🤍`, `${t} - where my story begins and ends.`, `Nobody understands, but ${t} does.`, `Holding ${t}, missing someone special.`],
      Motivational: [`Start your day with ${t} and a winning mindset! 💪`, `No excuses. Just ${t} and hard work.`, `${t} in hand, goals in mind - let's conquer today!`, `Small steps + ${t} = Big success.`, `Your dreams are waiting - fuel them with ${t} 🔥`, `Discipline beats motivation - and ${t} helps both!`, `Wake up. Grind. Repeat. With ${t}.`, `${t} is my fuel for unstoppable energy!`, `Believe in yourself like you believe in ${t} ❤️`, `Today's goal: Be better than yesterday - with ${t}.`]
    }
    const ru: any = {
      Funny: [`${t} ke baghair zindagi adhoori hai 😂`, `Log kehte hain pyaar andha hota hai, maine ${t} se pyaar karke dekh liya 😅`, `${t} mile to duniya bhool jata hu 🤣`, `Mera dil sirf ${t} ke liye dhadakta hai ☕`, `${t} na mile to mood off, mile to life set 😎`, `Chai nahi, ye ${t} hai meri jaan!`, `Subah ${t}, Shaam ${t}, Raat ${t} - bas ${t}!`, `${t} peena mera full-time kaam hai 😂`, `Duniya gol hai, par ${t} ka cup gol se bhi gol hai!`, `${t} ke liye to main duniya se larr jaun!`],
      Professional: [`${t} se maine seekha - consistency hi success hai.`, `Roz ka ${t} - roz ki nayi energy aur focus.`, `${t} sirf aadat nahi, ek disciplined lifestyle hai.`, `Kaam me focus chahiye? ${t} se shuru karo.`, `${t} ne mujhe sabar aur mehnat sikhayi.`, `Success ka raaz - choti aadatain, jaise ${t}.`, `${t} - meri productivity ka secret.`, `Har kamyab din ki shuruaat ${t} se hoti hai.`, `${t} ke sath har mushkil aasan lagti hai.`, `Professional life me ${t} ka apna hi maza hai.`],
      Emotional: [`${t} ke sath purani yaadein taza ho jati hain 🥺`, `Kuch shaamein sirf ${t} samajhta hai ❤️`, `${t} peete hi ammi ki yaad aa jati hai.`, `Duniya ki shor me ${t} hi mera sukoon hai.`, `${t} aur tanha shaam - dil ki baat.`, `Kabhi kabhi bas ${t} chahiye aur koi nahi.`, `${t} me chupi hain meri sari kahaaniyan.`, `Dil ka ghar ${t} me hai 🤍`, `${t} na ho to sab adhoora lagta hai.`, `Yaadein, ${t} aur khamoshi.`],
      Motivational: [`${t} haath me, manzil aankhon me - chal pade! 💪`, `Mehnat karo, ${t} piyo, aage badho!`, `${t} ke sath har din nayi shuruaat!`, `Haar mat maano - ${t} piyo aur phir se koshish karo 🔥`, `Sapne bade rakho, ${t} garam rakho!`, `${t} meri energy hai, meri taqat hai!`, `Utho, ${t} piyo, duniya jeeto!`, `Aaj ka target - kal se behtar bano!`, `${t} aur himmat - bas yehi kaafi hai.`, `Zindagi me aage badhna hai to ${t} se shuru karo!`]
    }
    const ur: any = {
      Funny: [`${t} کے بغیر زندگی ادھوری ہے 😂`, `${t} مل جائے تو دنیا بھول جاتا ہوں`, `میرا دل صرف ${t} کے لیے دھڑکتا ہے`, `${t} نہ ملے تو موڈ آف، ملے تو لائف سیٹ`, `صبح ${t}، شام ${t}، رات ${t}`],
      Professional: [`${t} سے میں نے سیکھا - مستقل مزاجی ہی کامیابی ہے`, `${t} صرف عادت نہیں، ایک طرز زندگی ہے`, `ہر کامیاب دن کی شروعات ${t} سے ہوتی ہے`, `${t} میری پیداواری صلاحیت کا راز ہے`, `کام میں توجہ چاہیے؟ ${t} سے شروع کرو`],
      Emotional: [`${t} کے ساتھ پرانی یادیں تازہ ہو جاتی ہیں`, `کچھ شامیں صرف ${t} سمجھتا ہے ❤️`, `دنیا کے شور میں ${t} ہی میرا سکون ہے`, `${t} اور تنہا شام - دل کی بات`, `یادیں، ${t} اور خاموشی`],
      Motivational: [`${t} ہاتھ میں، منزل آنکھوں میں - چل پڑے!`, `محنت کرو، ${t} پیو، آگے بڑھو!`, `${t} کے ساتھ ہر دن نئی شروعات!`, `ہار مت مانو - ${t} پیو اور پھر کوشش کرو`, `اٹھو، ${t} پیو، دنیا جیتو!`]
    }
    let list = lang === "Roman Urdu" ? ru[tone] : lang === "Urdu" ? ur[tone] : en[tone]
    // 10 tak poora karo
    while (list.length < 10) list = [...list, ...list]
    const withPlat = list.slice(0, 10).map((c: string) => `${c} ${platform === "Instagram" ? "#viral #fyp #trending" : platform === "TikTok" ? "#fyp #foryou #viral" : platform === "YouTube" ? "#shorts #viral" : "#viral #trending"}`)
    setCaps(withPlat); setMsg("10 Captions Ready - Copy karo aur Post karo!")
  }
  const copy = (txt: string) => { navigator.clipboard.writeText(txt); setMsg("Copied!") }
  const inp = "w-full bg-white border border-gray-200 rounded-full px-4 py-3 text-sm text-black outline-none"
  return (
    <div className="min-h-screen bg-pink-50 pb-20">
      <div className="bg-gradient-to-r from-pink-500 to-orange-400 text-white px-4 py-5 text-center"><p className="text-[11px] font-black bg-white/20 inline-block px-3 py-1 rounded-full">100% FREE - 10 CAPTIONS + HASHTAGS</p><h1 className="text-2xl font-black mt-2">Caption Generator <span className="text-yellow-300">Pro</span></h1><p className="text-xs opacity-80">Viral captions for Instagram, TikTok, Facebook & YouTube in 1 click.</p></div>
      <div className="max-w-3xl mx-auto px-4 -mt-2"><div className="bg-white rounded-2xl shadow p-4 space-y-3"><input className={inp} value={topic} onChange={e => setTopic(e.target.value)} placeholder="Topic likho - chai, bike, rain, gym..." />
        <div><label className="text-xs font-black text-black">Platform</label><div className="flex gap-2 mt-1 flex-wrap">{["Instagram", "TikTok", "Facebook", "YouTube"].map(p => <button key={p} onClick={() => setPlatform(p)} className={`px-3 py-1.5 rounded-full text-xs font-bold ${platform === p ? "bg-black text-white" : "bg-gray-100 text-black"}`}>{p}</button>)}</div></div>
        <div><label className="text-xs font-black text-black">Tone</label><div className="flex gap-2 mt-1 flex-wrap">{["Funny", "Professional", "Emotional", "Motivational"].map(t => <button key={t} onClick={() => setTone(t)} className={`px-3 py-1.5 rounded-full text-xs font-bold ${tone === t ? "bg-black text-white" : "bg-gray-100 text-black"}`}>{t}</button>)}</div></div>
        <div><label className="text-xs font-black text-black">Language</label><div className="flex gap-2 mt-1 flex-wrap">{["English", "Roman Urdu", "Urdu"].map(l => <button key={l} onClick={() => setLang(l)} className={`px-3 py-1.5 rounded-full text-xs font-bold ${lang === l ? "bg-black text-white" : "bg-gray-100 text-black"}`}>{l}</button>)}</div></div>
        <button onClick={generate} className="w-full bg-gradient-to-r from-pink-500 to-orange-400 text-white py-3.5 rounded-full font-bold text-sm">Generate 10 Captions - FREE</button>
        {msg && <p className="text-center text-xs font-bold text-green-600">{msg}</p>}
        {caps.length === 0 && <p className="text-center text-xs text-gray-400">Topic likho aur Generate dabao - 10 Viral Captions mil jayenge.</p>}
      </div>
      {caps.length > 0 && <div className="space-y-3 mt-4"><button onClick={() => copy(caps.join("\n\n"))} className="w-full bg-black text-white py-3 rounded-full font-bold text-sm">Copy All 10 Captions</button>{caps.map((c, i) => <div key={i} className="bg-white rounded-2xl shadow p-4 flex justify-between gap-3"><div><p className="text-[11px] font-black text-pink-500">Caption {i + 1} - {platform} - {tone}</p><p className="text-sm text-black mt-1">{c}</p></div><button onClick={() => copy(c)} className="bg-gray-100 px-3 py-2 rounded-full text-xs font-bold text-black h-fit">Copy</button></div>)}</div>}
      </div>
    </div>
  )
}
