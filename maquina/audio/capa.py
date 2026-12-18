"""Põe a capa no primeiro quadro do vídeo (Instagram, Facebook e TikTok usam o primeiro quadro como capa padrão).
Uso: python3 capa.py <video.mp4> [segundos=3.5] [capa.jpg]
  - com capa.jpg (gerada pelo capa_reel.py): usa a capa desenhada (título em dois níveis, molde @codigodamae);
  - sem ela: usa o quadro do vídeo no segundo indicado (jeito antigo).
Sobrescreve o arquivo; o áudio não muda."""
import subprocess, sys, os, tempfile
src = sys.argv[1]; t = float(sys.argv[2]) if len(sys.argv) > 2 else 3.5
img = sys.argv[3] if len(sys.argv) > 3 and os.path.exists(sys.argv[3]) else None
d = tempfile.mkdtemp(); still = os.path.join(d, "capa.png"); tmp = os.path.join(d, "out.mp4")
if img:
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", img, "-vf", "scale=1080:1920", still], check=True)
else:
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", str(t), "-i", src, "-frames:v", "1", still], check=True)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", src, "-i", still, "-filter_complex",
                "[1:v]scale=1080:1920[c];[0:v][c]overlay=0:0:enable='lt(t,0.07)',format=yuv420p", "-c:v", "libx264", "-crf", "18",
                "-preset", "veryfast", "-c:a", "copy", "-movflags", "+faststart", tmp], check=True)
os.replace(tmp, src); print("capa OK", src, img or t)
