"""Culpa do Meu Signo · monta o Reel: narração no ritmo de Reel (pausas curtas) + trilha + efeitos sonoros (whoosh, pop, tum).
Uso: narrate_dyn.py <spec.py>. A spec define PAGE, OUT, SCENES (uma lista de frases por cena), e opcionalmente
VOICE_FILE (MP3 da voz, frases separadas por ~1 s de pausa), SPEED (acelera a voz sem mudar o tom, ex.: 1.1), MUSIC, COVER_T,
CAPA (slug da capa em capas.py: a capa desenhada vira o primeiro quadro; sem CAPA, usa o quadro de COVER_T)."""
import sys, os, json, subprocess, importlib.util, wave, hashlib
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
AUD = os.path.join(HERE, '..', 'audio'); sys.path.insert(0, AUD)
from music import make_warm, make_bright, make_lullaby, make_focus
SR = 48000
VOICE = "/home/claude/tts/pt-br-edresson-low.onnx"
LEAD, GAP, TAIL = 0.08, 0.12, 0.22
sp = importlib.util.spec_from_file_location("spec", sys.argv[1]); spec = importlib.util.module_from_spec(sp); sp.loader.exec_module(spec)
work = os.path.join(os.path.dirname(spec.OUT), "dyn_" + os.path.splitext(os.path.basename(spec.OUT))[0]); os.makedirs(work, exist_ok=True)
SPEED = getattr(spec, "SPEED", 1.0)

def load(path):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768

def tts(text, path):
    if not os.path.exists(path):
        subprocess.run([sys.executable, "-m", "piper", "-m", VOICE, "-f", path, "--length-scale", "0.64", "--sentence-silence", "0"],
                       input=text.encode(), check=True, stderr=subprocess.DEVNULL)
    if SPEED != 1.0:
        fp = path[:-4] + f"_x{SPEED}.wav"
        if not os.path.exists(fp): subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", path, "-af", f"atempo={SPEED}", fp], check=True)
        path = fp
    a = load(path); idx = np.where(np.abs(a) > 0.01)[0]
    return a[max(0, idx[0] - int(0.02 * SR)): idx[-1] + int(0.04 * SR)] if len(idx) else a

def split_voice(path, n):
    # acha as pausas no áudio original (as pausas de 1 s do ElevenLabs ficam longas e as pausas entre frases internas, curtas)
    # e corta o áudio acelerado nos mesmos pontos (tempo / SPEED)
    a0 = load(path); win = int(0.02 * SR); fr = np.sqrt(np.convolve(a0 * a0, np.ones(win) / win, mode="same"))[::win]
    a = a0
    if SPEED != 1.0:
        src = os.path.join(work, "voice_fast.wav")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", path, "-af", f"atempo={SPEED}", "-ac", "1", "-ar", str(SR), src], check=True)
        a = load(src)
    for min_gap in (1.05, 0.95, 1.15, 0.85, 0.75, 0.65, 0.55, 0.45):
        for thr in (0.012, 0.008, 0.018, 0.005, 0.025):
            voiced = fr > thr; segs = []; start = None; quiet = 0
            for i, v in enumerate(voiced):
                if v:
                    if start is None: start = i
                    quiet = 0; end = i
                elif start is not None:
                    quiet += 1
                    if quiet * 0.02 >= min_gap: segs.append((start, end)); start = None
            if start is not None: segs.append((start, end))
            segs = [s for s in segs if (s[1] - s[0]) * 0.02 > 0.25]
            if len(segs) == n:
                k = win / SPEED
                return [a[max(0, int(s0 * k) - int(0.03 * SR)): int((s1 + 1) * k) + int(0.05 * SR)] for s0, s1 in segs]
    raise SystemExit(f"split failed: could not find {n} phrases (last try found {len(segs)})")

from playwright.sync_api import sync_playwright
def page_eval(init, expr):
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"]); pg = b.new_page()
        if init: pg.add_init_script(init)
        pg.goto("file://" + os.path.abspath(spec.PAGE)); pg.wait_for_timeout(500); r = pg.evaluate(expr); b.close(); return r
meta = page_eval(None, "SC.map(s=>({n:s.caps.length,hold:s.hold||0,caps:s.caps.map(c=>c.replace(/~/g,''))}))")
assert len(meta) == len(spec.SCENES), (len(meta), len(spec.SCENES))
for si, (m, s) in enumerate(zip(meta, spec.SCENES)):
    assert m["caps"] == [x for x, _ in s], ("texto da cena", si, m["caps"], [x for x, _ in s])

VF = getattr(spec, "VOICE_FILE", None)
ext = split_voice(VF, sum(len(s) for s in spec.SCENES)) if VF else None
ei = 0; narr = []; clips = []; ts = 0.0
for si, segs in enumerate(spec.SCENES):
    t = LEAD; t0 = {}; d = []
    for k, (text, _) in enumerate(segs):
        if ext is not None: a = ext[ei]; ei += 1
        else: a = tts(text, os.path.join(work, f"s{si}_{k}.wav"))
        t0[str(k)] = round(t, 3); d.append(round(len(a) / SR, 3)); clips.append((ts + t, a)); t += len(a) / SR + GAP
    dur = round(t - GAP + TAIL + meta[si]["hold"], 2); narr.append({"dur": dur, "t0": t0, "d": d}); ts += dur
total = ts; json.dump(narr, open(os.path.join(work, "narr.json"), "w"))
init = "window.NARR=" + json.dumps(narr) + ";"
events = page_eval(init, "SFX()")

voice = np.zeros(int(total * SR) + SR, np.float32)
for st, a in clips: i = int(st * SR); voice[i:i + len(a)] += a
voice = voice[:int(total * SR)]; voice /= (np.max(np.abs(voice)) + 1e-9); voice *= 0.92
rng = np.random.default_rng(7)
def whoosh():
    n = int(.28 * SR); x = rng.standard_normal(n).astype(np.float32); t = np.arange(n) / SR
    env = np.sin(np.pi * np.clip(t / .28, 0, 1)) ** 2; y = np.zeros(n, np.float32); a = 0.0
    for i in range(n):  # passa-baixa que abre e fecha
        k = 0.04 + 0.3 * env[i]; a += k * (x[i] - a); y[i] = a
    return y * env * 0.9
def popfx():
    n = int(.07 * SR); t = np.arange(n) / SR; f = 700 + 900 * t / .07
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 55)).astype(np.float32) * .8
def hit():
    n = int(.25 * SR); t = np.arange(n) / SR
    return ((np.sin(2 * np.pi * 85 * t) * np.exp(-t * 16)) + rng.standard_normal(n) * .15 * np.exp(-t * 40)).astype(np.float32)
FX = {"whoosh": (whoosh(), .10), "pop": (popfx(), .055), "hit": (hit(), .16)}
sfx = np.zeros_like(voice); last = {}
for ty, tt in sorted(events, key=lambda e: e[1]):
    if ty not in FX or tt < 0: continue
    if tt - last.get(ty, -9) < .09: continue
    last[ty] = tt; y, g = FX[ty]; i = int(tt * SR); j = min(len(sfx), i + len(y)); sfx[i:j] += y[:j - i] * g
trk = getattr(spec, "MUSIC", "focus")
mus = {'warm': make_warm, 'bright': make_bright, 'lullaby': make_lullaby, 'focus': make_focus}[trk](total, SR) * {'warm': .13, 'bright': .116, 'lullaby': .080, 'focus': .106}[trk]
env = np.convolve((np.abs(voice) > .02).astype(np.float32), np.ones(int(.25 * SR)) / int(.25 * SR), mode="same")
mix = voice + mus[:len(voice)] * (1 - .45 * np.clip(env * 3, 0, 1)) + sfx
mix /= max(1.0, np.max(np.abs(mix)) / .98)
wav = os.path.join(work, "mix.wav")
with wave.open(wav, "w") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
silent = os.path.join(work, "silent.mp4"); stamp = os.path.join(work, "filmed.json")
sig = init + "/*" + hashlib.sha1(open(spec.PAGE, "rb").read() + open(os.path.join(HERE, "motor_astral.js"), "rb").read() + open(os.path.join(HERE, "comum_astral.js"), "rb").read() + open(os.path.join(HERE, "personagens.js"), "rb").read()).hexdigest() + "*/"
if not (os.path.exists(silent) and os.path.exists(stamp) and open(stamp).read() == sig):
    subprocess.run([sys.executable, os.path.join(AUD, "film_narr.py"), spec.PAGE, work, init], check=True); open(stamp, "w").write(sig)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", silent, "-i", wav, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-shortest", spec.OUT], check=True)
# capa: se a spec tiver CAPA = '<slug de capas.py>', gera a capa desenhada e põe no primeiro quadro
capa_img = None
if getattr(spec, "CAPA", None):
    subprocess.run([sys.executable, os.path.join(HERE, "capa_astral.py"), spec.CAPA], check=True)
    capa_img = "/home/claude/final_cms/capas/%s.jpg" % spec.CAPA
subprocess.run([sys.executable, os.path.join(AUD, "capa.py"), spec.OUT, str(getattr(spec, "COVER_T", 3.0))] + ([capa_img] if capa_img else []), check=True)
print("OK", spec.OUT, round(total, 1), "s", len(events), "efeitos")
