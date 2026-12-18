// ===== Culpa do Meu Signo · motor de vídeo (Reels 1080x1920) =====
// Mesma mecânica de ritmo do motor de Reels que já usamos: uma frase por cena, corte com chicote a cada 2-4 s,
// legenda karaokê, câmera viva (empurra, punch-in, treme), tudo que entra pula, whoosh/pop/tum automáticos.
// Identidade própria: céu roxo-noite, dourado, rosa e lilás; títulos e legenda em Bricolage Grotesque;
// mascote = a Lua de olhar de canto (a da foto do perfil). Determinístico: seek(cena, segundo). A página define SC e chama start().
const W=1080,H=1920;
const K={INK:'#1B0F33',BG1:'#3B1F78',BG2:'#23124A',BG3:'#140A2E',GOLD:'#FFC93C',GOLD2:'#F2A91E',PINK:'#FF4F8B',PINK2:'#E03A74',
  LILAC:'#B9A6FF',LILAC2:'#9781F0',WHITE:'#FFFFFF',CREAM:'#FFF6E4',TEAL:'#3FC1B0',TEAL2:'#2EA595',GREY:'#8E86A8',SKY:'#7FB6FF',
  RED:'#FF5A5F',GREEN:'#46C98B',WALL:'#2B1757',WALL2:'#321C63',FLOOR:'#1E0F40',WOOD:'#4A2C7A',BLUSH:'#FF8FB1'};
K.CORAL=K.PINK;
const FONT='Bric', FONT2='DMS';
// ---------- util ----------
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), lerp=(a,b,k)=>a+(b-a)*k;
const eo=x=>1-Math.pow(1-clamp(x),3), ei=x=>Math.pow(clamp(x),3), eio=x=>{x=clamp(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const back=x=>{x=clamp(x);const c1=2.2,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const f1=x=>Math.round(x*10)/10;
let REC=null;
function pop(t,t0,d=.34){if(REC&&isFinite(t0))REC.push(['pop',t0]);return t<t0?0:back((t-t0)/d)}
function noise(t,s){return Math.sin(t*37.1+s)*.6+Math.sin(t*61.7+s*2.3)*.4}
function rnd(seed){let a=seed*9301+49297;return()=>{a=(a*16807)%2147483647;return a/2147483647}}
// ---------- desenho (vetor chapado, contorno roxo-escuro, sombra deslocada) ----------
const SW=5;
const S=(d,f,ex='')=>(f==='none'?'':`<path d="${d}" fill="#0A0518" opacity=".28" transform="translate(4 7)"/>`)+`<path d="${d}" fill="${f}" ${ex} stroke="${K.INK}" stroke-width="${SW}" stroke-linejoin="round" stroke-linecap="round"/>`;
const F=(d,f,ex='')=>`<path d="${d}" ${ex} fill="${f}"/>`;
const Ln=(d,c=K.INK,w=SW,ex='')=>`<path d="${d}" ${ex} stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const limb=(d,w,f)=>Ln(d,K.INK,w+SW*2)+Ln(d,f,w);
const ell=(cx,cy,rx,ry)=>`M${f1(cx-rx)} ${f1(cy)}a${f1(rx)} ${f1(ry)} 0 1 0 ${f1(2*rx)} 0a${f1(rx)} ${f1(ry)} 0 1 0 ${f1(-2*rx)} 0Z`;
const circ=(cx,cy,r)=>ell(cx,cy,r,r);
const rrp=(x,y,w,h,r)=>{r=Math.min(r,w/2,h/2);return `M${f1(x+r)} ${f1(y)}H${f1(x+w-r)}Q${f1(x+w)} ${f1(y)} ${f1(x+w)} ${f1(y+r)}V${f1(y+h-r)}Q${f1(x+w)} ${f1(y+h)} ${f1(x+w-r)} ${f1(y+h)}H${f1(x+r)}Q${f1(x)} ${f1(y+h)} ${f1(x)} ${f1(y+h-r)}V${f1(y+r)}Q${f1(x)} ${f1(y)} ${f1(x+r)} ${f1(y)}Z`};
const G=(tr,inner,ex='')=>`<g transform="${tr}" ${ex}>${inner}</g>`;
const TX=(x,y,s,size,fill=K.INK,anchor='middle',ex='',fam=FONT,wt=800)=>`<text x="${f1(x)}" y="${f1(y)}" font-family="${fam}" font-weight="${wt}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" ${ex}>${s}</text>`;
// texto com contorno (para títulos sobre o céu)
const TXO=(x,y,s,size,fill=K.WHITE,stroke=K.INK,sw=12)=>TX(x,y,s,size,fill,'middle',`stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" paint-order="stroke"`);
function PG(t,t0,x,y,inner,o={}){const k=pop(t,t0,o.d||.34);if(k<=0)return '';const rot=(o.rot||0)+(o.spin?(1-clamp((t-t0)/.3))*o.spin:0);
  const bob=o.bob?Math.sin((t-t0)*o.bob*6.28)*(o.bobA||6):0;
  return `<g transform="translate(${f1(x)} ${f1(y+bob)}) rotate(${f1(rot)}) scale(${(k*(o.s||1)).toFixed(3)})" opacity="${clamp((t-t0)/.08)}">${inner}</g>`}
// ---------- efeitos ----------
function burst(x,y,r,n,t,c=K.GOLD,len=34){let s='';const fl=Math.floor(t*9)%2;for(let i=0;i<n;i++){const a=(i/n)*Math.PI*2+(fl?.12:0)-Math.PI/2;
  const r0=r+(fl?6:0),l=len*(fl?.85:1);s+=Ln(`M${f1(x+Math.cos(a)*r0)} ${f1(y+Math.sin(a)*r0)}L${f1(x+Math.cos(a)*(r0+l))} ${f1(y+Math.sin(a)*(r0+l))}`,c,7)}return s}
function star4(x,y,r,c){const q=r*.22;return `M${f1(x)} ${f1(y-r)}Q${f1(x+q)} ${f1(y-q)} ${f1(x+r)} ${f1(y)}Q${f1(x+q)} ${f1(y+q)} ${f1(x)} ${f1(y+r)}Q${f1(x-q)} ${f1(y+q)} ${f1(x-r)} ${f1(y)}Q${f1(x-q)} ${f1(y-q)} ${f1(x)} ${f1(y-r)}Z`}
function sparkle(x,y,s,t,ph=0,c=K.GOLD){const k=.6+.4*Math.sin(t*6+ph);return F(star4(x,y,30*s*k,c),c)}
function bubble(w,h,inner,tail='bl',fill=K.WHITE){const tl={bl:`M${-w*.28} ${h/2-4}L${-w*.42} ${h/2+46}L${-w*.1} ${h/2-4}`,br:`M${w*.1} ${h/2-4}L${w*.42} ${h/2+46}L${w*.28} ${h/2-4}`,
  b:`M${-w*.08} ${h/2-4}L${0} ${h/2+50}L${w*.1} ${h/2-4}`}[tail]||'';return S(rrp(-w/2,-h/2,w,h,Math.min(60,h*.48))+tl,fill)+inner}
function thought(w,h,inner,dir=-1){return S(circ(dir*w*.42,h/2+40,16),K.WHITE)+S(circ(dir*w*.52,h/2+80,10),K.WHITE)+S(ell(0,0,w/2,h/2),K.WHITE)+inner}
function check(r=34){return S(circ(0,0,r),K.TEAL)+Ln(`M${-r*.45} ${r*.02}L${-r*.1} ${r*.36}L${r*.48} ${-r*.34}`,K.WHITE,r*.26)}
function cross(r=34,c=K.PINK){return S(circ(0,0,r),c)+Ln(`M${-r*.38} ${-r*.38}L${r*.38} ${r*.38}M${r*.38} ${-r*.38}L${-r*.38} ${r*.38}`,K.WHITE,r*.26)}
function bigX(s=200,c=K.PINK){return Ln(`M${-s} ${-s}L${s} ${s}M${s} ${-s}L${-s} ${s}`,K.INK,s*.34)+Ln(`M${-s} ${-s}L${s} ${s}M${s} ${-s}L${-s} ${s}`,c,s*.22)}
const _cv=document.createElement('canvas').getContext('2d');
function measure(s,size,wt=800,fam=FONT){_cv.font=`${wt} ${size}px ${fam}`;return _cv.measureText(s).width}
function pill(txt,size=44,fill=K.WHITE,col){col=col||(fill===K.WHITE||fill===K.GOLD||fill===K.CREAM?K.INK:K.WHITE);const w=measure(txt,size)+size*1.1,h=size*1.55;return S(rrp(-w/2,-h/2,w,h,h/2),fill)+TX(0,size*.35,txt,size,col)}
function card(w,h,inner,fill=K.CREAM){return S(rrp(-w/2,-h/2,w,h,40),fill)+inner}
// ---------- signos ----------
const SIG={aries:['♈','Áries'],touro:['♉','Touro'],gemeos:['♊','Gêmeos'],cancer:['♋','Câncer'],leao:['♌','Leão'],virgem:['♍','Virgem'],
  libra:['♎','Libra'],escorpiao:['♏','Escorpião'],sagitario:['♐','Sagitário'],capricornio:['♑','Capricórnio'],aquario:['♒','Aquário'],peixes:['♓','Peixes']};
// medalha do signo: círculo dourado com o símbolo; label = nome embaixo (pílula)
function signo(id,o={}){const [g,n]=SIG[id];const r=o.r||120,t=o.t||0;let s='';
  s+=S(circ(0,0,r),o.fill||K.GOLD)+Ln(circ(0,0,r*.82),K.INK,4,'opacity=".35"');
  s+=TX(0,r*.36,g+'\uFE0E',r*1.05,K.INK,'middle','',"'DejaVu Sans'",700);
  if(o.label!==false)s+=G(`translate(0 ${r+52})`,pill(n,o.ls||46,K.WHITE));
  return s}
// ---------- mascote: a Lua de olhar de canto ----------
// face: smirk (olhar de canto, padrão) | shock | laugh | wink | judge | sad | love
function lua(o={}){const t=o.t||0,face=o.face||'smirk';const r=150;let s='';
  s+=S(circ(0,0,r),K.GOLD)+F(`M0 ${-r} a${r} ${r} 0 0 1 0 ${2*r} a${r*.9} ${r} 0 0 0 0 ${-2*r}z`,K.GOLD2,'opacity=".5"');
  s+=F(circ(-80,-78,17),'#F2B52A')+F(circ(76,96,14),'#F2B52A')+F(circ(-56,102,9),'#F2B52A')+F(circ(92,-86,10),'#F2B52A');
  const look=face==='smirk'||face==='judge'?Math.sin(t*1.3)*4+10:0;
  const blink=(t*1000)%3300<110&&face!=='laugh'&&face!=='wink';
  const ey=-8;
  // sobrancelhas
  if(face==='shock')s+=Ln('M-92 -78Q-60 -98 -26 -82M26 -82Q60 -98 92 -78',K.INK,12);
  else if(face==='sad')s+=Ln('M-92 -60Q-60 -74 -30 -86M30 -86Q60 -74 92 -60',K.INK,12);
  else if(face==='laugh'||face==='love')s+=Ln('M-90 -72Q-60 -88 -30 -74M30 -74Q60 -88 90 -72',K.INK,12);
  else s+=Ln('M-92 -58Q-62 -66 -30 -56',K.INK,12)+Ln('M28 -70Q62 -108 96 -82',K.INK,12);
  // olhos
  if(face==='shock'){s+=S(circ(-56,ey,28),K.WHITE)+F(circ(-56,ey,12),K.INK)+S(circ(56,ey,28),K.WHITE)+F(circ(56,ey,12),K.INK)}
  else if(face==='laugh')s+=Ln('M-82 -2Q-58 -26 -32 -2M32 -2Q58 -26 82 -2',K.INK,11);
  else if(face==='love'){s+=G('translate(-56 -6) scale(.36)',IC.heart(K.PINK))+G('translate(56 -6) scale(.36)',IC.heart(K.PINK))}
  else if(face==='wink'){s+=Ln('M-82 -4Q-58 -18 -32 -4',K.INK,11)+`<path d="M30 -10h56a28 22 0 0 1 -56 0z" fill="#fff"/>`+F(circ(60+look*.5,0,11),K.INK)+Ln('M26 -10H90',K.INK,10)}
  else if(blink)s+=Ln('M-84 -2H-28M28 -6H90',K.INK,10);
  else{s+=`<path d="M-86 -2h58a29 24 0 0 1 -58 0z" fill="#fff"/><path d="M28 -8h64a32 28 0 0 1 -64 0z" fill="#fff"/>`;
    s+=F(circ(-57+look,10,11),K.INK)+F(circ(60+look,8,12),K.INK)+Ln('M-90 -2H-24M24 -8H96',K.INK,10)}
  // bochechas
  s+=F(ell(-86,60,24,14),K.PINK,'opacity=".45"')+F(ell(86,58,24,14),K.PINK,'opacity=".45"');
  // boca
  if(face==='shock')s+=S(ell(0,72,18,24),'#5A1E3A');
  else if(face==='laugh'||face==='love')s+=S('M-44 52Q0 118 44 52Z','#5A1E3A')+F('M-24 76Q0 96 24 76Q0 84 -24 76Z',K.PINK);
  else if(face==='sad')s+=Ln('M-30 84Q0 60 30 84',K.INK,10);
  else if(face==='judge')s+=Ln('M-24 74H30',K.INK,10);
  else s+=Ln('M-34 72Q8 92 46 58',K.INK,10)+Ln('M40 52Q50 56 52 68',K.INK,7);
  const k=o.s||1;return `<g transform="scale(${k}) rotate(${(Math.sin(t*1.6)*2).toFixed(2)})">${s}</g>`}
// ---------- personagem: pessoa (adulto jovem) ----------
// origem nos pés. pose: stand | phone | shock | shrug | point | wave | chin | arms (braços cruzados) | type (digitando)
// face: calm | smile | shock | worry | think | bored | smug | laugh
// look: {hair:'curto'|'longo'|'cacho'|'coque', hc, shirt, pants, skin}
const LOOKS={
  a:{hair:'longo',hc:'#2A1A14',shirt:K.PINK,pants:'#2E2A6B',skin:'#F2C6A0'},
  b:{hair:'curto',hc:'#1C1210',shirt:K.TEAL,pants:'#2B2448',skin:'#C98B62'},
  c:{hair:'cacho',hc:'#2A1810',shirt:K.GOLD,pants:'#3A2C70',skin:'#8D5A3B'},
  d:{hair:'coque',hc:'#7A3E1C',shirt:K.LILAC,pants:'#23204A',skin:'#F6D2B6'},
  e:{hair:'curto',hc:'#E8C36A',shirt:K.SKY,pants:'#2E2A6B',skin:'#F2C6A0'}};
function pessoa(o={}){const t=o.t||0,face=o.face||'calm',pose=o.pose||'stand';const L=Object.assign({},LOOKS[o.look||'a'],o.lk||{});let s='';const br=Math.sin(t*2.2)*2.5;
  const SK=L.skin;
  s+=S('M-66 -400L-62 -40H-10L-4 -400Z',L.pants)+S('M4 -400L10 -40H62L66 -400Z',L.pants)+S(ell(-42,-24,44,24),K.WHITE)+S(ell(42,-24,44,24),K.WHITE);
  const hy=-770+br;
  if(L.hair==='coque')s+=S(circ(0,hy-92,40),L.hc);
  if(L.hair==='longo')s+=S(`M-84 ${hy}Q-96 ${hy+150} -70 ${hy+200}H70Q96 ${hy+150} 84 ${hy}Z`,L.hc);
  s+=S(rrp(-22,-712+br,44,70,10),SK);
  s+=S(`M-104 ${-600+br}Q-108 ${-652+br} -62 ${-660+br}H62Q108 ${-652+br} 104 ${-600+br}L100 -386Q0 -370 -100 -386Z`,L.shirt);
  const sh=[-98,-636+br],shr=[98,-636+br];
  const P={stand:[[-132,-520],[-128,-400],[132,-520],[128,-400]],phone:[[-132,-520],[-128,-400],[110,-500],[40,-610]],
    type:[[-110,-500],[-30,-600],[110,-500],[40,-610]],
    shock:[[-160,-610],[-62,-742],[160,-610],[62,-742]],shrug:[[-170,-560],[-190,-660],[170,-560],[190,-660]],
    chin:[[-110,-500],[34,-470],[124,-560],[20,-694]],point:[[-132,-520],[-128,-400],[176,-660],[210,-830]],
    wave:[[-132,-520],[-128,-400],[170,-640],[176,-800+Math.sin(t*8)*20]],arms:[[-120,-480],[70,-500],[120,-480],[-70,-520]]}[pose]||[[-132,-520],[-128,-400],[132,-520],[128,-400]];
  const arm=(a,e,h)=>limb(`M${a[0]} ${a[1]}Q${e[0]} ${e[1]} ${h[0]} ${h[1]}`,46,L.shirt)+S(circ(h[0],h[1],23),SK);
  s+=arm(sh,P[0],P[1]);s+=arm(shr,P[2],P[3]);
  if(pose==='phone'||pose==='type'){const tap=pose==='type'?Math.sin(t*18)*4:0;s+=G(`translate(14 ${-650+br}) rotate(-8)`,S(rrp(-44,-80,88,150,16),'#1E1A33')+F(rrp(-34,-68,68,120,8),K.LILAC)+F(rrp(-24,-50,40,14,7),K.WHITE)+F(rrp(-14,-28,40,14,7),K.GOLD))+S(circ(40,-610+tap,23),SK)}
  // cabeça
  s+=S(circ(-74,hy+8,15),SK)+S(circ(74,hy+8,15),SK)+S(circ(0,hy,76),SK);
  if(L.hair==='cacho'){let c='';for(let i=0;i<9;i++){const a=Math.PI*(1+i/8);c+=circ(f1(Math.cos(a)*78),f1(hy+Math.sin(a)*70-18),30)}s+=S(c,L.hc)}
  else if(L.hair==='curto')s+=S(`M-80 ${hy-6}Q-84 ${hy-92} 0 ${hy-94}Q84 ${hy-92} 80 ${hy-6}Q64 ${hy-50} 20 ${hy-54}Q-30 ${hy-44} -80 ${hy-6}Z`,L.hc);
  else s+=S(`M-80 ${hy+6}Q-88 ${hy-86} 0 ${hy-88}Q88 ${hy-86} 80 ${hy+6}Q70 ${hy-38} 30 ${hy-46}Q-10 ${hy-30} -44 ${hy-50}Q-70 ${hy-30} -80 ${hy+6}Z`,L.hc);
  const ey=hy+4,ex=27;let fc='';const lookDown=pose==='phone'||pose==='type'?6:0;
  const blink=(t*1000)%3700<120&&!['laugh','bored'].includes(face);
  if(face==='laugh'||blink)fc+=Ln(`M${-ex-11} ${ey+2}Q${-ex} ${ey-8} ${-ex+11} ${ey+2}M${ex-11} ${ey+2}Q${ex} ${ey-8} ${ex+11} ${ey+2}`,K.INK,5);
  else if(face==='shock')fc+=S(circ(-ex,ey,13),K.WHITE)+F(circ(-ex,ey,6),K.INK)+S(circ(ex,ey,13),K.WHITE)+F(circ(ex,ey,6),K.INK);
  else if(face==='bored')fc+=Ln(`M${-ex-11} ${ey}H${-ex+11}M${ex-11} ${ey}H${ex+11}`,K.INK,5)+F(circ(-ex,ey+5,5),K.INK)+F(circ(ex,ey+5,5),K.INK);
  else if(face==='smug')fc+=F(circ(-ex+6,ey,6.5),K.INK)+F(circ(ex+6,ey,6.5),K.INK)+Ln(`M${-ex-12} ${ey-4}H${-ex+12}M${ex-12} ${ey-4}H${ex+12}`,K.INK,5);
  else fc+=F(circ(-ex,ey+lookDown,6.5),K.INK)+F(circ(ex,ey+lookDown,6.5),K.INK);
  if(face==='worry'||face==='shock')fc+=Ln(`M${-ex-14} ${ey-22}L${-ex+10} ${ey-30}M${ex+14} ${ey-22}L${ex-10} ${ey-30}`,L.hc==='#E8C36A'?'#8A6A2A':K.INK,5);
  else if(face==='think'||face==='smug')fc+=Ln(`M${-ex-14} ${ey-28}Q${-ex} ${ey-36} ${-ex+12} ${ey-28}M${ex-12} ${ey-20}L${ex+14} ${ey-22}`,K.INK,5);
  fc+=F(ell(-46,ey+24,14,9),K.BLUSH,'opacity=".6"')+F(ell(46,ey+24,14,9),K.BLUSH,'opacity=".6"');
  const my=hy+38;
  if(face==='shock')fc+=S(ell(0,my+4,13,17),'#5A1E3A');
  else if(face==='smile'||face==='laugh')fc+=S(`M-20 ${my-4}Q0 ${my+20} 20 ${my-4}Z`,'#5A1E3A');
  else if(face==='worry')fc+=Ln(`M-14 ${my+4}Q-6 ${my-2} 0 ${my+3}Q6 ${my+8} 14 ${my+2}`,K.INK,4.5);
  else if(face==='smug')fc+=Ln(`M-12 ${my+2}Q6 ${my+8} 18 ${my-6}`,K.INK,4.5);
  else if(face==='bored'||face==='think')fc+=Ln(`M-10 ${my+2}H12`,K.INK,4.5);
  else fc+=Ln(`M-12 ${my}Q0 ${my+8} 12 ${my}`,K.INK,4.5);
  s+=fc;
  if(pose==='shock')s+=S(circ(P[1][0],P[1][1],23),SK)+S(circ(P[3][0],P[3][1],23),SK);
  if(pose==='chin')s+=S(circ(P[3][0],P[3][1],23),SK);
  return `<g transform="rotate(${(Math.sin(t*1.7)*1.3).toFixed(2)})">${s}</g>`}
// ---------- ícones (centrados em 0,0; ~120 px) ----------
const IC={
  heart(c=K.PINK){return S('M0 50C-70 0 -70 -56 -30 -56C-12 -56 0 -40 0 -30C0 -40 12 -56 30 -56C70 -56 70 0 0 50Z',c)},
  broken(){return S('M0 50C-70 0 -70 -56 -30 -56C-12 -56 0 -40 0 -30L-10 -6L8 10L-6 30Z',K.PINK)+S('M8 54C70 4 74 -52 34 -52C18 -52 8 -38 6 -28L-2 -6L16 10L2 32Z',K.PINK)},
  send(){return S('M-56 -10L56 -54L20 56L4 10Z',K.SKY)+Ln('M4 10L56 -54',K.INK,4)},
  plus(){return S(circ(0,0,50),K.TEAL)+Ln('M-22 0H22M0 -22V22',K.WHITE,12)},
  comment(){return S('M-80 -56H80Q96 -56 96 -40V24Q96 40 80 40H-20L-52 72L-46 40H-80Q-96 40 -96 24V-40Q-96 -56 -80 -56Z',K.WHITE)+F(circ(-40,-8,9),K.INK)+F(circ(0,-8,9),K.INK)+F(circ(40,-8,9),K.INK)},
  phone(scr=K.LILAC){return S(rrp(-56,-100,112,200,20),'#1E1A33')+F(rrp(-44,-84,88,160,10),scr)+F(rrp(-16,-96,32,6,3),'#000')},
  plane(){return G('rotate(-30)',S('M-90 0Q-90 -14 -70 -14H50Q90 -14 96 0Q90 14 50 14H-70Q-90 14 -90 0Z',K.WHITE)+S('M-10 -12L-50 -76H-24L30 -12Z',K.SKY)+S('M-10 12L-50 76H-24L30 12Z',K.SKY)+S('M-78 -10L-96 -40H-80L-60 -10Z',K.SKY)+F(circ(56,-2,6),K.INK))},
  mala(){return S(rrp(-74,-50,148,110,16),K.PINK)+S(rrp(-28,-76,56,34,10),'none')+Ln(rrp(-28,-76,56,34,10),K.INK,8)+Ln('M-40 -50V60M40 -50V60',K.PINK2,10)+F(circ(-46,72,10),K.INK)+F(circ(46,72,10),K.INK)},
  ticket(){return S('M-90 -44H90V-14A16 16 0 0 0 90 14V44H-90V14A16 16 0 0 0 -90 -14Z',K.GOLD)+Ln('M40 -40V40',K.INK,4,'stroke-dasharray="8 8"')+G('translate(-24 0) scale(.42)',IC.plane())},
  ghost(){return S('M-56 60V-10Q-56 -70 0 -70Q56 -70 56 -10V60L36 44L18 60L0 44L-18 60L-36 44Z',K.WHITE)+F(ell(-20,-12,9,13),K.INK)+F(ell(20,-12,9,13),K.INK)},
  dots(t=0){return S(rrp(-80,-40,160,80,40),K.WHITE)+[-36,0,36].map((x,i)=>F(circ(x,-6*Math.max(0,Math.sin(t*9-i)),11),K.GREY)).join('')},
  vistoDuplo(){return Ln('M-46 0L-26 20L10 -22M-10 18L-4 22L34 -22',K.SKY,10)},
  brain(){return S('M-10 -66Q-60 -74 -70 -30Q-96 -8 -70 26Q-66 64 -20 60Q0 72 20 60Q66 64 70 26Q96 -8 70 -30Q60 -74 10 -66Z',K.PINK)+Ln('M0 -60V56M-40 -30Q-20 -16 -36 6M40 -30Q20 -16 36 6M-50 30Q-30 26 -24 42M50 30Q30 26 24 42',K.PINK2,6)},
  fire(){return S('M0 70Q-60 60 -56 4Q-52 -40 -16 -70Q-20 -30 6 -20Q14 -54 40 -64Q30 -24 56 4Q62 60 0 70Z',K.PINK)+S('M0 66Q-30 58 -26 26Q-22 0 0 -16Q4 14 26 22Q30 58 0 66Z',K.GOLD)},
  crown(){return S('M-80 40L-90 -40L-40 0L0 -60L40 0L90 -40L80 40Z',K.GOLD)+S(rrp(-84,36,168,28,10),K.GOLD2)+F(circ(0,-60,10),K.PINK)+F(circ(-90,-40,10),K.PINK)+F(circ(90,-40,10),K.PINK)},
  clock(h=3){const a=h/12*Math.PI*2;return S(circ(0,0,64),K.WHITE)+Ln(`M0 0L${f1(Math.sin(a)*34)} ${f1(-Math.cos(a)*34)}`,K.INK,9)+Ln('M0 0L0 -48',K.INK,6)+F(circ(0,0,7),K.INK)},
  planet(c=K.LILAC){return S(circ(0,0,60),c)+S('M-104 18Q0 -40 104 -18Q110 -4 98 2Q0 -20 -98 36Q-110 32 -104 18Z',K.GOLD)},
  moonC(){return S('M30 -70A74 74 0 1 0 30 70A56 56 0 1 1 30 -70Z',K.GOLD)},
  sun(){let s='';for(let i=0;i<10;i++){const a=i*Math.PI/5;s+=Ln(`M${f1(Math.cos(a)*74)} ${f1(Math.sin(a)*74)}L${f1(Math.cos(a)*100)} ${f1(Math.sin(a)*100)}`,K.GOLD,12)}return s+S(circ(0,0,60),K.GOLD)},
  tabs(n=5){let s='';for(let i=n-1;i>=0;i--){s+=G(`translate(${i*22-44} ${-i*22+44})`,bubble(170,70,F(rrp(-60,-14,90,12,6),K.GREY)+F(rrp(-60,6,60,12,6),K.LILAC),'bl'))}return s},
  ring(){return Ln(circ(0,14,48),K.GOLD,16)+S('M-22 -40L0 -70L22 -40L0 -28Z',K.SKY)},
  coffee(){return S('M-48 -40H40V30Q40 60 0 60H-8Q-48 60 -48 30Z',K.WHITE)+S('M40 -24Q70 -24 68 4Q66 24 40 22','none')+Ln('M40 -24Q70 -24 68 4Q66 24 40 22',K.INK,10)+F(ell(-4,-40,44,10),'#7A4A2A')},
  alarm(){return S(circ(0,10,60),K.PINK)+S(circ(0,10,46),K.WHITE)+Ln('M0 10V-18M0 10L20 22',K.INK,7)+S(circ(-48,-48,20),K.PINK)+S(circ(48,-48,20),K.PINK)}
};
// ---------- cenários ----------
const FY=1520;
// céu: gradiente roxo + estrelas que piscam; o: {hue: 0..1 desloca a cor, moon:{x,y}, planets}
function ceu(t,o={}){let s=`<defs><linearGradient id="gceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.top||K.BG1}"/><stop offset=".6" stop-color="${o.mid||K.BG2}"/><stop offset="1" stop-color="${o.bot||K.BG3}"/></linearGradient></defs>`;
  s+=`<rect x="-1200" y="-900" width="3500" height="4100" fill="url(#gceu)"/>`;
  const r=rnd(o.seed||7);let d='';for(let i=0;i<150;i++){const x=-500+r()*2100,y=-500+r()*2900,rr=1.5+r()*3.5,ph=r()*6;d+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${rr.toFixed(1)}" fill="#fff" opacity="${(.25+.45*(.5+.5*Math.sin(t*2+ph))).toFixed(2)}"/>`}s+=d;
  const r2=rnd((o.seed||7)+3);for(let i=0;i<9;i++){const x=-200+r2()*1500,y=-200+r2()*2300;s+=sparkle(x,y,.5+r2()*.6,t,i*1.7,[K.GOLD,K.LILAC,K.PINK][i%3])}
  if(o.moon)s+=G(`translate(${o.moon.x} ${o.moon.y}) scale(${o.moon.s||1})`,IC.moonC());
  if(o.planet)s+=G(`translate(${o.planet.x} ${o.planet.y}) scale(${o.planet.s||1}) rotate(${f1(Math.sin(t*.8)*4)})`,IC.planet(o.planet.c));
  if(o.chao)s+=F(`M-1200 ${FY}Q540 ${FY-60} 2300 ${FY}V3200H-1200Z`,'#1A0C38')+Ln(`M-1200 ${FY}Q540 ${FY-60} 2300 ${FY}`,K.LILAC2,5,'opacity=".6"');
  return s}
// quarto à noite: parede roxa, janela com lua, cama
function quarto(t,o={}){let s=F('M-1200 -900H2300V1520H-1200Z',K.WALL);let st='';for(let x=-1200;x<2300;x+=96)st+=`M${x} -900h44V1520h-44Z`;s+=F(st,K.WALL2);
  const wx=o.wx??120,wy=o.wy??380;s+=S(rrp(wx-14,wy-14,318,348,12),K.LILAC2)+`<rect x="${wx}" y="${wy}" width="290" height="320" rx="6" fill="#120830"/>`;
  const r=rnd(3);for(let i=0;i<18;i++)s+=`<circle cx="${(wx+10+r()*270).toFixed(0)}" cy="${(wy+10+r()*300).toFixed(0)}" r="${(1.5+r()*2.5).toFixed(1)}" fill="#fff" opacity="${(.4+.5*Math.sin(t*2+i)).toFixed(2)}"/>`;
  s+=G(`translate(${wx+200} ${wy+100}) scale(.6)`,IC.moonC())+Ln(`M${wx+145} ${wy}V${wy+320}M${wx} ${wy+160}H${wx+290}`,K.LILAC2,12);
  s+=F('M-1200 1520H2300V3200H-1200Z',K.FLOOR);let pl='';for(let i=0;i<9;i++)pl+=`M-1200 ${1570+i*70}H2300`;s+=Ln(pl,'#2A1656',5,'stroke-dasharray="60 26"');
  if(o.cama!==false)s+=S(rrp(560,1250,520,270,30),K.WOOD)+S(rrp(580,1190,480,120,40),K.LILAC)+S(rrp(600,1150,170,90,30),K.CREAM);
  if(o.luz)s+=F(ell(540,1300,600,500),K.GOLD,'opacity=".06"');
  return s}
// tela de celular grande com conversa. msgs: [{de:'eu'|'ele', txt, at, w}] ; o: {nome, t, visto:at, digitando:[t0,t1]}
function celular(o={}){const t=o.t||0,w=600,h=1000;let s=S(rrp(-w/2-24,-h/2-24,w+48,h+48,64),'#1E1A33')+F(rrp(-w/2,-h/2,w,h,44),'#F3EEFF');
  s+=F(rrp(-w/2,-h/2,w,120,44),K.LILAC)+F(`M${-w/2} ${-h/2+70}H${w/2}V${-h/2+120}H${-w/2}Z`,K.LILAC);
  s+=S(circ(-w/2+70,-h/2+62,34),K.GOLD)+TX(-w/2+120,-h/2+74,o.nome||'Contato',38,K.INK,'start');
  let y=-h/2+180;(o.msgs||[]).forEach(m=>{if(t<(m.at??0))return;const k=back(clamp((t-(m.at??0))/.3));const mw=Math.min(w-100,measure(m.txt,42,700,FONT2)+70);
    const x=m.de==='eu'?w/2-30-mw:-w/2+30;const g=F(rrp(0,0,mw,90,36),m.de==='eu'?K.PINK:K.WHITE,'stroke="#d8cff5" stroke-width="2"')+TX(35,60,m.txt,42,m.de==='eu'?K.WHITE:K.INK,'start','',FONT2,700);
    s+=`<g transform="translate(${f1(x+mw/2)} ${f1(y+37)}) scale(${k.toFixed(3)}) translate(${f1(-mw/2)} -37)">${g}</g>`;
    if(m.de==='eu'&&o.visto!=null&&t>=o.visto&&m===o.msgs.filter(q=>q.de==='eu').slice(-1)[0])s+=G(`translate(${w/2-70} ${y+100}) scale(.5)`,IC.vistoDuplo())+TX(w/2-110,y+110,'visto',24,K.GREY,'end','',FONT2,700);
    y+=124});
  if(o.digitando&&t>=o.digitando[0]&&t<o.digitando[1])s+=G(`translate(${-w/2+120} ${y+30}) scale(.7)`,IC.dots(t));
  return s}
// ---------- legenda karaokê (texto branco grosso com contorno; palavra falada em dourado; alerta em rosa) ----------
const CAP={size:68,y:1330};
function tokens(str){const out=[];str.split(' ').filter(Boolean).forEach(w=>{let alert=false;if(/~/.test(w)){alert=true;w=w.replace(/~/g,'')}out.push({w,alert})});return out}
function chunks(toks){const cs=[];let cur=[];toks.forEach((tk,i)=>{cur.push(i);if(cur.length===3||/[,.?!:]$/.test(tk.w)){cs.push(cur);cur=[]}});if(cur.length)cs.push(cur);
  for(let i=1;i<cs.length;i++)if(cs[i].length===1&&cs[i-1].length===3&&!/[,.?!:]$/.test(toks[cs[i-1][2]].w)){cs[i].unshift(cs[i-1].pop())}
  return cs}
function wordTimes(toks,P,D){const wts=toks.map(tk=>tk.w.replace(/[^\wÀ-ÿ]/g,'').length+1.6+(/[,:]$/.test(tk.w)?2.2:0));const tot=wts.reduce((a,b)=>a+b,0);let c=0;return wts.map(w=>{const t=P+D*.96*c/tot;c+=w;return t})}
function drawCaption(t,sc,tm){let cur=null;
  sc.caps.forEach((str,p)=>{if(tm.P[p]==null)return;const toks=tokens(str),wt=wordTimes(toks,tm.P[p],tm.D[p]);chunks(toks).forEach(ci=>{const cs=wt[ci[0]];if(t>=cs-.02)cur={toks,wt,ci,cs,p}})});
  if(!cur)return '';const {toks,wt,ci,cs}=cur;let size=sc.capSize||CAP.size;const y=sc.capY??CAP.y;
  let ws=ci.map(i=>measure(toks[i].w,size));const gap=size*.28;let tw=ws.reduce((a,b)=>a+b,0)+gap*(ci.length-1);
  if(tw>960){const k=960/tw;size*=k;ws=ws.map(x=>x*k);tw=960}
  let act=-1;ci.forEach((i,j)=>{if(t>=wt[i]-.02)act=j});
  const k=clamp((t-cs)/.12);let s='';let x=540-tw/2;
  ci.forEach((i,j)=>{const al=toks[i].alert;const on=j<=act;const col=j===act?(al?K.PINK:K.GOLD):(al&&on?K.PINK:K.WHITE);
    const sz=j===act?size*1.06:size;
    s+=`<text x="${f1(x+ws[j]/2)}" y="${y}" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="${f1(sz)}" fill="${col}" stroke="${K.INK}" stroke-width="15" stroke-linejoin="round" paint-order="stroke">${toks[i].w}</text>`;x+=ws[j]+gap});
  const sc2=.9+.1*back(k);return `<g opacity="${k}" transform="translate(540 ${y}) scale(${sc2.toFixed(3)}) translate(-540 ${-y+(1-k)*16})">${s}</g>`}
// ---------- tempo ----------
const LEAD=.08,GAP=.12,TAIL=.22;
let TM=[],DUR=[];
function estDur(str){return str.split(' ').length*.31+.25}
function buildTiming(){TM=SC.map((sc,si)=>{const n=window.NARR&&window.NARR[si];const P=[],D=[];
  if(n){sc.caps.forEach((c,p)=>{P.push(n.t0[String(p)]);D.push((n.d&&n.d[p])||estDur(c))});return {P,D,dur:n.dur}}
  let t=LEAD;sc.caps.forEach(c=>{P.push(t);const d=estDur(c);D.push(d);t+=d+GAP});return {P,D,dur:t-GAP+TAIL+(sc.hold||0)}});DUR=TM.map(x=>Math.round(x.dur*100)/100)}
// ---------- câmera ----------
function camAt(t,keys,o={}){let c={x:540,y:960,z:1,r:0};if(keys&&keys.length){c={x:keys[0][1],y:keys[0][2],z:keys[0][3],r:0};
  for(let i=1;i<keys.length;i++){const [kt,x,y,z,d=.22]=keys[i];if(t<kt)break;const k=eio((t-kt)/d);c={x:lerp(c.x,x,k),y:lerp(c.y,y,k),z:lerp(c.z,z,k),r:0}}}
  c.z*=1+(o.push??.018)*t;
  (o.kicks||[]).forEach(kt=>{if(isFinite(kt)&&t>=kt)c.z*=1+.05*Math.exp(-(t-kt)*9)});
  let sx=0,sy=0,sr=0;(o.shakes||[]).forEach(([st,a])=>{if(REC&&isFinite(st))REC.push(['hit',st]);if(t>=st){const e=a*Math.exp(-(t-st)*7);sx+=e*noise(t,1);sy+=e*noise(t,4);sr+=e*.05*noise(t,9)}});
  c.x+=sx;c.y+=sy;c.r+=sr;return c}
function tickCam(keysFn,optFn){return (t,c)=>camAt(t,keysFn(c),optFn?optFn(c):{})}
// ---------- quadro ----------
let SVG;
function frame(si,t){const sc=SC[si],tm=TM[si];const ctx={t,dur:tm.dur,P:p=>tm.P[p],E:p=>tm.P[p]+tm.D[p],
  w:(p,i)=>{const toks=tokens(sc.caps[p]);return wordTimes(toks,tm.P[p],tm.D[p])[Math.min(i,toks.length-1)]}};
  const world=sc.draw(t,ctx);let cam=sc.cam?sc.cam(t,ctx):{x:540,y:960,z:1,r:0};
  let ox=0,oy=0,blur=0,zz=1;const WI=.2,WO=.12;const dir=sc.inDir||'R';
  if(si>0&&t<WI){const k=1-eo(t/WI);if(dir==='Z'){zz=1+k*.9;blur=k*14}else{const m=k*900;if(dir==='R')ox=m;else if(dir==='L')ox=-m;else if(dir==='D')oy=m;else oy=-m;blur=k*40}}
  const nx=SC[si+1];if(nx&&t>tm.dur-WO){const k=ei((t-(tm.dur-WO))/WO);const d2=nx.inDir||'R';if(d2==='Z'){zz*=1+k*.5;blur=Math.max(blur,k*10)}else{const m=k*700;if(d2==='R')ox-=m;else if(d2==='L')ox+=m;else if(d2==='D')oy-=m;else oy+=m;blur=Math.max(blur,k*36)}}
  const horiz=(dir==='R'||dir==='L'),bx=(t<WI?(horiz?blur:0):((nx&&['R','L'].includes(nx.inDir||'R'))?blur:0)),by=blur-bx;
  const filt=blur>.5?`filter="url(#mb)"`:'';
  const tr=`translate(${f1(540+ox)} ${f1(960+oy)}) rotate(${(cam.r||0).toFixed(3)}) scale(${(cam.z*zz).toFixed(4)}) translate(${f1(-cam.x)} ${f1(-cam.y)})`;
  let s=`<defs><filter id="mb" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${f1(dir==='Z'?blur:(bx>0?bx:0))} ${f1(dir==='Z'?blur:(by>0?by:0))}"/></filter>
    <radialGradient id="vig" cx="50%" cy="46%" r="75%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#05020F" stop-opacity=".55"/></radialGradient></defs>`;
  s+=`<rect width="1080" height="1920" fill="${K.BG2}"/>`;
  s+=`<g ${filt}><g transform="${tr}">${world}</g></g><rect width="1080" height="1920" fill="url(#vig)"/>`;
  if(sc.overlay)s+=sc.overlay(t,ctx);
  s+=drawCaption(t,sc,tm);
  if(si>0&&t<.06)s+=`<rect width="1080" height="1920" fill="#fff" opacity="${(1-t/.06)*.3}"/>`;
  return s}
function seek(si,t){SVG.innerHTML=frame(si,t)}
function SFX(){const ev=[];let acc=0;SC.forEach((sc,si)=>{if(si>0)ev.push(['whoosh',acc-.08]);REC=[];const tm=TM[si];
  for(let k=0;k<=8;k++){try{frame(si,tm.dur*k/8)}catch(e){}}const seen=new Set();REC.forEach(([ty,tt])=>{const key=ty+Math.round(tt*20);if(!seen.has(key)&&tt>=0&&tt<tm.dur){seen.add(key);ev.push([ty,acc+tt])}});REC=null;acc+=tm.dur});return ev}
function start(){document.body.innerHTML='<svg id="v" xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"></svg>';SVG=document.getElementById('v');buildTiming();window.DUR=DUR;seek(0,0)}
