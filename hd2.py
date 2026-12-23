p="components/tools/canvas-makers.tsx"
t=open(p).read()
code="""
'Peach Peony':{img:'https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?w=800&q=80&auto=format&fit=crop',tx:'#880E4F',sub:'#4A154B',deco:'PEACH PEONY'},
'Royal Blue':{img:'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80&auto=format&fit=crop',tx:'#FFFFFF',sub:'#E3F2FD',deco:'ROYAL BLUE NIGHT'},
'Rustic Wood':{img:'https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=800&q=80&auto=format&fit=crop',tx:'#FFFFFF',sub:'#FFF8E1',deco:'RUSTIC WOOD'},
'Cherry Blossom':{img:'https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?w=800&q=80&auto=format&fit=crop',tx:'#880E4F',sub:'#6A1B4D',deco:'CHERRY BLOSSOM'},
'Golden Arch':{img:'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80&auto=format&fit=crop',tx:'#FFD700',sub:'#FFFFFF',deco:'GOLDEN ARCH'},
'Tropical':{img:'https://images.unsplash.com/photo-1505944357431-27579db47558?w=800&q=80&auto=format&fit=crop',tx:'#FFFFFF',sub:'#E8F5E9',deco:'TROPICAL LEAVES'},
'Classic White':{img:'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800&q=80&auto=format&fit=crop',tx:'#111111',sub:'#333333',deco:'CLASSIC WHITE'},
'Midnight Stars':{img:'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80&auto=format&fit=crop',tx:'#FFD700',sub:'#FFFFFF',deco:'MIDNIGHT STARS'},
'Rose Garden':{img:'https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=800&q=80&auto=format&fit=crop',tx:'#FFFFFF',sub:'#FFE4E1',deco:'ROSE GARDEN'},
'Boho Sunset':{img:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80&auto=format&fit=crop',tx:'#FFFFFF',sub:'#FFF3E0',deco:'BOHO SUNSET'},
'Crystal':{img:'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800&q=80&auto=format&fit=crop',tx:'#FFFFFF',sub:'#E0F7FA',deco:'CRYSTAL SHINE'},
'Luxe Black':{img:'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80&auto=format&fit=crop',tx:'#FFD700',sub:'#FFFFFF',deco:'LUXE BLACK GOLD'},
'Pastel Bloom':{img:'https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=800&q=80&auto=format&fit=crop',tx:'#6A1B4D',sub:'#4A154B',deco:'PASTEL BLOOM'},
'Forest':{img:'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80&auto=format&fit=crop',tx:'#FFFFFF',sub:'#E8F5E9',deco:'FOREST LOVE'},
'Desert Gold':{img:'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&q=80&auto=format&fit=crop',tx:'#FFD700',sub:'#FFF8E1',deco:'DESERT GOLD'},
'Pink Arch':{img:'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=800&q=80&auto=format&fit=crop',tx:'#880E4F',sub:'#FFFFFF',deco:'PINK ARCH'},
'Silver Shine':{img:'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80&auto=format&fit=crop',tx:'#FFFFFF',sub:'#E8E8E8',deco:'SILVER SHINE'},
'Candle Light':{img:'https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=800&q=80&auto=format&fit=crop',tx:'#FFD700',sub:'#FFF8E1',deco:'CANDLE LIGHT'},
'Jasmine':{img:'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=800&q=80&auto=format&fit=crop',tx:'#FFFFFF',sub:'#F3E5F5',deco:'JASMINE WHITE'},
'Grand Palace':{img:'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80&auto=format&fit=crop',tx:'#FFD700',sub:'#FFFFFF',deco:'GRAND PALACE'},
PART3HERE
"""
t=t.replace("PART2HERE", code)
open(p,'w').write(t)
print("HD 2 DONE - 30 DESIGNS READY")
