import json,subprocess,datetime,sys
from roteiros import SERIE
L=dict(
touro="Touro, a sua carta de 2027 é o Hierofante. O que tem raiz você guarda; o resto pode mudar de lugar.",
leao="Leão, a sua carta de 2027 é a Força. E ela não precisa rugir pra todo mundo olhar.",
escorpiao="Escorpião, a sua carta de 2027 é a Morte. Calma: no tarô, ela fala de fim de ciclo e recomeço.",
cancer="Câncer, a sua carta de 2027 é o Carro. A direção é sua, e a família pode ir junto.",
gemeos="Gêmeos, a sua carta de 2027 são os Enamorados. Um sim inteiro vale mais que três talvez.",
sagitario="Sagitário, a sua carta de 2027 é a Temperança. Dá pra ir longe e ainda ter pra onde voltar.",
libra="Libra, a sua carta de 2027 é a Justiça. E ser justo inclui ser justo com você.",
capricornio="Capricórnio, a sua carta de 2027 é o Diabo. Calma: ele fala de apego, não de castigo.",
aquario="Aquário, a sua carta de 2027 é a Estrela. A sua ideia estranha pode virar o norte de alguém.",
peixes="Peixes, a sua carta de 2027 é a Lua. Sente primeiro, mas acende a luz antes de concluir.",
aries="Áries, a sua carta de 2027 é o Imperador. Terminar vai dar mais orgulho do que começar.",
virgem="Virgem, a sua carta de 2027 é o Eremita. Você só precisa enxergar o próximo passo.")
G=dict(touro='taurino',leao='leonino',escorpiao='escorpiano',cancer='canceriano',gemeos='geminiano',sagitario='sagitariano',libra='libriano',capricornio='capricorniano',aquario='aquariano',peixes='pisciano',aries='ariano',virgem='virginiano')
U='https://igorstramandinoli.github.io/culpa-do-meu-signo-videos/'
def data(i): return (datetime.date(2026,12,27)+datetime.timedelta(i)).strftime('%d/%m')
def leg(v): return f"{L[v['id']]}\n\nEssa carta é sua? Comenta {v['nome'].upper()} 👇 E manda pra um {G[v['id']]} que precisa ver isso.\n\nConteúdo de entretenimento. Narração gerada por IA.\n\n#{v['id']} #signos #taro #astrologia #2027"
def dur(v): return round(float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f"/home/claude/final_cms/{v['slug']}.mp4"])))
def bloco(i,v):
    n=len(' '.join(v['frases']).split());c=v['carta'].title().replace('Os ','os ').replace('O ','o ',1).replace('A ','a ',1)
    return f"""### {data(i)} · A carta do seu 2027: {v['nome']}

Status: Pronto · publicar {data(i)} · {dur(v)} s · vídeo: {U}{v['slug']}.mp4 · capa: {U}capas/{v['slug']}.jpg

- **Série, gancho e elenco:** A carta do seu 2027, {i+1} de 12 · gancho chama o signo e segura a carta virada · {c} ({v['num']}); Lua no verso da carta e no cartão final
- **Página e montagem:** maquina/paginas/{v['slug']}.html · maquina/serie_carta/montar_carta.py

**Roteiro ({len(v['frases'])} frases, {n} palavras)**

"""+'\n'.join(f"{k+1}. {f}" for k,f in enumerate(v['frases']))+f"""

**Legenda**

```
{leg(v)}
```

**Fontes:** correspondência entre signos e arcanos: [Personare](https://www.personare.com.br/conteudo/carta-de-tarot-de-cada-signo-m348155). Carta: baralho de Pamela Colman Smith, 1909, domínio público."""
if __name__=='__main__':
    a,b=int(sys.argv[1]),int(sys.argv[2])
    print('\n\n'.join(bloco(i,SERIE[i]) for i in range(b-1,a-1,-1)))
