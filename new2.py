import re
p="components/tools/canvas-makers.tsx"
t=open(p).read()
m=re.search(r"export function \w*[Ww]edding\w*", t)
if m:
  s=m.start()
  n=t.find("export function", s+10)
  t=t[:s]+(t[n:] if n!=-1 else "")
  print("OLD DELETED")
code="""
export function WeddingCardMaker(){
const [g,setG]=useState('Alex Smith');
const [b,setB]=useState('Emma Johnson');
const [d,setD]=useState('25 December 2026');
const [tm,setTm]=useState('7:00 PM');
const [v,setV]=useState('Grand Palace, New York');
const [th,setTh]=useState('Muslim');
const [clr,setClr]=useState('Gold');
const [style,setStyle]=useState('Royal');
const [msg,setMsg]=useState('You are invited to celebrate our special day with love, joy and blessings.');
const [host,setHost]=useState('With love, Family of Alex and Emma');
const [rsvp,setRsvp]=useState('+1 212 555 0100');
const [dress,setDress]=useState('Formal');
const [cp,setCp]=useState(false);
const T:any={Muslim:{bg:'bg-amber-50',bd:'border-yellow-500',tx:'text-yellow-800',gr:'Blessed Union'},Hindu:{bg:'bg-orange-50',bd:'border-orange-500',tx:'text-orange-800',gr:'Congratulations'},Christian:{bg:'bg-blue-50',bd:'border-blue-500',tx:'text-blue-800',gr:'God Bless This Union'},Jewish:{bg:'bg-sky-50',bd:'border-sky-600',tx:'text-sky-800',gr:'Mazel Tov'},Sikh:{bg:'bg-amber-50',bd:'border-amber-600',tx:'text-amber-800',gr:'Congratulations'},Buddhist:{bg:'bg-yellow-50',bd:'border-yellow-600',tx:'text-yellow-800',gr:'Peace And Happiness'},Western:{bg:'bg-stone-50',bd:'border-stone-400',tx:'text-stone-800',gr:'Happily Ever After'},Interfaith:{bg:'bg-violet-50',bd:'border-violet-500',tx:'text-violet-800',gr:'Two Families One Love'},Engagement:{bg:'bg-pink-50',bd:'border-pink-500',tx:'text-pink-800',gr:'Engagement Celebration'}};
const C:any={Gold:'border-yellow-500',Rose:'border-rose-500',Royal:'border-blue-700',Emerald:'border-emerald-600',Purple:'border-purple-600',Red:'border-red-500',Black:'border-black',Silver:'border-gray-400'};
const S=['Royal','Classic','Modern','Floral','Elegant','Luxury'];
const cur=T[th];
function copy(){navigator.clipboard?.writeText(cur.gr+' - '+th+' Wedding - '+g+' and '+b+' - '+d+' '+tm+' - '+v+' - RSVP '+rsvp);setCp(true);setTimeout(()=>setCp(false),1500);}
function down(){const c=document.createElement('canvas');c.width=1080;c.height=1400;const x=c.getContext('2d');if(!x)return;x.fillStyle='#fffbeb';x.fillRect(0,0,1080,1400);x.strokeStyle='#eab308';x.lineWidth=10;x.strokeRect(30,30,1020,1340);x.fillStyle='#111';x.textAlign='center';x.font='bold 48px Arial';x.fillText(th.toUpperCase()+' WEDDING',540,170);x.font='bold 85px Georgia';x.fillText(g,540,370);x.font='italic 55px Georgia';x.fillText('and',540,460);x.font='bold 85px Georgia';x.fillText(b,540,560);x.font='26px Arial';x.fillText(d+' | '+tm,540,680);x.fillText(v,540,730);x.fillText('Dress Code: '+dress,540,780);x.fillText(cur.gr,540,900);x.fillText('RSVP: '+rsvp,540,1050);x.fillText('Please Join Us',540,1150);const a=document.createElement('a');a.download='wedding-card.png';a.href=c.toDataURL('image/png');a.click();}
const btn=(on:boolean)=>on?'px-3 py-2 rounded-full bg-black text-white text-xs font-bold':'px-3 py-2 rounded-full border text-xs font-bold';
return <div className='min-h-screen bg-gradient-to-br from-blue-600 to-violet-600 p-3 -m-4'><div className='max-w-6xl mx-auto'><h1 className='text-white text-3xl sm:text-5xl font-black text-center'>Wedding Card Maker <span className='text-yellow-300'>Pro</span></h1><p className='text-white text-center text-sm'>100% English - 9 Religions - 8 Colors - 6 Designs - Free</p><div className='grid lg:grid-cols-2 gap-4 mt-4'><div className='bg-white rounded-3xl p-4 space-y-3'><input value={g} onChange={e=>setG(e.target.value)} placeholder='Groom Name' className='w-full border p-3 rounded-xl font-bold'/><input value={b} onChange={e=>setB(e.target.value)} placeholder='Bride Name' className='w-full border p-3 rounded-xl font-bold'/><div className='grid grid-cols-2 gap-2'><input value={d} onChange={e=>setD(e.target.value)} className='border p-3 rounded-xl font-bold'/><input value={tm} onChange={e=>setTm(e.target.value)} className='border p-3 rounded-xl font-bold'/></div><input value={v} onChange={e=>setV(e.target.value)} placeholder='Venue' className='w-full border p-3 rounded-xl font-bold'/><input value={host} onChange={e=>setHost(e.target.value)} placeholder='Host Family' className='w-full border p-3 rounded-xl'/><input value={rsvp} onChange={e=>setRsvp(e.target.value)} placeholder='RSVP Number' className='w-full border p-3 rounded-xl'/><div><p className='font-bold text-sm mb-1'>Religion - 9 Options</p><div className='flex gap-2 flex-wrap'>{Object.keys(T).map(k=><button key={k} onClick={()=>setTh(k)} className={btn(th===k)}>{k}</button>)}</div></div><div><p className='font-bold text-sm mb-1'>Border Color - 8 Options</p><div className='flex gap-2 flex-wrap'>{Object.keys(C).map(k=><button key={k} onClick={()=>setClr(k)} className={btn(clr===k)}>{k}</button>)}</div></div><div><p className='font-bold text-sm mb-1'>Design Style - 6 Options</p><div className='flex gap-2 flex-wrap'>{S.map(k=><button key={k} onClick={()=>setStyle(k)} className={btn(style===k)}>{k}</button>)}</div></div><div><p className='font-bold text-sm mb-1'>Dress Code</p><div className='flex gap-2 flex-wrap'>{['Formal','Traditional','Western','Casual'].map(k=><button key={k} onClick={()=>setDress(k)} className={btn(dress===k)}>{k}</button>)}</div></div><textarea value={msg} onChange={e=>setMsg(e.target.value)} rows={2} className='w-full border p-3 rounded-xl'/><div className='flex gap-2'><button onClick={down} className='flex-1 bg-gradient-to-r from-blue-600 to-violet-600 text-white py-3 rounded-xl font-black'>Download PNG</button><button onClick={copy} className='flex-1 bg-black text-white py-3 rounded-xl font-bold text-sm'>{cp?'Copied!':'Copy Text'}</button></div></div><div className='bg-white rounded-3xl p-4 flex items-start justify-center'><div className={'w-full max-w-[430px] '+cur.bg+' border-4 '+C[clr]+' rounded-2xl p-6 text-center'}><p className={'text-xs font-black '+cur.tx}>{th.toUpperCase()} WEDDING - {style.toUpperCase()}</p><p className={'text-3xl font-black mt-3 '+cur.tx}>{g}</p><p className='text-xl'>and</p><p className={'text-3xl font-black '+cur.tx}>{b}</p><div className='my-3 h-px bg-gray-300'></div><p className='font-bold text-sm'>{d} - {tm}</p><p className='text-sm'>{v}</p><p className='text-sm mt-2'>Dress Code: {dress}</p><p className='text-sm mt-3'>{msg}</p><p className={'font-black mt-3 '+cur.tx}>{cur.gr}</p><p className='text-xs mt-2'>{host}</p><p className='text-xs mt-1'>RSVP: {rsvp}</p><p className='text-[11px] font-bold mt-2'>PLEASE JOIN US</p></div></div></div></div></div>}
"""
open(p,'w').write(t+code)
print("FULL PRO DONE - DESIGN CHANGES NOW")
