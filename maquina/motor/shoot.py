"""shoot.py <page> <out.jpg> si:t ... -> folha de contato (4 colunas)"""
import sys,os,io
from playwright.sync_api import sync_playwright
from PIL import Image
page=os.path.abspath(sys.argv[1]);out=sys.argv[2];pts=[tuple(map(float,x.split(':'))) for x in sys.argv[3:]]
ims=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]);pg=b.new_page(viewport={"width":1080,"height":1920})
    msgs=[];pg.on("console",lambda m:msgs.append(m.text));pg.on("pageerror",lambda e:msgs.append("ERR "+str(e)))
    pg.goto("file://"+page);pg.wait_for_timeout(700)
    print("DUR",pg.evaluate("DUR"))
    for si,t in pts:
        pg.evaluate(f"seek({int(si)},{t})");ims.append(Image.open(io.BytesIO(pg.screenshot(type="jpeg",quality=80))).resize((270,480)))
    print("\n".join(msgs));b.close()
cols=min(6,len(ims));rows=(len(ims)+cols-1)//cols;sh=Image.new('RGB',(cols*270,rows*480),'white')
for i,im in enumerate(ims):sh.paste(im,((i%cols)*270,(i//cols)*480))
sh.save(out,quality=85)
