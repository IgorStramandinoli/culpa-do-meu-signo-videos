# blocos do doc Roteiros + legendas dos posts. python3 blocos.py
import subprocess,datetime,json
from roteiros import SERIE
G=dict(touro='taurino',leao='leonino',escorpiao='escorpiano',cancer='canceriano',gemeos='geminiano',sagitario='sagitariano',libra='libriano',capricornio='capricorniano',aquario='aquariano',peixes='pisciano',aries='ariano',virgem='virginiano')
U='https://igorstramandinoli.github.io/culpa-do-meu-signo-videos/'
DIAS=[datetime.date(2026,12,27)+datetime.timedelta(i) for i in range(13) if i!=5]   # pula 01/01 (já tem extra às 10h)
def leg(v): return f"{v['nome']}, anota: 13, 16 e 28 de janeiro. Um dia pra ir, um pra segurar e um de sorte 📅\n\nQual você já vai marcar? Comenta o número 👇 Salva e manda pra um {G[v['id']]} que esquece tudo.\n\nConteúdo de entretenimento. Narração gerada por IA.\n\n#{v['id']} #signos #astrologia #janeiro2027 #horoscopo"
def dur(v): return round(float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f"/home/claude/final_cms/{v['slug']}.mp4"])))
def bloco(i,v):
    d=DIAS[i].strftime('%d/%m')
    return f"### {d} (12h) · Os 3 dias do seu janeiro: {v['nome']}\n\nStatus: Extra agendado para {d} às 12h em tarefa própria (Instagram e Facebook) · {dur(v)} s · vídeo: {U}{v['slug']}.mp4 · capa: {U}capas/{v['slug']}.jpg\n\n- **Série e gancho:** Os 3 dias do seu mês, janeiro ({i+1} de 12) · “{v['frases'][0]}”\n\n**Legenda**\n\n```\n{leg(v)}\n```"
if __name__=='__main__':
    print('\n\n'.join(bloco(i,SERIE[i]) for i in range(11,-1,-1)))
