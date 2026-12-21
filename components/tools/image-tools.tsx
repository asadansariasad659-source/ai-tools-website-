





















































'use client'
import { useRef, useState } from 'react'
import { Sparkles, Upload, FlipHorizontal, FlipVertical } from 'lucide-react'
import { toast } from 'sonner'
import { ChoiceGroup, DownloadButton, ResultPanel, SelectField, SliderField, SubmitButton, downloadBlob } from '@/components/tools/shared'

function Card({ emoji, title, sub, children }: { emoji: string; title: string; sub: string; children: React.ReactNode }) {
  return (<div className="flex flex-col gap-6"><div className="flex items-center gap-3"><span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-2xl shadow-lg shadow-violet-200">{emoji}</span><div><h2 className="text-lg font-extrabold">{title}</h2><p className="text-sm text-muted-foreground">{sub}</p></div></div>{children}</div>)
}
function useImage() {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState('')
  const [out, setOut] = useState<{ url: string; blob: Blob; name: string; info: string } | null>(null)
  const pick = (f: File | null) => { if (!f) return; if (!f.type.startsWith('image/')) return toast.error('Please select an image file'); setFile(f); setOut(null); setPreview(URL.createObjectURL(f)) }
  return { file, preview, out, setOut, pick }
}
function Picker({ preview, fileName, onPick }: { preview: string; fileName?: string; onPick: (f: File | null) => void }) {
  const ref = useRef<HTMLInputElement>(null)
  return (<div><input ref={ref} type="file" accept="image/*" className="hidden" onChange={(e) => onPick(e.target.files?.[0] ?? null)} /><button type="button" onClick={() => ref.current?.click()} className="flex w-full flex-col items-center gap-2 rounded-3xl border-2 border-dashed border-violet-300 bg-violet-50/50 p-6 active:scale-[0.99]">{preview ? <><img src={preview} alt="preview" className="max-h-64 rounded-2xl shadow-md object-contain" />{fileName && <span className="text-xs text-muted-foreground">{fileName}</span>}<span className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold shadow">Change Image</span></> : <><span className="flex size-16 items-center justify-center rounded-full bg-white text-4xl shadow-md">🖼️</span><span className="font-bold">Choose Image</span><span className="text-sm text-muted-foreground">Tap to select from gallery - JPG, PNG, WEBP, GIF</span><span className="rounded-full bg-violet-600 px-5 py-2 text-sm font-bold text-white shadow-md">Browse Files</span></>}</button></div>)
}
function loadImg(src: string) { return new Promise<HTMLImageElement>((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src }) }
function formatKB(b: number) { if (b < 1024) return `${b} B`; if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`; return `${(b / (1024 * 1024)).toFixed(2)} MB` }

export function ImageCompressor() {
  const { file, preview, out, setOut, pick } = useImage()
  const [quality, setQuality] = useState(75); const [format, setFormat] = useState('image/jpeg'); const [maxWidth, setMaxWidth] = useState(0); const [targetSize, setTargetSize] = useState('none'); const [loading, setLoading] = useState(false); const [originalSize, setOriginalSize] = useState('')
  const handlePick = (f: File | null) => { if (f) setOriginalSize(formatKB(f.size)); pick(f) }
  const run = async () => { if (!preview) return toast.error('Please choose an image first'); setLoading(true); try { const img = await loadImg(preview); let w = img.naturalWidth, h = img.naturalHeight; if (maxWidth > 0 && w > maxWidth) { h = Math.round((h * maxWidth) / w); w = maxWidth } const c = document.createElement('canvas'); c.width = w; c.height = h; const ctx = c.getContext('2d')!; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h); ctx.drawImage(img, 0, 0, w, h); let q = quality / 100; let blob: Blob | null = null; if (targetSize !== 'none') { const targetKB = targetSize === '100kb' ? 100 : targetSize === '200kb' ? 200 : targetSize === '500kb' ? 500 : 1024; for (let tq = 0.92; tq >= 0.1; tq -= 0.08) { const b = await new Promise<Blob | null>((r) => c.toBlob(r, format, tq)); if (b && b.size / 1024 <= targetKB) { blob = b; q = tq; break } blob = b } } else { blob = await new Promise<Blob | null>((r) => c.toBlob(r, format, q)) } if (!blob) throw new Error('Failed'); const ext = format === 'image/png' ? 'png' : format === 'image/jpeg' ? 'jpg' : 'webp'; const saved = file ? Math.max(0, Math.round((1 - blob.size / file.size) * 100)) : 0; setOut({ url: URL.createObjectURL(blob), blob, name: `compressed.${ext}`, info: `Original: ${originalSize} - New: ${formatKB(blob.size)} - Saved: ${saved}% - ${w}x${h} - Quality ${Math.round(q * 100)}%` }); toast.success(`Done! Saved ${saved}% size`) } catch { toast.error('Compression failed') } finally { setLoading(false) } }
  return (<Card emoji="🗜️" title="Image Compressor" sub="Reduce size without losing quality - Free, private & offline"><Picker preview={preview} fileName={file?.name} onPick={handlePick} /><ChoiceGroup label="Output Format" value={format} onChange={setFormat} options={[{ value: 'image/jpeg', label: 'JPG - Smallest' }, { value: 'image/png', label: 'PNG - Best Quality' }, { value: 'image/webp', label: 'WEBP - Modern' }]} /><SliderField label={`Quality: ${quality}%`} value={quality} onChange={setQuality} min={10} max={95} /><SelectField id="target" label="Target Size (Optional)" value={targetSize} onChange={setTargetSize} options={[{ value: 'none', label: 'No Target - Use Quality Slider' }, { value: '100kb', label: 'Under 100 KB - For Forms / Jobs' }, { value: '200kb', label: 'Under 200 KB - For WhatsApp' }, { value: '500kb', label: 'Under 500 KB' }, { value: '1mb', label: 'Under 1 MB' }]} /><SelectField id="maxwidth" label="Max Width (Optional)" value={String(maxWidth)} onChange={(v) => setMaxWidth(Number(v))} options={[{ value: '0', label: 'Original Width' }, { value: '800', label: '800px - For Website' }, { value: '1200', label: '1200px - For Blog' }, { value: '1920', label: '1920px - Full HD' }]} /><SubmitButton loading={loading} onClick={run}><Sparkles /> Compress Image Now</SubmitButton>{out && <ResultPanel><img src={out.url} alt="compressed" className="mx-auto max-h-64 rounded-2xl object-contain shadow-md" /><p className="text-center text-sm font-semibold text-violet-700">{out.info}</p><DownloadButton onClick={() => downloadBlob(out.blob, out.name)} label="Download Compressed Image" /></ResultPanel>}</Card>)
}
export function ImageResizer() {
  const { file, preview, out, setOut, pick } = useImage()
  const [w, setW] = useState(1080); const [h, setH] = useState(1080); const [keepRatio, setKeepRatio] = useState(true); const [fit, setFit] = useState('stretch'); const [format, setFormat] = useState('image/png'); const [loading, setLoading] = useState(false)
  const presets = [{ label: 'Instagram Post', w: 1080, h: 1080, icon: '📸' }, { label: 'Instagram Story', w: 1080, h: 1920, icon: '📱' }, { label: 'Facebook Post', w: 1200, h: 630, icon: '📘' }, { label: 'Facebook Cover', w: 820, h: 312, icon: '🖼️' }, { label: 'YouTube Thumbnail', w: 1280, h: 720, icon: '▶️' }, { label: 'WhatsApp DP', w: 512, h: 512, icon: '🟢' }, { label: 'Passport Photo', w: 600, h: 600, icon: '🪪' }, { label: 'HD Wallpaper', w: 1920, h: 1080, icon: '🖥️' }, { label: 'A4 Print', w: 2480, h: 3508, icon: '🖨️' }, { label: 'Twitter / X Post', w: 1200, h: 675, icon: '🐦' }, { label: 'LinkedIn Banner', w: 1584, h: 396, icon: '💼' }, { label: 'TikTok Video', w: 1080, h: 1920, icon: '🎵' }]
  const run = async () => { if (!preview) return toast.error('Please choose an image first'); setLoading(true); try { const img = await loadImg(preview); const c = document.createElement('canvas'); c.width = w; c.height = h; const ctx = c.getContext('2d')!; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h); if (fit === 'stretch') ctx.drawImage(img, 0, 0, w, h); else { const scale = fit === 'cover' ? Math.max(w / img.naturalWidth, h / img.naturalHeight) : Math.min(w / img.naturalWidth, h / img.naturalHeight); const dw = img.naturalWidth * scale, dh = img.naturalHeight * scale; ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh) } const ext = format === 'image/png' ? 'png' : format === 'image/jpeg' ? 'jpg' : 'webp'; const blob = await new Promise<Blob | null>((r) => c.toBlob(r, format, 0.92)); if (!blob) throw new Error('Failed'); setOut({ url: URL.createObjectURL(blob), blob, name: `resized-${w}x${h}.${ext}`, info: `New Size: ${w} x ${h} px - Format: ${ext.toUpperCase()} - File Size: ${formatKB(blob.size)}` }); toast.success('Resized successfully!') } catch { toast.error('Resize failed') } finally { setLoading(false) } }
  return (<Card emoji="📐" title="Image Resizer" sub="Resize for Instagram, Facebook, YouTube, WhatsApp, Passport & more"><Picker preview={preview} fileName={file?.name} onPick={pick} /><div className="flex flex-col gap-2"><span className="text-sm font-semibold">Quick Presets - Tap Any One</span><div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{presets.map((p) => (<button key={p.label} type="button" onClick={() => { setW(p.w); setH(p.h) }} className={`rounded-2xl border-2 p-3 text-left text-sm font-semibold active:scale-95 ${w === p.w && h === p.h ? 'border-violet-600 bg-violet-50 shadow-md' : 'border-slate-200 bg-white'}`}><span className="block text-lg">{p.icon}</span>{p.label}<span className="block text-xs font-normal text-muted-foreground">{p.w} x {p.h}</span></button>))}</div></div><div className="grid gap-4 sm:grid-cols-2"><SliderField label={`Width: ${w}px`} value={w} onChange={(v) => { setW(v); if (keepRatio) setH(Math.round(v * 9 / 16)) }} min={50} max={4000} step={10} /><SliderField label={`Height: ${h}px`} value={h} onChange={setH} min={50} max={4000} step={10} /></div><ChoiceGroup label="Resize Mode" value={fit} onChange={setFit} options={[{ value: 'stretch', label: 'Stretch - Fill Full Size' }, { value: 'cover', label: 'Cover - Crop to Fill' }, { value: 'contain', label: 'Fit - Keep Full Image' }]} /><ChoiceGroup label="Output Format" value={format} onChange={setFormat} options={[{ value: 'image/png', label: 'PNG' }, { value: 'image/jpeg', label: 'JPG' }, { value: 'image/webp', label: 'WEBP' }]} /><label className="flex cursor-pointer items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={keepRatio} onChange={(e) => setKeepRatio(e.target.checked)} className="size-4 accent-violet-600" /> Keep aspect ratio (16:9)</label><SubmitButton loading={loading} onClick={run}><Sparkles /> Resize Image Now</SubmitButton>{out && <ResultPanel><img src={out.url} alt="resized" className="mx-auto max-h-64 rounded-2xl object-contain shadow-md" /><p className="text-center text-sm font-semibold text-violet-700">{out.info}</p><DownloadButton onClick={() => downloadBlob(out.blob, out.name)} label="Download Resized Image" /></ResultPanel>}</Card>)
}

export function ImageConverter() {
  const { file, preview, out, setOut, pick } = useImage()
  const [format, setFormat] = useState('image/png'); const [quality, setQuality] = useState(90); const [loading, setLoading] = useState(false)
  const run = async () => { if (!preview) return toast.error('Please choose an image first'); setLoading(true); try { const img = await loadImg(preview); const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight; const ctx = c.getContext('2d')!; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0); const ext = format === 'image/png' ? 'png' : format === 'image/jpeg' ? 'jpg' : 'webp'; const blob = await new Promise<Blob | null>((r) => c.toBlob(r, format, quality / 100)); if (!blob) throw new Error('Failed'); setOut({ url: URL.createObjectURL(blob), blob, name: `converted.${ext}`, info: `Converted to ${ext.toUpperCase()} - Size: ${formatKB(blob.size)} - ${img.naturalWidth}x${img.naturalHeight}px` }); toast.success('Converted!') } catch { toast.error('Conversion failed') } finally { setLoading(false) } }
  return (<Card emoji="🔄" title="Image Converter" sub="JPG, PNG, WEBP - Convert any image to any format"><Picker preview={preview} fileName={file?.name} onPick={pick} /><ChoiceGroup label="Convert To" value={format} onChange={setFormat} options={[{ value: 'image/png', label: 'PNG - High Quality' }, { value: 'image/jpeg', label: 'JPG - Small Size' }, { value: 'image/webp', label: 'WEBP - For Website' }]} /><SliderField label={`Quality: ${quality}%`} value={quality} onChange={setQuality} min={10} max={100} /><div className="rounded-2xl bg-blue-50 p-4 text-sm leading-relaxed text-blue-900"><strong>Which format to choose?</strong><br />• <strong>PNG</strong> = Best for logos, transparent images<br />• <strong>JPG</strong> = Best for photos, smallest size<br />• <strong>WEBP</strong> = Best for website, fast loading</div><SubmitButton loading={loading} onClick={run}><Sparkles /> Convert Now</SubmitButton>{out && <ResultPanel><img src={out.url} alt="converted" className="mx-auto max-h-64 rounded-2xl object-contain shadow-md" /><p className="text-center text-sm font-semibold text-violet-700">{out.info}</p><DownloadButton onClick={() => downloadBlob(out.blob, out.name)} label="Download Converted Image" /></ResultPanel>}</Card>)
}

export function BackgroundRemover() {
  const { preview, pick } = useImage()
  return (<Card emoji="✂️" title="Background Remover" sub="Remove photo background with AI - Free"><Picker preview={preview} onPick={pick} /><div className="rounded-2xl bg-amber-50 p-4 text-sm leading-relaxed text-amber-800">💡 <strong>How to use:</strong><br />1. Click below to open remove.bg (100% Free)<br />2. Upload your photo there<br />3. Download with transparent background<br />4. Come back here to compress or resize it</div><a href="/tools/background-remover" target="_self" rel="noreferrer" className="flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 font-bold text-white shadow-lg active:scale-[0.98]"><Upload /> Open remove.bg - Free Background Remover</a><p className="text-center text-xs text-muted-foreground">We will add built-in AI background remover soon. Stay tuned!</p></Card>)
}

export function ImageEditor() {
  const { preview, out, setOut, pick } = useImage()
  const [brightness, setBrightness] = useState(100); const [contrast, setContrast] = useState(100); const [saturate, setSaturate] = useState(100); const [grayscale, setGrayscale] = useState(0); const [rotate, setRotate] = useState(0); const [flipH, setFlipH] = useState(false); const [flipV, setFlipV] = useState(false); const [loading, setLoading] = useState(false)
  const run = async () => { if (!preview) return toast.error('Please choose an image first'); setLoading(true); try { const img = await loadImg(preview); const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight; const ctx = c.getContext('2d')!; ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturate}%) grayscale(${grayscale}%)`; ctx.translate(c.width / 2, c.height / 2); ctx.rotate((rotate * Math.PI) / 180); ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1); ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2); const blob = await new Promise<Blob | null>((r) => c.toBlob(r, 'image/png')); if (!blob) throw new Error('Failed'); setOut({ url: URL.createObjectURL(blob), blob, name: 'edited.png', info: `Edited - Brightness ${brightness}% - Contrast ${contrast}%` }); toast.success('Edited!') } catch { toast.error('Edit failed') } finally { setLoading(false) } }
  return (<Card emoji="🎨" title="Image Editor" sub="Brightness, Contrast, Filters, Rotate, Flip - All in one"><Picker preview={preview} onPick={pick} /><SliderField label={`Brightness: ${brightness}%`} value={brightness} onChange={setBrightness} min={0} max={200} /><SliderField label={`Contrast: ${contrast}%`} value={contrast} onChange={setContrast} min={0} max={200} /><SliderField label={`Saturation: ${saturate}%`} value={saturate} onChange={setSaturate} min={0} max={200} /><SliderField label={`Black & White: ${grayscale}%`} value={grayscale} onChange={setGrayscale} min={0} max={100} /><SliderField label={`Rotate: ${rotate}°`} value={rotate} onChange={setRotate} min={-180} max={180} /><div className="flex flex-wrap gap-2"><button type="button" onClick={() => setFlipH(!flipH)} className={`rounded-full border-2 px-4 py-2 text-sm font-semibold active:scale-95 ${flipH ? 'border-violet-600 bg-violet-600 text-white' : 'bg-white'}`}><FlipHorizontal className="inline size-4" /> Flip Horizontal</button><button type="button" onClick={() => setFlipV(!flipV)} className={`rounded-full border-2 px-4 py-2 text-sm font-semibold active:scale-95 ${flipV ? 'border-violet-600 bg-violet-600 text-white' : 'bg-white'}`}><FlipVertical className="inline size-4" /> Flip Vertical</button><button type="button" onClick={() => { setBrightness(100); setContrast(100); setSaturate(100); setGrayscale(0); setRotate(0); setFlipH(false); setFlipV(false) }} className="rounded-full border-2 px-4 py-2 text-sm font-semibold bg-white active:scale-95">Reset All</button></div><div className="flex flex-wrap gap-2"><button type="button" onClick={() => { setBrightness(110); setContrast(110); setSaturate(130); setGrayscale(0) }} className="rounded-full bg-amber-100 px-4 py-2 text-sm font-bold active:scale-95">☀️ Sunny Filter</button><button type="button" onClick={() => { setBrightness(100); setContrast(120); setSaturate(80); setGrayscale(0) }} className="rounded-full bg-slate-200 px-4 py-2 text-sm font-bold active:scale-95">🌙 Moody Filter</button><button type="button" onClick={() => { setGrayscale(100); setContrast(110) }} className="rounded-full bg-zinc-300 px-4 py-2 text-sm font-bold active:scale-95">⬛ Black & White</button><button type="button" onClick={() => { setBrightness(105); setContrast(105); setSaturate(150) }} className="rounded-full bg-pink-100 px-4 py-2 text-sm font-bold active:scale-95">🌸 Pink Filter</button></div><SubmitButton loading={loading} onClick={run}><Sparkles /> Apply & Download</SubmitButton>{out && <ResultPanel><img src={out.url} alt="edited" className="mx-auto max-h-64 rounded-2xl object-contain shadow-md" /><p className="text-center text-sm font-semibold text-violet-700">{out.info}</p><DownloadButton onClick={() => downloadBlob(out.blob, out.name)} label="Download Edited Image" /></ResultPanel>}</Card>)
}
