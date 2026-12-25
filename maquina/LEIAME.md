# Máquina do Culpa do Meu Signo

Motor de vídeo do @culpa.do.meusigno (Instagram e Página Culpa do Meu Signo). Projeto separado do Universo Pediatria:
nada daqui usa arquivos, documentos, contas ou tarefas da pediatria.

## Estilo (piloto de 18/12/2026, aguardando aprovação do Igor)
- Céu roxo-noite com estrelas que piscam; cores da marca: dourado #FFC93C, rosa #FF4F8B, lilás #B9A6FF, creme #FFF6E4.
- Vetor chapado com contorno roxo-escuro e sombra deslocada. Títulos e legenda em Bricolage Grotesque (OFL); texto de apoio em DM Sans (OFL).
- Mascote: a Lua de olhar de canto (`lua({face})`: smirk, judge, shock, laugh, wink, sad, love). Aparece só no visual, não fala.
- Ritmo: uma frase do roteiro por cena, corte com chicote a cada 2–4 s, legenda karaokê (palavra falada em dourado, alerta `~assim~` em rosa),
  câmera viva (empurra, punch-in, treme), tudo que entra pula, whoosh/pop/tum automáticos.
- Voz: "Dra Lívia gratuita" (Chatterbox), acelerada 1,15× na montagem. Legenda do post: "Narração gerada por IA.", sem nome.

## Como fazer um vídeo
1. `bash maquina/setup.sh`
2. Copie a página mais parecida de `maquina/paginas/` para `maquina/paginas/<slug>.html` e troque o array `SC` (uma cena por frase, texto exato do roteiro).
   Peças: `cena()`, `signoCena()`, `envieCena()`, `comenteCena()`, `final()` em `motor/comum_astral.js`; `pessoa({look:'a'..'e',pose,face})`,
   `lua()`, `signo(id)`, `celular({msgs})`, cenários `BG.ceu|ceuLua|ceuPlaneta|palco|quarto|rosa`, ícones em `IC` (motor/motor_astral.js).
3. Fotos de conferência: `cd maquina/motor && python3 shoot.py ../paginas/<slug>.html /tmp/folha.jpg 0:0.1 0:1.5 1:1.2 ...` e olhe.
   O quadro 0:0.1 precisa mostrar o assunto e o cartão do gancho. A legenda fica em y≈1330: nada importante entre 1180 e 1450.
4. Voz: uma frase por linha em `/home/claude/voice_in/<slug>.txt`; `python3 <skill>/voz/gerar_voz.py <txt> /home/claude/voice_in/lv_<slug>.mp3`.
5. Spec em `maquina/specs/spec_<slug>.py` (modelo: `spec_c01_somem_conversa.py`): PAGE, OUT, VOICE_FILE, SPEED=1.15, MUSIC (bright, warm, lullaby, focus), CAPA, SCENES.
6. Capa: entrada em `motor/capas.py` (l1 + l2 do gancho, cena própria que não repete o fundo das capas anteriores) e `python3 capa_astral.py <slug>`.
7. `cd maquina/motor && python3 montar.py ../specs/spec_<slug>.py` → `/home/claude/final_cms/<slug>_full.mp4`; comprima com
   `ffmpeg -i <full> -c:v libx264 -preset veryfast -crf 26 -maxrate 6M -bufsize 12M -pix_fmt yuv420p -c:a copy -movflags +faststart <slug>.mp4`.
8. Suba `<slug>.mp4` na raiz e `capas/<slug>.jpg`. Servido em `https://igorstramandinoli.github.io/culpa-do-meu-signo-videos/<slug>.mp4`.

Nunca suba áudio só de voz nem a amostra de referência da voz: o repositório é público.

## Série "A carta do seu 2027" (12 signos, dezembro de 2026)
Estilo próprio, em canvas: `serie_carta/carta.js` (cenas), `roteiros.py` (textos), `focos.py` (enquadramentos), `voz.py` (narração), `gera.py` (páginas), `montar_carta.py <slug>` (vídeo e capa).
Cartas em `cartas/`: baralho de Pamela Colman Smith, escaneamento de 1909, domínio público. Não use a recoloração de 1971 (U.S. Games), que é protegida.

## Série "Os 3 dias do seu mês" (12 signos por mês, desde janeiro de 2027)
Calendário do mês com três dias: Vai, Segura e Sorte. Em `serie_calendario/`: `roteiros.py` (mês, datas, textos), `calendario.js` (cenas), `voz.py`, `gera.py` (páginas), `fotos.py` (conferência), `montar_calendario.py <slug>` (vídeo e capa), `blocos.py` (bloco do doc e legenda).
Mês novo: calcule o céu com `pyswisseph` (ingressos, luas e aspectos, horário de Brasília), escolha um dia favorável, um tenso e um de sorte, e conte a casa de cada signo por signo inteiro. Troque `MES` (primeiro dia da semana, nº de dias, datas), os textos e, em `calendario.js`, os planetas de cada data. Publique antes da primeira data do mês.
