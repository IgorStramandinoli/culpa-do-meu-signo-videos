// ===== Culpa do Meu Signo · série "A carta do seu 2027" (canvas 1080x1920) =====
// Carregar depois de motor/motor_astral.js (usa: tokens, chunks, wordTimes, lua, easing, buildTiming). A página define V={...} (dados.js) e chama iniciar().
// Cartas: baralho de Pamela Colman Smith, 1909 (domínio público), em ../cartas/<signo>.webp, com o nome em português.
window.CANVAS=1;
const GLIFO={aries:'♈',touro:'♉',gemeos:'♊',cancer:'♋',leao:'♌',virgem:'♍',libra:'♎',escorpiao:'♏',sagitario:'♐',capricornio:'♑',aquario:'♒',peixes:'♓'};
// cor da névoa pelo elemento do signo: fogo, terra, ar, água
const NEVOA={fogo:['#7A1F3D','#5A1E6E'],terra:['#1F5A4A','#3B1F78'],ar:['#2A4A9A','#5A2E8E'],agua:['#0F5A7A','#3B1F78']};
const ELEM={aries:'fogo',leao:'fogo',sagitario:'fogo',touro:'terra',virgem:'terra',capricornio:'terra',gemeos:'ar',libra:'ar',aquario:'ar',cancer:'agua',escorpiao:'agua',peixes:'agua'};
let CV,X,IMG={},PT={},FUNDO,VERSOC,FRENTE,HALO;const CW=800;let CH=1378;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const carrega=u=>new Promise((r,j)=>{const i=new Image();i.onload=()=>i.decode().then(()=>r(i),()=>r(i));i.onerror=()=>j(u);i.src=u});
const svgImg=(inner,w,h,vb)=>carrega('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}">${inner}</svg>`));
function ouro(g,y0,y1){const l=g.createLinearGradient(0,y0,0,y1);l.addColorStop(0,'#FFF1B8');l.addColorStop(.42,'#FFC93C');l.addColorStop(.6,'#D9931E');l.addColorStop(1,'#FFE08A');return l}
function rr(g,x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
function estrela(g,x,y,r,n=4,k=.2){g.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n-Math.PI/2,q=i%2?r*k:r;g.lineTo(x+q*Math.cos(a),y+q*Math.sin(a))}g.closePath()}
function fundo(){const c=mk(1080,1920),g=c.getContext('2d');const [a,b]=NEVOA[ELEM[V.id]];const l=g.createLinearGradient(0,0,0,1920);l.addColorStop(0,'#1B0F3D');l.addColorStop(.5,'#160A33');l.addColorStop(1,'#0B0520');g.fillStyle=l;g.fillRect(0,0,1080,1920);
  g.globalCompositeOperation='lighter';[[540,760,760,a,.85],[160,300,560,b,.55],[960,1500,620,b,.5],[900,250,420,a,.35]].forEach(([x,y,r,co,o])=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,co);q.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=o;g.fillStyle=q;g.fillRect(0,0,1080,1920)});return c}
let EST=[];(()=>{const r=rnd(11);for(let i=0;i<130;i++)EST.push([r()*1080,r()*1920,1+r()*2.6,r()*6.28,r()])})();
function ceuC(t,o=1){X.drawImage(FUNDO,0,0);EST.forEach(([x,y,r,p,k])=>{X.globalAlpha=o*(.25+.6*(.5+.5*Math.sin(t*2.2+p)));X.fillStyle=k>.8?'#FFC93C':'#fff';const yy=(y-t*8*k+1920)%1920;if(k>.93){estrela(X,x,yy,r*5);X.fill()}else{X.beginPath();X.arc(x,yy,r,0,7);X.fill()}});X.globalAlpha=1}
function verso(luaImg){const c=mk(CW,CH),g=c.getContext('2d');rr(g,7,7,CW-14,CH-14,38);const l=g.createLinearGradient(0,0,CW,CH);l.addColorStop(0,'#3B1F78');l.addColorStop(1,'#1D0F42');g.fillStyle=l;g.fill();
  g.strokeStyle=ouro(g,0,CH);g.lineWidth=12;rr(g,30,30,CW-60,CH-60,26);g.stroke();g.lineWidth=4;rr(g,52,52,CW-104,CH-104,16);g.stroke();
  const cx=CW/2,cy=CH/2-20;for(let i=0;i<48;i++){const a=i*Math.PI/24,r1=i%2?262:250,r2=i%2?300:326;g.lineWidth=i%2?4:9;g.strokeStyle=i%2?'#FF4F8B':'#FFC93C';g.beginPath();g.moveTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);g.lineTo(cx+Math.cos(a)*r2,cy+Math.sin(a)*r2);g.stroke()}
  g.strokeStyle='#FFC93C';g.lineWidth=6;g.beginPath();g.arc(cx,cy,236,0,7);g.stroke();g.drawImage(luaImg,cx-225,cy-225,450,450);
  g.fillStyle='#FFC93C';[[110,110],[CW-110,110],[110,CH-110],[CW-110,CH-110]].forEach(([x,y])=>{estrela(g,x,y,44);g.fill()});[[cx,180,30],[cx,CH-300,24]].forEach(([x,y,r])=>{estrela(g,x,y,r);g.fill()});
  g.font="58px Fell";g.textAlign='center';g.fillText('Culpa do Meu Signo',cx,CH-190);return c}
function halo(){const c=mk(420,560),g=c.getContext('2d');g.filter='blur(34px)';g.fillStyle='#FFB93C';rr(g,90,90,240,380,20);g.fill();return c}
// carta: centro (x,y), largura w, ang em rad, vira 0..1 (0 = verso, 1 = frente)
function carta(x,y,w,ang,vira,br=1){const h=w*CH/CW;const c=Math.cos(vira*Math.PI),sx=Math.max(.012,Math.abs(c));const im=c>0?VERSOC:FRENTE;X.save();X.translate(x,y);X.rotate(ang);X.scale(sx,1);
  X.globalCompositeOperation='lighter';X.globalAlpha=.75*br;X.drawImage(HALO,-w*.875,-h*.74,w*1.75,h*1.48);X.globalCompositeOperation='source-over';X.globalAlpha=1;X.imageSmoothingQuality='high';X.drawImage(im,-w/2,-h/2,w,h);X.restore()}
// detalhe em tela cheia: foco (cx,cy) em px da carta, largura vista
function detalhe(t,dur,f){const k=eio(clamp(t/dur));const cx=lerp(f[0],f[3]??f[0],k),cy=lerp(f[1],f[4]??f[1],k);let w=f[2]*(1.06-.13*clamp(t/dur));const mg=26;let h=w*1920/1080;const s=1080/w;
  let x0=cx-w/2,y0=cy-h*.4;x0=clamp(x0,mg,CW-mg-w);y0=clamp(y0,mg,CH-mg-h);X.imageSmoothingQuality='high';X.drawImage(FRENTE,x0,y0,w,h,0,0,1080,1920);
  let g=X.createRadialGradient(540,800,420,540,900,1250);g.addColorStop(0,'rgba(20,8,45,0)');g.addColorStop(1,'rgba(14,5,34,.88)');X.fillStyle=g;X.fillRect(0,0,1080,1920);
  g=X.createLinearGradient(0,1080,0,1920);g.addColorStop(0,'rgba(14,5,34,0)');g.addColorStop(.35,'rgba(14,5,34,.62)');g.addColorStop(1,'rgba(14,5,34,.95)');X.fillStyle=g;X.fillRect(0,1080,1080,840);poeira(t)}
function poeira(t,n=34,o=.8){X.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const e=EST[i*3%130];const y=(e[1]-t*(40+90*e[4])+1920*3)%1920,x=e[0]+Math.sin(t*1.3+e[3])*26;X.globalAlpha=o*(.25+.55*(.5+.5*Math.sin(t*3+e[3])));X.fillStyle=i%5==0?'#FF8FB1':'#FFD873';X.beginPath();X.arc(x,y,1.5+e[2]*1.3,0,7);X.fill()}X.globalAlpha=1;X.globalCompositeOperation='source-over'}
function raios(t,x,y,o){X.save();X.translate(x,y);X.rotate(t*.12);X.globalCompositeOperation='lighter';for(let i=0;i<14;i++){X.rotate(Math.PI/7);const g=X.createLinearGradient(0,0,0,-1250);g.addColorStop(0,'rgba(255,201,60,0)');g.addColorStop(.18,`rgba(255,201,60,${.2*o})`);g.addColorStop(1,'rgba(255,201,60,0)');X.fillStyle=g;X.beginPath();X.moveTo(-18,0);X.lineTo(-95,-1250);X.lineTo(95,-1250);X.lineTo(18,0);X.fill()}X.restore()}
// pontos dourados que formam um texto (o 11, o símbolo do signo)
function pontos(txt,font,n){const c=mk(1080,900),g=c.getContext('2d');g.font=font;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText(txt,540,470);const d=g.getImageData(0,0,1080,900).data,r=rnd(5),o=[];let k=0;
  const dentro=(x,y)=>x>=0&&y>=0&&x<1080&&y<900&&d[(y*1080+x)*4+3]>120;while(o.length<n&&k++<600000){const x=r()*1080|0,y=r()*900|0;if(!dentro(x,y))continue;const borda=!dentro(x-9,y)||!dentro(x+9,y)||!dentro(x,y-9)||!dentro(x,y+9);if(!borda&&r()<.55)continue;o.push([x,y,r()*6.28,r(),borda])}return o}
function particulas(ps,t,t0,cy,d=.7){const k=eo((t-t0)/d);if(k<=0)return;ps.forEach(([x,y,a,q,b],i)=>{const R=(1-k)*(300+700*q);const px=x+Math.cos(a)*R,py=y-470+cy+Math.sin(a)*R;const tw=.5+.5*Math.sin(t*5+a*3);X.globalAlpha=clamp(k*1.3)*(b?.65+.35*tw:.3+.5*tw);X.fillStyle=q>.9?'#FFF6E4':q>.45?'#FFC93C':'#E8961A';const r=(b?2.6:2)+q*2.4;X.fillRect(px-r/2,py-r/2,r,r);if(q>.985){X.globalAlpha*=tw;estrela(X,px,py,34,4,.09);X.fill()}});X.globalAlpha=1;X.globalCompositeOperation='source-over'}
function brilhoC(x,y,r,o,c='255,180,60'){const g=X.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${c},${o})`);g.addColorStop(1,`rgba(${c},0)`);X.globalCompositeOperation='lighter';X.fillStyle=g;X.fillRect(x-r,y-r,2*r,2*r);X.globalCompositeOperation='source-over'}
function aneis(t,cy,o=1){X.save();X.translate(540,cy);X.strokeStyle='#FFC93C';X.lineWidth=3;[430,470].forEach((r,i)=>{X.globalAlpha=.5*o;X.beginPath();X.arc(0,0,r,0,7);X.stroke()});X.rotate(t*.18);X.fillStyle='#FFC93C';for(let i=0;i<24;i++){X.rotate(Math.PI/12);X.globalAlpha=.75*o;if(i%6==0){estrela(X,0,-450,22);X.fill()}else{X.beginPath();X.arc(0,-450,i%2?4:7,0,7);X.fill()}}X.restore()}
function tit(s,y,size,o={}){X.save();X.font=`${size}px Fell`;X.textAlign='center';let w=X.measureText(s).width;const mx=o.max||930;if(w>mx){size*=mx/w;X.font=`${size}px Fell`}X.globalAlpha=o.a??1;X.translate(540,y);const e=o.s??1;X.scale(e,e);X.lineJoin='round';X.strokeStyle='#160A33';X.lineWidth=size*.16;X.strokeText(s,0,0);X.shadowColor='rgba(255,180,50,.55)';X.shadowBlur=34;X.fillStyle=o.fill||ouro(X,-size*.72,size*.05);X.fillText(s,0,0);X.shadowBlur=0;X.strokeStyle=X.fillStyle;X.lineWidth=size*.022;X.strokeText(s,0,0);X.restore()}
function sub(s,y,size,a=1,fill='#FFF6E4'){X.save();X.globalAlpha=a;X.font=`800 ${size}px Bric`;X.textAlign='center';X.lineJoin='round';X.strokeStyle='#160A33';X.lineWidth=size*.26;X.strokeText(s,540,y);X.fillStyle=fill;X.fillText(s,540,y);X.restore()}
function legenda(t,si){const sc=SC[si],tm=TM[si];const str=sc.caps[0],toks=tokens(str),wt=wordTimes(toks,tm.P[0],tm.D[0]);let ci=null;chunks(toks).forEach(c=>{if(t>=wt[c[0]]-.02)ci=c});if(!ci)return;
  let size=78;const fam=z=>`800 ${z}px Bric`;const W2=ci.map(i=>toks[i].w.toUpperCase());X.font=fam(size);let ws=W2.map(w=>X.measureText(w).width),gap=size*.27,tw=ws.reduce((a,b)=>a+b,0)+gap*(ws.length-1);if(tw>930){const k=930/tw;size*=k;gap*=k;ws=ws.map(w=>w*k);tw=930}
  let act=0;ci.forEach((i,j)=>{if(t>=wt[i]-.02)act=j});const k=clamp((t-wt[ci[0]]+.02)/.13),e=.86+.14*back(k);X.save();X.globalAlpha=.35+.65*k;X.translate(540,sc.capY||1345);X.scale(e,e);X.textAlign='center';X.lineJoin='round';let x=-tw/2;W2.forEach((w,j)=>{X.font=fam(size*(j===act?1.05:1));X.strokeStyle='#160A33';X.lineWidth=18;X.strokeText(w,x+ws[j]/2,0);X.fillStyle=j===act?'#FFC93C':'#fff';X.fillText(w,x+ws[j]/2,0);x+=ws[j]+gap});X.restore()}
function flash(k){if(k>0){X.fillStyle=`rgba(255,244,214,${k})`;X.fillRect(0,0,1080,1920)}}
function explode(t,t0,y){const k=t-t0;if(k<0||k>1.1)return;const r=rnd(9);X.globalCompositeOperation='lighter';for(let i=0;i<90;i++){const a=r()*6.28,v=500+r()*1100,q=r();const d=v*(1-Math.exp(-k*3.2))/2.2;X.globalAlpha=clamp(1.1-k)*(.5+.5*q);X.fillStyle=q>.7?'#FF8FB1':'#FFC93C';const x=540+Math.cos(a)*d*.8,yy=y+Math.sin(a)*d*1.1+k*k*120;if(q>.75){estrela(X,x,yy,26*q);X.fill()}else{X.beginPath();X.arc(x,yy,3+5*q,0,7);X.fill()}}X.globalAlpha=1;X.globalCompositeOperation='source-over'}
function botao(t,t0,txt,y){const k=back((t-t0)/.35);if(t<t0)return;const p=1+.03*Math.sin((t-t0)*7);X.save();X.translate(540,y);X.scale(k*p,k*p);X.font='800 66px Bric';X.textAlign='center';const w=Math.max(560,X.measureText(txt).width+110);X.shadowColor='rgba(255,180,50,.7)';X.shadowBlur=50;X.fillStyle='#FFC93C';rr(X,-w/2,-66,w,132,66);X.fill();X.shadowBlur=0;X.fillStyle='#160A33';X.fillText(txt,0,23);X.restore()}
const LEG=1345;
// ---------- cenas (uma por frase) ----------
const CENAS=[
 // 0 gancho: a carta virada; o nome do signo já no primeiro quadro
 (t,d)=>{ceuC(t);raios(t,540,760,.7);const z=1+.03*t;carta(540,838+Math.sin(t*2)*9,462*z,Math.sin(t*1.7)*.055,t>d-.12?.12*clamp((t-d+.12)/.12):0);tit(V.nome.toUpperCase(),292,190);sub('A CARTA DO SEU 2027',388,48)},
 // 1 revelação: vira, estoura, mostra o nome; depois aproxima do rosto
 (t,d,w)=>{const v=eio((t+.02)/.42);const tz=Math.max(1.35,d*.56);if(t<tz){ceuC(t);raios(t,540,760,1.2);carta(540,810,500*(1+.05*eo((t-.2)/.5)),(1-v)*.06,.12+.88*v,1+.5*clamp(1.2-t));explode(t,.22,800);const a=clamp((t-.38)/.2);if(a>0)tit(V.num+' · '+V.carta,292,104,{a,s:.8+.2*back(a),max:900});flash(.75*(1-clamp(Math.abs(t-.22)/.16)))}else{detalhe(t-tz,d-tz+.1,V.foco[0]);flash(.35*(1-(t-tz)/.12))}},
 // 2 o onze
 (t,d,w)=>{ceuC(t);brilhoC(540,740,620,.34);aneis(t,740,eo(t/.5));particulas(PT.onze,t,-.1,740,.75);const a=clamp((t-w(1))/.25);if(V.id!=='libra')sub('2 + 0 + 2 + 7 = 11',1180,58,a,'#FFC93C');else sub('CARTA 11 · ANO 11',1180,58,a,'#FFC93C')},
 // 3 humor: o símbolo do signo em pontos de luz
 (t,d)=>{ceuC(t);brilhoC(540,740,600,.26,'255,79,139');raios(t,540,740,.5);aneis(-t,740,1);particulas(PT.glifo,t,-.12,740,.6);tit(V.nome,1190,84,{a:clamp((t-.15)/.2)})},
 (t,d)=>detalhe(t,d,V.foco[1]),
 (t,d)=>detalhe(t,d,V.foco[2]),
 // 6 pedido de envio: carta + aviãozinho
 (t,d)=>{ceuC(t);raios(t,540,760,.8);carta(470,800,450,-.07+Math.sin(t*2)*.02,1);const k=eo((t-.15)/.5),b=Math.sin(t*4)*10;if(t>.15){X.save();X.translate(lerp(300,812,k),lerp(1150,560,k)+b);X.rotate(-.12);X.scale(1.9,1.9);X.shadowColor='rgba(255,79,139,.8)';X.shadowBlur=40;X.fillStyle='#FF4F8B';X.beginPath();X.arc(0,0,86,0,7);X.fill();X.shadowBlur=0;X.fillStyle='#fff';X.beginPath();X.moveTo(-46,-6);X.lineTo(46,-42);X.lineTo(14,46);X.lineTo(2,10);X.closePath();X.fill();X.strokeStyle='#FF4F8B';X.lineWidth=5;X.beginPath();X.moveTo(2,10);X.lineTo(40,-36);X.stroke();X.restore()}},
 // 7 fecho da mensagem
 (t,d)=>{if(V.foco[3])detalhe(t,d,V.foco[3]);else{ceuC(t);raios(t,540,760,1);carta(540,770,520*(1+.035*t),0,1,1.2);poeira(t)}},
 // 8 comentário
 (t,d,w)=>{ceuC(t);raios(t,540,600,.9);carta(540,620,400,Math.sin(t*2)*.03,1,1.2);botao(t,w(Math.max(0,tokens(SC[8].caps[0]).length-2))-.05,'COMENTA: '+V.nome.toUpperCase(),1130);poeira(t,20)},
 // 9 cartão final com a Lua
 (t,d)=>{ceuC(t);raios(t,540,640,.8);const k=back(t/.4);X.save();X.translate(540,640);X.scale(k,k);X.rotate(Math.sin(t*1.6)*.03);X.shadowColor='rgba(255,180,50,.6)';X.shadowBlur=70;X.drawImage(IMG.luaW,-250,-250,500,500);X.restore();tit('Culpa do Meu Signo',1020,104,{a:clamp((t-.15)/.25)});sub('@culpa.do.meusigno',1092,44,clamp((t-.3)/.25));X.save();X.globalAlpha=.75*clamp((t-.4)/.3);X.font='700 30px DMS';X.textAlign='center';X.fillStyle='#B9A6FF';X.fillText('Tarô e astrologia como entretenimento',540,1168);X.restore()}];
// capa do Reel (sem legenda): signo grande, carta virada
function capa(){X.setTransform(1,0,0,1,0,0);ceuC(1);raios(1.2,540,980,1);carta(540,1060,590,-.05,0,1.2);poeira(1,24);tit(V.nome.toUpperCase(),410,230,{max:960});sub('A CARTA DO SEU 2027',520,62)}
const ENTRA=['','','Z','W','Z','L','W','R','W','Z'];
function quadro(si,t){const d=TM[si].dur;const w=i=>{const tk=tokens(SC[si].caps[0]);return wordTimes(tk,TM[si].P[0],TM[si].D[0])[Math.min(i,tk.length-1)]};X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.fillStyle='#160A33';X.fillRect(0,0,1080,1920);
  const e=ENTRA[si];X.save();if(t<.24){const k=1-eo(t/.24);if(e==='Z'){const z=1+k*.35;X.translate(540,900);X.scale(z,z);X.translate(-540,-900)}else if(e==='L')X.translate(-k*420,0);else if(e==='R')X.translate(k*420,0)}CENAS[si](t,d,w);X.restore();if(e&&t<.16)flash(.42*(1-t/.16));if(!window.SEMLEG)legenda(t,si)}
seek=function(si,t){quadro(si,t)};
SFX=function(){const ev=[];let a=0;SC.forEach((s,i)=>{if(i>0&&i!==1)ev.push(['whoosh',a-.08]);if(i===1){ev.push(['hit',a+.18]);ev.push(['sino',a+.24]);ev.push(['whoosh',a+Math.max(1.35,TM[i].dur*.56)-.1])}if(i===2)ev.push(['sino',a+.1]);if(i===6)ev.push(['pop',a+.2]);if(i===8){const tk=tokens(s.caps[0]);ev.push(['pop',a+wordTimes(tk,TM[i].P[0],TM[i].D[0])[tk.length-2]-.05])}if(i===9)ev.push(['sino',a+.1]);a+=TM[i].dur});return ev};
async function iniciar(){document.body.innerHTML='<canvas id="c" width="1080" height="1920" style="display:block"></canvas>';CV=document.getElementById('c');X=CV.getContext('2d');
  await Promise.all(["60px Fell","800 60px Bric","700 30px DMS","700 60px 'DejaVu Sans'"].map(f=>document.fonts.load(f,'Çé11')));
  FRENTE=await carrega('../cartas/'+V.id+'.webp');CH=FRENTE.naturalHeight;IMG.lua=await svgImg(lua({t:1,face:'smirk'}),600,600,'-175 -175 350 350');IMG.luaW=await svgImg(lua({t:1,face:'wink'}),600,600,'-175 -175 350 350');
  FUNDO=fundo();VERSOC=verso(IMG.lua);HALO=halo();PT.onze=pontos('11',"700 800px 'Liberation Serif'",6500);PT.glifo=pontos(GLIFO[V.id]+'\uFE0E',"700 620px 'DejaVu Sans'",4800);
  buildTiming();window.DUR=DUR;seek(0,0);window.PRONTO=1}
