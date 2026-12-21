"""Original standalone vector scenes. Two card faces, two meaningful states per face."""
from html import escape

INK='#183f42'; PAPER='#fff9e6'; MINT='#91bfa9'; WARM='#f1bd72'; NAVY='#275578'; BLUE='#72b8d2'; RUST='#aa583c'

def path(d, fill='none', stroke='none', width=1):
    return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{width}" stroke-linejoin="round" stroke-linecap="round"/>'

def rect(x,y,w,h,c,rad=0):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rad}" fill="{c}"/>'

def dot(x,y,r,c):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>'

def txt(x,y,s,size=14,c=INK):
    return f'<text x="{x}" y="{y}" text-anchor="middle" style="fill:{c};font-size:{size}px">{escape(str(s))}</text>'

def surface():
    return path('M24 128l231-32 124 40-225 42z','#d0dace')+path('M24 128l130 40 225-32v7l-225 40L24 135z','#acc2b2')

def fractions(back,s):
    def strip(y,w,n):
        x=66;h=29
        a=rect(x,y+4,w,h,'#ccbfa4',3)+rect(x,y,w,h,'#f6e9c5')+rect(x,y,w/2,h,'#66a9c2')
        for i in range(1,n):
            xpos=x+i*w/n;a+=path(f'M{xpos} {y}v{h}',stroke='#4e7474',width=2.2)
        return a+path(f'M{x} {y}h{w}v{h}h-{w}z',stroke=INK,width=1.6)
    if not back:
        n=4 if s else 2
        return surface()+strip(72,264,n)+path('M66 119v9h264v-9',stroke='#7c7764',width=1.7)+txt(198,151,'原来的纸，没有接长或裁短')
    a=surface()+strip(45,156,2)+txt(264,65,'8 cm',16)
    if s:a+=strip(100,234,2)+txt(332,121,'12 cm',16)
    return a+path('M61 37v105',stroke='#aba183',width=1.5)

def middle(back,s):
    vals=([2,3,7 if s else 4,8,9] if back else [4,5,6,7,18 if s else 8])
    scale=8.8 if back else 5
    a=surface()+path('M44 135h304',stroke='#7e9185',width=1.6)
    for i,v in enumerate(vals):
        x=55+i*62; y=134-v*scale; h=134-y
        c=WARM if i==(2 if back else 4) else MINT
        a+=rect(x,y,32,h,c)+path(f'M{x+32} {y}l8 -5v{h}l-8 5z','#719183')+path(f'M{x} {y}l8-5h32l-8 5z','#c2d3bc')+txt(x+16,y-10,v,18)
        a+=txt(x+16,156,str(i+1),12,'#53665b')
    return a+txt(200,23,'借书量（本）' if back else '用时（分）',14)

def daylight(back,s):
    # Top-down equatorial cross-section. Sunlight remains left-to-right; solid disk occludes it.
    a=rect(15,12,370,168,'#234450',13)+dot(36,96,18,'#f4ca70')+txt(40,134,'太阳',13,'#ffe5ac')
    for yy in [63,94,125]:
        a+=path(f'M65 {yy}h63m-7-5 7 5-7 5',stroke='#f0c981',width=2.6)
    a+=dot(230,95,64,'#527d89')+path('M230 31a64 64 0 0 0 0 128z','#d4bf83')+path('M230 32v126',stroke='#bdd3b9',width=1.4)
    # Planet-locked terrain, seen from the pole, rotates with the labeled stations.
    a+=f'<g transform="rotate({180*s} 230 95)">'+path('M182 70l13-14 12 4 8 13-11 5-6 13-12-6zM245 112l12-12 16 8-8 12-9 7-7-4z','#659187')+'</g>'
    a+=dot(230,95,3,PAPER)+txt(229,174,'北极上方俯视 · 赤道位置示意',13,'#d6e4d6')
    for key,left in [('A',not s),('B',bool(s))][:2 if back else 1]:
        x=166 if left else 294
        a+=dot(x,95,7,PAPER)+dot(x,95,4,RUST if key=='A' else NAVY)+txt(x+(-14 if left else 14),85,key,18,PAPER)
    return a

def garment(back,s):
    def item(x,y,extra=False):
        color=(NAVY if extra else RUST) if back else ('#619283' if extra else '#82ad98')
        if back:
            return rect(x,y+18,77,48,color,8)+path(f'M{x+18} {y+20}q0-39 22-39t22 39',stroke=INK,width=3)
        return path(f'M{x+16} {y}l14-7 10 6 10-6 15 6 19 20-13 12-8-8v40h-48V{y+23}L{x+4} {y+36}l-10-10z',color,INK,1.6)+path(f'M{x+39} {y+2}v55',stroke='#eef1dc',width=2)+txt(x+39,y+38,'L' if extra else 'M',20,PAPER)
    a=surface()+item(63,58)+txt(104,151,'手里的物品')
    if s:a+=path('M212 55h116v70H212',stroke='#b09c7c',width=3)+item(225,58,True)+txt(266,151,'货架上的物品')
    return a

def diary(back,s):
    def page(x,day,time,c,small):
        return rect(x+4,46,110,91,'#9cae9c',6)+rect(x,41,110,91,PAPER,6)+rect(x,41,110,26,c,5)+txt(x+55,60,day,16,PAPER)+txt(x+55,102,time,24)+txt(x+55,124,small,12)
    a=surface()+page(41,'FRI' if back else 'TUE','09:00' if back else '10:00',NAVY,'已预约')
    if s and back:
        for y,t in [(48,'11:00'),(95,'14:00')]:
            a+=rect(192,y,154,40,'#ecdec0',5)+txt(233,y+25,'FRI',14)+txt(299,y+26,t,19)
    elif s:a+=page(224,'THU','10:00',RUST,'可选空档')
    return a

def person(x,y,c,size=1):
    return f'<g transform="translate({x} {y}) scale({size})">'+dot(0,-22,5,'#bf8360')+path('M0-16l-3 11-4 9m4-9 5 9M0-14l8 6',stroke=c,width=4)+'</g>'

def gear(back,s):
    a=path('M16 115l184-75 183 40-185 77z','#f7fbef','#b2c6be',2)+path('M16 115l182 42 185-77v12l-185 77-182-42z','#b6ccca')
    a+=path('M130 80l-76 31m12-1-12 1 8-9',stroke='#829b9d',width=2)+txt(73,141,'坡向示意',12)
    a+=path('M150 103q-11-6-1-14l41-16q16-3 19 4t-10 12l-37 14q-7 2-12 0z',RUST,INK,1.6)+dot(169,92,3,PAPER)+dot(189,84,3,PAPER)
    if back:
        a+=path('M208 36v41m0-38h97v29h-97z','#577b69',INK,1.4)+txt(258,59,'指定存放区',13,PAPER)
    if s:
        a+=path('M176 109l-46 21m10-13-10 13 16-3',stroke=RUST,width=2)+person(111,136,NAVY)
        if back:a+=path('M290 89v25m14-31v27m14-33v27',stroke=INK,width=3)
    return a

def lift(back,s):
    a=path('M23 133l160-55 182 45-156 52z','#eef4e8','#a2b9b3',2)+path('M58 37l255-14',stroke='#637e81',width=3)
    for x in (114,236):
        y=34 if x==114 else 27
        a+=path(f'M{x} {y}v21l-16 8v11h36v-10M{x-16} {y+40}v4m36-4v4',stroke=NAVY,width=3)
    # Platform is entered from foreground; staff remain to the side.
    a+=path('M69 146l102-41m-53 56 102-41',stroke='#c39d70',width=2)
    a+=person(104,140,RUST)+person(133,134,'#638b92')+person(156,128,NAVY)
    if back:a+=person(85,147,'#9179a1')
    if s:
        a+=rect(269,79,63,39,'#53746d',4)+txt(301,103,'值守点',13,PAPER)+person(263,129,'#a95337',1.1)+path('M208 129l37-6m-7-4 7 4-5 6',stroke=RUST,width=2)
    return a

PANELS={'same-whole':fractions,'middle-value':middle,'turning-earth':daylight,'swap-size':garment,'move-booking':diary,'secure-equipment':gear,'ask-lift-staff':lift}
