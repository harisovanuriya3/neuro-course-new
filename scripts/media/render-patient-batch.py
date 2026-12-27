from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
from patient_opening_art import draw_opening, poster
from patient_review_art import review_art
import argparse, subprocess, os, math, wave, textwrap, tempfile, json, shutil
a=argparse.ArgumentParser()
a.add_argument('spec');a.add_argument('case');a.add_argument('lang');a.add_argument('output')
a.add_argument('--panel',type=int,choices=[1,2,3])
a.add_argument("--intro",action="store_true")
args=a.parse_args()
if args.intro and args.panel: a.error("Choose either intro or a reviewed panel")
rows=json.loads(Path(args.spec).read_text())
m=rows[args.case]; l=args.lang; tag={'ru':'rus','en':'eng','kk':'kaz'}[l]
label={'ru':'РЕАЛЬНЫЙ СЛУЧАЙ' if m["published"] else 'УЧЕБНАЯ СИМУЛЯЦИЯ','en':'PUBLISHED CASE' if m["published"] else 'TEACHING SIMULATION','kk':'ЖАРИЯЛАНҒАН ЖАҒДАЙ' if m["published"] else 'ОҚУ СИМУЛЯЦИЯСЫ'}[l]
W,H=560,316; FPS=14
folder=Path(args.output).resolve()
folder.mkdir(parents=True,exist_ok=True)
name=m["media"]+("-intro" if args.intro else "-excerpt" if args.panel else "")+"-"+l
preview=[m["intro"][l]] if args.intro else m[l]
color=tuple(m["color"])
pad=.45
FONT='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
BOLD='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
font=lambda z:ImageFont.truetype(FONT,z)
bold=lambda z:ImageFont.truetype(BOLD,z)
ft,fb,fs,fm=font(17),bold(21),font(10),bold(11)
es_local="/tmp/m21tts/root/usr/lib/x86_64-linux-gnu"
tts=os.environ.get("ESPEAK_BIN") or shutil.which("espeak-ng") or "/tmp/m21tts/root/usr/bin/espeak-ng"
env=dict(os.environ)
es_data=os.environ.get("ESPEAK_BUNDLE")
if tts.startswith("/tmp/m21tts/"):
 es_data=es_data or es_local
if es_data:
 env["LD_LIBRARY_PATH"]=es_data+(":"+env["LD_LIBRARY_PATH"] if env.get("LD_LIBRARY_PATH") else "")
path_args=["--path="+es_data] if es_data else []
voice={'ru':'ru','en':'en-us','kk':'kk'}[l]
def lines(text, width, target_font=None):
   target_font=target_font or ft
   out=[];buf=''
   for word in text.split():
     q=(buf+' '+word).strip()
     if target_font.getlength(q)>width and buf: out.append(buf);buf=word
     else:buf=q
   if buf:out.append(buf)
   return out
def arr(d,x,y,xe,ye,fill):
   d.line((x,y,xe,ye),fill=fill,width=3)
   angle=math.atan2(ye-y,xe-x)
   d.polygon([(xe,ye),(xe-9*math.cos(angle+.52),ye-9*math.sin(angle+.52)),(xe-9*math.cos(angle-.52),ye-9*math.sin(angle-.52))],fill=fill)
def picture(i,p):
  im=Image.new('RGB',(W,H),(240,248,249)); d=ImageDraw.Draw(im)
  d.rectangle((0,0,W,52),fill=(17,41,48))
  d.text((18,12),label,fill=(179,231,222),font=fm)
  d.text((18,27),(m.get('introName',m['name']) if args.intro else m['name'])[l],fill=(255,255,255),font=fs)
  if not args.panel and not args.intro: d.text((493,19),f'{i+1} / 3',fill=(255,255,255),font=ft)
  d.rounded_rectangle((16,66,544,184),10,fill=(226,240,242),outline=(178,204,212))
  d.rounded_rectangle((18,68,18+522*min(1,p),73),2,fill=color)
  draw=m["draw"];ease=min(1,p*3)
  if args.intro:
   draw_opening(d, draw, m["published"], p)
  elif draw.startswith(("r27-m","r28-m","r29-m","r30-m")):
   review_art(d,draw,i,p,l)
  elif draw=="response-time":
   starts=(180,) if i==0 else ((240,) if i==1 else (180,240))
   yvals=(121,) if len(starts)==1 else (101,143)
   for t,y in zip(starts,yvals):
    x0=125; x1=x0+t*1.18; x2=x1+40*1.18
    d.line((x0,y,x2,y),fill=(153,186,191),width=5)
    d.line((x1,y,x2,y),fill=color,width=5)
    for x in (x0,x1,x2):
     d.ellipse((x-5,y-5,x+5,y+5),fill=color)
    for x,n in ((x0,0),(x1,t),(x2,t+40)):
     d.text((x-9,y+9),str(n),font=fm,fill=(24,61,71))
   d.text((499,149),"ms" if l=="en" else "мс",font=fm,fill=color)
  elif draw=="synapse-repeat":
   for j,x in enumerate((190,365)):
    h=38 if i<2 or j==0 else 22
    bottom=149
    d.line((x-54,bottom,x+54,bottom),fill=(141,171,179),width=2)
    d.line([(x-30,bottom),(x,bottom-h*ease),(x+30,bottom)],fill=color,width=4)
    if i:
     v=(("1.00" if l=="en" else "1,00") if i==1 else ("95" if j==0 else "56"))
     d.text((x-10,158),v,fill=(30,60,70),font=fm)
   if i==2:
    d.text((495,149),"pA" if l=="en" else "пА",fill=color,font=fm)
  elif draw=="startle-resource":
   draw_opening(d,"opening",True,p)
   rr=(218,84,343,143)
   d.rounded_rectangle(rr,9,fill=(242,249,247),outline=color,width=2)
   for k in range(3):
    d.arc((237+10*k,96+3*k,321-10*k,133-3*k),205,335,fill=color,width=2)
  elif draw=="motion-vision":
   d.rounded_rectangle((102,88,462,155),9,fill=(246,249,248),outline=(157,186,188))
   for x in (174,280,386):
    d.ellipse((x-11,109,x+11,131),outline=(153,183,189),width=2)
   x=174 if i==0 else 280 if i==2 else 174+212*ease
   d.ellipse((x-10,110,x+10,130),fill=color)
   if i==2:
    for r in (17,22): d.ellipse((280-r,120-r,280+r,120+r),outline=(150,178,183),width=2)
  elif draw=="osmotic-control":
   volumes=(100,97,100); indices=(100,140,100)
   for j,x in enumerate((175,360)):
    y=120; val=(volumes if j==0 else indices)[i]
    if j==0:
     r=round(24+((val-100)/3)*4*ease)
     d.ellipse((x-r,y-r,x+r,y+r),fill=(167,214,213),outline=color,width=3)
     d.ellipse((x-6,y-6,x+6,y+6),fill=color)
    else:
     d.rounded_rectangle((x-31,94,x+32,145),5,fill=(202,222,225))
     top=145-round(51*val/140*ease)
     d.rounded_rectangle((x-31,top,x+32,145),5,fill=color)
    names={"ru":["Объём клетки","Индекс АВП"],"en":["Cell volume","AVP index"],"kk":["Жасуша көлемі","АВП индексі"]}[l]
    d.text((x-42,153),names[j]+" "+str(val)+"%",fill=(17,41,48),font=fm)
  elif draw=="effort-choice":
   effort,points,count=((30,6,8),(60,6,3),(60,10,8))[i]
   d.rounded_rectangle((102,84,456,165),11,fill=(240,248,249),outline=color,width=2)
   for j,(x,text) in enumerate(zip((134,244,353),(str(effort),str(points),str(count)+"/10"))):
    d.text((x,100),text,fill=(15,52,64),font=fb)
    labels={"ru":["Усилие","Баллы","Выборы"],"en":["Effort","Points","Selections"],"kk":["Күш","Ұпай","Таңдау"]}[l]
    d.text((x,139),labels[j],fill=color,font=fm)
  elif draw=="story-memory":
   d.rounded_rectangle((118,87,437,171),10,fill=(246,247,232),outline=color,width=2)
   d.line((277,95,277,161),fill=(120,159,163),width=2)
   for k in range(4):
    for x in (139,299):
     length=86+(k%2)*13
     d.line((x,105+k*13,x+length,105+k*13),fill=(149,178,177),width=2)
   if i==1:
    d.arc((447,108,475,135),0,360,fill=color,width=2)
  elif draw=="sensation-response":
   d.ellipse((120,91,184,153),fill=(217,177,155),outline=color,width=2)
   d.arc((134,99,169,135),180,360,fill=color,width=2)
   d.line((150,115,157,119,155,124),fill=color,width=2)
   for j,x in enumerate((250,408)):
    d.rounded_rectangle((x-52,104,x+52,147),8,fill=(191,218,220) if j!=i%2 else (229,199,151),outline=color,width=2)
    word={"ru":["Ощущение","Реакция"],"en":["Sensation","Response"],"kk":["Сезім","Жауап"]}[l][j]
    d.text((x-40,119),word,fill=(17,41,48),font=fm)
  elif draw=="erp-jitter":
   events=(221,307,393)
   for j,x in enumerate(events):
    d.line((x,78,x,155),fill=(190,208,214),width=1)
    if i!=2: d.text((x-7,158),str(90+j*10),fill=(50,75,83),font=fm)
   if i==0:
    for j in range(6):
     y=88+11*j;x=events[j//2]
     d.line((156,y,463,y),fill=(144,167,174),width=1)
     d.line([(x-9,y),(x,y-6*ease),(x+9,y)],fill=color,width=2)
   else:
    d.line((156,124,463,124),fill=(131,156,166),width=1)
    height=9 if i==1 else 28
    for x in (events if i==1 else (307,)):
     d.line([(x-15,124),(x,124-height*ease),(x+15,124)],fill=color,width=3)
   d.text((30,113),("+2" if i==1 else "+6")+" "+("µV" if l=="en" else "мкВ"),fill=(17,41,48),font=fb)
   if i!=2: d.text((474,157),"ms" if l=="en" else "мс",fill=(50,75,83),font=fm)
  elif draw=="walking-priority":
   if i==0:
    draw_opening(d,"walking-priority",False,p)
   else:
    speed=("1.14","0.96")[i-1] if l=="en" else ("1,14","0,96")[i-1]
    axes=[(55,98,speed,"m/s" if l=="en" else "м/с",.88 if i==1 else .74),(288,98,("70" if i==1 else "90"),"%",.70 if i==1 else .90)]
    for x,y,num,unit,ratio in axes:
     d.text((x,y),num+" "+unit,fill=(17,41,48),font=fb)
     d.rounded_rectangle((x,y+40,x+192,y+55),5,fill=(184,209,214))
     d.rounded_rectangle((x,y+40,x+192*ratio*ease,y+55),5,fill=color)
  elif draw=="neck-gaze":
   draw_opening(d,"opening",True,p)
   d.rounded_rectangle((214,86,363,155),9,fill=(248,251,252),outline=color,width=2)
   for x in (250,320):
    d.arc((x-18,106,x+18,133),180,360,fill=color,width=3)
    if i==0: d.ellipse((x-11,114,x-2,123),fill=color)
    else: d.line((x-18,121,x+18,121),fill=color,width=2)
   if i==2: d.ellipse((335,87,351,103),outline=(153,121,87),width=2)
  elif draw=="reading-actions":
   draw_opening(d,"reading-actions",True,p)
   d.rounded_rectangle((257,85,455,151),6,fill=(249,248,235),outline=(109,141,145))
   letters={"ru":"А     Б     В","en":"A     B     C","kk":"А     Ә     Б"}[l]
   word={"ru":"ПРИМЕР","en":"EXAMPLE","kk":"МЫСАЛ"}[l]
   if i<2:
    d.text((274,105),letters if i==0 else word,fill=color,font=fb)
   else:
    d.line((284,120,414,120),fill=color,width=2)
    d.line((311,134,406,134),fill=color,width=2)
    d.line((398,115,421,92),fill=(172,114,46),width=5)
  elif draw=="dendrite-pair":
   # Illustrative soma and branch layout, with matched input locations distinguished by color.
   d.ellipse((109,116,133,140),fill=color)
   d.line([(131,128),(180,128),(216,104),(388,104)],fill=color,width=5)
   d.line([(180,128),(216,153),(388,153)],fill=color,width=5)
   d.line([(107,128),(76,128)],fill=color,width=5)
   for j,(x,y) in enumerate(((277,104),(353,153 if i==1 else 104))):
    if i or j==0:
     r=5+2*ease
     d.ellipse((x-r,y-r,x+r,y+r),fill=(236,153,44))
   v=(0.8,1.6,2.7)[i]
   number=f"{v:.1f}".replace(".", "," if l!="en" else ".")
   d.text((430,116),number+" "+("mV" if l=="en" else "мВ"),fill=(17,41,48),font=fb)
  elif draw=="response-timeline":
   # The panel headline carries the timing. These cues depict observations, not reconstructions.
   draw_opening(d,"opening",True,p)
   tint=(19,93,107) if i else (88,120,126)
   x=390
   d.ellipse((x-38,92,x+38,154),fill=(248,252,252),outline=tint,width=2)
   if i==0:
    d.line((x-22,123,x+22,123),fill=tint,width=3)
   elif i==1:
    d.ellipse((x-8,116,x+8,132),fill=tint)
   else:
    d.arc((x-24,113,x+24,133),186,354,fill=tint,width=3)
    d.arc((x-24,113,x+24,133),6,174,fill=tint,width=3)
    if math.sin(p*math.pi) < .85: d.ellipse((x-4,119,x+4,127),fill=tint)
  elif draw=="face-relay":
   # Front-view sketch; the labels refer to the patient's left and right.
   x=214
   d.ellipse((x-35,81,x+35,169),fill=(233,195,175),outline=(125,113,106),width=2)
   d.arc((x-17,113,x+17,143),0,180,fill=(111,93,86),width=2)
   d.line((x,111,x,130),fill=(134,103,89),width=2)
   d.ellipse((x-17,104,x-12,109),fill=(57,71,78));d.ellipse((x+12,104,x+17,109),fill=(57,71,78))
   d.ellipse((x+2,135,x+22,153),fill=(173,99,72))
   d.text((x+46,136),{"ru":"Слева","en":"Patient’s left","kk":"Науқастың сол жағы"}[l],fill=(36,65,77),font=fm)
   if i>0:
    x=425
    d.ellipse((x-34,91,x+34,148),fill=(177,202,212),outline=(91,132,150),width=2)
    d.line((x,94,x,145),fill=(107,147,158),width=2)
    d.ellipse((x-19,112,x-8,123),fill=(173,99,72))
    d.text((x-47,154),{"ru":"Правый таламус","en":"Right thalamus","kk":"Оң таламус"}[l],fill=(36,65,77),font=fm)
  elif draw=="sequences":
   # Keyboard layout with restrained movement instead of implied numerical performance.
   for j in range(4):
    x=157+j*59; on=(int(p*7)+j+i)%4==0
    d.rounded_rectangle((x,110,x+46,150),7,fill=color if on else (199,218,222),outline=(51,104,117),width=2)
    d.text((x+17,120),str(j+1),font=fm,fill="white" if on else (24,53,64))
   d.line((144,163,395,163),fill=(137,166,179),width=2)
  elif draw=="reach":
   for j, v in enumerate((6,4,2)):
     x=196+j*82;y=165-v*10*ease
     d.rounded_rectangle((x,y,x+44,165),3,fill=color if j==i else (118,156,163))
     d.text((x+15,110-v*6*ease),str(v),fill=(17,41,48),font=fm)
   d.text((22,101),{'ru':'Ошибка, см','en':'Error, cm','kk':'Қате, см'}[l],fill=(17,41,48),font=fm)
   d.text((22,125),{'ru':'Данные симуляции','en':'Simulated data','kk':'Оқу деректері'}[l],fill=(17,41,48),font=fs)
  elif draw=="corridor":
   d.line((105,87,458,87),fill=(116,147,156),width=2);d.line((105,167,458,167),fill=(116,147,156),width=2)
   for x,y in ((192,104),(277,137),(366,96)):
     d.rounded_rectangle((x,y,x+21,y+23),3,fill=(128,150,159))
   nodes=[(112,130),(170,144),(230,145),(265,117),(330,115),(405,147),(455,135)]
   count=min(6,max(1,int(7*ease)))
   if i==1:
    for j in range(count): arr(d,*nodes[j],*nodes[j+1],color)
   else:
    d.ellipse((111+200*ease,123,125+200*ease,137),fill=color)
    if i==2:d.text((473,105),'?',fill=color,font=bold(27))
  elif draw=='thermal':
   units={'ru':'г/мин','en':'g/min','kk':'г/мин'}[l]
   data=(10,10) if i==0 else (8,3)
   labels={'ru':['Сухо','Влажно'],'en':['Dry','Humid'],'kk':['Құрғақ','Ылғалды']}[l]
   for j,v in enumerate(data):
    y=98+j*37
    d.text((33,y+2),labels[j],fill=(17,41,48),font=fm)
    d.rounded_rectangle((125,y,456,y+18),3,fill=(196,217,222))
    d.rounded_rectangle((125,y,125+331*v/10*ease,y+18),3,fill=color if j==0 else (97,128,155))
    d.text((470,y+2),f'{v} {units}',fill=(17,41,48),font=fm)
  elif draw=='emg':
   for j in range(2):
    y=106+j*44
    d.line((88,y,474,y),fill=(143,169,179),width=1)
    pts=[]
    for k in range(max(2,round(300*ease))):
     envelope=math.exp(-((k-119)/48)**2)
     raw=(math.sin(k*0.21)*.25+math.sin(k*.58)*.32+math.sin(k*.07)*.60)*envelope
     pulse=math.exp(-((k-119)/24)**2)
     pts.append((88+k*1.23,round(y+17*(raw if j==0 else pulse))))
    d.line(pts,fill=color if j==i%2 else (83,127,158),width=2)
  elif draw=='laterality':
   for j in range(2):
    x=170+220*j
    d.ellipse((x-23,86,x+23,132),outline=(83,130,141),width=3)
    d.ellipse((x-8,101,x+8,117),fill=color if j==0 else (167,191,197))
    d.rounded_rectangle((x-42,141,x+42,165),8,outline=(83,130,141),width=2)
   highlight=int(129*ease+85)
   d.rounded_rectangle((348,141,432,165),8,outline=(highlight,105,99),width=3)
  elif draw=='faces':
   cx=188;cy=125
   d.ellipse((cx-37,cy-42,cx+37,cy+42),outline=color,width=4)
   for dx in [-12,12]: d.ellipse((cx+dx-3,cy-14,cx+dx+3,cy-8),fill=color)
   d.arc((cx-15,cy-1,cx+15,cy+23),10,170,fill=color,width=3)
   d.rounded_rectangle((323,90,388,158),10,outline=(83,130,141),width=4)
   for k in range(3):
    x=338+12*k
    if ease>(k/3): d.line((x,116,x,137),fill=color,width=3)
  elif draw=='adapt':
   origin=(115,153); reach=235; goal=(350,153)
   d.line((origin,goal),fill=(132,160,168),width=2)
   if i<2:
    d.ellipse((goal[0]-10,goal[1]-10,goal[0]+10,goal[1]+10),outline=(83,130,141),width=3)
   angle=math.radians([0,-30,-12][i])
   # Schematic hand vector: clockwise is positive with the image y-axis down.
   radius=128*ease
   arr(d,*origin,origin[0]+radius*math.cos(angle),origin[1]+radius*math.sin(angle),color)
   d.text((402,107),["0°","−30°","−12°"][i],fill=color,font=bold(22))
  elif draw=='quanta':
   data=((.4,.4),(1.2,.4),(3,1))[i]
   scale=(1.2,1.2,3)[i]
   for k,v in enumerate(data):
    top=99+k*35
    d.text((32,top+2),str(k+1),fill=color,font=fm)
    d.rounded_rectangle((63,top,454,top+16),3,fill=(193,216,219))
    d.rounded_rectangle((63,top,63+391*ease*v/scale,top+16),3,fill=color if k==0 else (75,130,162))
    d.text((469,top),format(v,'g'),fill=(30,56,63),font=fm)
  elif draw=='choices':
   for k in range(2):
    x=127+218*k
    d.rounded_rectangle((x,87,x+92,164),7,outline=color,width=3)
    for j in range(3):
     y=101+18*j
     d.ellipse((x+12,y-2,x+17,y+3),fill=color)
     d.line((x+25,y,x+25+47*ease,y),fill=color if k==i%2 else (135,171,176),width=2)
  elif draw=='stimulus':
   x=175+0
   d.line((x,99,x,157),fill=(97,144,165),width=9)
   d.ellipse((x-10,148,x+10,168),outline=(97,144,165),width=3)
   d.line((x,155,x,151-50*ease),fill=color,width=5)
   d.rounded_rectangle((324,113,417,143),7,outline=color,width=3)
   for j in range(6):d.line((330+j*15,144,330+j*15,144+19*ease),fill=color,width=3)
  elif draw=='cue':
   d.rounded_rectangle((75,105,128,148),7,fill=color);d.text((94,113),'A',fill=(255,255,255),font=bold(17))
   for j,letter in enumerate(('B','C')):
    y=86+63*j;x=398
    d.rounded_rectangle((x,y,x+54,y+31),7,outline=color,width=3)
    d.text((x+19,y+4),letter,fill=color,font=fm);arr(d,133,126,133+(x-146)*ease,126+(y-111)*ease,color if j==i%2 else (133,171,182))
  elif draw=='hand':
   # Symbols for onset and preserved sensation; the cortex appears only in the final panel.
   d.rounded_rectangle((87,90,213,166),10,outline=(82,129,145),width=3)
   d.rounded_rectangle((340,90,466,166),10,outline=(82,129,145),width=3)
   for j,h in enumerate((23,35,40,33,24)):
    x=105+16*j
    d.line((x,148,x,148-h*ease),fill=color if j<3 else (127,163,174),width=6)
   if i<2:
    d.ellipse((374,104,434,153),outline=color,width=3)
    d.line((404,128,404+17*ease,113),fill=color,width=3)
   else:
    d.arc((357,105,448,151),185,346,fill=color,width=4)
    d.ellipse((375,114,389,128),fill=color)
    arr(d,336,125,222,128,color)
  elif draw=='potassium':
   # Sampled fictional points only; line intervals are schematic.
   d.line((99,151,474,151),fill=(132,160,168),width=2)
   d.line((99,89,99,151),fill=(132,160,168),width=2)
   choices=[(3.0,5.0,3.3),(3.0,5.0,4.2)]
   for k,values in enumerate(choices):
    c=color if k==0 else (102,105,165)
    pxy=[(125+145*j,151-30*(v-3)) for j,v in enumerate(values)]
    for j in range(i):
      x0,y0=pxy[j];x1,y1=pxy[j+1];p=ease if j==i-1 else 1
      d.line((x0,y0,x0+(x1-x0)*p,y0+(y1-y0)*p),fill=c,width=3)
    for x,y in pxy[:i+1]:d.ellipse((x-4,y-4,x+4,y+4),fill=c)
   d.text((24,104),'K⁺',fill=color,font=bold(16))
  elif draw=='pupils':
   if i<2:
    for j,x in enumerate((165,386)):
     d.ellipse((x-45,92,x+45,160),outline=(93,138,149),width=3)
     retina=16 if j==0 and i==0 else max(7,16-9*ease)
     d.ellipse((x-retina,126-retina,x+retina,126+retina),fill=color)
   else:
    for x in [170,390]:
     d.line((x-27,93,x-8,151,x+32,156),fill=(91,131,145),width=4)
     d.line((x+5,102,x+43,140),fill=color,width=3)
     d.line((x+43,102,x+5,140),fill=color,width=3)
  elif draw=='spinal':
   for k in range(2):
    x=159+240*k
    d.rounded_rectangle((x-65,94,x+65,163),19,outline=(113,155,165),width=3)
    dy=44 if (i%2)==k else 24
    arr(d,x-45,152,x-45+(85*ease),152-dy*ease,color if (i%2)==k else (155,178,189))
    d.ellipse((x+27,100,x+48,121),outline=(113,155,165),width=2)
  elif draw=='clock':
   d.ellipse((110,91,183,164),outline=color,width=4)
   d.line((146,128,146,104),fill=color,width=3)
   arr(d,146,128,146+21*math.cos(i*1.5)*ease,128+21*math.sin(i*1.5)*ease,color)
   for k in range(2):
    x=269+76*k
    height=18+int((20+12*((i+k)%2))*ease)
    d.rounded_rectangle((x,161-height,x+44,161),4,fill=color if k==0 else (111,134,168))
  elif draw=='voltage':
   d.line((99,151,476,151),fill=(132,160,168),width=2)
   d.line((281,99,281,159),fill=(132,160,168),width=2)
   for value in [-80,0,80]:
    x=281+value*2.1
    d.text((x-14,164),str(value),fill=(45,80,94),font=fs)
   v=((-70,-70),(62,43),(30,15))[i]
   for j,reading in enumerate(v):
    y=99+j*26;x=281+reading*2.1*ease
    d.line((281,y,x,y),fill=color if j==0 else (100,135,168),width=3)
    d.ellipse((x-4,y-4,x+4,y+4),fill=color)
    d.text((x+8,y-8),str(reading),fill=(24,63,75),font=fm)
  elif draw=='column':
   d.rounded_rectangle((235,86,325,166),32,outline=(100,150,158),width=3)
   d.line((280,96,280,154),fill=(138,177,185),width=2)
   for j,y in enumerate((103,149)):
    x0=92;x1=235
    arr(d,x0,y,x0+(x1-x0)*ease,y,color if j==i%2 else (148,181,187))
    d.ellipse((350,y-9,368,y+9),outline=color if j==i%2 else (148,181,187),width=3)
  elif draw=='overshoot':
   y=132
   d.line((105,y,478,y),fill=(142,166,175),width=3)
   d.ellipse((346,y-13,372,y+13),outline=(101,152,158),width=4)
   end=(359,374,449)[i]
   arr(d,106,y,106+(end-106)*ease,y,color)
   if i>0:
    d.line((end,y-18,end,y+17),fill=(140,160,174),width=2)
  elif draw=='pressure-pulse':
   for j in range(2):
    y=105+j*39
    d.line((103,y,466,y),fill=(142,166,175),width=2)
    end=(475 if j==0 else 418)
    change = (29 if i==0 else 27 if i==1 else 0) if j==0 else (14 if i==1 else 0)
    arr(d,113,y,113+(end-113)*ease,y-change*ease,color if j==0 else (112,142,174))
  else:
   for j in range(2):
    c=color if j==i or i==2 else (151,178,187)
    y=104+j*42
    d.ellipse((118,y-10,138,y+10),fill=c)
    arr(d,144,y,144+225*ease,y,c)
    d.ellipse((375,y-10,395,y+10),outline=c,width=3)
  title, text=preview[i]
  if draw.startswith(("r27-m","r28-m","r29-m","r30-m")):
   title_font=fb if fb.getlength(title)<=517 else bold(17)
   body_font=ft
   wrapped=lines(text,517,body_font)
   if len(wrapped)>3: body_font=font(14);wrapped=lines(text,517,body_font)
   d.text((19,199),title,fill=(14,50,63),font=title_font)
   for j,line in enumerate(wrapped): d.text((19,224+j*(18 if body_font==ft else 15)),line,fill=(30,56,63),font=body_font)
  else:
   d.text((19,199),title,fill=(14,50,63),font=fb)
   for j,line in enumerate(lines(text,517)): d.text((19,233+j*20),line,fill=(30,56,63),font=ft)
  if not args.panel and not args.intro: d.text((19,298),m['credit'],fill=(65,91,96),font=fs)
  d.line((18,292,542,292),fill=(166,184,189),width=1)
  return im
def timing(seconds):
 ms=round(seconds*1000)
 return f'{ms//3600000:02d}:{(ms//60000)%60:02d}:{(ms//1000)%60:02d}.{ms%1000:03d}'
with tempfile.TemporaryDirectory(prefix=name) as tmp:
 tmp=Path(tmp); sounds=[]; cues=[]; pos=0
 for i,(title,line) in enumerate(preview):
  if args.panel and i!=args.panel-1: continue
  wav=tmp/f'{i}.wav'
  subprocess.run([tts,*path_args,'-v',voice,'-s','144','-w',str(wav),line],env=env,check=True,stderr=subprocess.DEVNULL)
  out=tmp/f'{i}-24.wav'
  subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-y','-i',str(wav),'-ar','24000','-ac','1',str(out)],check=True)
  with wave.open(str(out),'rb') as w: n=w.getnframes();raw=w.readframes(n)
  frame_count=math.ceil((pad+n/24000+.75)*FPS)
  duration=frame_count/FPS; sounds.append((i,frame_count, b'\0'*round(24000*pad)*2 + raw))
  cues.append((pos+pad,pos+pad+n/24000,line));pos+=duration
 aud=tmp/'narration.wav'
 total_frames=0
 with wave.open(str(aud),'wb') as w:
  w.setparams((1,2,24000,0,'NONE','not compressed'))
  for _,n,raw in sounds:
   audioframes=round((total_frames+n)*24000/FPS)-round(total_frames*24000/FPS)
   w.writeframes(raw+b'\0'*(audioframes*2-len(raw)));total_frames+=n
 (folder/(name+'.vtt')).write_text('WEBVTT\n\n'+'\n\n'.join(f'{timing(a)} --> {timing(b)}\n'+textwrap.fill(line,42) for a,b,line in cues)+'\n',encoding='utf-8')
 out=folder/(name+'.mp4')
 if args.intro and l=='ru':
  poster(m['draw'],m['published']).save(folder/(m['media']+'-intro-poster.webp'),quality=87)
 proc=subprocess.Popen(['ffmpeg','-nostdin','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-i',str(aud),'-c:v','libx264','-preset','veryfast','-crf','25','-pix_fmt','yuv420p','-c:a','aac','-b:a','56k','-af','loudnorm=I=-18:TP=-1.8:LRA=10','-ar','48000','-metadata:s:a:0','language='+tag,'-movflags','+faststart','-shortest',str(out)],stdin=subprocess.PIPE)
 for i,n,_ in sounds:
  for j in range(n):proc.stdin.write(picture(i,j/max(1,n-1)).tobytes())
 proc.stdin.close()
 if proc.wait(): raise RuntimeError(name)
 print(name,out.stat().st_size,round(pos,2))
