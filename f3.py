p="components/tools/canvas-makers.tsx"
t=open(p).read()
t=t.replace("const [cp,setCp]=useState(false);", "const [cp,setCp]=useState(false);const [lay,setLay]=useState('Classic');")
t=t.replace("<div><p className='font-bold text-sm'>Dress Code", "<div><p className='font-bold text-sm'>Card Design - 4 Layouts - Shape Badlega</p><div className='flex gap-2 flex-wrap'>{['Classic','Royal Frame','Arch','Modern Split'].map(k=><button key={k} onClick={()=>setLay(k)} className={lay===k?'px-3 py-2 rounded-full bg-black text-white text-xs font-bold':'px-3 py-2 rounded-full border text-xs font-bold'}>{k}</button>)}</div></div><div><p className='font-bold text-sm'>Dress Code")
# Royal Frame = double border + square, Arch = upar se gol, Modern = alag style
t=t.replace("className='w-full max-w-[430px] rounded-2xl p-6 text-center'", "className='w-full max-w-[430px] p-6 text-center' style={{background:cur.bg,color:cur.sub,borderRadius:lay==='Arch'?'150px 150px 20px 20px':lay==='Royal Frame'?'0px':'20px',border:lay==='Royal Frame'?'6px double '+cur.tx:'3px solid '+cur.tx}}")
# purana style wala div hatane ke liye duplicate style fix - pehla style hi rakhenge
open(p,'w').write(t)
print("HISSA 3 DONE - 4 DESIGNS")
