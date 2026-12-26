import sys,glob,os
from PIL import Image,ImageDraw,ImageFont
import numpy as np
R='../../assets/'
n=sys.argv[1]; q=int(sys.argv[2])
B=lambda s:ImageFont.truetype('sansb-a.ttf',s); T=lambda s:ImageFont.truetype('sans-a.ttf',s)
cap={'agents':('Agentic AI',['Claude, Lyzr and Copilot','agents that share work']),'face':('Smart Attendance',['Marks a class present by','face, and refuses a photo']),'blog':('Tech blog',['Linking Copilot and Lyzr agents, and','face attendance that a photo cannot fool']),'merge':('Open source',['My CSRF work for cookie sign-in,','merged into django-modern-rest']),'play':('EduFlow',['Video courses that go on','from where you stopped'])}
out={'name':'hero','name-m':'hero-m','agents':'agents','face':'attendance','play':'eduflow','blog':'writing','merge':'opensource','talk':'talk','talk-m':'talk-m'}[n]
fr=sorted(glob.glob(f'fr/{n}/*.png')); assert len(fr)==(40 if n[:4]=='talk' else 60)
W,H=Image.open(fr[0]).size; talk=n[:4]=='talk'; extra=0 if n.startswith('name') or talk else 210; FH=H+extra
lay=Image.new('RGBA',(W,FH),(0,0,0,0)); d=ImageDraw.Draw(lay)
shade=Image.new('L',(1,FH),0)
if extra:
    d.rectangle([0,H,W,FH],fill=(11,13,16,255)); d.text((32,H+22),cap[n][0],font=B(44),fill=(241,240,236))
    for i,l in enumerate(cap[n][1]): d.text((32,H+86+i*44),l,font=T(35),fill=(172,178,187))
    for y in range(H-90,H): shade.putpixel((0,y),int(255*((y-H+90)/90)**1.5))
elif talk:
    m=n=='talk-m'; d.text((W/2,H-(62 if m else 58)),'ganesanz3tg@gmail.com',font=T(40 if m else 34),fill=(200,205,212),anchor='mm')
else:
    m=n=='name-m'
    for y in range(H//2,H): shade.putpixel((0,y),int(225*((y-H/2)/(H/2))**.8))
    if m:
        d.text((48,H-190),'AI agents, backends and cloud',font=B(56),fill=(241,240,236)); d.text((48,H-106),'Software engineer, Chennai',font=T(46),fill=(180,186,195))
    else:
        d.text((86,H-168),'AI agents, backends and cloud',font=B(56),fill=(241,240,236)); d.text((86,H-92),'Software engineer, Chennai',font=T(34),fill=(180,186,195)); d.text((W-86,H-92),'ganesan.works',font=T(34),fill=(180,186,195),anchor='ra')
shade=shade.resize((W,FH)); rad=30 if extra else 36
c=Image.new('L',(W*2,FH*2),0); ImageDraw.Draw(c).rounded_rectangle([0,0,W*2-1,FH*2-1],rad*2,fill=255); c=c.resize((W,FH),Image.LANCZOS)
def make(f):
    i=Image.new('RGB',(W,FH),(11,13,16)); i.paste(Image.open(f).convert('RGB'),(0,0)); i.paste((11,13,16),(0,0),shade); i.paste(lay,(0,0),lay); i=i.convert('RGBA'); i.putalpha(c); return i
F=[make(f) for f in fr]
if n=='name': F[24].save(R+'hero-still.webp',quality=86)
F=F if talk else [f for i,f in enumerate(F) if i%3!=2] if not extra else F[::2]
if n=='talk': F[16].save(R+'talk-still.webp',quality=86)
if not extra: F=F[17:]+F[:17]
if n in('blog','merge'): F=F[9:]+F[:9]
F[0].save(R+out+'.webp',save_all=True,append_images=F[1:],duration=(120 if extra else 90),loop=0,quality=q,method=2,alpha_quality=80)
print(out,os.path.getsize(R+out+'.webp')//1024,'KB')
