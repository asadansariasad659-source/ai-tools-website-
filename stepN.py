p="components/tools/canvas-makers.tsx"
t=open(p).read()
# If tabs missing, add it back before return
if "const tabs=" not in t:
    tabs="const tabs=[{n:'01',t:'Template',c:'bg-slate-900'},{n:'02',t:'Names',c:'bg-rose-500'},{n:'03',t:'Details',c:'bg-violet-500'},{n:'04',t:'Style',c:'bg-emerald-500'},{n:'05',t:'Download',c:'bg-amber-500'},{n:'06',t:'Cover',c:'bg-pink-600'}];"
    t=t.replace("function downBoth()", tabs+"function downBoth()",1)
    print("TABS RESTORED")
else:
    print("TABS ALREADY THERE")
open(p,'w').write(t)
print("FIX DONE")
