p="components/tools/canvas-makers.tsx"
t=open(p).read()
# 1. Add Cover Selector in 05 Download Tab
old="{tab==='05'&&<div><p className='font-black'>05 - Download</p>"
new="{tab==='05'&&<div><p className='font-black'>05 - Download</p><p className='text-sm mt-2 font-bold'>Select Cover - 10 Designs</p><div className='grid grid-cols-5 gap-2 mt-2'>{COVERS.map((cc,i)=><button key={i} onClick={()=>setCov(i)} className={cov===i?'h-10 rounded-lg border-4 border-black':'h-10 rounded-lg border'} style={{background:cc.bg}}><span className='text-[8px] font-bold' style={{color:cc.tx}}>{i+1}</span></button>)}</div><p className='text-xs mt-1 text-center'>Cover: {COVERS[cov].n} | Card: {ds}</p>"
t=t.replace(old,new)
# 2. Fix Card Download - Premium Version
import re
t=re.sub(r"function down\(\)\{.*?return <div", "function down(){const c=document.createElement('canvas');c.width=1080;c.height=1400;const x=c.getContext('2d');if(!x)return;const im=new Image();im.crossOrigin='anonymous';im.src=cur.top;im.onload=()=>{x.drawImage(im,0,0,1080,380);x.fillStyle='#FFF8E1';x.fillRect(0,380,1080,1020);x.strokeStyle='#D4AF37';x.lineWidth=6;x.strokeRect(25,405,1030,970);x.fillStyle=cur.acc;x.textAlign='center';x.font='22px Arial';x.fillText('TOGETHER WITH THEIR FAMILIES',540,480);x.font='bold 88px Georgia';x.fillText(g,540,620);x.font='italic 45px Georgia';x.fillStyle='#999';x.fillText('and',540,700);x.fillStyle=cur.acc;x.font='bold 88px Georgia';x.fillText(b,540,810);x.fillStyle='#D4AF37';x.font='30px Arial';x.fillText('◆  ◆  ◆',540,900);x.fillStyle='#333';x.font='30px Arial';x.fillText(d,540,970);x.fillText(v,540,1020);x.fillStyle=cur.acc;x.font='bold 28px Arial';x.fillText('PLEASE JOIN US  •  WITH LOVE',540,1120);x.drawImage(im,0,1280,1080,120);const a=document.createElement('a');a.download='wedding-card.png';a.href=c.toDataURL('image/png');a.click();};}return <div", t, flags=re.S, count=1)
open(p,'w').write(t)
print("PREMIUM CARD + COVER IN DOWNLOAD DONE")
