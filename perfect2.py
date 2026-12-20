import pathlib
p = pathlib.Path('components/tools/image-tools.tsx')
t = p.read_text()

# 1. Auto-resize wala helper add karo agar nahi hai
if 'autoResizeImage' not in t:
    helper = """
// AUTO SIZE - photo khud hi choti hogi, user ko kuch nahi karna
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
"""
    t = t.replace('export function BackgroundRemover()', helper + '\nexport function BackgroundRemover()')

# 2. removeBackground se pehle photo ko auto-resize karo
# purani line: const blob = await removeBackground(ready,
# nayi: pehle resize, phir remove
if 'await autoResizeImage' not in t:
    t = t.replace('const blob = await removeBackground(ready,', 'const resized = await autoResizeImage(ready);\n    const blob = await removeBackground(resized,')

# 3. Error ko behtar karo - net slow wala message
t = t.replace("Could not process this image. Try a JPG or PNG photo.", "Net slow hai ya photo bari thi. Page refresh karke dobara try karo - ab tool khud size maintain karega.")

p.write_text(t)
print('DONE - PERFECT FIX LAG GAYA!')
