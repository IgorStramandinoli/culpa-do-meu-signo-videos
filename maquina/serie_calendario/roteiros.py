# Série "Os 3 dias do seu mês" — janeiro de 2027. Texto exato = legenda na tela.
# Céu (Swiss Ephemeris, horário de Brasília): 13/01 03h14 Mercúrio entra em Aquário · 16/01 18h45 Vênus (Sagitário) quadratura Marte (Virgem)
# 28/01 23h15 Vênus (Sagitário) trígono Júpiter (Leão). Casas por signo inteiro, contadas a partir do signo.
MES=dict(nome='Janeiro',ano=2027,inicio=5,dias=31,d=[13,16,28])   # inicio: 0=domingo ... 5=sexta
ABRE="Um pra ir, um pra segurar e um de sorte."
D1="Dia 13, Mercúrio entra em Aquário."
D2="Dia 16, Vênus briga com Marte."
D3="Dia 28 é dia de sorte: Vênus e Júpiter se entendem."
COM="Comenta o dia que você já vai marcar."
FIM="Siga o Culpa do Meu Signo: tem calendário pra todo signo."
# id, nome, gancho, 13a, 13b, 16, 28, envio, etiquetas 13 / 16 / 28
R=[
('libra','Libra',"Libra, três dias de janeiro já decidiram por você.",
 "Cai na sua casa do romance e da diversão.","Chama pra sair sem mandar quatro opções de lugar.",
 "Mensagem atravessada dá briga boba. Lê duas vezes antes de responder.",
 "Cai nas amizades: aceita o convite, mesmo sem saber a roupa.",
 "Salva e manda pro libriano que responde: pode ser qualquer dia.",
 ['casa do romance','chama pra sair','um lugar só!'],['conversa torta','lê duas vezes'],['casa dos amigos','aceita o convite']),
('capricornio','Capricórnio',"Capricórnio, três dias de janeiro que não são reunião.",
 "Cai na sua casa do dinheiro.","Abre a planilha que você já queria abrir mesmo.",
 "O corpo pede folga e a cabeça marca compromisso. Fica com a folga.",
 "Cai na casa do que se divide: hora boa pra um acordo justo.",
 "Salva e manda pro capricorniano que trabalhou no feriado.",
 ['casa do dinheiro','abre a planilha','sem culpa'],['cabeça x corpo','fica com a folga'],['casa das trocas','acordo justo']),
('aquario','Aquário',"Aquário, três dias de janeiro são a sua cara.",
 "É no seu signo: a sua ideia estranha ganha voz.","Fala em voz alta, mas começa pelo começo.",
 "Amigo e dinheiro na mesma conversa pesam o clima. Deixa pra depois.",
 "Cai na casa do par: alguém entra no seu plano maluco.",
 "Salva e manda pro aquariano que visualiza e some.",
 ['é no seu signo','fala a ideia','do começo!'],['amigo + dinheiro','deixa pra depois'],['casa do par','plano a dois']),
('peixes','Peixes',"Peixes, três dias de janeiro pra você não esquecer de novo.",
 "Cai na sua casa do descanso e dos sonhos.","Anota o que sonhar e desliga o celular mais cedo.",
 "O trabalho puxa de um lado e o par puxa do outro. Não promete pros dois.",
 "Cai na rotina: um hábito pequeno começa bem aqui.",
 "Salva e manda pro pisciano que está em outro planeta agora.",
 ['casa do descanso','anota o sonho','celular longe'],['trabalho x par','não promete tudo'],['casa da rotina','um hábito novo']),
('aries','Áries',"Áries, três dias de janeiro. Lê até o fim, por favor.",
 "Cai na sua casa dos amigos e dos planos.","Chama a turma e tira o projeto do grupo do zap.",
 "Dá vontade de largar a rotina e sumir no mundo. Conta até dez.",
 "Cai na casa da diversão e do romance: diz sim pra festa.",
 "Salva e manda pro ariano que já quer tudo pra hoje.",
 ['casa dos amigos','chama a turma','sai do zap!'],['rotina x fuga','conta até dez'],['casa da diversão','diz sim']),
('virgem','Virgem',"Virgem, três dias de janeiro pra colocar na sua agenda.",
 "Cai na sua casa da rotina e do trabalho.","Organiza a semana. Uma lista só, não três.",
 "Marte está no seu signo e a casa vira uma panela de pressão. Sai pra andar.",
 "Cai na casa do descanso: a sorte é não fazer nada.",
 "Salva e manda pro virginiano que já anotou tudo isso.",
 ['casa da rotina','organiza a semana','uma lista só'],['clima em casa','sai pra andar'],['casa do descanso','não faz nada']),
('touro','Touro',"Touro, três dias de janeiro valem sair do sofá.",
 "Cai na sua casa da carreira.","Mostra o que você fez, em vez de esperar notarem.",
 "Ciúme e conta dividida não combinam. Come alguma coisa antes de falar.",
 "Cai na casa do lar: mesa cheia e gente querida.",
 "Salva e manda pro taurino que só vai se tiver comida.",
 ['casa da carreira','mostra o que fez','em voz alta'],['ciúme + conta','come primeiro'],['casa do lar','mesa cheia']),
('leao','Leão',"Leão, três dias de janeiro com o holofote em você.",
 "Cai na sua casa do par e das parcerias.","Pergunta como foi o dia do outro. E escuta.",
 "O romance pede presente caro e a carteira faz careta. Leva flor do quintal.",
 "É no seu signo: Júpiter está em Leão, então pode aparecer.",
 "Salva e manda pro leonino que já está escolhendo a foto.",
 ['casa do par','pergunta do outro','e escuta!'],['romance x carteira','flor do quintal'],['é no seu signo','pode aparecer']),
('escorpiao','Escorpião',"Escorpião, três dias de janeiro. Pode guardar segredo.",
 "Cai na sua casa do lar e da família.","Fala com calma aquilo que você está guardando desde o Natal.",
 "Dinheiro e amizade se estranham. Não empresta no impulso.",
 "Cai na casa da carreira: alguém importante repara em você.",
 "Salva e manda pro escorpiano que já sabia de tudo isso.",
 ['casa do lar','fala com calma','desde o Natal...'],['amigo + dinheiro','sem impulso'],['casa da carreira','reparam em você']),
('cancer','Câncer',"Câncer, três dias de janeiro pra guardar com carinho.",
 "Cai na sua casa da intimidade e do que se divide.","Conversa séria, de preferência com bolo na mesa.",
 "O cansaço responde por você. Dorme antes de mandar o textão.",
 "Cai na casa do dinheiro: dia bom pra dar valor ao que é seu.",
 "Salva e manda pro canceriano que guarda até ingresso velho.",
 ['casa da intimidade','conversa séria','com bolo'],['cansaço fala alto','sem textão'],['casa do dinheiro','valoriza o seu']),
('gemeos','Gêmeos',"Gêmeos, três dias de janeiro. Dá pra prestar atenção em três?",
 "Cai na sua casa das viagens e dos estudos.","Escolhe um curso. Um. E abre a primeira aula.",
 "O par quer sair e a casa está de cabeça pra baixo. Não discute no corredor.",
 "Cai na casa da conversa: a sua mensagem abre uma porta.",
 "Salva e manda pro geminiano que já trocou de aba.",
 ['casa dos estudos','escolhe um curso','só um!'],['par x casa','sem briga no corredor'],['casa da conversa','manda a mensagem']),
('sagitario','Sagitário',"Sagitário, três dias de janeiro antes da próxima viagem.",
 "Cai na sua casa da conversa e dos recados.","Responde todas as mensagens de dezembro.",
 "Você quer liberdade e o trabalho quer resposta. Segura a sinceridade.",
 "Cai na casa das viagens: hora boa pra planejar a próxima.",
 "Salva e manda pro sagitariano que já está de mala pronta.",
 ['casa da conversa','responde o povo','todo mundo!'],['trabalho x liberdade','segura a língua'],['casa das viagens','planeja a próxima']),
]
SERIE=[dict(id=r[0],nome=r[1],frases=[r[2],ABRE,D1,r[3],r[4],D2,r[5],D3,r[6],r[7],COM,FIM],tags=[r[8],r[9],r[10]],slug=f"jan_{r[0]}") for r in R]
def falado(s): return s.replace('Dia 13','Dia treze').replace('Dia 16','Dia dezesseis').replace('Dia 28','Dia vinte e oito')
if __name__=='__main__':
    for v in SERIE: print(v['slug'],len(' '.join(v['frases']).split()),'palavras')
