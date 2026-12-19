export const maxDuration = 60
export async function POST(req: Request) {
  try {
    const body: any = await req.json().catch(() => null)
    const text = (body?.text || '').trim()
    if (!text || text.length > 2000) return Response.json({ error: 'Please enter up to 2000 characters of text.' }, { status: 400 })
    const chunk = text.slice(0, 190)
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(chunk)}&tl=en&client=tw-ob`
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } })
    if (!res.ok) throw new Error('tts failed')
    const buf = Buffer.from(await res.arrayBuffer())
    return new Response(buf, { headers: { 'Content-Type': 'audio/mpeg', 'Cache-Control': 'no-store' } })
  } catch (e) {
    console.error(e)
    return Response.json({ error: 'Voice generation failed. Please try again.' }, { status: 502 })
  }
}
