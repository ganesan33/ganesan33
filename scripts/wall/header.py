import sys,glob,os
from PIL import Image,ImageDraw,ImageFont
R='../../assets/'
n=sys.argv[1]; m=n.endswith('-m'); end=n[:3]=='end'; still=len(sys.argv)>3
B=lambda s:ImageFont.truetype('sansb-a.ttf',s); T=lambda s:ImageFont.truetype('sans-a.ttf',s)
fr=sorted(glob.glob(f'fr/{n}/*.png')); W,H=Image.open(fr[0]).size
ink,soft=(244,243,240),(168,174,183)
lay=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(lay)
if end:
    d.text((54,54) if m else (76,66),'Get in touch',font=B(138 if m else 150),fill=ink)
    d.text((60,224) if m else (84,248),'For projects and collaboration',font=T(56 if m else 44),fill=ink)
    d.text((60,H-100) if m else (84,H-96),'ganesanz3tg@gmail.com',font=T(50 if m else 36),fill=(200,205,212))
elif m:
    d.text((52,58),'Ganesan',font=B(172),fill=ink); d.text((60,268),'AI agents, backends and cloud',font=T(58),fill=ink)
    for k,l in enumerate(['SDE intern at Firstsource','Python, Django, Node.js','React, Azure, Docker']): d.text((60,H-208+k*60),l,font=T(48),fill=(186,191,199))
else:
    d.text((74,62),'Ganesan',font=B(190),fill=ink); d.text((84,290),'AI agents, backends and cloud',font=T(50),fill=ink)
    d.text((84,H-124),'SDE intern at Firstsource',font=T(33),fill=soft); d.text((84,H-80),'Python, Django, Node.js, React, Azure, Docker',font=T(33),fill=soft); d.text((W-84,H-80),'ganesan.works',font=T(33),fill=soft,anchor='ra')
# quiet the surface where words sit
sh=Image.new('L',(W//4,H//4)); px=sh.load()
for y in range(H//4):
    for x in range(W//4):
        u,v=x*4/W,y*4/H
        a=max(0,1-u/(1.1 if m else .62))*(.55 if m else .72); b=max(0,(v-(.72 if m else .7))/.3)*(.85 if m else .7)*(1.1 if end and m else 1); t=max(0,1-v/.5)*(.8 if m else .3)
        px[x,y]=int(255*(1-(1-min(1,a))*(1-min(1,b))*(1-min(1,t))))
sh=sh.resize((W,H),Image.BICUBIC)
c=Image.new('L',(W*2,H*2),0); ImageDraw.Draw(c).rounded_rectangle([0,0,W*2-1,H*2-1],72,fill=255); c=c.resize((W,H),Image.LANCZOS)
def make(f,full=False):
    i=Image.open(f).convert('RGB'); i.paste((7,8,10),(0,0),sh); i.paste(lay,(0,0),lay); i=i.convert('RGBA'); i.putalpha(c); return i if still or full else i.resize((1440,round(1440*H/W)) if not m else (860,round(860*H/W)),Image.LANCZOS)
if still: make(fr[-1]).save(f'h-{n}.png'); sys.exit()
assert len(fr)==40
F=[make(f) for f in fr]; out=('talk' if end else 'hero')+('-m' if m else '')
if not m: make(fr[0],True).save(R+out+'-still.webp',quality=88)
F[0].save(R+out+'.webp',save_all=True,append_images=F[1:],duration=115,loop=0,quality=int(sys.argv[2]),method=2,alpha_quality=80)
print(out,os.path.getsize(R+out+'.webp')//1024,'KB')
