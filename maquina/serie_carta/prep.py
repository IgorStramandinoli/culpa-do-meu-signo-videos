import cv2,numpy as np,glob,os
from roteiros import SERIE
from PIL import Image,ImageDraw,ImageFont
F='/home/claude/serie/IMFell.ttf'
PUD={'06_Lovers':[(197,737,38),(205,872,34),(622,880,36)],'15_Devil':[(160,828,32),(160,968,28),(577,957,30)],'17_Star':[(478,592,40),(432,618,26)]}
def star(d,x,y,r):
    p=[]
    for i in range(16):
        a=i*np.pi/8-np.pi/2;q=r if i%2==0 else r*.45;p.append((x+q*np.cos(a),y+q*np.sin(a)))
    d.polygon(p,fill=(238,205,72),outline=(28,20,22),width=3)
os.makedirs('prontas',exist_ok=True)
for v in SERIE:
    im=cv2.imread(f"cartas/{v['img']}.jpg");h,w=im.shape[:2];g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY)
    fr=(g[:,90:w-110]<95).mean(1);ys=[y for y in range(int(h*.84),int(h*.97)) if fr[y]>.72]
    gr=[];[gr.append([y,y]) if not gr or y-gr[-1][1]>6 else gr[-1].__setitem__(1,y) for y in ys]
    print(v['id'],h,gr)
    y0,y1=gr[-2][1]+4,gr[-1][0]-4
    mid=g[y0+8:y1-8];col=(mid<95).mean(0);xs=[x for x in range(20,w-20) if col[x]>.8]
    x0=min([x for x in xs if x<75]+[50])+9;x1=max([x for x in xs if x>w-85]+[w-50])-9;print(x0,x1)
    box=im[y0:y1,x0:x1].copy();gb=g[y0:y1,x0:x1];m=cv2.dilate((gb<135).astype(np.uint8)*255,np.ones((9,9),np.uint8))
    light=box[m==0];rng=np.random.default_rng(3);fill=light[rng.integers(0,len(light),box.shape[0]*box.shape[1])].reshape(box.shape)
    fill=cv2.addWeighted(cv2.GaussianBlur(fill,(0,0),1.1),.8,cv2.GaussianBlur(fill,(0,0),6),.2,0)
    im[y0:y1,x0:x1]=np.where(m[...,None]>0,fill,box)
    P=Image.fromarray(cv2.cvtColor(im,cv2.COLOR_BGR2RGB));d=ImageDraw.Draw(P)
    s=78
    while True:
        ft=ImageFont.truetype(F,s);b=d.textbbox((0,0),v['carta'],font=ft,stroke_width=2)
        if b[2]-b[0]<(x1-x0)-40 : break
        s-=2
    d.text(((x0+x1)/2-(b[0]+b[2])/2,(y0+y1)/2-sum(d.textbbox((0,0),'H',font=ft)[1::2])/2),v['carta'],font=ft,fill=(34,26,28),stroke_width=2,stroke_fill=(34,26,28))
    for x,y,r in PUD.get(v['img'],[]): star(d,x,y,r)
    # cantos arredondados transparentes
    P=P.convert('RGBA');M=Image.new('L',(w*2,h*2),0);ImageDraw.Draw(M).rounded_rectangle((14,14,w*2-14,h*2-14),70,fill=255);P.putalpha(M.resize((w,h),Image.LANCZOS))
    P.save(f"prontas/{v['id']}.webp",quality=92)
