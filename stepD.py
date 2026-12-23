p="components/tools/canvas-makers.tsx"
t=open(p).read()
t=t.replace("font-serif", "")
t=t.replace("style={{color:cur.acc}}", "style={{color:cur.acc,fontFamily:ft==='Modern'?'Arial':ft==='Handwritten'?'cursive':'Georgia,serif'}}")
open(p,'w').write(t)
print("STYLE FIX DONE")
