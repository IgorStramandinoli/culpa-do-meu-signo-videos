# Capas dos Reels do Culpa do Meu Signo (mais nova no topo).
# l1 = linha pequena, l2 = palavra grande, tiradas do gancho do roteiro. cena/t = quadro de fundo da própria página.
# draw (opcional) = expressão JS que desenha uma cena própria para a capa, com as peças do motor (t = tempo).
CAPAS = {
    'c24_cor_signo': dict(page='c24_cor_signo.html', cena=0, t=1.5, l1='Comece 2027 com', l2='A COR DO SIGNO',
        draw="ceu(t,{seed:23,top:'#0F5A6E',mid:'#1B2A5E',bot:'#140A2E'})+burst(290,190,60,16,1,K.GOLD,60)+burst(790,190,60,16,1,K.PINK,60)+DOZE.map((id,k)=>G(`translate(${[165,415,665,915][k%4]} ${[300,495,690][Math.floor(k/4)]}) rotate(${k%2?7:-7}) scale(.86)`,CAMISA(COR[id])+TX(0,48,SIG[id][0]+'\\uFE0E',92,CLARAS.includes(id)?K.INK:K.WHITE,'middle','',\"'DejaVu Sans'\",700))).join('')+G('translate(540 1570)',mascote('gato',{t:1,face:'laugh',s:1.2}))"),
    'c23_ceia_parte2': dict(page='c23_ceia_parte2.html', cena=0, t=1.5, l1='Faltou o seu signo?', l2='CEIA: PARTE 2',
        draw="ceu(t,{seed:13,top:'#7A1E4E',mid:'#3A1352',bot:'#1E0A30'})+G('translate(540 690) scale(2.5)',PRATO(K.CREAM))+G('translate(540 600) scale(1.45)',PERU())+G('translate(270 660) scale(.9)',TACAS())+G('translate(820 660) scale(.9)',TACAS())+['aries','cancer','escorpiao','capricornio','aquario','peixes'].map((id,k)=>G(`translate(${[130,290,455,625,790,950][k]} ${[420,330,290,290,330,420][k]})`,signo(id,{r:74,label:false,t}))).join('')+G('translate(540 1560)',mascote('gato',{t:1,face:'smirk',s:1.25}))"),
    'c10_sobra_ceia': dict(page='c10_sobra_ceia.html', cena=0, t=1.5, l1='3 signos que ainda', l2='COMEM A SOBRA',
        draw="ceu(t,{seed:19,top:'#1E3A6E',mid:'#23124A',bot:'#140A2E'})+G('translate(470 600) scale(1.05)',GELADEIRA(1))+G('translate(170 330)',TXO(0,0,'3',200,K.GOLD,K.INK,16))+G('translate(250 1580) scale(1.1)',POTE(K.PINK))+G('translate(250 1478) scale(1.1)',POTE(K.TEAL,K.CREAM))+G('translate(830 1560)',mascote('gato',{t:1,face:'laugh',s:1.2}))"),
    'c09_natal_signos': dict(page='c09_natal_signos.html', cena=0, t=1.5, l1='Como cada signo', l2='VÊ O NATAL',
        draw="ceu(t,{seed:17,top:'#2E1E6E',mid:'#23124A',bot:'#140A2E'})+G('translate(540 600) scale(1.15)',ARVORE(1))+['aries','leao','escorpiao','peixes','gemeos','capricornio'].map((id,k)=>G(`translate(${[150,930,150,930,150,930][k]} ${[380,380,640,640,1420,1420][k]})`,signo(id,{r:80,label:false,t}))).join('')+G('translate(540 1560)',mascote('gato',{t:1,face:'laugh',s:1.2}))"),
    'c08_carta_2027': dict(page='c08_carta_2027.html', cena=0, t=1.5, l1='Escolhe uma carta:', l2='RECADO 2027',
        draw="ceu(t,{seed:21})+G('translate(230 560) rotate(-8)',VERSO(1))+G('translate(540 520)',VERSO(2,1))+G('translate(850 560) rotate(8)',VERSO(3))+G('translate(540 1590)',mascote('cartomante',{t:1,s:1.1}))"),
    'c07_ceia_natal': dict(page='c07_ceia_natal.html', cena=0, t=1.5, l1='Os signos na', l2='CEIA DE NATAL',
        draw="ceu(t,{seed:9,chao:1})+G('translate(540 640) scale(1.05)',MESA(1))+G('translate(170 360)',signo('leao',{r:85,label:false,t}))+G('translate(400 300)',signo('gemeos',{r:85,label:false,t}))+G('translate(680 300)',signo('libra',{r:85,label:false,t}))+G('translate(910 360)',signo('touro',{r:85,label:false,t}))+G('translate(540 1560)',mascote('gato',{t:1,face:'laugh',s:1.25}))"),
    'c06_superlua': dict(page='c06_superlua.html', cena=0, t=1.5, l1='Hoje tem', l2='SUPERLUA',
        draw="ceu(t,{seed:7})+burst(540,560,300,20,1,K.GOLD,36)+G('translate(540 560)',mascote('lua',{t:1,face:'wink',s:1.5}))+G('translate(540 1560)',signo('cancer',{r:150,label:false,t}))"),
    'c05_ano_pessoal': dict(page='c05_ano_pessoal.html', cena=0, t=1.5, l1='Seu 2027 já tem', l2='UM NÚMERO',
        draw="ceu(t,{seed:11})+G('translate(540 600)',TXO(0,0,'2027',260,K.GOLD,K.INK,20))+G('translate(250 360)',NUMCARD(5,'mudança',0))+G('translate(830 360)',NUMCARD(9,'fechar ciclo',0))+G('translate(540 1560)',mascote('gato',{t:1,face:'smirk',s:1.25}))"),
    'c04_capricornio': dict(page='c04_capricornio.html', cena=0, t=1.5, l1='O Sol entrou em', l2='CAPRICÓRNIO',
        draw="ceu(t,{seed:5,planet:{x:860,y:300,s:1}})+G('translate(330 470) scale(1.8)',IC.sun())+G('translate(640 620)',signo('capricornio',{r:170,label:false,t}))+G('translate(540 1580)',mascote('lua',{t:1,face:'wink',s:.8}))"),
    'c03_fogem_ceia': dict(page='c03_fogem_ceia.html', cena=0, t=1.5, l1='3 signos que', l2='FOGEM DA CEIA',
        draw="ceu(t,{seed:13,top:'#5A1E6E',mid:'#3A1352',bot:'#1E0A30'})+G('translate(540 640)',MESA(1))+G('translate(180 340)',TXO(0,0,'3',200,K.GOLD,K.INK,16))+G('translate(540 1540) scale(1.2)',CARRO())"),
    'c02_amigo_secreto': dict(page='c02_amigo_secreto.html', cena=0, t=1.5, l1='Os signos no', l2='AMIGO SECRETO',
        draw="ceu(t,{seed:3})+G('translate(540 600) scale(1.6)',PRES())+G('translate(170 380)',signo('aries',{r:88,label:false,t}))+G('translate(910 380)',signo('peixes',{r:88,label:false,t}))+G('translate(540 1560)',mascote('gato',{t:1,face:'laugh',s:1.3}))"),
    'c01_somem_conversa': dict(page='c01_somem_conversa.html', cena=9, t=2.6, l1='3 signos que', l2='SOMEM',
        draw="ceu(t,{seed:9,chao:1})+G('translate(230 560)',signo('gemeos',{r:130,label:false,t}))+G('translate(540 470)',signo('sagitario',{r:130,label:false,t}))+G('translate(850 560)',signo('aquario',{r:130,label:false,t}))+G('translate(540 1540)',mascote('gato',{t:1,face:'smirk',s:1.3}))+G('translate(170 1380) scale(1.3)',IC.ghost())"),
}
