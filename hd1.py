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
const [ds,setDs]=useState('Royal Arch');
const [msg,setMsg]=useState('You are invited to celebrate our special day with love, joy and blessings.');
const [rsvp,setRsvp]=useState('+1 212 555 0100');
const [dress,setDress]=useState('Formal');
const [cp,setCp]=useState(false);
const T:any={Muslim:'Blessed Union',Hindu:'Congratulations',Christian:'God Bless This Union',Jewish:'Mazel Tov',Sikh:'Congratulations',Buddhist:'Peace And Happiness',Western:'Happily Ever After',Interfaith:'Two Families One Love',Engagement:'Engagement Celebration'};
const IMG=(id:string)=>'https://images.unsplash.com/photo-'+id+'?w=800&q=80&auto=format&fit=crop';
const D:any={
'Royal Arch':{img:IMG('1519741497674-611481863552'),tx:'#FFD700',sub:'#FFFFFF',deco:'ROYAL ARCH - GOLD FRAME'},
'Pink Floral':{img:IMG('1519225421980-715cb0215aed'),tx:'#FFFFFF',sub:'#FFFFFF',deco:'PINK FLOWERS - TOP HANGING'},
'Blue Floral':{img:IMG('1465495976277-4387d4b0b4c6'),tx:'#1A237E',sub:'#283593',deco:'BLUE FLORAL - PHOTO FRAME'},
'Emerald Garden':{img:IMG('1469371670807-013ccf25f16a'),tx:'#FFD700',sub:'#FFFFFF',deco:'EMERALD GARDEN - GREEN'},
'Golden Luxury':{img:IMG('1511795409834-ef04bbd61622'),tx:'#FFD700',sub:'#FFFFFF',deco:'GOLDEN LUXURY'},
'White Rose':{img:IMG('1522673607200-164d1b6ce486'),tx:'#880E4F',sub:'#4A154B',deco:'WHITE ROSE - CLEAN'},
'Red Velvet':{img:IMG('1537633551751-b42d09f9e1b7'),tx:'#FFD700',sub:'#FFFFFF',deco:'RED VELVET - MAROON'},
'Sunset Beach':{img:IMG('1511285560929-80b456fea0bc'),tx:'#FFFFFF',sub:'#FFF3E0',deco:'SUNSET BEACH'},
'Lavender Field':{img:IMG('1490750967868-88aa4486c946'),tx:'#4A148C',sub:'#6A1B9A',deco:'LAVENDER FIELD'},
'Vintage Gold':{img:IMG('1520854221256-17451cc331bf'),tx:'#FFD700',sub:'#FFF8E1',deco:'VINTAGE GOLD'},
PART2HERE
};
const cur=D[ds];
"""
open(p,'w').write(t+code)
print("HD 1 DONE - 10 DESIGNS ADDED")
