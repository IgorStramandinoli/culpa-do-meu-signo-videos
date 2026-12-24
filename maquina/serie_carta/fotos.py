"""fotos.py <pagina.html> <saida.jpg> [si:fração ...] -> folha de conferência"""
import sys,os,io,base64
from playwright.sync_api import sync_playwright
from PIL import Image
pts=[tuple(map(float,x.split(':'))) for x in sys.argv[3:]] or [(0,.02),(1,.3),(1,.85)]+[(i,.6) for i in range(2,8)]+[(8,.92),(9,.6)]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--allow-file-access-from-files"]);pg=b.new_page()
    pg.on("console",lambda m:print(m.text));pg.on("pageerror",lambda e:print("ERR",e));pg.goto("file://"+os.path.abspath(sys.argv[1]));pg.wait_for_function("window.PRONTO",timeout=30000)
    ims=[]
    for si,f in pts:
        u=pg.evaluate(f"(()=>{{seek({int(si)},DUR[{int(si)}]*{f});return CV.toDataURL('image/jpeg',.85)}})()");ims.append(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).resize((324,576)))
    print('DUR',pg.evaluate("DUR"));b.close()
c=min(6,len(ims));S=Image.new('RGB',(c*324,(len(ims)+c-1)//c*576));[S.paste(im,(i%c*324,i//c*576)) for i,im in enumerate(ims)];S.save(sys.argv[2],quality=86)
