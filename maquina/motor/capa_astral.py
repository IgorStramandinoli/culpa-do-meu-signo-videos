"""Capa dos Reels do Culpa do Meu Signo: um quadro da própria página (sem legenda), com título em dois níveis
no meio (linha pequena creme + palavra grande dourada com contorno roxo). O título fica no meio (y ~1080) para
caber no recorte 3:4 da grade do perfil.

Uso:  python3 capa_astral.py <slug>        (uma capa)   |   python3 capa_astral.py       (todas)
Entrada: capas.py (dict CAPAS[slug] = {page, cena, t, l1, l2, cam?, draw?, y?})
Saída: /home/claude/final_cms/capas/<slug>.jpg (1080x1920) e _grade.jpg (como fica no perfil).
Regra: o fundo/cena da capa muda de um Reel para o outro (não repita o mesmo quadro em capas seguidas)."""
import sys, os, io, runpy
from playwright.sync_api import sync_playwright
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
OUTD = '/home/claude/final_cms/capas'
CAPAS = runpy.run_path(os.path.join(HERE, 'capas.py'))['CAPAS']
JS = r"""(cfg)=>{drawCaption=()=>'';const sc=SC[cfg.cena];sc.overlay=null;
  if(cfg.draw){sc.draw=new Function('t','c','"use strict";return ('+cfg.draw+')');sc.cam=null}
  if(cfg.cam){const [x,y,z]=cfg.cam;sc.cam=()=>({x,y,z,r:0})}
  seek(cfg.cena,cfg.t);const svg=document.getElementById('v');const y=cfg.y||1080;
  let g=`<rect width="1080" height="1920" fill="#05020F" opacity=".18"/><ellipse cx="540" cy="${y}" rx="760" ry="300" fill="#05020F" opacity=".45"/>`;
  const s2=cfg.s2||190,s1=cfg.s1||84;
  const fit=(s,size)=>{const w=measure(s,size);return w>960?size*960/w:size};
  const z2=fit(cfg.l2,s2),z1=fit(cfg.l1||'',s1);
  if(cfg.l1)g+=TXO(540,y-z2*.62,cfg.l1,z1,K.CREAM,K.INK,18);
  g+=TXO(540,y+z2*.36,cfg.l2,z2,K.GOLD,K.INK,26);
  svg.insertAdjacentHTML('beforeend',g)}"""
os.makedirs(OUTD, exist_ok=True)
slugs = sys.argv[1:] or list(CAPAS)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    for slug in slugs:
        c = CAPAS[slug]; pg = b.new_page(viewport={"width": 1080, "height": 1920})
        pg.goto("file://" + os.path.join(HERE, '..', 'paginas', c['page'])); pg.wait_for_timeout(700)
        pg.evaluate(JS, c); im = Image.open(io.BytesIO(pg.screenshot(type="png")))
        im.convert('RGB').save(os.path.join(OUTD, slug + '.jpg'), quality=90); pg.close(); print('capa', slug)
    b.close()
# grade: recorte 3:4 de até 9 capas (mais novas primeiro)
ims = [Image.open(os.path.join(OUTD, s + '.jpg')).crop((0, 240, 1080, 1680)).resize((270, 360)) for s in list(CAPAS)[:9] if os.path.exists(os.path.join(OUTD, s + '.jpg'))]
if ims:
    gr = Image.new('RGB', (810, 360 * ((len(ims) + 2) // 3)), 'white')
    for i, im in enumerate(ims): gr.paste(im, ((i % 3) * 270, (i // 3) * 360))
    gr.save(os.path.join(OUTD, '_grade.jpg'), quality=85)
