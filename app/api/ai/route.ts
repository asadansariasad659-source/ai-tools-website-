export const maxDuration = 10
function titleCase(s: string){ return s.split(' ').map(w=>w.charAt(0).toUpperCase()+w.slice(1).toLowerCase()).join(' ') }
function titles(topic: string) {
  let T = topic.trim().replace(/^(how to make|how to do|how to create|how to)\s+/i,'').trim() || topic.trim()
  const t = titleCase(T)
  return [`How to Make ${t} - Easy Step by Step Guide`,`I Tried ${t} for 30 Days - Shocking Results!`,`7 Secrets About ${t} Nobody Tells You`,`${t} in Just 10 Minutes - Beginner Guide`,`Why Everyone Is Talking About ${t} in 2026`,`Stop Making These 5 Mistakes in ${t}`,`The Ultimate ${t} Guide for Beginners`,`I Wish I Knew This About ${t} Earlier!`,`${t} - 10 Pro Tips That Actually Work`,`How I Mastered ${t} - Full Tutorial`]
}
function business(b: string) {
  const clean = b.trim()
  const base = titleCase(clean).replace(/[^a-zA-Z0-9 ]/g,'').split(' ').filter(Boolean).join('')
  const core = clean.split(' ')[0] ? titleCase(clean) : 'My Business'
  const suf = ['Hub','Studio','Lab','Works','Zone','Point','Nest','Craft','Wave','Mint','Glow','Prime','Spark','Bloom','Forge','Hive','Peak','Loop','Roots','Co']
  return suf.map((s,i)=> i<5 ? `${core} ${s}` : `${base}${s}`)
}
function captions(product: string) {
  const p = product.trim() || 'this moment'
  return [`${p} vibes only ✨ - must try!`,`POV: You finally tried ${p} and loved it ❤️`,`Small moments, big memories - ${p} diaries 📸`,`If ${p} is wrong, I don't want to be right 😍`,`New day, new energy, same love for ${p} 🔥`]
}
function babyNames(religion: string, gender: string) {
  const muslimBoys = ['Ayan','Arham','Zayan','Rayyan','Daniyal','Hamza','Ali','Umar','Bilal','Hassan','Ibrahim','Yusuf','Adam','Aariz','Kabir','Rayan','Saad','Zaid','Usman','Ahmed']
  const muslimGirls = ['Ayesha','Fatima','Maryam','Zainab','Hiba','Noor','Amina','Sara','Hira','Mahnoor','Anaya','Inaya','Zara','Alina','Aira','Dua','Eman','Hoor','Laiba','Manahil']
  const hinduBoys = ['Aarav','Vihaan','Arjun','Krishna','Rohan','Aditya','Kabir','Dev','Ishaan','Nikhil','Rahul','Vikram','Karan','Manav','Rishi','Sahil','Varun','Yash','Ankit','Ravi']
  const hinduGirls = ['Aanya','Diya','Meera','Priya','Ananya','Sana','Ishita','Riya','Pooja','Neha','Kavya','Anika','Divya','Shreya','Aishwarya','Lakshmi','Naina','Tara','Veda','Zoya']
  const isHindu = (religion||'').toLowerCase().includes('hindu')
  const isGirl = (gender||'').toLowerCase().includes('girl')
  if (isHindu) return isGirl ? hinduGirls : hinduBoys
  return isGirl ? muslimGirls : muslimBoys
}
export async function POST(req: Request) {
  try {
    const input: any = await req.json().catch(() => null)
    if (!input?.kind) return Response.json({ error: 'Please fill in all fields correctly.' }, { status: 400 })
    const kind = input.kind
    if (kind === 'youtube-titles') return Response.json({ items: titles(input.topic || 'My Topic') })
    if (kind === 'business-names') return Response.json({ items: business(input.business || input.topic || 'My Business') })
    if (kind === 'captions') return Response.json({ items: captions(input.product || input.topic || '') })
    if (kind === 'baby-names') return Response.json({ items: babyNames(input.religion || '', input.gender || '') })
    if (kind === 'story') {
      const topic = input.topic || 'A Special Day'
      const text = `${topic}\n\nOnce upon a time, there was a beautiful story about ${topic}. It started on a normal day, but everything changed when one small moment turned into a big lesson.\n\nThe journey was not easy. There were challenges, doubts, and moments when giving up felt easier. But with patience, hard work, and belief, things slowly started to get better.\n\nIn the end, ${topic} taught everyone a valuable lesson - never give up, keep learning, and always believe in yourself. And that is how this ${String(input.type||'story').toLowerCase()} ends, with hope and a new beginning.`
      return Response.json({ text })
    }
    if (kind === 'application') {
      const text = `To,\nThe Principal\n\nSubject: ${input.type || 'Application'} - ${input.reason || ''}\n\nRespected Sir/Madam,\n\nMy name is ${input.name || 'Your Name'}. I am writing this application to respectfully request your kind consideration regarding: ${input.reason || input.type || 'my request'}.\n\nI would be very grateful if you could kindly approve my request. I assure you that I will complete all pending work and follow all rules.\n\nThank you for your time and understanding.\n\nYours sincerely,\n${input.name || 'Your Name'}`
      return Response.json({ text })
    }
    if (kind === 'whatsapp') {
      const text = `Hey! 😊 This is ${input.business || 'us'} - we have a special offer for you: ${input.offer || 'something special'}! Don't miss this chance. Reply YES to know more. Thank you! ❤️`
      return Response.json({ text })
    }
    return Response.json({ text: `Help for ${kind}` })
  } catch (e) {
    return Response.json({ error: 'AI failed. Please try again.' }, { status: 502 })
  }
}
