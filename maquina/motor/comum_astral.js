// ===== Culpa do Meu Signo · peças comuns das cenas (carregar depois de motor_astral.js) =====
// Uma frase do roteiro por cena. cena(cap,{...}) monta a cena. GANCHO = cartão do topo no primeiro quadro (fica até o fim da 1ª cena).
function iconCard(icon,label,r=100,o={}){return S(circ(0,0,r),o.fill||K.CREAM)+(o.ring?Ln(circ(0,0,r-9),o.ring,10):'')+G(`scale(${o.is||r/105})`,icon)+(label?G(`translate(0 ${r+50})`,pill(label,o.ls||40)):'')}
function alertTint(t){return `<rect x="-1200" y="-900" width="3500" height="4100" fill="${K.PINK}" opacity="${(.10+.06*Math.sin(t*9)).toFixed(3)}"/>`}
// pessoa posicionada
function gente(x,y,s,o={}){return G(`translate(${x} ${y}) scale(${s})`,pessoa(o))}
// Lua mascote posicionada (reage em cena)
function luaEm(x,y,s,o={}){return G(`translate(${x} ${y})`,lua(Object.assign({s},o)))}
// item: {i:palavra, x,y, ic,lb,r,ring,ls | pill,size,fill,col | sig:'aries' | raw | ok | no | q, rot, spin, bob, s}
function item(t,w,a){const t0=a.at??(a.i===-1?-9:w(a.i)+(a.d||0));let g;
  if(a.sig)g=signo(a.sig,{r:a.r||120,t,label:a.label,ls:a.ls,fill:a.fill});
  else if(a.ic)g=iconCard(a.ic,a.lb,a.r||104,{ring:a.ring,ls:a.ls,is:a.is,fill:a.bg});
  else if(a.pill)g=pill(a.pill,a.size||50,a.fill||K.WHITE,a.col);
  else if(a.ok)g=check(a.ok===true?44:a.ok);else if(a.no)g=cross(a.no===true?44:a.no);
  else if(a.q)g=TXO(0,0,(a.q===true||a.q===1)?'?':a.q,a.size||170,a.col||K.GOLD,K.INK,16);
  else g=typeof a.raw==='function'?a.raw(t,t0):a.raw;
  return PG(t,t0,a.x,a.y,g,{bob:a.bob??((a.ic||a.sig)?.7:0),bobA:5,rot:a.rot,spin:a.spin,s:a.s})}
let GANCHO=null; // ['linha pequena','LINHA GRANDE']
function cartaoGancho(t,dim){const [a,b]=GANCHO;const k=1-clamp((t-dim)/.18);if(k<=0)return '';const s1=measure(a,50),s2=measure(b,74);const z2=Math.min(74,74*880/s2),w=Math.max(s1,s2*z2/74)+90;
  return `<g transform="translate(540 300) scale(${(.9+.1*k).toFixed(3)})" opacity="${k.toFixed(2)}">`+S(rrp(-w/2,-108,w,212,34),K.CREAM)+TX(0,-30,a,50,K.INK)+TX(0,60,b,z2,K.PINK)+'</g>'}
const BG={ceu:(t)=>ceu(t,{seed:7}),ceuLua:(t)=>ceu(t,{seed:11,moon:{x:860,y:330,s:1.1}}),ceuPlaneta:(t)=>ceu(t,{seed:5,planet:{x:820,y:360,s:1.1}}),
  palco:(t)=>ceu(t,{seed:9,chao:1}),quarto:(t)=>quarto(t),rosa:(t)=>ceu(t,{seed:13,top:'#5A1E6E',mid:'#3A1352',bot:'#1E0A30'})};
function cena(cap,o={}){return {caps:[cap],inDir:o.dir||'R',hold:o.hold,
  overlay:o.gancho&&GANCHO?((t,c)=>cartaoGancho(t,c.dur-.25)):null,
  draw(t,c){const w=i=>c.w(0,i);let s=(o.bg||BG.ceu)(t,w);if(o.tint!=null&&t>=(o.tint===0?0:w(o.tint)))s+=alertTint(t);
    if(o.who)s+=o.who(t,w);(o.it||[]).forEach(a=>{s+=item(t,w,a)});if(o.fx)s+=o.fx(t,w);return s},
  cam:tickCam(c=>o.cam?o.cam(c):[[0,540,930,1.0]],c=>({kicks:[...(o.it||[]).filter(a=>a.i>=0).map(a=>c.w(0,a.i)),...(o.kick||[]).map(i=>c.w(0,i))],shakes:(o.shake||[]).map(i=>[c.w(0,i),22])}))}}
// cena do signo da vez: medalha grande + número ("Primeiro:") + Lua reagindo
const signoCena=(cap,id,num,o={})=>cena(cap,Object.assign({dir:o.dir||'Z',bg:o.bg||BG.palco,
  it:[{i:0,x:540,y:400,raw:TXO(0,0,num,110,K.CREAM,K.INK,16)},{i:Math.max(1,o.iSig??1),x:540,y:780,sig:id,r:240,label:false,spin:-14}],
  fx:(t,w)=>(t>=w(o.iSig??1)?burst(540,780,272,18,t,K.GOLD,40)+sparkle(250,640,1.3,t)+sparkle(840,1000,1.1,t,2,K.PINK):'')+(o.lua?PG(t,.05,o.lua[0],o.lua[1],mascote(o.masc||'gato',{t,face:o.luaFace,s:(o.lua[2]||.7)/.7})):''),
  cam:c=>[[0,540,900,1.0],[c.w(0,o.iSig??1),540,840,1.06,.25]]},o.extra||{}));
// pedido de envio no meio do vídeo
const envieCena=(cap,quem,iQuem,o={})=>cena(cap,{dir:'L',bg:o.bg||BG.ceu,who:(t,w)=>gente(300,FY,1,{t,pose:'wave',face:'smile',look:o.look||'a'}),
  it:[{i:0,x:760,y:540,ic:IC.send(),lb:'manda',r:110},{i:iQuem,x:760,y:930,raw:card(400,330,G('translate(0 -34) scale(1.1)',quem[0])+G('translate(0 112)',pill(quem[1],quem[2]||30)))}],
  fx:(t,w)=>t>=w(iQuem)?G('translate(910 790)',check(38)):''});
// pedido de comentário: celular com campo de comentário e signos pipocando
const comenteCena=(cap,o={})=>cena(cap,{dir:'U',bg:o.bg||BG.rosa,
  who:(t,w)=>G('translate(540 720) scale(.66)',celular({t,nome:'@culpa.do.meusigno',msgs:[]}))+PG(t,w(0),540,720,G('scale(1.6)',IC.comment())),
  fx:(t,w)=>['aries','leao','escorpiao','peixes','gemeos','capricornio'].map((id,i)=>PG(t,w(Math.min(i,3))+.12*i,[200,880,200,880,540,540][i],[480,480,980,980,300,1150][i],signo(id,{r:62,label:false,t}),{bob:.8,bobA:6})).join(''),
  cam:c=>[[0,540,900,1.0]]});
// cartão final: Lua no círculo, nome, @, botões Curta / Comente / Siga
function final(cap,o={}){return {caps:[cap],inDir:'U',hold:o.hold??2.0,
  draw(t,c){const w=i=>c.w(0,i);let s=(o.bg||BG.ceuLua)(t);s+=PG(t,.05,540,800,card(920,700,''),{d:.3});
    s+=PG(t,.18,540,600,S(circ(0,0,132),K.BG2)+G('scale(.78)',lua({t,face:'wink'})));
    s+=PG(t,.3,540,830,TX(0,0,'Culpa do Meu Signo',70)+TX(0,58,'@culpa.do.meusigno',38,K.GREY,'middle','',FONT2,700));
    const btn=(x,t0,icon,lab,fill)=>{const tap=t0+.32;const pk=t>=tap?1-.12*Math.sin(clamp((t-tap)/.25)*Math.PI):1;return PG(t,t0,x,990,G(`scale(${pk.toFixed(3)})`,S(rrp(-138,-50,276,100,50),fill)+G('translate(-88 0) scale(.34)',icon)+TX(24,13,lab,36,K.WHITE)))};
    const iC=o.iCurta??0,iS=o.iSiga??2;
    s+=btn(225,w(iC),IC.heart(K.WHITE),'Curta',K.PINK)+btn(540,w(o.iComente??iC)+.15,IC.comment(),'Comente',K.LILAC2)+btn(855,w(iS),IC.plus(),'Siga',K.TEAL);
    s+=sparkle(150,520,1.2,t)+sparkle(930,560,1,t,2,K.PINK)+sparkle(880,1150,.9,t,4,K.LILAC)+sparkle(200,1150,.8,t,1);
    s+=PG(t,.45,540,1110,TX(0,0,'Conteúdo de entretenimento',30,K.GREY,'middle','',FONT2,700));return s},
  cam:tickCam(c=>[[0,540,880,1.0]],c=>({kicks:[c.w(0,o.iCurta??0),c.w(0,o.iSiga??2)],push:.008}))}}
