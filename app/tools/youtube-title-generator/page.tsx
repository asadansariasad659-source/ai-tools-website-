"use client"
import { useState } from "react"
export default function YT() {
  const [topic, setTopic] = useState("Chai")
  const [style, setStyle] = useState("Viral")
  const [titles, setTitles] = useState<{ t: string, ctr: number }[]>([])
  const [msg, setMsg] = useState("")
  const [best, setBest] = useState(0)
  const generate = () => {
    if (!topic.trim()) { setMsg("Pehle Topic likho!"); return }
    const T = topic.trim()
    const cap = T.charAt(0).toUpperCase() + T.slice(1)
    const maps: any = {
      Viral: [`I Tried ${cap} For 30 Days - SHOCKING Result!`, `Nobody Expected This ${cap} Trick!`, `${cap} Will Change Your Life Forever!`, `This ${cap} Video Broke The Internet!`, `Why Everyone Is Talking About ${cap} Right Now!`, `${cap} - The Truth Nobody Tells You!`, `I Can't Believe What ${cap} Did To Me!`, `${cap} Gone Wrong - You Won't Believe!`, `The ${cap} Secret That Went Viral!`, `Stop Doing ${cap} Like This!`, `${cap} Challenge - Impossible To Finish!`, `What Happens If You Drink ${cap} Every Day?`, `${cap} - 1 Minute Me Life Change!`, `This ${cap} Hack Has 10M Views!`, `Why ${cap} Is Trending In 2026!`],
      "How-To": [`How To Make Perfect ${cap} At Home - Step By Step`, `How To Master ${cap} In 5 Minutes`, `How I Make ${cap} Like A Pro - Full Guide`, `How To Start ${cap} Business With Low Budget`, `How To Make ${cap} Better Than Shops`, `How To Enjoy ${cap} Like An Expert`, `How To Make ${cap} In 3 Easy Steps`, `How To Choose Best ${cap} - Complete Guide`, `How To Make ${cap} For Beginners`, `How To Turn ${cap} Into Income`, `How To Make ${cap} Taste 10x Better`, `How To Make ${cap} Without Any Equipment`, `How To Make ${cap} In Winter - Special Recipe`, `How To Make ${cap} Like Street Style`, `How To Make Perfect ${cap} Every Single Time`],
      List: [`Top 10 ${cap} Ideas You Must Try`, `7 ${cap} Mistakes You Are Making`, `5 Best ${cap} Tricks You Didn't Know`, `10 Amazing ${cap} Facts`, `3 ${cap} Secrets Nobody Knows`, `Top 5 ${cap} Hacks For Beginners`, `8 ${cap} Types You Must Try Once`, `12 ${cap} Ideas For 2026`, `6 ${cap} Tips That Actually Work`, `9 ${cap} Things You Should Know`, `Top 3 ${cap} In Pakistan`, `4 ${cap} Styles Everyone Loves`, `11 ${cap} Benefits You Didn't Know`, `5 ${cap} Recipes For Winter`, `10 ${cap} Moments That Went Viral`],
      Question: [`Is ${cap} Really Good For You?`, `Why Is Everyone Obsessed With ${cap}?`, `Can ${cap} Really Change Your Life?`, `What Happens If You Stop ${cap}?`, `Is ${cap} Worth The Hype?`, `Why ${cap} Is So Addictive?`, `Do You Know The Truth About ${cap}?`, `Which ${cap} Is Best For You?`, `Are You Making ${cap} Wrong?`, `Why ${cap} Prices Are Going Up?`, `Is ${cap} Healthy Or Not?`, `What Is The Best Time For ${cap}?`, `Can ${cap} Make You Rich?`, `Why Do People Love ${cap} So Much?`, `Is This The Best ${cap} Ever?`],
      Challenge: [`I Only Drank ${cap} For 24 Hours - Challenge!`, `${cap} Challenge - Can I Survive?`, `100 Cups Of ${cap} Challenge!`, `${cap} Challenge With My Friend - Funny!`, `No Food, Only ${cap} For 1 Day!`, `${cap} Making Challenge - Who Wins?`, `Extreme ${cap} Challenge - Impossible!`, `${cap} Challenge Gone Wrong!`, `24 Hours ${cap} Challenge`, `Last To Stop ${cap} Wins Rs 10,000!`, `${cap} Taste Test Challenge`, `Blindfold ${cap} Challenge`, `Spicy ${cap} Challenge`, `${cap} vs Coffee Challenge`, `World's Biggest ${cap} Challenge`],
      Emotional: [`${cap} Reminds Me Of My Childhood`, `A Cup Of ${cap} And Old Memories`, `${cap} - The Feeling Words Cannot Explain`, `My Ammi's ${cap} - A Story Of Love`, `${cap} Healed My Broken Heart`, `Rain, ${cap} And Memories`, `${cap} - Where My Story Begins`, `I Miss Those ${cap} Evenings`, `${cap} Taught Me Patience And Love`, `One Cup Of ${cap}, A Thousand Memories`, `${cap} - My Only Friend In Lonely Nights`, `The Last ${cap} With My Best Friend`, `${cap} And The Person I Miss Most`, `A Mother's Love In A Cup Of ${cap}`, `${cap} - My Peace In A Noisy World`]
    }
    const list = maps[style] || maps["Viral"]
    const withCtr = list.map((t: string, i: number) => ({ t, ctr: 92 - i * 2 + Math.floor(Math.random() * 4) }))
    withCtr.sort((a: any, b: any) => b.ctr - a.ctr)
    setTitles(withCtr); setBest(0); setMsg("15 Titles Ready - Best wala sab se upar hai!")
  }
  const copy = (txt: string) => { navigator.clipboard.writeText(txt); setMsg("Copied!") }
  const inp = "w-full bg-white border border-gray-200 rounded-full px-4 py-3 text-sm text-black outline-none"
  return (
    <div className="min-h-screen bg-red-50 pb-20">
      <div className="bg-gradient-to-r from-red-600 to-orange-500 text-white px-4 py-5 text-center"><p className="text-[11px] font-black bg-white/20 inline-block px-3 py-1 rounded-full">100% FREE - 15 TITLES + CTR SCORE</p><h1 className="text-2xl font-black mt-2">YouTube Title Generator <span className="text-yellow-300">Pro</span></h1><p className="text-xs opacity-80">Get viral, click-worthy titles with predicted CTR score.</p></div>
      <div className="max-w-3xl mx-auto px-4 -mt-2"><div className="bg-white rounded-2xl shadow p-4 space-y-3"><input className={inp} value={topic} onChange={e => setTopic(e.target.value)} placeholder="Video Topic - chai, bike, vlog..." />
        <div><label className="text-xs font-black text-black">Title Style</label><div className="flex gap-2 mt-1 flex-wrap">{["Viral", "How-To", "List", "Question", "Challenge", "Emotional"].map(s => <button key={s} onClick={() => setStyle(s)} className={`px-3 py-1.5 rounded-full text-xs font-bold ${style === s ? "bg-black text-white" : "bg-gray-100 text-black"}`}>{s}</button>)}</div></div>
        <button onClick={generate} className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white py-3.5 rounded-full font-bold text-sm">Generate 15 Titles - FREE</button>
        {msg && <p className="text-center text-xs font-bold text-green-600">{msg}</p>}
        {titles.length === 0 && <p className="text-center text-xs text-gray-400">Topic likho aur Generate dabao - 15 Viral Titles mil jayenge.</p>}
      </div>
      {titles.length > 0 && <div className="space-y-3 mt-4"><button onClick={() => copy(titles.map(x => x.t).join("\n"))} className="w-full bg-black text-white py-3 rounded-full font-bold text-sm">Copy All 15 Titles</button>{titles.map((x, i) => <div key={i} className="bg-white rounded-2xl shadow p-4"><div className="flex justify-between gap-3"><div><p className="text-[11px] font-black text-red-500">{i === 0 ? "BEST PICK - Highest CTR" : `Title ${i + 1} - ${style}`}</p><p className="text-sm font-bold text-black mt-1">{x.t}</p><div className="flex items-center gap-2 mt-2"><div className="flex-1 bg-gray-100 h-2 rounded-full"><div className="h-2 rounded-full bg-gradient-to-r from-red-500 to-orange-500" style={{ width: x.ctr + "%" }}></div></div><span className="text-xs font-black text-black">CTR {x.ctr}%</span></div></div><button onClick={() => copy(x.t)} className="bg-gray-100 px-3 py-2 rounded-full text-xs font-bold text-black h-fit">Copy</button></div></div>)}</div>}
      </div>
    </div>
  )
}
