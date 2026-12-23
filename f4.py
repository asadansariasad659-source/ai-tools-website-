p="components/tools/canvas-makers.tsx"
t=open(p).read()
t=t.replace("'Midnight Silver':{bg:'linear-gradient(180deg,#111111,#333333,#C0C0C0)',tx:'#FFFFFF',sub:'#E8E8E8'}}", "'Midnight Silver':{bg:'linear-gradient(180deg,#111111,#333333,#C0C0C0)',tx:'#FFFFFF',sub:'#E8E8E8'},'Crimson Red':{bg:'linear-gradient(180deg,#8B0000,#DC143C,#FF6B6B)',tx:'#FFFFFF',sub:'#FFE4E1'},'Teal Luxury':{bg:'linear-gradient(180deg,#004D40,#00897B,#80CBC4)',tx:'#FFFFFF',sub:'#E0F2F1'},'Peach Glow':{bg:'linear-gradient(180deg,#FF7E5F,#FEB47B,#FFF0E0)',tx:'#8B0000',sub:'#5D4037'},'Chocolate Gold':{bg:'linear-gradient(180deg,#3E2723,#6D4C41,#D4AF37)',tx:'#FFD700',sub:'#FFF8E1'}}")
t=t.replace("['Classic','Royal Frame','Arch','Modern Split']", "['Classic','Royal Frame','Arch','Modern Split','Floral','Minimal','Luxury Gold','Vintage','Garden Party','Diamond']")
t=t.replace("const [lay,setLay]=useState('Classic');", "const [lay,setLay]=useState('Classic');const [ft,setFt]=useState('Elegant');")
t=t.replace("<div><p className='font-bold text-sm'>Dress Code", "<div><p className='font-bold text-sm'>Font Style - 4 Fonts</p><div className='flex gap-2 flex-wrap'>{['Elegant','Royal','Modern','Handwritten'].map(k=><button key={k} onClick={()=>setFt(k)} className={ft===k?'px-3 py-2 rounded-full bg-black text-white text-xs font-bold':'px-3 py-2 rounded-full border text-xs font-bold'}>{k}</button>)}</div></div><div><p className='font-bold text-sm'>Dress Code")
t=t.replace("Card Design - 4 Layouts", "Card Design - 10 Layouts - PRO")
t=t.replace("HD Design - 8 Full Colors", "HD Design - 12 Full Colors - PRO")
# Font apply in preview - Elegant=Georgia, Royal=Times, Modern=Arial, Handwritten=cursive
t=t.replace("style={{background:cur.bg,color:cur.sub,borderRadius:", "style={{background:cur.bg,color:cur.sub,fontFamily:ft==='Royal'?'Times New Roman,serif':ft==='Modern'?'Arial':ft==='Handwritten'?'cursive':'Georgia,serif',borderRadius:")
open(p,'w').write(t)
print("HISSA 4 DONE - 10 DESIGNS 12 COLORS 4 FONTS")
