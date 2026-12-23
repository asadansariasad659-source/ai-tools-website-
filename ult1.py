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
const [ds,setDs]=useState('Royal Palace');
const [clr,setClr]=useState('Gold');
const [ft,setFt]=useState('Elegant');
const [lay,setLay]=useState('Classic');
const [msg,setMsg]=useState('You are invited to celebrate our special day with love, joy and blessings.');
const [host,setHost]=useState('With love, Family of Alex and Emma');
const [rsvp,setRsvp]=useState('+1 212 555 0100');
const [dress,setDress]=useState('Formal');
const [cp,setCp]=useState(false);
const T:any={Muslim:'Blessed Union',Hindu:'Congratulations',Christian:'God Bless This Union',Jewish:'Mazel Tov',Sikh:'Congratulations',Buddhist:'Peace And Happiness',Western:'Happily Ever After',Interfaith:'Two Families One Love',Engagement:'Engagement Celebration'};
const D:any={'Royal Palace':{bg:'linear-gradient(180deg,#4A0000,#8B0000,#FFD700)',tx:'#FFD700',sub:'#FFF8E1',deco:'ROYAL CELEBRATION'},'Boho Chic':{bg:'linear-gradient(180deg,#F5E6D3,#E8C9A0,#C19A6B)',tx:'#5D4037',sub:'#4E342E',deco:'BOHO VIBES'},'Pastel Dream':{bg:'linear-gradient(180deg,#FFE5EC,#FFC2D1,#E0BBE4)',tx:'#6A1B4D',sub:'#4A154B',deco:'SOFT AND SWEET'},'Neon Glow':{bg:'linear-gradient(180deg,#0F0C29,#302B63,#FF00FF)',tx:'#00FFCC',sub:'#FFFFFF',deco:'PARTY NIGHT'},'Glass Luxury':{bg:'linear-gradient(180deg,#1A1A2E,#16213E,#0F3460)',tx:'#E94560',sub:'#FFFFFF',deco:'MODERN LUXURY'},'Botanical':{bg:'linear-gradient(180deg,#E8F5E9,#A5D6A7,#2E7D32)',tx:'#1B5E20',sub:'#2E7D32',deco:'NATURE AND LOVE'},'Glamour':{bg:'linear-gradient(180deg,#000000,#FFD700,#FFFFFF)',tx:'#FFD700',sub:'#FFFFFF',deco:'SHINE BRIGHT'},'Minimal Luxe':{bg:'linear-gradient(180deg,#FFFFFF,#F5F5F5,#E0E0E0)',tx:'#111111',sub:'#333333',deco:'CLEAN AND PREMIUM'},'Sunset Bliss':{bg:'linear-gradient(180deg,#FF9966,#FF5E62,#FFD700)',tx:'#FFFFFF',sub:'#FFF3E0',deco:'GOLDEN HOUR'},'Ocean Dream':{bg:'linear-gradient(180deg,#000080,#0066CC,#00CCFF)',tx:'#FFFFFF',sub:'#E0F7FF',deco:'OCEAN LOVE'}};
const C:any={Gold:'#FFD700',Rose:'#FF1493',Royal:'#0000FF',Emerald:'#00A651',Purple:'#8A2BE2',Red:'#FF0000',Black:'#000000',Silver:'#C0C0C0',Teal:'#008080',Pink:'#FF69B4'};
const cur=D[ds];
PART2HERE
"""
open(p,'w').write(t+code)
print("ULTIMATE 1 DONE")
