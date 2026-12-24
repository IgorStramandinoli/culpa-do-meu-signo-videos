# gera página por signo
import json;from roteiros import SERIE;from focos import F
R='/home/claude/culpa-do-meu-signo-videos/maquina/'
for v in SERIE:
    d=dict(id=v['id'],nome=v['nome'],num=v['num'],carta=v['carta'],foco=F[v['id']])
    sc=[{'caps':[f]} for f in v['frases']];sc[-1]['hold']=1.0
    open(R+f"paginas/{v['slug']}.html",'w').write(f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:Bric;src:url('../fontes/Bricolage.ttf');font-weight:200 800}}
@font-face{{font-family:DMS;src:url('../fontes/DMSans.ttf');font-weight:100 1000}}
@font-face{{font-family:Fell;src:url('../fontes/IMFell.ttf')}}
body{{margin:0;background:#000}}</style></head><body>
<script src="../motor/motor_astral.js"></script>
<script>
// Série "A carta do seu 2027" · {v['nome']} · {v['carta']}
const V={json.dumps(d,ensure_ascii=False)};
const SC={json.dumps(sc,ensure_ascii=False,indent=1)};
</script>
<script src="../serie_carta/carta.js"></script>
<script>iniciar();</script></body></html>""")
