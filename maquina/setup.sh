#!/bin/bash
# Prepara uma sessão nova para montar os Reels do @culpa.do.meusigno. Uso: bash maquina/setup.sh (da raiz do clone)
set -e
mkdir -p /home/claude/final_cms/capas /home/claude/voice_in
python3 -c "import numpy, PIL, playwright" 2>/dev/null || pip install --break-system-packages -q numpy pillow playwright
command -v ffmpeg >/dev/null || { echo "FALTA ffmpeg"; exit 1; }
[ -x /usr/bin/google-chrome ] || { echo "FALTA /usr/bin/google-chrome"; exit 1; }
echo "Pronto: motor em maquina/motor, páginas em maquina/paginas, vídeos saem em /home/claude/final_cms"
