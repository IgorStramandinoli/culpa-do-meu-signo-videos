import sys,glob,os,hashlib,numpy as np,soundfile as sf,torch
S=os.path.dirname(glob.glob('/root/.claude/skills/synced/*/producao-reels-universo-pediatria/voz/gerar_voz.py')[0]);sys.path.insert(0,S)
import gerar_voz as g
from roteiros import SERIE,falado
def fn(f): return '/home/claude/serie/voz/'+hashlib.md5(f.encode()).hexdigest()[:10]+'.wav'
def gera(m,f,base=0):
    e=len(falado(f))/14.0
    for tent in range(3):
        torch.manual_seed(base+tent)
        w=g.aparar(m.generate(falado(f),language_id='pt',audio_prompt_path=g.REF,exaggeration=g.EXAG,cfg_weight=g.CFG).squeeze().numpy(),m.sr);d=len(w)/m.sr
        if .5*e<=d<=1.8*e+.8: break
    sf.write(fn(f),w,m.sr);print(f"{d:.1f}s/{e:.1f}{' REVER' if tent==2 else ''} | {f}",flush=True)
if __name__=='__main__':
    m=g.ChatterboxMultilingualTTS.from_pretrained(device='cpu')
    for v in SERIE:
        for i,f in enumerate(v['frases']):
            if not os.path.exists(fn(f)): gera(m,f,1000*i)
        print('OK',v['slug'],flush=True)
