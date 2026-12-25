"""Monta um Reel da série "Os 3 dias do seu mês": python3 montar_calendario.py <slug> [pasta de vozes]. Frases em roteiros.py; uma voz .wav por frase (md5 do texto).
Saída: /home/claude/final_cms/<slug>.mp4 e capas/<slug>.jpg"""
import sys,os,json,hashlib,subprocess,base64,wave,numpy as np
HERE=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[HERE,os.path.join(HERE,'..','audio')]
from music import make_warm
from roteiros import SERIE
from playwright.sync_api import sync_playwright
SR=48000;SPEED=1.15;LEAD,GAP,TAIL=.08,.12,.2;FPS=30;OUT='/home/claude/final_cms'
v=next(x for x in SERIE if x['slug']==sys.argv[1]);VZ=sys.argv[2] if len(sys.argv)>2 else '/home/claude/serie/voz'
os.makedirs(OUT+'/capas',exist_ok=True)
def voz(f):
    p=os.path.join(VZ,hashlib.md5(f.encode()).hexdigest()[:10]+'.wav')
    raw=subprocess.run(['ffmpeg','-loglevel','error','-i',p,'-af',f'atempo={SPEED}','-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True,check=True).stdout
    a=np.frombuffer(raw,np.int16).astype(np.float32)/32768;i=np.where(np.abs(a)>.01)[0];a=a[max(0,i[0]-900):i[-1]+2400]
    return a/np.sqrt(np.mean(a[np.abs(a)>.02]**2))*.13
narr=[];clips=[];ts=0
for k,f in enumerate(v['frases']):
    a=voz(f);d=len(a)/SR;dur=round((LEAD+d+TAIL+(1.0 if k==len(v['frases'])-1 else 0))*FPS)/FPS
    narr.append({'dur':dur,'t0':{'0':LEAD},'d':[round(d,3)]});clips.append((ts+LEAD,a));ts+=dur
vid=f'{OUT}/{v["slug"]}_mudo.mp4'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files']);pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',e))
    pg.add_init_script('window.NARR='+json.dumps(narr));pg.goto('file://'+os.path.join(HERE,'..','paginas',v['slug']+'.html'));pg.wait_for_function('window.PRONTO',timeout=60000)
    ev=pg.evaluate('SFX()');J=lambda js:base64.b64decode(pg.evaluate('(()=>{'+js+";return CV.toDataURL('image/jpeg',.93)})()").split(',')[1])
    cp=J('capa()');open(f'{OUT}/capas/{v["slug"]}.jpg','wb').write(cp)
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','26','-maxrate','5M','-bufsize','10M','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',vid],stdin=subprocess.PIPE)
    n=0
    for si,x in enumerate(narr):
        for q in range(round(x['dur']*FPS)):
            ff.stdin.write(cp if n<2 else J(f'seek({si},{q/FPS})'));n+=1
    ff.stdin.close();assert ff.wait()==0;b.close()
N=int(ts*SR);voice=np.zeros(N+SR,np.float32)
for st,a in clips: i=int(st*SR);voice[i:i+len(a)]+=a
voice=voice[:N];voice*=.92/np.max(np.abs(voice))
rng=np.random.default_rng(7)
def whoosh():
    n=int(.28*SR);t=np.arange(n)/SR;e=np.sin(np.pi*t/.28)**2;x=rng.standard_normal(n);y=np.zeros(n);a=0.
    for i in range(n): a+=(.04+.3*e[i])*(x[i]-a);y[i]=a
    return y*e*.9
def pop():
    n=int(.07*SR);t=np.arange(n)/SR;return np.sin(2*np.pi*np.cumsum(700+900*t/.07)/SR)*np.exp(-t*55)*.8
def hit():
    n=int(.4*SR);t=np.arange(n)/SR;return np.sin(2*np.pi*75*t)*np.exp(-t*11)+rng.standard_normal(n)*.12*np.exp(-t*40)
def sino():
    n=int(2.2*SR);t=np.arange(n)/SR;y=np.zeros(n)
    for k,(f,d) in enumerate([(1046.5,0),(1318.5,.07),(1568,.14),(2093,.21)]):
        tt=np.clip(t-d,0,None);y+=(t>=d)*(np.sin(2*np.pi*f*tt)+.35*np.sin(2*np.pi*f*2.76*tt)*np.exp(-tt*5))*np.exp(-tt*2.6)*(1-np.exp(-tt*600))
    return y/4
FX={'whoosh':(whoosh(),.10),'pop':(pop(),.07),'hit':(hit(),.2),'sino':(sino(),.16)};sfx=np.zeros_like(voice)
for ty,tt in ev:
    y,g=FX[ty];i=max(0,int(tt*SR));j=min(N,i+len(y))
    if j>i: sfx[i:j]+=y[:j-i]*g
mus=make_warm(ts,SR)[:N]*.13;mus=np.pad(mus,(0,N-len(mus)));env=np.convolve((np.abs(voice)>.02).astype(np.float32),np.ones(SR//4)/(SR//4),mode='same')
mix=voice+mus*(1-.45*np.clip(env*3,0,1))+sfx;fd=int(.35*SR);mix[-fd:]*=np.linspace(1,0,fd);mix/=max(1,np.max(np.abs(mix))/.97)
wv=vid[:-4]+'.wav'
with wave.open(wv,'w') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype(np.int16).tobytes())
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',vid,'-i',wv,'-c:v','copy','-af','loudnorm=I=-15:TP=-1.5:LRA=11','-c:a','aac','-b:a','160k','-ar','48000','-movflags','+faststart',f'{OUT}/{v["slug"]}.mp4'],check=True)
os.remove(vid);os.remove(wv);print('OK',v['slug'],round(ts,1),'s',round(os.path.getsize(f'{OUT}/{v["slug"]}.mp4')/1e6,1),'MB',flush=True)
