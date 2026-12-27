"""Original qualitative illustrations for the case panels, never data traces."""
from PIL import ImageFont
import math
from patient_opening_art import draw_opening

FONT="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

def review_art(d,kind,i,p,lang):
    m=int(kind.split("m")[-1])
    teal="#17616c"; warm="#da9b40"; ink="#315764"; light="#d4e7e8"
    badge={"ru":"УСЛОВНАЯ ИЛЛЮСТРАЦИЯ","en":"CONCEPT ILLUSTRATION","kk":"ШАРТТЫ ИЛЛЮСТРАЦИЯ"}[lang]
    font=ImageFont.truetype(FONT,9)
    def line(seq,c=teal,w=3):d.line(seq,fill=c,width=w,joint="curve")
    def el(box,fill=None,outline=None,w=1):d.ellipse(box,fill=fill,outline=outline,width=w)
    def pill(box,c=light,r=5):d.rounded_rectangle(box,r,fill=c,outline=ink,width=1)
    def path(points,c=teal,w=3,dot=True):
        line(points,c,w)
        if dot:
            x,y=points[-1];el((x-4,y-4,x+4,y+4),c)
    if kind.startswith(("r28-m","r29-m","r30-m")):
        # Original vignettes of the objects/setup; observations appear only in the reviewed captions.
        if kind=="r28-m19":
            # Two original views of the same hands. No traces, ratings, or expected choices.
            d.rounded_rectangle((22,68,538,168),radius=10,fill="#e2efec")
            for x0,cross in ((142,False),(392,True)):
                d.rounded_rectangle((x0-104,79,x0+104,157),radius=9,fill="#f3f7f5",outline="#9fbcc0")
                for j,c in ((-1,teal),(1,warm)):
                    x=x0+j*28; tx=x0-j*37 if cross else x
                    line([(x,148),(x0+j*18,124),(tx,108)],c,13)
                    el((tx-8,95,tx+8,114),c)
                    for dx in (-5,0,5):line([(tx+dx,105),(tx+dx,92)],c,2)
        elif kind=="r28-m25":
            # A stylized cursor workspace, not a data graph.
            d.rounded_rectangle((132,72,428,166),radius=10,fill="#284e61")
            d.rounded_rectangle((141,81,419,156),radius=6,fill="#e2eff0")
            pts=[(170,135),(227,107),(286,129),(350,104),(387,128)]
            line(pts,"#93b1bc",2)
            for x,y in pts:el((x-9,y-9,x+9,y+9),None,ink,2)
            x,y=pts[min(4,i+int(2*p))]
            d.polygon(((x-2,y-8),(x+10,y+2),(x+4,y+3),(x+5,y+9),(x+1,y+11)),fill=teal)
        else:
            draw_opening(d,kind,m in (10,11,12,13,14,18),p)
        d.rounded_rectangle((396,158,536,179),radius=4,fill="#f0f6f4")
        d.text((401,162),badge,fill=ink,font=ImageFont.truetype(FONT,8))
        return
    if m==2:
        for y in (109,146):
            line([(130,y),(438,y)],"#93b0bc",1)
            for x in range(140,431,15):
                dy=12*math.sin((x-140)*.083+(0 if y==109 else .22))
                el((x-2,y+dy-2,x+2,y+dy+2),teal if y==109 else warm)
    elif m==3:
        line([(119,138),(443,138)],teal,5)
        for x in (165,231,297,363):pill((x,131,x+48,144),light)
        el((239,89,274,113),"#a4ceca",ink)
        path([(250,112),(234,125),(229,132)],ink,2)
        for x in (283,302,321):el((x,104,x+7,111),warm if i else "#b8d8d8")
    elif m==4:
        for j,x in enumerate((140,300)):
            y=145; line([(x,y),(x+126,y)],"#95b6bd",1)
            for n in (28,87):
                h=34 if n==28 else (22 if j==0 else 31)
                path([(x+n-11,y),(x+n,y-h),(x+n+15,y)],teal if j else ink,2,False)
    elif m in (6,9):
        for x,y in ((133,111),(253,138),(384,110)):
            el((x-15,y-15,x+15,y+15),light,teal,2)
        if m==6:
            path([(149,111),(201,111),(239,137)],ink)
            path([(269,138),(331,138),(370,111)],ink)
            line([(133,141),(133,152),(203,152)],warm)
        else:
            path([(149,111),(205,111),(239,134)],ink)
            path([(270,138),(328,138),(370,112)],teal)
            path([(190,152),(237,152),(250,151)],warm)
    elif m==10:
        for x in (230,330):
            el((x-30,101,x+30,139),light,ink,2)
            target=x+(8 if i==1 and x==230 else -8 if i==1 else -8)
            el((target-6,114,target+6,126),teal)
        if i==1: el((273,147,285,157),warm)
    elif m in (14,23):
        for j,x in enumerate((156,257,358)):
            pill((x,94,x+64,147),light)
            if m==14 and j==1:
                el((x+22,107,x+38,123),warm)
                line([(x+18,134),(x+43,134)],ink,2)
            else:
                for k in range(3):line([(x+14,106+k*11),(x+49,106+k*11)],teal if j==i else "#8baab2",2)
    elif m==22:
        for x in (145,328):
            line([(x,145),(x+125,145)],"#90aeb9",1)
            pts=[(x+k,137.0-10.0*(max(0.0,math.sin(k*.16))**8)) for k in range(122)]
            line(pts,teal if x==145 else warm,2)
    elif m==24:
        for j,x in enumerate((152,246,340)):
            pill((x,97,x+62,144),light)
            el((x+20,107,x+40,127),None,ink,2)
            line([(x+30,111),(x+30,118),(x+35,121)],teal,2)
            if j==i:el((x+47,129,x+55,137),warm)
    else:
        draw_opening(d,"opening",False,p)
    d.text((32,169),badge,fill=ink,font=font)
