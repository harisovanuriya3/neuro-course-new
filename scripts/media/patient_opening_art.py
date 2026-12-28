"""Narrative preview artwork. No patient likenesses, readouts, or answer cues."""
import math
from PIL import Image, ImageDraw

INK="#193c4a"
TEAL="#137e80"
SKIN="#c99172"
GOLD="#e7ac59"

def draw_opening(d, kind, published, phase):
    """Wide illustrated vignette with low-amplitude motion, never clinical data."""
    if kind.startswith("r27-m"):
        kind={"r27-m2":"response-time","r27-m3":"dendrite-pair","r27-m4":"voltage",
              "r27-m6":"synapse-repeat","r27-m9":"effort-choice","r27-m10":"column",
              "r27-m14":"opening","r27-m22":"pressure-pulse","r27-m23":"story-memory",
              "r27-m24":"response-time"}.get(kind,"opening")
    if kind.startswith(("r28-m","r29-m","r30-m")):
        kind=("response-time","voltage","dendrite-pair","voltage","synapse-repeat","response-time",
              "neck-gaze","reading-actions","walking-priority","column","walking-priority",
              "walking-priority","sequences","column","osmotic-control","effort-choice",
              "story-memory","reading-actions","effort-choice","motion-vision","reading-actions",
              "pressure-pulse","story-memory","story-memory","sequences")[int(kind[5:])-1]
    room = kind in {"column","pressure-pulse","response-timeline","face-relay","reading-actions","neck-gaze"} or (kind=="opening" and published)
    wall = "#e5eeea" if room else "#e7eff3"
    d.rounded_rectangle((16,64,544,189),11,fill=wall)
    for y in range(76,187,8):
        d.line((28,y,530,y),fill="#edf3f2" if room else "#edf3f4")
    d.polygon([(22,162),(537,162),(542,181),(533,188),(26,188),(18,180)],fill="#d9e5e5")
    def rr(box,r=5,fill=INK,outline=None,w=1):
        d.rounded_rectangle(box,r,fill=fill,outline=outline,width=w)
    def ellipse(box,c): d.ellipse(box,fill=c)
    def line(points,c=INK,w=3): d.line(points,fill=c,width=w,joint="curve")
    def limb(points,c,w):
        line(points,c,w)
        r=w/2
        for x,y in points:
            ellipse((x-r,y-r,x+r,y+r),c)
    def person(x,y,shirt,hair,flip=False,coat=False):
        sign=-1 if flip else 1
        rr((x-25,y+17,x+25,y+53),15,shirt)
        rr((x-7,y+10,x+7,y+26),4,SKIN)
        ellipse((x-14,y-17,x+14,y+18),hair)
        ellipse((x-12,y-10,x+12,y+16),SKIN)
        d.polygon([(x-13,y-2),(x+11,y-7),(x+12,y-15),(x-9,y-14)],fill=hair)
        eye=x+4*sign
        if int(phase*3.4)%4==3:
            line((eye-2,y+1,eye+2,y+1),INK,1)
        else:
            ellipse((eye-1,y,eye+1,y+2),INK)
        line((x+sign*4,y+9,x+sign*8,y+8),"#815951",1)
        if coat:
            line([(x-8,y+20),(x,y+31),(x+8,y+21)],"#96b7bc",2)
            rr((x+11,y+34,x+21,y+38),2,"#73acb6")
    def desk(x,y,w):
        rr((x,y,x+w,y+8),3,"#b07d59")
        for dx in (11,w-11): rr((x+dx,y+8,x+dx+6,184),1,"#678994")
    def window(x):
        rr((x,75,x+74,123),5,"#a8c9d2")
        rr((x+4,79,x+70,119),2,"#d9eef1")
        line([(x+37,79),(x+37,119)],"#b0d0d7",2)
        d.polygon([(x+7,116),(x+27,91),(x+32,91),(x+13,118)],fill="#f1f7f6")
    def monitor(x,y,w=88):
        rr((x,y,x+w,y+49),5,INK)
        rr((x+4,y+4,x+w-4,y+43),3,"#345967")
        # Glare, not an interpreted signal or a numeric result.
        d.polygon([(x+8,y+38),(x+32,y+8),(x+45,y+8),(x+21,y+38)],fill="#426774")
        ellipse((x+w-12,y+45,x+w-9,y+48),GOLD)
        rr((x+w//2-3,y+48,x+w//2+3,y+58),2,"#627f87")
        rr((x+w//2-19,y+58,x+w//2+19,y+62),2,"#627f87")
    t=math.sin(2*math.pi*phase)
    if kind in ("response-time","motion-vision"):
        window(55); desk(130,154,312)
        person(166,106,"#3b818c","#47424a")
        limb([(184,135),(210,146),(258,145+t)],SKIN,8)
        monitor(299,89,103)
        if kind=="response-time":
            rr((248,140,272,153),3,"#607f89",outline=INK)
            rr((254,139,266,146),2,GOLD)
        else:
            ellipse((344,109,359,124),"#c5dcd9")
    elif kind=="synapse-repeat":
        window(55); desk(123,156,328); monitor(318,91,91)
        ellipse((166,138,283,157),"#adc8cc")
        rr((211,116,219,145),3,INK)
        d.arc((214,94,341,147),181,349,fill=TEAL,width=2)
    elif kind=="osmotic-control":
        window(55); desk(122,152,335); monitor(311,89,91)
        for j in range(3):
            x=147+j*41
            rr((x,114,x+23,151),4,"#799ca3",outline=INK)
            rr((x+3,128,x+20,148),4,"#b3ded8")
            line((x+4,120,x+19,120),"#d0e3e4",1)
    elif kind=="effort-choice":
        window(59); desk(131,153,327)
        person(174,107,"#377a84","#434a4a")
        limb([(192,136),(214,146),(256,146+t)],SKIN,8)
        monitor(284,88,121)
        for x in (303,355):
            rr((x,103,x+30,122),4,"#7da7af")
            line((x+7,110,x+23,110),"#bed8da",1)
    elif kind=="story-memory":
        window(50); desk(141,153,310)
        person(166,105,"#397c89","#44424c")
        limb([(186,135),(216,146),(264,145+t)],SKIN,8)
        d.polygon([(262,133),(328,133),(353,152),(246,152)],fill="#fff5e3")
        line((297,134,299,151),"#a7c1be",1)
    elif kind=="walking-priority":
        window(60)
        d.polygon([(115,188),(471,188),(356,139),(239,139)],fill="#a9c8c7")
        line([(190,181),(407,181)],"#e9f4ef",2)
        person(296,111,"#306c7e","#47434b")
        stride=7*t
        limb([(286,154),(278-stride,167),(276-stride,180)],"#355766",9)
        limb([(306,154),(313+stride,167),(317+stride,179)],"#355766",9)
        limb([(272-stride,180),(283-stride,180)],INK,5)
        limb([(314+stride,180),(325+stride,180)],INK,5)
        rr((392,109,415,132),4,"#658894")
        d.arc((405,108,430,134),-65,65,fill="#85a9ad",width=2)
    elif kind=="reading-actions":
        window(55); desk(126,156,340)
        person(172,107,"#357e85","#4c434e")
        limb([(185,137),(205,150),(253,149+t)],SKIN,8)
        d.polygon([(256,136),(341,134),(366,154),(244,154)],fill="#f8f4df")
        for x,y in [(268,142),(278,146),(300,150)]: line((x,y,x+51,y),"#92adad",1)
    elif kind=="sequences":
        window(60); desk(109,153,343)
        person(154,107,"#377f86","#444351")
        limb([(172,134),(196,148),(251,142+t)],SKIN,8)
        for j in range(4):
            x=248+28*j
            rr((x,136,x+24,151),3,"#5e8b92",outline=INK)
            rr((x+5,139,x+19,143),2,"#e0e9ea")
    elif kind=="dendrite-pair":
        window(54); desk(125,153,338); monitor(331,88,88)
        ellipse((176,134,284,156),"#adc8cc")
        for x,y in ((187,140),(214,145),(245,139),(269,142)):
            ellipse((x,y,x+10,y+5),"#c4e5de")
        d.arc((210,92,357,144),183,340,fill=TEAL,width=2)
        rr((209,126,217,144),2,INK)
    elif kind=="voltage":
        window(57)
        desk(97,159,373)
        monitor(322,91)
        # Covered preparation and two probes; a blank monitor prevents answer leakage.
        ellipse((151,137,275,160),"#b1cad1")
        ellipse((157,139,269,156),"#a4d9d6")
        d.arc((154,133,273,153),180,360,fill="#eef9f7",width=3)
        rr((196,111,203,142),2,INK); rr((239,111,246,141),2,INK)
        d.arc((197,84,350,135),181,349,fill=TEAL,width=2)
        d.arc((241,96,355,137),181,349,fill="#7196a3",width=2)
        for dx in (0,19,42): ellipse((167+dx,143,172+dx,145),"#d8f4f0")
        rr((422,113,440,158),4,"#839eaa")
        rr((426,105,436,115),2,"#5c7787")
    elif kind=="overshoot":
        window(50); desk(144,152,312)
        person(173,107,"#367d88","#3e414f")
        limb([(189,138),(210,147),(278+2*t,137)],SKIN,10)
        ellipse((278,111,390,155),"#456674")
        ellipse((283,113,385,150),"#e9f2ee")
        for x,y in [(294,136),(307,126),(324,120),(342,120),(360,126),(373,135)]:
            line((x,y,x+1,y+4),"#648891",2)
        line([(334,139),(366,121)],GOLD,2)
        limb([(335,139),(291+2*t,135)],TEAL,8)
        ellipse((325,133,345,146),INK)
        ellipse((284+2*t,129,296+2*t,141),SKIN)
    elif kind=="column":
        window(64)
        rr((119,139,190,151),5,"#6897a1")
        rr((127,149,135,181),2,"#678994")
        rr((177,148,185,181),2,"#678994")
        person(265,97,TEAL,"#404756")
        limb([(254,141),(244,157),(242,178)],"#345561",10)
        limb([(275,141),(281,158),(280,178)],"#345561",10)
        limb([(238,180),(249,180)],INK,6); limb([(277,181),(290,181)],INK,6)
        person(357,97,"#f3f7f3","#494452",True,True)
        limb([(341,127),(329,138),(311,139+t)],SKIN,7)
        rr((374,129,395,157),3,"#b48d68"); rr((377,132,391,154),2,"#f4f0e8")
    elif kind=="pressure-pulse":
        window(53); desk(156,153,310)
        person(177,105,"#508e96","#414652")
        limb([(188,131),(218,145),(268,147)],SKIN,13)
        rr((208,135,229,151),4,INK); line([(228,145),(249,157),(318,153),(350,145)],TEAL,2)
        monitor(348,90,77)
        rr((285,140,318,151),3,"#d0dedf",outline="#96b2ba")
        line((291,144,310,144),"#a3bbc0",1)
    elif published:
        window(236); desk(205,154,158)
        person(152,104,TEAL,"#423b47")
        person(394,104,"#f7faf6","#414957",True,True)
        limb([(169,137),(188,149),(212,149+t)],SKIN,8)
        limb([(377,134),(355,147),(330,145-t)],SKIN,8)
        d.polygon([(262,137),(304,137),(317,152),(250,152)],fill="#8aa9aa")
        d.polygon([(265,139),(300,139),(310,149),(257,149)],fill="#fcf7ea")
        line((271,143,298,143),"#b6c3b9",1)
    else:
        window(63); desk(161,154,302)
        person(173,107,"#3b818c","#47424a")
        limb([(189,134),(212,148),(249,148+t)],SKIN,8)
        monitor(290,89,91)
        rr((248,146,299,153),2,"#7796a0")
        line((252,149,294,149),"#b7cdd1",1)
        rr((392,131,407,153),4,"#c49253"); ellipse((393,129,406,134),"#dba863")
        d.arc((405,135,415,147),-88,86,fill="#a97643",width=2)
    # Thin border keeps the art distinct from the transcript.
    rr((16,64,544,189),11,None,"#b7cacf",1)

def poster(kind, published):
    im=Image.new("RGB",(560,316),"#143941")
    draw_opening(ImageDraw.Draw(im),kind,published,.25)
    crop=im.crop((16,64,545,190))
    im=Image.new("RGB",(560,316),"#143941")
    im.paste(crop,(15,95))
    return im
