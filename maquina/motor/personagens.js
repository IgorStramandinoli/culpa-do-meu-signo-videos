// ===== Elenco do Culpa do Meu Signo (aprovado pelo Igor em 18/12/2026). Carregar depois de motor_astral.js =====
// Gato místico, Cartomante, Carta de tarô viva (a Lua está no motor). Quando usar cada um: regra "Elenco" do Playbook.
// Cada função desenha o personagem com origem no centro (~500 px de altura). o: {t, face}
// A) Gato místico: gato preto com chapéu de bruxa estrelado e olhos dourados
function gato(o={}){const t=o.t||0,face=o.face||'smirk';let s='';const tail=Math.sin(t*2)*14;
  s+=Ln(`M110 150Q230 ${120+tail} 210 ${10+tail}Q200 -40 160 -30`,K.INK,46)+Ln(`M110 150Q230 ${120+tail} 210 ${10+tail}Q200 -40 160 -30`,'#2A2340',30);
  s+=S('M-120 210Q-150 60 -70 0H70Q150 60 120 210Z','#2A2340')+S(ell(-56,210,40,20),'#2A2340')+S(ell(56,210,40,20),'#2A2340');
  s+=S(rrp(-80,10,160,30,15),K.PINK)+F(star4(0,46,24,K.GOLD),K.GOLD);
  s+=S('M-120 -40L-130 -200L-40 -130Z','#2A2340')+S('M120 -40L130 -200L40 -130Z','#2A2340')+F('M-108 -70L-114 -168L-62 -128Z',K.PINK,'opacity=".6"')+F('M108 -70L114 -168L62 -128Z',K.PINK,'opacity=".6"');
  s+=S(ell(0,-70,140,118),'#2A2340');
  // chapéu
  s+=S('M-150 -150Q0 -120 150 -150Q130 -128 0 -118Q-130 -128 -150 -150Z',K.LILAC2)+S(`M-80 -140Q-20 -330 ${60+Math.sin(t*2)*6} -360Q40 -300 80 -140Z`,K.LILAC2)+F(star4(-10,-210,18,K.GOLD),K.GOLD)+F(star4(30,-280,12,K.GOLD),K.GOLD)+S(rrp(-82,-162,164,26,12),K.GOLD);
  const look=face==='smirk'?10+Math.sin(t*1.3)*4:0;const bl=(t*1000)%3300<110;
  if(face==='laugh')s+=Ln('M-84 -60Q-54 -90 -24 -60M24 -60Q54 -90 84 -60',K.GOLD,11);
  else if(face==='shock'){s+=S(circ(-54,-70,36),K.GOLD)+S(circ(54,-70,36),K.GOLD)+F(circ(-54,-70,12),K.INK)+F(circ(54,-70,12),K.INK)}
  else if(bl)s+=Ln('M-82 -66H-28M28 -66H82',K.GOLD,10);
  else{s+=S(ell(-54,-66,34,28),K.GOLD)+S(ell(54,-66,34,28),K.GOLD)+F(ell(-54+look,-66,8,22),K.INK)+F(ell(54+look,-66,8,22),K.INK);
    if(face==='smirk')s+=F('M-90 -90H-18V-70H-90Z','#2A2340')+F('M18 -96H90V-74H18Z','#2A2340')+Ln('M-88 -72H-20M20 -76H88',K.INK,6)}
  s+=F('M-12 -20H12L0 -6Z',K.PINK)+(face==='shock'?S(ell(0,14,14,18),'#5A1E3A'):face==='laugh'?S('M-30 0Q0 44 30 0Z','#5A1E3A'):Ln('M0 -6Q-14 14 -30 4M0 -6Q16 16 34 0',K.CREAM,6));
  s+=Ln('M-60 -16L-150 -36M-60 -6L-150 0M60 -16L150 -36M60 -6L150 0',K.CREAM,4,'opacity=".7"');
  return `<g transform="rotate(${(Math.sin(t*1.5)*2).toFixed(2)})">${s}</g>`}
// B) Cartomante: mulher de turbante, brincos de argola, bola de cristal
function cartomante(o={}){const t=o.t||0;let s='';const SK='#C98B62';
  s+=S('M-170 260Q-180 80 -60 50H60Q180 80 170 260Z',K.PINK)+Ln('M-110 120Q0 160 110 120',K.GOLD,10)+F(circ(-60,180,8),K.GOLD)+F(circ(0,196,8),K.GOLD)+F(circ(60,180,8),K.GOLD);
  s+=S(rrp(-28,0,56,70,14),SK);
  s+=S(circ(-88,-60,18),SK)+S(circ(88,-60,18),SK)+S(circ(0,-70,98),SK);
  s+=Ln(circ(-96,-20,22),K.GOLD,8)+Ln(circ(96,-20,22),K.GOLD,8);
  s+=S('M-112 -90Q-130 -230 0 -236Q130 -230 112 -90Q60 -120 0 -112Q-60 -120 -112 -90Z',K.LILAC2)+Ln('M-100 -120Q0 -170 100 -120',K.LILAC,12)+S(circ(0,-170,26),K.GOLD)+F(star4(0,-170,14,K.PINK),K.PINK);
  const bl=(t*1000)%3500<110;
  if(bl)s+=Ln('M-50 -66H-18M18 -66H50',K.INK,7);else s+=F(circ(-34,-66,9),K.INK)+F(circ(34,-66,9),K.INK)+Ln('M-50 -84L-20 -80M20 -80L50 -84',K.INK,6)+Ln('M-52 -70L-58 -78M52 -70L58 -78',K.INK,4);
  s+=S('M-22 -20Q0 2 22 -20Z','#5A1E3A')+F(ell(-62,-36,16,9),K.PINK,'opacity=".5"')+F(ell(62,-36,16,9),K.PINK,'opacity=".5"');
  // bola de cristal
  const gl=.5+.5*Math.sin(t*3);s+=S(rrp(-90,250,180,40,12),K.GOLD)+S(circ(0,190,96),'#8EC5FF')+F(circ(0,190,70),'#C9B8FF',`opacity="${(.5+.3*gl).toFixed(2)}"`)+F(star4(-20,170,20,K.WHITE),K.WHITE)+F(ell(-36,150,18,10),K.WHITE,'opacity=".7"');
  s+=S(circ(-110,210,30),SK)+S(circ(110,210,30),SK);
  return s}
// C) Carta de tarô viva
function cartaTaro(o={}){const t=o.t||0;let s='';
  s+=limb('M-140 40Q-230 0 -240 -80',30,K.CREAM)+S(circ(-240,-84,26),K.CREAM)+limb('M140 40Q230 80 250 10',30,K.CREAM)+S(circ(252,6,26),K.CREAM);
  s+=limb('M-60 250L-70 330',30,K.CREAM)+limb('M60 250L70 330',30,K.CREAM)+S(ell(-80,336,40,18),K.PINK)+S(ell(80,336,40,18),K.PINK);
  s+=S(rrp(-160,-260,320,520,28),K.CREAM)+Ln(rrp(-136,-236,272,472,18),K.GOLD,8);
  s+=G('translate(0 -150) scale(.7)',o.ic||IC.sun())+F(star4(-90,-210,14,K.PINK),K.PINK)+F(star4(90,-210,14,K.PINK),K.PINK);
  s+=TX(0,206,o.nome||'O SOL',o.nome&&o.nome.length>10?32:40,K.INK);
  const bl=(t*1000)%3200<110;if(bl)s+=Ln('M-60 10H-24M24 10H60',K.INK,8);else s+=S(circ(-42,10,22),K.WHITE)+F(circ(-36,12,10),K.INK)+S(circ(42,10,22),K.WHITE)+F(circ(48,12,10),K.INK);
  s+=S('M-40 70Q0 120 40 70Z','#5A1E3A')+F(ell(-86,56,18,10),K.PINK,'opacity=".5"')+F(ell(86,56,18,10),K.PINK,'opacity=".5"');
  return `<g transform="rotate(${(Math.sin(t*1.8)*3).toFixed(2)})">${s}</g>`}

// mascote por nome: 'gato' | 'cartomante' | 'carta' | 'lua'. Tamanho de referência: s=1 ≈ 300 px de altura
function mascote(id,o={}){const t=o.t||0,f=o.face;const s=o.s||1;
  if(id==='gato')return G(`scale(${(.72*s).toFixed(3)})`,F(ell(0,-20,230,260),K.LILAC,'opacity=".22"')+gato({t,face:f||'smirk'}));
  if(id==='cartomante')return G(`scale(${(.55*s).toFixed(3)})`,cartomante({t}));
  if(id==='carta')return G(`scale(${(.5*s).toFixed(3)})`,cartaTaro({t,nome:o.nome,ic:o.ic}));
  return lua({t,face:f||'smirk',s:.95*s})}
