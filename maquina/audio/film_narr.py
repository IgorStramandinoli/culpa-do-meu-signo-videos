"""film_narr.py <page.html> <workdir> <init_js>  -> <workdir>/silent.mp4"""
import sys, os, subprocess
from playwright.sync_api import sync_playwright
FPS = 30
page, work, init = os.path.abspath(sys.argv[1]), sys.argv[2], sys.argv[3]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1080, "height": 1920})
    pg.add_init_script(init)
    pg.goto("file://" + page); pg.wait_for_timeout(500)
    dur = pg.evaluate("DUR")
    files = []
    for si, d in enumerate(dur):
        out = os.path.join(work, f"s{si}.mp4"); tmp = out + ".tmp.mp4"
        ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-",
                               "-c:v", "libx264", "-crf", "18", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-r", str(FPS), tmp], stdin=subprocess.PIPE)
        for k in range(round(d * FPS)):
            pg.evaluate(f"seek({si},{k / FPS})"); ff.stdin.write(pg.screenshot(type="jpeg", quality=92))
        ff.stdin.close()
        if ff.wait() == 0: os.replace(tmp, out)
        files.append(out)
    b.close()
lst = os.path.join(work, "list.txt")
open(lst, "w").write("".join(f"file '{os.path.basename(f)}'\n" for f in files))
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", os.path.join(work, "silent.mp4")], check=True)
