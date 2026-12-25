# gera uma página por signo
import json;from roteiros import SERIE,MES
R='/home/claude/culpa-do-meu-signo-videos/maquina/'
for v in SERIE:
    sc=[{'caps':[f]} for f in v['frases']];sc[-1]['hold']=1.0
    open(R+f"paginas/{v['slug']}.html",'w').write(f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:Bric;src:url('../fontes/Bricolage.ttf');font-weight:200 800}}
@font-face{{font-family:DMS;src:url('../fontes/DMSans.ttf');font-weight:100 1000}}
@font-face{{font-family:Cav;src:url('../fontes/Caveat-700.woff2');font-weight:700}}
body{{margin:0;background:#000}}</style></head><body>
<script src="../motor/motor_astral.js"></script>
<script src="../motor/personagens.js"></script>
<script>
// Série "Os 3 dias do seu mês" · {MES['nome']} {MES['ano']} · {v['nome']}
const V={json.dumps(dict(id=v['id'],nome=v['nome'],tags=v['tags']),ensure_ascii=False)};
const MES={json.dumps(MES,ensure_ascii=False)};
const SC={json.dumps(sc,ensure_ascii=False,indent=1)};
</script>
<script src="../serie_calendario/calendario.js"></script>
<script>iniciar();</script></body></html>""")
