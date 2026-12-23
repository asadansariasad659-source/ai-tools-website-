p="components/tools/canvas-makers.tsx"
t=open(p).read()
# Remove non-ASCII characters - keep only English
out=""
for ch in t:
  if ord(ch) < 128:
    out+=ch
  else:
    out+=" "
t=out
# Remove leftover Urdu style comments if any
lines=[]
for line in t.split("\n"):
  if "PART" in line:
    continue
  lines.append(line)
t="\n".join(lines)
open(p,'w').write(t)
print("CLEAN DONE - 100 PERCENT ENGLISH")
