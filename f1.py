import re
p="components/tools/canvas-makers.tsx"
t=open(p).read()
m=re.search(r"export function \w*[Ww]edding\w*", t)
if m:
  s=m.start()
  n=t.find("export function", s+10)
  t=t[:s]+(t[n:] if n!=-1 else "")
code=open("f1.txt").read() if False else ""
code="""
export function WeddingCardMaker(){
const [g,setG]=useState('Alex Smith');
const [b,setB]=useState('Emma Johnson');
const [d,setD]=useState('25 December 2026');
const [tm,setTm]=useState('7:00 PM');
const [v,setV]=useState('Grand Palace, New York');
const [th,setTh]=useState('Muslim');
const [ds,setDs]=useState('Royal Black Gold');
const [msg,setMsg]=useState('You are invited to celebrate our special day.');
const [rsvp,setRsvp]=useState('+1 212 555 0100');
const [dress,setDress]=useState('Formal');
const [cp,setCp]=useState(false);
const T:any={Muslim:'Blessed Union',Hindu:'Congratulations',Christian:'God Bless This Union',Jewish:'Mazel Tov',Sikh:'Congratulations',Buddhist:'Peace And Happiness',Western:'Happily Ever After',Interfaith:'Two Families One Love',Engagement:'Engagement Celebration'};
const D:any={'Royal Black Gold':{bg:'linear-gradient(180deg,#000000,#1a1a2e,#b8860b)',tx:'#FFD700',sub:'#FFFFFF'},'Rose Garden':{bg:'linear-gradient(180deg,#FF1493,#FF69B4,#FFE4E1)',tx:'#FFFFFF',sub:'#FFFFFF'},'Ocean Blue':{bg:'linear-gradient(180deg,#000080,#0066CC,#00CCFF)',tx:'#FFFFFF',sub:'#E0F7FF'},'Emerald Garden':{bg:'linear-gradient(180deg,#006400,#00A651,#90EE90)',tx:'#FFFFFF',sub:'#F0FFF0'},'Sunset Orange':{bg:'linear-gradient(180deg,#FF4500,#FF8C00,#FFD700)',tx:'#FFFFFF',sub:'#FFF8DC'},'Lavender Dream':{bg:'linear-gradient(180deg,#4B0082,#8A2BE2,#DDA0DD)',tx:'#FFFFFF',sub:'#F3E5FF'},'Classic White Gold':{bg:'linear-gradient(180deg,#FFFFFF,#FFF8DC,#FFD700)',tx:'#8B4513',sub:'#333333'},'Midnight Silver':{bg:'linear-gradient(180deg,#111111,#333333,#C0C0C0)',tx:'#FFFFFF',sub:'#E8E8E8'}};
const cur=D[ds];
PART2HERE
"""
open(p,'w').write(t+code)
print("HISSA 1 DONE")
