# Capas dos Reels do Culpa do Meu Signo (mais nova no topo).
# l1 = linha pequena, l2 = palavra grande, tiradas do gancho do roteiro. cena/t = quadro de fundo da própria página.
# draw (opcional) = expressão JS que desenha uma cena própria para a capa, com as peças do motor (t = tempo).
CAPAS = {
    'c01_somem_conversa': dict(page='c01_somem_conversa.html', cena=9, t=2.6, l1='3 signos que', l2='SOMEM',
        draw="ceu(t,{seed:9,chao:1})+G('translate(230 560)',signo('gemeos',{r:130,label:false,t}))+G('translate(540 470)',signo('sagitario',{r:130,label:false,t}))+G('translate(850 560)',signo('aquario',{r:130,label:false,t}))+G('translate(540 1540)',mascote('gato',{t:1,face:'smirk',s:1.3}))+G('translate(170 1380) scale(1.3)',IC.ghost())"),
}
