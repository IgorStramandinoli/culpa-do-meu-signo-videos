// Peças extras dos Reels da semana de 19 a 25/12/2026 (objetos, mesa, carro, cartas, numerologia). Só desenho.
const GATO=(i,face,x=900,y=980,s=.6)=>({i,x,y,raw:t=>mascote('gato',{t,face,s})});
const LUAR=(i,face,x=900,y=980,s=.6)=>({i,x,y,raw:t=>mascote('lua',{t,face,s})});
const CARTOM=(i,x=900,y=980,s=.7)=>({i,x,y,raw:t=>mascote('cartomante',{t,s})});
const TOPO=(id,i=-1,x=540,y=240)=>({i,x,y,sig:id,r:92,ls:36});
const LAGRIMA=(t,t0,x,y)=>t<t0?'':[0,1,2].map(k=>{const p=((t-t0)*1.4+k/3)%1;return S(ell(x+(k%2?12:-8),y+p*120,13,20),'#5CC8FF',`opacity="${(1-p*.8).toFixed(2)}"`)}).join('');
const CHORA=(t,t0,x,s=1.05)=>LAGRIMA(t,t0,x-27*s,FY-770*s+30)+LAGRIMA(t,t0+.2,x+27*s,FY-770*s+30);
const PRES=(c1=K.PINK,c2=K.GOLD)=>S(rrp(-110,-50,220,170,18),c1)+F('M-20 -50h40V120h-40Z',c2)+S(rrp(-132,-104,264,64,16),c1)+F('M-20 -104h40V-40h-40Z',c2)
  +Ln('M0 -104C-40 -190 -120 -170 -96 -126C-80 -104 -30 -104 0 -104C30 -104 80 -104 96 -126C120 -170 40 -190 0 -104',K.INK,22)+Ln('M0 -104C-40 -190 -120 -170 -96 -126C-80 -104 -30 -104 0 -104C30 -104 80 -104 96 -126C120 -170 40 -190 0 -104',c2,11);
const PERU=()=>S(ell(0,0,120,80),'#C77A3A')+S(ell(-120,-30,40,26),'#E0955A')+S(ell(120,-30,40,26),'#E0955A')+F(ell(-30,-30,50,22),'#E8A56A','opacity=".7"');
const PRATO=(f=K.CREAM)=>S(ell(0,0,110,34),K.WHITE)+F(ell(0,-4,70,20),f);
const MESA=(t=0)=>S(rrp(-380,-20,760,70,24),K.WOOD)+S('M-330 50h40v170h-40ZM290 50h40v170h-40Z',K.WOOD)+F(rrp(-380,-20,760,24,12),K.LILAC2,'opacity=".6"')
  +G('translate(-230 -30) scale(.7)',PRATO(K.GOLD))+G('translate(230 -30) scale(.7)',PRATO(K.PINK))+G('translate(0 -70)',PERU())
  +S(rrp(-150,-160,26,110,6),K.CREAM)+F(ell(-137,-176+Math.sin(t*9)*3,12,22),K.GOLD)+S(rrp(124,-160,26,110,6),K.CREAM)+F(ell(137,-176+Math.cos(t*9)*3,12,22),K.GOLD);
const NOTE=()=>S(rrp(-170,-130,340,220,18),'#2A2340')+F(rrp(-150,-112,300,184,10),K.SKY)+F(rrp(-120,-90,160,18,9),K.WHITE)+F(rrp(-120,-58,220,18,9),K.WHITE)+F(rrp(-120,-26,120,18,9),K.WHITE)
  +S('M-220 92H220L190 128H-190Z','#3A3358');
const CARRO=()=>S('M-300 40Q-300 -40 -220 -50L-140 -140Q-110 -170 -60 -170H110Q160 -170 190 -130L250 -50Q320 -40 320 40V80H-300Z',K.PINK)
  +F('M-120 -60L-70 -140H40V-60Z',K.SKY)+F('M70 -60V-140H120Q150 -140 170 -110L210 -60Z',K.SKY)
  +S(circ(-170,85,62),'#2A2340')+F(circ(-170,85,26),K.GREY)+S(circ(190,85,62),'#2A2340')+F(circ(190,85,26),K.GREY);
const CASA=()=>S('M-200 -40L0 -220L200 -40V180H-200Z',K.CREAM)+S('M-240 -30L0 -250L240 -30',K.PINK2)+Ln('M-240 -30L0 -250L240 -30',K.INK,10)
  +S(rrp(-50,60,100,120,10),K.WOOD)+S(rrp(-160,10,80,70,8),K.GOLD)+S(rrp(80,10,80,70,8),K.GOLD);
const TACAS=()=>[[-50,-1],[50,1]].map(([x,d])=>G(`translate(${x} 0) rotate(${d*12})`,S('M-36 -120H36Q36 -30 0 -20Q-36 -30 -36 -120Z',K.CREAM)+F('M-30 -100H30Q28 -40 0 -32Q-28 -40 -30 -100Z',K.GOLD)+Ln('M0 -20V50M-30 54H30',K.INK,10))).join('')+F(star4(0,-150,26,K.GOLD),K.GOLD);
const FOTO=()=>S(rrp(-140,-110,280,220,14),K.WHITE)+F(rrp(-118,-90,236,150,8),K.SKY)+F(circ(-50,-10,26),'#F2C6A0')+F(circ(20,-14,26),'#C98B62')+F(circ(80,-8,22),'#8D5A3B')+F('M-90 60Q-50 10 -10 60ZM-20 60Q20 6 60 60ZM50 60Q80 16 110 60Z',K.PINK);
const TV=(inner='')=>S(rrp(-200,-140,400,260,24),'#2A2340')+F(rrp(-176,-118,352,216,14),K.LILAC)+inner+Ln('M-60 150L-20 120M60 150L20 120',K.INK,10);
const PANETONE=()=>S('M-80 40V-10Q-80 -90 0 -90Q80 -90 80 -10V40Z','#E0955A')+F(rrp(-90,20,180,40,8),K.PINK)+F(circ(-30,-40,8),'#7A2E3A')+F(circ(20,-56,8),'#46C98B')+F(circ(40,-20,8),'#7A2E3A');
const WC=()=>S(rrp(-120,-210,240,420,16),K.WOOD)+F(circ(80,10,14),K.GOLD)+S(rrp(-60,-170,120,70,12),K.CREAM)+TX(0,-120,'WC',44,K.INK);
const PUDIM=()=>S('M-100 40L-70 -60H70L100 40Z','#F2B24A')+F('M-70 -60H70L64 -36Q0 -20 -64 -36Z','#8A4A1E')+S(ell(0,50,130,26),K.WHITE);
const PERNIL=()=>S(ell(0,0,90,64),'#B8612E')+S(rrp(70,-16,90,32,16),K.CREAM)+F(ell(-20,-20,40,18),'#D98450','opacity=".7"');
const BALANCA=(t,k=0)=>{const a=Math.sin(t*2.4)*8*k;return Ln('M0 -200V160M-90 170H90',K.INK,16)+Ln('M0 -200V160',K.GOLD,8)+G(`translate(0 -190) rotate(${a.toFixed(2)})`,Ln('M-230 0H230',K.INK,14)+Ln('M-230 0H230',K.GOLD,7)+Ln('M-230 0L-290 110M-230 0L-170 110M230 0L170 110M230 0L290 110',K.INK,5)+S('M-310 110H-150Q-150 150 -230 150Q-310 150 -310 110Z',K.CREAM)+S('M150 110H310Q310 150 230 150Q150 150 150 110Z',K.CREAM))};
const SOFA=()=>S(rrp(-260,-90,520,150,40),K.PINK2)+S(rrp(-300,-20,80,150,30),K.PINK)+S(rrp(220,-20,80,150,30),K.PINK)+S(rrp(-220,20,440,100,24),K.PINK)+S(rrp(-180,-20,120,60,24),K.CREAM);
const PLANILHA=(t,t0s=[])=>{let s=S(rrp(-240,-200,480,400,24),K.WHITE)+F(rrp(-240,-200,480,70,24),K.TEAL)+F('M-240 -150H240V-130H-240Z',K.TEAL)+TX(0,-150,'NATAL.xlsx',36,K.WHITE);
  const rows=[['presentes','OK'],['ceia','OK'],['roupa','OK'],['quem leva o pavê','?']];rows.forEach((r,i)=>{const y=-80+i*72;s+=Ln(`M-220 ${y+30}H220`,'#E3DCF7',3)+TX(-210,y+12,r[0],32,K.INK,'start','',FONT2,700);
  if(t>=(t0s[i]??0))s+=TX(200,y+12,r[1],32,r[1]==='OK'?K.TEAL2:K.PINK,'end')});s+=Ln('M80 -130V190',`#E3DCF7`,3);return s};
const LISTA=(t,itens,t0s)=>{let s=card(440,80+itens.length*80,'',K.WHITE);itens.forEach((x,i)=>{const y=-((itens.length-1)*80)/2+i*80;s+=TX(-160,y+12,x,38,K.INK,'start','',FONT2,700)+(t>=t0s[i]?G(`translate(-190 ${y})`,check(24)):S(circ(-190,y,22),K.CREAM))});return s};
const VERSO=(n,hi=0)=>S(rrp(-120,-190,240,380,24),hi?K.GOLD:K.LILAC2)+Ln(rrp(-100,-170,200,340,16),K.CREAM,6)+F(star4(0,-40,60,K.CREAM),K.CREAM)+TXO(0,120,String(n),80,K.WHITE,K.INK,12);
const ESTRELA=()=>F(star4(0,0,110,K.GOLD),K.GOLD)+Ln(star4(0,0,110,K.GOLD),K.INK,8)+F(star4(-90,-70,26,K.PINK),K.PINK);
const RODA=(t=0,v=1)=>{let s=S(circ(0,0,120),K.CREAM)+Ln(circ(0,0,120),K.GOLD,14)+Ln(circ(0,0,50),K.GOLD,10);for(let i=0;i<8;i++){const a=i*Math.PI/4+t*v;s+=Ln(`M${f1(Math.cos(a)*50)} ${f1(Math.sin(a)*50)}L${f1(Math.cos(a)*112)} ${f1(Math.sin(a)*112)}`,K.PINK,9)}return s+S(circ(0,0,22),K.PINK)};
const CALEND=(d,m,t,tD=-9,tM=-9)=>S(rrp(-250,-170,500,340,30),K.WHITE)+F(rrp(-250,-170,500,90,30),K.PINK)+F('M-250 -110H250V-80H-250Z',K.PINK)+TX(0,-108,'NASCI EM',40,K.WHITE)
  +TX(-110,70,d,130,t>=tD?K.PINK:K.INK)+TX(0,70,'/',110,K.GREY)+TX(110,70,m,130,t>=tM?K.PINK:K.INK);
const NUMCARD=(n,lab,hi)=>S(rrp(-150,-105,300,210,26),hi?K.GOLD:K.CREAM)+TX(0,-2,String(n),92,K.PINK)+TX(0,66,lab,30,K.INK,'middle','',FONT2,800);
const SIGNOS_ROW=(t,w,ids,i0,y=820,r=86)=>ids.map((id,k)=>PG(t,w(i0)+.08*k,ids.length===1?540:120+k*(840/(ids.length-1)),y+(k%2?-150:0),signo(id,{r,t,ls:30}),{bob:.8,bobA:5})).join('');
const comenteNum=(cap,nums,o={})=>cena(cap,{dir:'U',bg:o.bg||BG.rosa,
  who:(t,w)=>G('translate(540 720) scale(.66)',celular({t,nome:'@culpa.do.meusigno',msgs:[]}))+PG(t,w(0),540,720,G('scale(1.6)',IC.comment())),
  fx:(t,w)=>nums.map((n,i)=>PG(t,w(Math.min(i,3))+.1*i,[200,880,200,880,540,540,200,880,540][i],[480,480,980,980,300,1120,730,730,1120][i],S(circ(0,0,62),K.GOLD)+TX(0,24,String(n),66,K.INK),{bob:.8,bobA:6})).join(''),
  cam:c=>[[0,540,900,1.0]]});
