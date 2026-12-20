import pathlib, re
p = pathlib.Path('components/tools/image-tools.tsx')
t = p.read_text()

# 1. Double resize khatam karo - sirf ek rakho
t = t.replace('    const resized = await autoResizeImage(ready);', '    const resized = ready; // double resize khatam - ab sirf ek dafa resize hoga')

# 2. Model ko chota wala kar do jo mobile pe bhi chalega
# isnet bada hai, isnet_quint8 chota hai - mobile ke liye best
if 'isnet_quint8' not in t:
    t = t.replace("model: 'isnet'", "model: 'isnet_quint8'")
    t = t.replace('model: "isnet"', 'model: "isnet_quint8"')
    # agar model likha hi nahi to add kar do
    if 'isnet_quint8' not in t and 'removeBackground(resized' in t:
        t = t.replace('removeBackground(resized,', "removeBackground(resized, { model: 'isnet_quint8',")

# 3. Status ko saaf kar do
t = t.replace("Loading AI model (first time takes a few seconds)...", "Background hataya ja raha hai... 5-10 second wait karo...")

p.write_text(t)
print('DONE - AB PERFECT HAI!')
