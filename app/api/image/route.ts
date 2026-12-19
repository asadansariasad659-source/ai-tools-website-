export const maxDuration = 60
export async function POST(req: Request) {
  try {
    const { prompt, style } = await req.json()
    if (!prompt || prompt.trim().length < 3) return Response.json({ error: 'Please describe your image' }, { status: 400 })
    const full = `${prompt}. Style: ${style || 'Realistic'}, highly detailed`
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(full)}?width=1024&height=1024&seed=${Math.floor(Math.random()*99999)}&model=flux&nologo=true`
    const res = await fetch(url)
    if (!res.ok) throw new Error('pollinations failed')
    const buf = Buffer.from(await res.arrayBuffer())
    return Response.json({ image: `data:image/png;base64,${buf.toString('base64')}` })
  } catch (e) {
    console.error(e)
    return Response.json({ error: 'Image generation failed. Please try a different prompt.' }, { status: 502 })
  }
}
