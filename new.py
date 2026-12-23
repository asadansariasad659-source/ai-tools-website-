p="components/tools/canvas-makers.tsx"
t=open(p).read()
code="""
export function WeddingCardMaker(){
const [g,setG]=useState('Alex Smith');
const [b,setB]=useState('Emma Johnson');
const [d,setD]=useState('25 December 2026');
const [v,setV]=useState('Grand Palace, New York');
const [th,setTh]=useState('Muslim');
const [msg,setMsg]=useState('You are invited to celebrate our special day.');
const [cp,setCp]=useState(false);
const list=['Muslim','Hindu','Christian','Jewish','Sikh','Buddhist','Western','Interfaith','Engagement'];
function copy(){navigator.clipboard?.writeText(th+' Wedding - '+g+' and '+b+' - '+d+' - '+v);setCp(true);setTimeout(()=>setCp(false),1500);}
return <div className='min-h-screen bg-blue-600 p-4 -m-4'><div className='max-w-4xl mx-auto'><h1 className='text-white text-3xl font-black text-center'>Wedding Card Maker Pro</h1><p className='text-white text-center text-sm'>100% English - All Religions - Free</p><div className='bg-white rounded-3xl p-4 mt-4 space-y-3'><input value={g} onChange={e=>setG(e.target.value)} className='w-full border p-3 rounded-xl font-bold'/><input value={b} onChange={e=>setB(e.target.value)} className='w-full border p-3 rounded-xl font-bold'/><input value={d} onChange={e=>setD(e.target.value)} className='w-full border p-3 rounded-xl font-bold'/><input value={v} onChange={e=>setV(e.target.value)} className='w-full border p-3 rounded-xl font-bold'/><div className='flex gap-2 flex-wrap'>{list.map(k=><button key={k} onClick={()=>setTh(k)} className={th===k?'px-3 py-2 rounded-full bg-black text-white text-xs font-bold':'px-3 py-2 rounded-full border text-xs font-bold'}>{k}</button>)}</div><textarea value={msg} onChange={e=>setMsg(e.target.value)} className='w-full border p-3 rounded-xl'/><button onClick={copy} className='w-full bg-black text-white py-3 rounded-xl font-bold'>{cp?'Copied!':'Copy Card Text'}</button><div className='border-4 border-yellow-500 rounded-2xl p-6 text-center bg-amber-50'><p className='font-black text-xs'>{th} WEDDING</p><p className='text-3xl font-black mt-3'>{g}</p><p>and</p><p className='text-3xl font-black'>{b}</p><p className='mt-3 font-bold'>{d}</p><p>{v}</p><p className='mt-3 text-sm'>{msg}</p><p className='font-black mt-3'>PLEASE JOIN US</p></div></div></div></div>}
"""
open(p,'w').write(t+code)
print("NEW PRO DONE - SHORT VERSION")
