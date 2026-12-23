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
const [ds,setDs]=useState('Boho Chic');
const [msg,setMsg]=useState('You are invited to celebrate our special day with love, joy and blessings.');
const [rsvp,setRsvp]=useState('+1 212 555 0100');
const [dress,setDress]=useState('Formal');
const [cp,setCp]=useState(false);
const T:any={Muslim:'Blessed Union',Hindu:'Congratulations',Christian:'God Bless This Union',Jewish:'Mazel Tov',Sikh:'Congratulations',Buddhist:'Peace And Happiness',Western:'Happily Ever After',Interfaith:'Two Families One Love',Engagement:'Engagement Celebration'};
const D:any={'Boho Chic':{bg:'linear-gradient(180deg,#F5E6D3,#E8C9A0,#C19A6B)',tx:'#5D4037',sub:'#4E342E'},'Pastel Dream':{bg:'linear-gradient(180deg,#FFE5EC,#FFC2D1,#E0BBE4)',tx:'#6A1B4D',sub:'#4A154B'},'Neon Glow':{bg:'linear-gradient(180deg,#0F0C29,#302B63,#FF00FF)',tx:'#00FFCC',sub:'#FFFFFF'},'Glass Luxury':{bg:'linear-gradient(180deg,#1A1A2E,#16213E,#0F3460)',tx:'#E94560',sub:'#FFFFFF'},'Botanical':{bg:'linear-gradient(180deg,#E8F5E9,#A5D6A7,#2E7D32)',tx:'#1B5E20',sub:'#2E7D32'},'Rustic':{bg:'linear-gradient(180deg,#FFF8E1,#FFE0B2,#8D6E63)',tx:'#4E342E',sub:'#5D4037'},'Glamour':{bg:'linear-gradient(180deg,#000000,#FFD700,#FFFFFF)',tx:'#FFD700',sub:'#FFFFFF'},'Destination':{bg:'linear-gradient(180deg,#00B4DB,#0083B0,#E0F7FA)',tx:'#01579B',sub:'#0277BD'},'Minimal Luxe':{bg:'linear-gradient(180deg,#FFFFFF,#F5F5F5,#E0E0E0)',tx:'#111111',sub:'#333333'},'Vintage Floral':{bg:'linear-gradient(180deg,#FCE4EC,#F8BBD0,#AD1457)',tx:'#880E4F',sub:'#6A1B4D'},'Royal Palace':{bg:'linear-gradient(180deg,#4A0000,#8B0000,#FFD700)',tx:'#FFD700',sub:'#FFF8E1'},'Sunset Bliss':{bg:'linear-gradient(180deg,#FF9966,#FF5E62,#FFD700)',tx:'#FFFFFF',sub:'#FFF3E0'}};
const cur=D[ds];
const LD:any={'Boho Chic':'Boho Vibes - Free Spirit','Pastel Dream':'Soft And Sweet','Neon Glow':'Party Night Glow','Glass Luxury':'Modern Glass Style','Botanical':'Nature And Love','Rustic':'Warm And Cozy','Glamour':'Shine Bright','Destination':'Travel And Love','Minimal Luxe':'Clean And Premium','Vintage Floral':'Classic Flowers','Royal Palace':'Royal Celebration','Sunset Bliss':'Golden Hour Love'};
PART2HERE
"""
open(p,'w').write(t+code)
print("FRESH 1 DONE - OLD DELETED")
