// ===== Culpa do Meu Signo · série "Os 3 dias do seu mês" (canvas 1080x1920) =====
// Carregar depois de motor_astral.js e personagens.js. A página define V (signo, etiquetas), MES e SC (uma frase por cena) e chama iniciar().
window.CANVAS=1;
let CV,X,IMG={},MESA,FOLHA;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const carrega=u=>new Promise((r,j)=>{const i=new Image();i.onload=()=>i.decode().then(()=>r(i),()=>r(i));i.onerror=()=>j(u);i.src=u});
const svgImg=(inner,w,h,vb)=>carrega('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}">${inner}</svg>`));
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
function estrela(g,x,y,r,n=4,k=.2){g.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n-Math.PI/2,q=i%2?r*k:r;g.lineTo(x+q*Math.cos(a),y+q*Math.sin(a))}g.closePath()}
// adesivo: contorno branco + sombra, a partir de uma imagem
function adesivo(im,w,h,b=9){const c=mk(w+60,h+60),g=c.getContext('2d'),m=mk(w+60,h+60),q=m.getContext('2d');q.drawImage(im,30,30,w,h);q.globalCompositeOperation='source-in';q.fillStyle='#fff';q.fillRect(0,0,w+60,h+60);
  const s=mk(w+60,h+60),z=s.getContext('2d');for(let i=0;i<28;i++){const a=i*Math.PI/14;z.drawImage(m,Math.cos(a)*b,Math.sin(a)*b)}g.shadowColor='rgba(15,5,35,.5)';g.shadowBlur=14;g.shadowOffsetY=8;g.drawImage(s,0,0);g.shadowColor='transparent';g.drawImage(im,30,30,w,h);return c}
// ---------- mundo: folha do calendário ----------
const PX=80,PY=215,PW=920,PH=985,CEL=122,LIN=112,GX=PX+33,GY=PY+275;
const pos=d=>{const n=d-1+MES.inicio;return [GX+(n%7+.5)*CEL,GY+(Math.floor(n/7)+.5)*LIN]};
const CORD=['#FFC93C','#FF7BA8','#5FD9A4'],TITD=['VAI','SEGURA','SORTE'],CORC=['#E8941A','#E02B5E','#1E9E6A'];
function mesa(){const c=mk(1080,1920),g=c.getContext('2d');let l=g.createLinearGradient(0,0,0,1920);l.addColorStop(0,'#4A2A94');l.addColorStop(.55,'#2C1760');l.addColorStop(1,'#180B3A');g.fillStyle=l;g.fillRect(0,0,1080,1920);
  const r=rnd(5);for(let i=0;i<9000;i++){g.fillStyle=r()>.5?'rgba(255,255,255,.025)':'rgba(0,0,0,.05)';g.fillRect(r()*1080,r()*1920,2,2+r()*7)}
  g.strokeStyle='rgba(255,201,60,.4)';g.lineWidth=3;[[540,1920,470],[540,1920,530]].forEach(([x,y,q])=>{g.beginPath();g.arc(x,y,q,0,7);g.stroke()});g.fillStyle='rgba(255,201,60,.6)';for(let i=0;i<=16;i++){const a=Math.PI+i*Math.PI/16;estrela(g,540+Math.cos(a)*500,1920+Math.sin(a)*500,i%4?9:20);g.fill()}
  for(let i=0;i<46;i++){g.fillStyle=`rgba(255,225,150,${.15+r()*.4})`;const x=r()*1080,y=r()*1920;if(r()>.7){estrela(g,x,y,8+r()*10);g.fill()}else{g.beginPath();g.arc(x,y,1.5+r()*2.5,0,7);g.fill()}}
  l=g.createRadialGradient(540,800,500,540,960,1250);l.addColorStop(0,'rgba(10,2,28,0)');l.addColorStop(1,'rgba(10,2,28,.6)');g.fillStyle=l;g.fillRect(0,0,1080,1920);return c}
const Q=2;
function folha(){const c=mk(1080*Q,1300*Q),g=c.getContext('2d');g.scale(Q,Q);
  g.shadowColor='rgba(8,2,24,.65)';g.shadowBlur=60*Q;g.shadowOffsetY=22*Q;g.fillStyle='#E9DCC0';rr(g,PX+8,PY+12,PW,PH,18);g.fill();g.shadowColor='transparent';g.fillStyle='#F4E9D2';rr(g,PX+4,PY+6,PW,PH,18);g.fill();
  const l=g.createLinearGradient(0,PY,0,PY+PH);l.addColorStop(0,'#FFFAEE');l.addColorStop(1,'#FBF0DB');g.fillStyle=l;rr(g,PX,PY,PW,PH,18);g.fill();
  g.save();rr(g,PX,PY,PW,PH,18);g.clip();const r=rnd(8);for(let i=0;i<7000;i++){g.fillStyle=r()>.5?'rgba(120,80,20,.03)':'rgba(255,255,255,.3)';g.fillRect(PX+r()*PW,PY+r()*PH,1.5+r()*4,1.2)}
  g.fillStyle='#4A2A94';g.fillRect(PX,PY,PW,64);g.restore();
  g.font='800 34px Bric';g.textAlign='center';g.fillStyle='#FFC93C';g.fillText(`${MES.nome.toUpperCase()}  ${MES.ano}`,540,PY+47);
  for(let i=0;i<13;i++){const x=PX+52+i*68;g.fillStyle='#1B0F33';g.beginPath();g.arc(x,PY+6,9,0,7);g.fill();g.strokeStyle='#D9CDF7';g.lineWidth=8;g.lineCap='round';g.beginPath();g.moveTo(x,PY+4);g.lineTo(x,PY-26);g.stroke();g.strokeStyle='#8E7AC8';g.lineWidth=2;g.beginPath();g.moveTo(x+3,PY+4);g.lineTo(x+3,PY-26);g.stroke()}
  g.font='800 28px Bric';'DSTQQSS'.split('').forEach((s,i)=>{g.fillStyle=i?'#7A6AA8':'#E02B5E';g.fillText(s,GX+(i+.5)*CEL,GY-18)});
  g.strokeStyle='rgba(74,42,148,.2)';g.lineWidth=2;const nl=Math.ceil((MES.inicio+MES.dias)/7);for(let i=0;i<=nl;i++){g.beginPath();g.moveTo(GX,GY+i*LIN);g.lineTo(GX+7*CEL,GY+i*LIN);g.stroke()}for(let i=0;i<=7;i++){g.beginPath();g.moveTo(GX+i*CEL,GY);g.lineTo(GX+i*CEL,GY+nl*LIN);g.stroke()}
  g.font='800 46px Bric';for(let d=1;d<=MES.dias;d++){const [x,y]=pos(d);g.fillStyle=(d-1+MES.inicio)%7?'#2B1A55':'#E02B5E';g.fillText(d,x,y+16)}return c}
function mao(s,x,y,size,cor,o={}){X.save();X.translate(x,y);X.rotate(o.r||0);X.globalAlpha*=o.a??1;X.font=`700 ${size}px Cav`;X.textAlign=o.al||'center';if(o.max){const w=X.measureText(s).width;if(w>o.max)X.font=`700 ${size*o.max/w}px Cav`}X.fillStyle=cor;X.fillText(s,0,0);X.restore()}
function placa(x,y,s,r=0){X.save();X.translate(x,y);X.rotate(r);X.shadowColor='rgba(27,15,51,.4)';X.shadowBlur=14;X.shadowOffsetY=6;X.fillStyle='#fff';rr(X,-s*.56,-s*.56,s*1.12,s*1.12,s*.26);X.fill();X.shadowColor='transparent';X.fillStyle='#FF4F8B';rr(X,-s*.48,-s*.48,s*.96,s*.96,s*.2);X.fill();X.fillStyle='#fff';X.font=`700 ${s*.78}px 'DejaVu Sans'`;X.textAlign='center';X.textBaseline='middle';X.fillText(SIG[V.id][0]+'\uFE0E',0,s*.04);X.restore()}
// post-it do dia k; sai (0..1) = descolando
function postit(k,t,sai=0,pulso=0){if(sai>=1)return;const [x,y]=pos(MES.d[k]);const s=1+pulso*.22;X.save();X.translate(x+sai*sai*260,y-sai*520*sai);X.rotate([-.07,.06,-.05][k]+Math.sin(t*2+k*2)*.012+sai*.9);X.scale(s,s);X.globalAlpha=1-ei(sai);X.shadowColor='rgba(27,15,51,.45)';X.shadowBlur=18+pulso*20;X.shadowOffsetY=10;
  const g=X.createLinearGradient(0,-75,0,75);g.addColorStop(0,CORD[k]);g.addColorStop(1,CORD[k]);X.fillStyle=g;X.beginPath();X.moveTo(-88,-76);X.lineTo(88,-76);X.lineTo(88,60);X.quadraticCurveTo(60,74,-88,76);X.closePath();X.fill();X.shadowColor='transparent';X.fillStyle='rgba(27,15,51,.09)';X.fillRect(-88,-76,176,20);
  X.fillStyle='#1B0F33';X.textAlign='center';X.font='800 37px Bric';X.fillText(TITD[k],0,-16);X.font='700 82px Cav';X.fillText('?',0,56);X.restore()}
// círculo de caneta no dia k, desenhado de 0 a 1
function circulo(k,p){if(p<=0)return;const [x,y]=pos(MES.d[k]);X.save();X.strokeStyle=CORC[k];X.lineCap='round';X.lineJoin='round';X.beginPath();const n=Math.max(2,Math.ceil(64*eio(p)));X.lineWidth=6.5;for(let i=0;i<=n;i++){const a=-2.2+i/64*7.1,q=1+i*.0011;X.lineTo(x+Math.cos(a)*58*q,y+Math.sin(a)*45*q+Math.sin(a*2)*2)}X.stroke();X.restore()}
// planeta com rosto (adesivo): ajuda a entender quem é quem
const PLA={mercurio:['#7FB6FF','☿','Mercúrio'],venus:['#FF9CC0','♀','Vênus'],marte:['#FF5A5F','♂','Marte'],jupiter:['#F6B545','♃','Júpiter']};
function planetaSvg(id,m){const [c,g]=PLA[id];let s='';if(id==='jupiter')s+=Ln('M-128 26Q0 80 128 -26','#C97F1E',14);s+=S(circ(0,0,96),c)+F('M-90 32Q0 66 90 32Q60 92 0 94Q-60 92 -90 32Z','#000','opacity=".1"')+F(ell(-34,-52,30,16),'#fff','opacity=".45"');
  if(id==='mercurio')s+=S('M-104 -56Q-130 -120 -70 -96Z',K.WHITE)+S('M104 -56Q130 -120 70 -96Z',K.WHITE);if(id==='venus')s+=G('translate(52 -86) scale(.5) rotate(14)',IC.heart());if(id==='marte')s+=S('M-14 -92Q0 -160 46 -132Q30 -116 26 -90Z',K.GOLD);
  s+=F(circ(-32,-6,11),K.INK)+F(circ(32,-6,11),K.INK);if(m==='bravo')s+=Ln('M-54 -36L-18 -22M54 -36L18 -22',K.INK,9)+Ln('M-22 40Q0 22 22 40',K.INK,9);else s+=S('M-28 26Q0 64 28 26Z','#5A1E3A')+F(ell(-58,18,14,9),K.PINK,'opacity=".5"')+F(ell(58,18,14,9),K.PINK,'opacity=".5"');return s}
function planeta(id,im,x,y,t,t0,s=1,tr=0){const k=t<t0?0:back((t-t0)/.34);if(k<=0)return;X.save();X.translate(x+(tr?Math.sin(t*38)*tr:0),y+Math.sin(t*3+x)*5);X.scale(k*s,k*s);X.rotate(Math.sin(t*2+x)*.05);X.drawImage(im,-130,-130,260,260);X.font='800 30px Bric';X.textAlign='center';const w=X.measureText(PLA[id][2]).width+34;X.fillStyle='#1B0F33';rr(X,-w/2,92,w,44,22);X.fill();X.fillStyle='#fff';X.fillText(PLA[id][2],0,124);X.restore()}
// tira de papel com letra de mão (tela)
function tira(s,i,t,t0,k){if(t<t0)return;const e=back((t-t0)/.3);const x=[650,668,640][i],y=838+i*122;X.save();X.translate(x+(1-clamp((t-t0)/.2))*260,y);X.rotate([-.025,.02,-.015][i]);X.scale(e,e);let z=82;X.font=`700 ${z}px Cav`;let w=X.measureText(s).width;if(w>590){z*=590/w;X.font=`700 ${z}px Cav`;w=590}w+=64;X.shadowColor='rgba(27,15,51,.45)';X.shadowBlur=16;X.shadowOffsetY=8;X.fillStyle='#fff';rr(X,-w/2,-52,w,104,8);X.fill();X.shadowColor='transparent';X.fillStyle=CORD[k];X.fillRect(-w/2,-52,14,104);X.fillStyle=['#1B0F33','#1B0F33',CORC[k]][i];X.textAlign='center';X.fillText(s,6,24);X.restore()}
function gatoC(face,x,y,s,t){const im=IMG['g_'+face];X.save();X.translate(x,y+Math.sin(t*2.4)*5);X.rotate(Math.sin(t*1.8)*.03);X.scale(s,s);X.drawImage(im,-im.width/2,-im.height/2);X.restore()}
function legenda(t,si){const sc=SC[si],tm=TM[si];const toks=tokens(sc.caps[0]),wt=wordTimes(toks,tm.P[0],tm.D[0]);let ci=null;chunks(toks).forEach(c=>{if(t>=wt[c[0]]-.02)ci=c});if(!ci)return;
  let size=78;const fam=z=>`800 ${z}px Bric`;const W2=ci.map(i=>toks[i].w.toUpperCase());X.font=fam(size);let ws=W2.map(w=>X.measureText(w).width),gap=size*.27,tw=ws.reduce((a,b)=>a+b,0)+gap*(ws.length-1);if(tw>930){const k=930/tw;size*=k;gap*=k;ws=ws.map(w=>w*k);tw=930}
  let act=0;ci.forEach((i,j)=>{if(t>=wt[i]-.02)act=j});const k=clamp((t-wt[ci[0]]+.02)/.13),e=.86+.14*back(k);X.save();X.globalAlpha=.35+.65*k;X.translate(540,1375);X.scale(e,e);X.textAlign='center';X.lineJoin='round';let x=-tw/2;W2.forEach((w,j)=>{X.font=fam(size*(j===act?1.05:1));X.strokeStyle='#160A33';X.lineWidth=18;X.strokeText(w,x+ws[j]/2,0);X.fillStyle=j===act?'#FFC93C':'#fff';X.fillText(w,x+ws[j]/2,0);x+=ws[j]+gap});X.restore()}
// ---------- câmera ----------
const ZO=1.72;function alvo(k){const [x,y]=pos(MES.d[k]);let sx=540-x*ZO+ 0;sx=Math.min(-(PX+10)*ZO,Math.max(1080-(PX+PW-10)*ZO,sx));return {z:ZO,x:sx,y:560-y*ZO}}
const GERAL={z:1,x:0,y:0};const CAMS=si=>si<2||si>8?GERAL:alvo(si<5?0:si<7?1:2);
function camera(si,t){const b=CAMS(si),a=si?CAMS(si-1):b;const k=eio(t/.5);return {z:lerp(a.z,b.z,k),x:lerp(a.x,b.x,k),y:lerp(a.y,b.y,k)}}
const kd=si=>si<5?0:si<7?1:2;
function titulo(t,si){if(si>=9&&si<11){const a=clamp((t+(si>9?9:0))/.3);mao('salva e manda!',500,PY+172,112,'#E02B5E',{r:-.03,a});placa(870,PY+140,96,.08)}else{mao(`${MES.nome} de ${V.nome}`,475,PY+172,116,'#2B1A55',{r:-.025,max:620});placa(880,PY+140,100,.08)}}
function mundo(si,t,w){X.drawImage(FOLHA,0,0,1080,1300);if(si<11)titulo(t,si);
  [0,1,2].forEach(k=>{const s0=[2,5,7][k];const p=si>s0?1:si===s0?clamp((t-.75)/.45):0;circulo(k,p);const sai=si>s0?1:si===s0?clamp((t-.42)/.4):0;let pu=0;if(si===1){const at=w([0,3,7][k]);pu=t<at?0:Math.sin(Math.PI*clamp((t-at)/.45))}if(si===0)pu=.35*Math.max(0,Math.sin(t*5-k*1.3))*clamp((t-.3)/.3);postit(k,t+si*3,sai,pu)})}
function quadro(si,t){const d=TM[si].dur,tk=tokens(SC[si].caps[0]),wt=wordTimes(tk,TM[si].P[0],TM[si].D[0]),w=i=>wt[Math.min(i,tk.length-1)];let T=0;for(let i=0;i<si;i++)T+=TM[i].dur;T+=t;
  X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.imageSmoothingQuality='high';X.drawImage(MESA,0,0);const c=camera(si,t);X.save();const dr=si<2||si>8?1+.02*Math.sin(T*.5):1+.012*Math.sin(T*.9);X.translate(540,760);X.scale(dr,dr);X.translate(-540,-760);X.save();X.translate(c.x,c.y);X.scale(c.z,c.z);mundo(si,t,w);X.restore();X.restore();
  if(si<2){gatoC(si?'smirk':'shock',175,1085,.68,T)}
  if(si>=2&&si<=8){const k=kd(si),s0=[2,5,7][k],tt=si===s0?t:t+9;const px=pos(MES.d[k])[0]*ZO+alvo(k).x;const ent=si===s0?clamp((t-.2)/.3):1;
    if(k===0){planeta('mercurio',IMG.mercurio,px>620?px-270:px+275,540,tt,w(2),1.25)}
    if(k===1){planeta('venus',IMG.venusB,px-490,540,tt,w(2),1.2,tt>2?0:3);planeta('marte',IMG.marte,px-225,540,tt,w(5)-.1,1.2,tt>3?0:4)}
    if(k===2){planeta('venus',IMG.venus,px-285,540,tt,w(6),1.25);planeta('jupiter',IMG.jupiter,px+275,540,tt,w(8),1.25)}
    if(k===2)for(let i=0;i<14;i++){const a=T*.6+i*1.7;X.globalAlpha=(.4+.6*Math.sin(T*5+i*2))*(si===7?clamp((t-.8)/.3):1);if(X.globalAlpha>0){X.fillStyle=i%3?'#FFC93C':'#FF7BA8';estrela(X,540+Math.cos(a)*(330+i*12),580+Math.sin(a*1.3)*230,14+i%4*6);X.fill()}}X.globalAlpha=1;
    gatoC(k===1?'judge':k===2?'laugh':'smirk',160,1085+(1-ent)*20,.68,T);
    const L=V.tags[k];if(si===3){tira(L[0],0,t,.15,k)}if(si===4){tira(L[0],0,9,0,k);tira(L[1],1,t,.12,k);if(L[2])tira(L[2],2,t,d*.5,k)}if(si===6){tira(L[0],0,t,.15,k);tira(L[1],1,t,d*.52,k)}if(si===8){tira(L[0],0,t,.15,k);tira(L[1],1,t,d*.48,k)}}
  if(si===9){gatoC('smirk',175,1085,.68,T);const k=eo((t-.25)/.5),a=T*4;if(k>0){X.save();X.translate(lerp(300,860,k),lerp(1200,1120,k)-Math.sin(k*Math.PI)*300+Math.sin(a)*8);X.rotate(-.1);X.scale(1.35,1.35);X.drawImage(IMG.envio,-100,-100,200,200);X.restore()}}
  if(si===10){gatoC('laugh',175,1085,.68,T);MES.d.forEach((n,k)=>{const e=t<.15+k*.16?0:back((t-.15-k*.16)/.3);if(!e)return;const p=1+.05*Math.sin(t*7-k*1.4);X.save();X.translate(420+k*215,1165);X.scale(e*p,e*p);X.shadowColor='rgba(10,2,28,.6)';X.shadowBlur=24;X.shadowOffsetY=10;X.fillStyle=CORD[k];X.beginPath();X.arc(0,0,92,0,7);X.fill();X.shadowColor='transparent';X.lineWidth=8;X.strokeStyle='#fff';X.stroke();X.fillStyle='#1B0F33';X.textAlign='center';X.font='800 86px Bric';X.fillText(n,0,30);X.restore()})}
  if(si===11){X.fillStyle=`rgba(18,6,44,${.78*clamp(t/.25)})`;X.fillRect(0,0,1080,1920);const k=back(t/.4);X.save();X.translate(540,620);X.scale(k,k);X.rotate(Math.sin(t*1.6)*.03);X.shadowColor='rgba(255,180,50,.6)';X.shadowBlur=70;X.drawImage(IMG.lua,-250,-250,500,500);X.restore();const a=clamp((t-.15)/.25);X.globalAlpha=a;X.textAlign='center';X.fillStyle='#FFC93C';X.font='800 88px Bric';X.fillText('Culpa do Meu Signo',540,1010);X.fillStyle='#fff';X.font='800 46px Bric';X.fillText('@culpa.do.meusigno',540,1086);X.fillStyle='#B9A6FF';X.font='700 30px DMS';X.fillText('Astrologia como entretenimento',540,1160);X.globalAlpha=1}
  if(!window.SEMLEG)legenda(t,si)}
seek=function(si,t){quadro(si,t)};
function capa(){X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.drawImage(MESA,0,0);X.save();X.translate(0,270);X.drawImage(FOLHA,0,0,1080,1300);titulo(1,0);[0,1,2].forEach(k=>postit(k,1,0,.6));X.restore();gatoC('shock',190,1430,1,1);X.textAlign='center';X.lineJoin='round';let z=190;X.font=`800 ${z}px Bric`;const n=V.nome.toUpperCase(),wd=X.measureText(n).width;if(wd>960){z*=960/wd;X.font=`800 ${z}px Bric`}X.strokeStyle='#160A33';X.lineWidth=30;X.strokeText(n,540,330);X.fillStyle='#FFC93C';X.fillText(n,540,330);X.font='800 66px Bric';X.lineWidth=20;const s=`3 DIAS DE ${MES.nome.toUpperCase()}`;X.strokeText(s,540,420);X.fillStyle='#fff';X.fillText(s,540,420)}
SFX=function(){const ev=[];let a=0;SC.forEach((s,i)=>{const tk=tokens(s.caps[0]),wt=wordTimes(tk,TM[i].P[0],TM[i].D[0]),d=TM[i].dur;if(i===1)[0,3,7].forEach(q=>ev.push(['pop',a+wt[q]]));if([2,5,7].includes(i)){ev.push(['whoosh',a]);ev.push(['whoosh',a+.42]);ev.push([i===5?'hit':'pop',a+wt[i===2?2:i===5?5:6]]);if(i===7)ev.push(['sino',a+.8])}
  if([3,6,8].includes(i))ev.push(['pop',a+.15]);if(i===4){ev.push(['pop',a+.12]);ev.push(['pop',a+d*.5])}if(i===6)ev.push(['pop',a+d*.52]);if(i===8)ev.push(['pop',a+d*.48]);if(i===9)ev.push(['whoosh',a]);if(i===10)[0,1,2].forEach(k=>ev.push(['pop',a+.15+k*.16]));if(i===11)ev.push(['sino',a+.1]);a+=d});return ev};
async function iniciar(){document.body.innerHTML='<canvas id="c" width="1080" height="1920" style="display:block"></canvas>';CV=document.getElementById('c');X=CV.getContext('2d');
  await Promise.all(["800 60px Bric","700 30px DMS","700 60px Cav","700 60px 'DejaVu Sans'"].map(f=>document.fonts.load(f,'Çé1♉')));
  for(const f of ['smirk','shock','laugh','judge'])IMG['g_'+f]=adesivo(await svgImg(gato({t:1,face:f}),480,620,'-240 -380 480 620'),480,620,10);
  for(const [n,id,m] of [['mercurio','mercurio'],['venus','venus'],['venusB','venus','bravo'],['marte','marte','bravo'],['jupiter','jupiter']])IMG[n]=adesivo(await svgImg(planetaSvg(id,m),260,260,'-150 -165 300 300'),260,260,8);
  IMG.envio=adesivo(await svgImg(S(circ(0,0,80),K.PINK)+G('scale(.8)',IC.send()),200,200,'-100 -100 200 200'),200,200,7);IMG.lua=await svgImg(lua({t:1,face:'wink'}),600,600,'-175 -175 350 350');
  MESA=mesa();FOLHA=folha();buildTiming();window.DUR=DUR;seek(0,0);window.PRONTO=1}
