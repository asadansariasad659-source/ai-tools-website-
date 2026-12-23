p="components/tools/canvas-makers.tsx"
t=open(p).read()
new=open("new_maker.txt").read()
s=t.find("export function WeddingCardMaker()")
e=t.find("export function WeddingCardCover()")
if s==-1:
    print("NOT FOUND")
else:
    if e==-1:
        t=t[:s]+new
    else:
        t=t[:s]+new+"\n"+t[e:]
    open(p,'w').write(t)
    print("REPLACED - NEW MAKER INSTALLED")
