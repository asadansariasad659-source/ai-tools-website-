import re
p="components/tools/canvas-makers.tsx"
t=open(p, encoding="utf-8", errors="ignore").read()
m=re.search(r"export function \w*[Ww]edding\w*", t)
print("OLD FOUND:", bool(m))
if m:
    s=m.start()
    n=t.find("export function", s+10)
    t=t[:s]+(t[n:] if n!=-1 else "")
    print("OLD DELETED")
open(p,'w',encoding="utf-8").write(t)
print("OLD CLEANED - AB NAYA DALO")
