import pathlib
p = pathlib.Path("components/tools/image-tools.tsx")
t = p.read_text()
lines = t.splitlines()
for i, line in enumerate(lines):
    if "const makeReady" in line:
        lines[i] = """const downscaleImage = (file: File, maxSize = 1024): Promise<Blob> => { return new Promise((resolve, reject) => { const img = new Image(); const url = URL.createObjectURL(file); img.onload = () => { URL.revokeObjectURL(url); let { width, height } = img; if (width <= maxSize && height <= maxSize) { resolve(file); return } const scale = Math.min(maxSize / width, maxSize / height); width = Math.round(width * scale); height = Math.round(height * scale); const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height; const ctx = canvas.getContext('2d'); if (!ctx) return reject(new Error('Canvas fail')); ctx.drawImage(img, 0, 0, width, height); canvas.toBlob((b) => { if (b) resolve(b); else reject(new Error('Compress fail')) }, 'image/png', 0.9) }; img.onerror = () => reject(new Error('Load fail')); img.src = url }) }"""
        break
t = "\n".join(lines)
t = t.replace("await makeReady(file)", "await downscaleImage(file, 1024)")
p.write_text(t)
print("FIX HO GAYA BHAI!")
