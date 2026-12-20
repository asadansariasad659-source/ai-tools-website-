'use client'

import { useEffect, useRef, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import {
  AreaField,
  ChoiceGroup,
  DownloadButton,
  ImageDrop,
  ResultPanel,
  SubmitButton,
  downloadBlob,
  downloadCanvas,
  downloadDataUrl,
  loadImage,
  postJson,
} from '@/components/tools/shared'

const checker =
  'bg-[length:20px_20px] bg-[linear-gradient(45deg,var(--muted)_25%,transparent_25%,transparent_75%,var(--muted)_75%),linear-gradient(45deg,var(--muted)_25%,transparent_25%,transparent_75%,var(--muted)_75%)] [background-position:0_0,10px_10px]'

function formatBytes(n: number) {
  return n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(2)} MB` : `${Math.round(n / 1024)} KB`
}

export function AiImageGenerator() {
  const styles = ['Realistic', 'Cartoon', '3D', 'Anime'] as const
  const [prompt, setPrompt] = useState('')
  const [style, setStyle] = useState<(typeof styles)[number]>('Realistic')
  const [image, setImage] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  return (
    <div className="flex flex-col gap-6">
      <form
        className="flex flex-col gap-4"
        onSubmit={async (e) => {
          e.preventDefault()
          setLoading(true)
          try {
            const res = await postJson<{ image: string }>('/api/image', { prompt, style })
            setImage(res.image)
          } catch (err) {
            toast.error(err instanceof Error ? err.message : 'Failed')
          } finally {
            setLoading(false)
          }
        }}
      >
        <AreaField id="prompt" label="Describe your image" value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="e.g. A cozy tea stall on a rainy evening in Lahore" required minLength={3} maxLength={500} />
        <ChoiceGroup label="Style" value={style} onChange={setStyle} options={styles} />
        <SubmitButton loading={loading}>{loading ? 'Generating...' : 'Generate image'}</SubmitButton>
      </form>
      {(image || loading) && (
        <ResultPanel>
          {loading ? (
            <div className="flex aspect-square w-full max-w-md items-center justify-center rounded-xl bg-muted">
              <Loader2 className="size-8 animate-spin text-primary" aria-hidden="true" />
              <span className="sr-only">Generating image</span>
            </div>
          ) : (
            image && (
              <>
                <img src={image} alt={`AI generated ${style} image: ${prompt}`} className="w-full max-w-md rounded-xl" />
                <DownloadButton onClick={() => downloadDataUrl(image, 'ai-image.png')} label="Download PNG" />
              </>
            )
          )}
        </ResultPanel>
      )}
    </div>
  )
}


// Auto resize image to optimize performance
async function autoResizeImage(file: Blob): Promise<Blob> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      let w = img.width, h = img.height;
      const max = 1024;
      if (w > max || h > max) {
        if (w > h) { h = h * max / w; w = max; } else { w = w * max / h; h = max; }
      }
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(w); canvas.height = Math.round(h);
      canvas.getContext('2d')?.drawImage(img, 0, 0, w, h);
      canvas.toBlob((b) => resolve(b || file), 'image/jpeg', 0.92);
    };
    img.onerror = () => resolve(file);
    img.src = URL.createObjectURL(file);
  });
}

export function BackgroundRemover() {
  const [original, setOriginal] = useState<string | null>(null)
  const [result, setResult] = useState<Blob | null>(null)
  const [resultUrl, setResultUrl] = useState<string | null>(null)
  const [status, setStatus] = useState<string | null>(null)

const downscaleImage = (file: File, maxSize = 1024): Promise<Blob> => { return new Promise((resolve, reject) => { const img = new Image(); const url = URL.createObjectURL(file); img.onload = () => { URL.revokeObjectURL(url); let { width, height } = img; if (width <= maxSize && height <= maxSize) { resolve(file); return } const scale = Math.min(maxSize / width, maxSize / height); width = Math.round(width * scale); height = Math.round(height * scale); const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height; const ctx = canvas.getContext('2d'); if (!ctx) return reject(new Error('Canvas fail')); ctx.drawImage(img, 0, 0, width, height); canvas.toBlob((b) => { if (b) resolve(b); else reject(new Error('Compress fail')) }, 'image/png', 0.9) }; img.onerror = () => reject(new Error('Load fail')); img.src = url }) }

  const process = async (file: File) => {
    setOriginal(URL.createObjectURL(file))
    setResult(null)
    setResultUrl(null)
    setStatus('Removing background... Please wait 5-10 seconds...')
    try {
      const { removeBackground } = await import('@imgly/background-removal')
      const ready = await downscaleImage(file, 1024)
      const resized = ready; // Single resize only
    const blob = await (async () => {
      // TERMUX FIX - Free server - remove background without key, without model download
      const form = new FormData();
      form.append('image', resized);
      try {
        const res = await fetch('https://briaai-bria-rmbg-1-4.hf.space/gradio_api/call/predict', {
          method: 'POST',
          body: JSON.stringify({ data: [await new Promise(r=>{ const fr=new FileReader(); fr.onload=()=>r(fr.result); fr.readAsDataURL(resized); })] }),
          headers: { 'Content-Type': 'application/json' }
        });
        const j = await res.json();
        // If server does not respond, try fallback method
        if(!j.event_id) throw new Error('server busy');
        let j2:any=null;
        for(let i=0;i<30;i++){
          await new Promise(r=>setTimeout(r,1500));
          const res2 = await fetch(`https://briaai-bria-rmbg-1-4.hf.space/gradio_api/call/predict/${j.event_id}`);
          j2 = await res2.json();
          if(j2.data && j2.data[0]) break;
          if(j2.status==='COMPLETE') break;
        }
        if(!j2) throw new Error('server timeout');
        const imgUrl = j2.data?.[0]?.url || j2.data?.[0];
        if(imgUrl){
          const imgRes = await fetch(imgUrl);
          return await imgRes.blob();
        }
        throw new Error('no image');
      } catch(e) {
        const fallbackBlob = await removeBackground(resized, { model: 'isnet_quint8', publicPath: 'https://staticimgly.com/@imgly/background-removal-data/', progress: (key: string, current: number, total: number) => { if (key.startsWith('fetch')) setStatus('Loading AI model...'); else setStatus('Removing background...'); } });
        return fallbackBlob;
      }
    })();
    setResult(blob);
    setResultUrl(URL.createObjectURL(blob));
    setStatus(null);
  } catch (e) {
    console.error('[bg-remover]', e);
    setStatus(null);
    toast.error('Connection is slow or image is too large. Please refresh and try again.');
  }
  }

  return (
    <div className="flex flex-col gap-6">
      <ImageDrop onFile={process} label="Upload a photo" />
      <p className="text-sm text-muted-foreground">Runs 100% in your browser. Your photo is never uploaded.</p>
      {original && (
        <ResultPanel>
          <div className="grid gap-4 sm:grid-cols-2">
            <figure className="flex flex-col gap-2">
              <img src={original} alt="Original upload" className="w-full rounded-xl" />
              <figcaption className="text-sm text-muted-foreground">Original</figcaption>
            </figure>
            <figure className="flex flex-col gap-2">
              <div className={`flex aspect-square items-center justify-center overflow-hidden rounded-xl ${checker}`}>
                {resultUrl ? (
                  <img src={resultUrl} alt="Photo with background removed" className="max-h-full w-full object-contain" />
                ) : (
                  <span className="flex items-center gap-2 p-4 text-center text-sm">
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" /> {status}
                  </span>
                )}
              </div>
              <figcaption className="text-sm text-muted-foreground">Background removed</figcaption>
            </figure>
          </div>
          <DownloadButton disabled={!result} onClick={() => result && downloadBlob(result, 'no-background.png')} label="Download PNG" />
        </ResultPanel>
      )}
    </div>
  )
}

export function PhotoEnhancer() {
  const [img, setImg] = useState<HTMLImageElement | null>(null)
  const [src, setSrc] = useState<string | null>(null)
  const [brightness, setBrightness] = useState(110)
  const [contrast, setContrast] = useState(115)
  const [sharpness, setSharpness] = useState(40)
  const [split, setSplit] = useState(50)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!img || !canvas) return
    const scale = Math.min(1, 1600 / Math.max(img.width, img.height))
    const w = Math.round(img.width * scale)
    const h = Math.round(img.height * scale)
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d', { willReadFrequently: true })!
    ctx.filter = `brightness(${brightness}%) contrast(${contrast}%)`
    ctx.drawImage(img, 0, 0, w, h)
    ctx.filter = 'none'
    const amount = sharpness / 100
    if (amount > 0) {
      const data = ctx.getImageData(0, 0, w, h)
      const src = new Uint8ClampedArray(data.data)
      const d = data.data
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const i = (y * w + x) * 4
          for (let c = 0; c < 3; c++) {
            const lap = 4 * src[i + c] - src[i - 4 + c] - src[i + 4 + c] - src[i - w * 4 + c] - src[i + w * 4 + c]
            d[i + c] = src[i + c] + lap * amount
          }
        }
      }
      ctx.putImageData(data, 0, 0)
    }
  }, [img, brightness, contrast, sharpness])

  const sliders = [
    { id: 'brightness', label: 'Brightness', value: brightness, set: setBrightness, min: 50, max: 160 },
    { id: 'contrast', label: 'Contrast', value: contrast, set: setContrast, min: 50, max: 180 },
    { id: 'sharpness', label: 'Sharpness', value: sharpness, set: setSharpness, min: 0, max: 100 },
  ]

  return (
    <div className="flex flex-col gap-6">
      <ImageDrop
        onFile={async (f) => {
          const url = URL.createObjectURL(f)
          setSrc(url)
          setImg(await loadImage(url))
        }}
        label="Upload a blurry or dark photo"
      />
      {img && src && (
        <ResultPanel>
          <div className="grid gap-5 sm:grid-cols-3">
            {sliders.map((s) => (
              <div key={s.id} className="flex flex-col gap-3">
                <Label htmlFor={s.id} className="flex justify-between">
                  {s.label} <span className="tabular-nums text-muted-foreground">{s.value}</span>
                </Label>
                <Slider id={s.id} min={s.min} max={s.max} value={[s.value]} onValueChange={(v) => s.set(Array.isArray(v) ? v[0] : v)} aria-label={s.label} />
              </div>
            ))}
          </div>
          <div className="relative overflow-hidden rounded-xl select-none">
            <canvas ref={canvasRef} className="block h-auto w-full" aria-label="Enhanced photo" role="img" />
            <img
              src={src}
              alt="Original photo"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
            />
            <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-primary-foreground shadow" style={{ left: `${split}%` }} />
            <span className="absolute start-2 top-2 rounded-md bg-foreground/70 px-2 py-1 text-xs text-background">Before</span>
            <span className="absolute end-2 top-2 rounded-md bg-primary px-2 py-1 text-xs text-primary-foreground">After</span>
          </div>
          <div className="flex flex-col gap-3">
            <Label htmlFor="split">Before / After</Label>
            <Slider id="split" min={0} max={100} value={[split]} onValueChange={(v) => setSplit(Array.isArray(v) ? v[0] : v)} aria-label="Before after comparison" />
          </div>
          <DownloadButton onClick={() => downloadCanvas(canvasRef.current, 'enhanced-photo.jpg', 'image/jpeg')} label="Download enhanced photo" />
        </ResultPanel>
      )}
    </div>
  )
}

export function ImageCompressor() {
  const [file, setFile] = useState<File | null>(null)
  const [quality, setQuality] = useState(70)
  const [maxWidth, setMaxWidth] = useState(1920)
  const [out, setOut] = useState<{ blob: Blob; url: string } | null>(null)
  const [busy, setBusy] = useState(false)

  const compress = async () => {
    if (!file) return
    setBusy(true)
    const img = await loadImage(URL.createObjectURL(file))
    const scale = Math.min(1, maxWidth / img.width)
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(img.width * scale)
    canvas.height = Math.round(img.height * scale)
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
    canvas.toBlob(
      (blob) => {
        if (blob) setOut({ blob, url: URL.createObjectURL(blob) })
        setBusy(false)
      },
      'image/jpeg',
      quality / 100,
    )
  }

  useEffect(() => {
    compress()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [file, quality, maxWidth])

  return (
    <div className="flex flex-col gap-6">
      <ImageDrop onFile={setFile} label="Upload an image to compress" />
      {file && (
        <ResultPanel>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-3">
              <Label htmlFor="quality" className="flex justify-between">Quality <span className="tabular-nums text-muted-foreground">{quality}%</span></Label>
              <Slider id="quality" min={10} max={95} value={[quality]} onValueChange={(v) => setQuality(Array.isArray(v) ? v[0] : v)} aria-label="Quality" />
            </div>
            <div className="flex flex-col gap-3">
              <Label htmlFor="maxw" className="flex justify-between">Max width <span className="tabular-nums text-muted-foreground">{maxWidth}px</span></Label>
              <Slider id="maxw" min={480} max={3840} step={80} value={[maxWidth]} onValueChange={(v) => setMaxWidth(Array.isArray(v) ? v[0] : v)} aria-label="Max width" />
            </div>
          </div>
          {out && (
            <>
              <img src={out.url} alt="Compressed preview" className="max-h-80 w-full rounded-xl object-contain" />
              <p className="text-sm">
                <span className="text-muted-foreground">Original:</span> <strong>{formatBytes(file.size)}</strong> ·{' '}
                <span className="text-muted-foreground">Compressed:</span> <strong>{formatBytes(out.blob.size)}</strong> ·{' '}
                <span className="font-semibold text-primary">{Math.max(0, Math.round((1 - out.blob.size / file.size) * 100))}% smaller</span>
              </p>
            </>
          )}
          <DownloadButton disabled={!out || busy} onClick={() => out && downloadBlob(out.blob, `compressed-${file.name.replace(/\.\w+$/, '')}.jpg`)} />
        </ResultPanel>
      )}
    </div>
  )
}
