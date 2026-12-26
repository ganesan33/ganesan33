import sys,glob,os
from PIL import Image,ImageDraw,ImageFont
R='../../assets/'
W,H=720,240
B=ImageFont.truetype('sansb-a.ttf',42); T=ImageFont.truetype('sans-a.ttf',33)
rows={'agents':('agents','Agentic AI','Claude, Lyzr and Copilot','agents that share work',(0,.02,1)),'face':('attendance','Smart Attendance','Marks a class present by','face, and refuses a photo',(.12,.11,.76)),'play':('eduflow','EduFlow','Video courses that go on','from where you stopped',(.07,.1,.86)),'blog':('writing','Tech blog','Linking AI agents, and','face attendance',(.07,.04,.86)),'merge':('opensource','Open source','CSRF work, merged into','django-modern-rest',(.05,0,.92))}
n=sys.argv[1]; out,t,a,b,(cx,cy,cs)=rows[n]
c=Image.new('L',(W*2,H*2),0); ImageDraw.Draw(c).rounded_rectangle([0,0,W*2-1,H*2-1],56,fill=255); c=c.resize((W,H),Image.LANCZOS)
fade=Image.new('L',(H,1)); [fade.putpixel((x,0),int(255*min(1,max(0,(H-x)/36)))) for x in range(H)]; fade=fade.resize((H,H))
F=[]
for f in sorted(glob.glob(f'fr/{n}-s/*.png')):
    s=Image.open(f).convert('RGB'); w=s.width; s=s.crop((int(cx*w),int(cy*w),int((cx+cs)*w),int((cy+cs)*w))).resize((H,H),Image.LANCZOS)
    i=Image.new('RGB',(W,H),(11,13,16)); i.paste(s,(0,0),fade); d=ImageDraw.Draw(i)
    d.text((272,42),t,font=B,fill=(241,240,236)); d.text((272,108),a,font=T,fill=(176,182,191)); d.text((272,152),b,font=T,fill=(176,182,191))
    i=i.convert('RGBA'); i.putalpha(c); o=Image.new('RGBA',(W,H+22),(0,0,0,0)); o.paste(i,(0,0)); F.append(o)
assert len(F)==30
F=F[5:]+F[:5]
F[0].save(R+out+'-m.webp',save_all=True,append_images=F[1:],duration=120,loop=0,quality=60,method=2,alpha_quality=80); print(out,os.path.getsize(R+out+'-m.webp')//1024,'KB')
