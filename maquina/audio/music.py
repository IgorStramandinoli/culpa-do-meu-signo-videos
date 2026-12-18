"""Procedural, royalty-free light ukulele-style loop. make_music(seconds, sr) -> float32 mono array."""
import numpy as np

def _ks(freq, dur, sr, decay=0.996, bright=0.5, seed=0):
    n = int(dur * sr); p = max(2, int(sr / freq))
    rng = np.random.default_rng(seed)
    buf = rng.uniform(-1, 1, p) * bright + (1 - bright) * np.sin(np.linspace(0, 2 * np.pi, p, endpoint=False))
    out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]
        buf[i % p] = decay * 0.5 * (buf[i % p] + buf[(i + 1) % p])
    return out

def _env(n, sr, a=0.005, r=0.3):
    e = np.ones(n); ai = int(a * sr); ri = min(n, int(r * sr))
    if ai: e[:ai] = np.linspace(0, 1, ai)
    e[-ri:] *= np.linspace(1, 0, ri)
    return e

def make_music(seconds, sr=48000, bpm=100):
    beat = 60 / bpm; bar = 4 * beat
    N = int(seconds * sr) + sr
    mix = np.zeros(N)
    # C  G  Am F  (ukulele-ish voicings, Hz)
    note = lambda m: 440 * 2 ** ((m - 69) / 12)
    prog = [[60, 64, 67, 72], [59, 62, 67, 71], [57, 60, 64, 69], [57, 60, 65, 69]]
    bass = [48, 43, 45, 41]
    pluck_cache = {}
    def pluck(m, d, seed):
        k = (m, round(d, 3), seed % 3)
        if k not in pluck_cache:
            pluck_cache[k] = _ks(note(m), d, sr, decay=0.994, seed=seed) * _env(int(d * sr), sr, r=0.08)
        return pluck_cache[k]
    pattern = [0, 2, 1, 3, 2, 1, 3, 2]  # 8th-note arpeggio
    t = 0.0; b = 0
    while t < seconds + bar:
        ch = prog[b % 4]
        for j, idx in enumerate(pattern):
            st = int((t + j * beat / 2) * sr)
            if st >= N: continue
            s = pluck(ch[idx], beat * 1.2, b * 8 + j) * (0.55 if j % 2 else 0.75)
            e = min(N, st + len(s)); mix[st:e] += s[:e - st]
        # soft bass on beats 1 and 3
        for k in (0, 2):
            st = int((t + k * beat) * sr); d = int(beat * 1.6 * sr)
            if st >= N: continue
            tt = np.arange(d) / sr
            s = np.sin(2 * np.pi * note(bass[b % 4]) * tt) * np.exp(-tt * 3.0) * 0.5
            e = min(N, st + d); mix[st:e] += s[:e - st]
        # gentle shaker on off-beats
        for k in range(4):
            st = int((t + k * beat + beat / 2) * sr); d = int(0.06 * sr)
            if st >= N: continue
            s = np.random.default_rng(b * 4 + k).normal(0, 1, d) * np.linspace(1, 0, d) ** 2 * 0.05
            s = np.diff(np.concatenate([[0], s]))  # brighten
            e = min(N, st + d); mix[st:e] += s[:e - st]
        t += bar; b += 1
    mix = mix[:int(seconds * sr)]
    # fades
    fi, fo = int(0.6 * sr), int(1.8 * sr)
    mix[:fi] *= np.linspace(0, 1, fi); mix[-fo:] *= np.linspace(1, 0, fo)
    mix /= (np.max(np.abs(mix)) + 1e-9)
    return mix.astype(np.float32)

def make_pad(seconds, sr=48000):
    """Soft ambient pad: slow-swelling sustained chords, no percussion or plucks."""
    note = lambda m: 440 * 2 ** ((m - 69) / 12)
    prog = [[48, 55, 60, 64], [45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59]]  # C Am F G
    ch_len = 4.8; fade = 2.0
    N = int(seconds * sr); mix = np.zeros(N + int(ch_len * sr * 2))
    t = 0.0; i = 0
    while t < seconds:
        n = int((ch_len + fade) * sr); tt = np.arange(n) / sr
        env = np.minimum(1, tt / fade) * np.minimum(1, (ch_len + fade - tt) / fade)
        chord = np.zeros(n)
        for k, m in enumerate(prog[i % 4]):
            f = note(m)
            vib = 1 + 0.002 * np.sin(2 * np.pi * (0.2 + 0.05 * k) * tt)
            ph = 2 * np.pi * f * np.cumsum(vib) / sr
            chord += (np.sin(ph) + 0.25 * np.sin(2 * ph) + 0.08 * np.sin(3 * ph)) * (0.9 if k == 0 else 0.6)
        st = int(t * sr); mix[st:st + n] += chord * env
        t += ch_len; i += 1
    mix = mix[:N]
    # gentle low-pass (moving average) to soften
    k = int(sr / 1800); mix = np.convolve(mix, np.ones(k) / k, mode="same")
    fi, fo = int(1.5 * sr), int(2.5 * sr)
    mix[:fi] *= np.linspace(0, 1, fi); mix[-fo:] *= np.linspace(1, 0, fo)
    return (mix / (np.max(np.abs(mix)) + 1e-9)).astype(np.float32)

def make_warm(seconds, sr=48000, bpm=90):
    """Warm, hopeful bed for parenting content: soft piano chords + gentle music-box melody, major key, no percussion."""
    note = lambda m: 440 * 2 ** ((m - 69) / 12)
    beat = 60 / bpm; bar = 4 * beat
    N = int(seconds * sr); mix = np.zeros(N + int(4 * sr))
    def add(sig, t):
        st = int(t * sr)
        if st >= len(mix): return
        e = min(len(mix), st + len(sig)); mix[st:e] += sig[:e - st]
    def piano(m, dur, vel):
        n = int(dur * sr); tt = np.arange(n) / sr; f = note(m)
        env = np.minimum(1, tt / 0.012) * np.exp(-tt * 1.6)
        return vel * env * (np.sin(2*np.pi*f*tt) + 0.35*np.sin(4*np.pi*f*tt)*np.exp(-tt*3) + 0.12*np.sin(6*np.pi*f*tt)*np.exp(-tt*5))
    def bell(m, vel):
        n = int(1.6 * sr); tt = np.arange(n) / sr; f = note(m)
        env = np.minimum(1, tt / 0.004) * np.exp(-tt * 2.6)
        return vel * env * (np.sin(2*np.pi*f*tt) + 0.22*np.sin(2*np.pi*2*f*tt)*np.exp(-tt*4) + 0.08*np.sin(2*np.pi*3*f*tt)*np.exp(-tt*7))
    # I - V - vi - IV in C major, bright voicings
    chords = [[60, 64, 67], [59, 62, 67], [57, 60, 64], [57, 60, 65]]
    bass = [48, 43, 45, 41]
    # 8-bar music-box melody (beat offsets, midi); rests leave room for the voice
    mel = [[(0,76),(1,79),(2,81),(3,79)], [(0,74),(2,79)], [(0,76),(1,72),(2,74)], [(0,72),(2,77),(3,76)],
           [(0,76),(1,79),(2,84),(3,81)], [(0,79),(2,74)], [(0,76),(1,79),(2,81)], [(0,79),(2,77),(3,76)]]
    t = 0.0; b = 0
    while t < seconds:
        c = chords[b % 4]
        for k in (0, 2):  # soft chord on beats 1 and 3
            for m in c: add(piano(m, 2.4, 0.22 if k == 0 else 0.15), t + k * beat + 0.01 * c.index(m))
        add(piano(bass[b % 4], 3.0, 0.32), t)
        for off, m in mel[b % 8]: add(bell(m, 0.30), t + off * beat)
        t += bar; b += 1
    mix = mix[:N]
    k = int(sr / 4000); mix = np.convolve(mix, np.ones(k) / k, mode="same")
    fi, fo = int(0.8 * sr), int(2.2 * sr)
    mix[:fi] *= np.linspace(0, 1, fi); mix[-fo:] *= np.linspace(1, 0, fo)
    return (mix / (np.max(np.abs(mix)) + 1e-9)).astype(np.float32)

def make_bright(seconds, sr=48000, bpm=112):
    """Upbeat, light bed (02/12/2026): bouncy staccato piano on every beat, soft plucked 8th-note arpeggio,
    glockenspiel melody, light shaker and round bass. Major key, cheerful, still soft under the voice."""
    note = lambda m: 440 * 2 ** ((m - 69) / 12)
    beat = 60 / bpm; bar = 4 * beat
    N = int(seconds * sr); mix = np.zeros(N + int(4 * sr))
    def add(sig, t):
        st = int(t * sr)
        if st >= len(mix) or st < 0: return
        e = min(len(mix), st + len(sig)); mix[st:e] += sig[:e - st]
    def stab(m, vel):
        n = int(0.32 * sr); tt = np.arange(n) / sr; f = note(m)
        env = np.minimum(1, tt / 0.006) * np.exp(-tt * 9)
        return vel * env * (np.sin(2*np.pi*f*tt) + 0.3*np.sin(4*np.pi*f*tt))
    def glock(m, vel):
        n = int(1.0 * sr); tt = np.arange(n) / sr; f = note(m)
        env = np.minimum(1, tt / 0.002) * np.exp(-tt * 4.5)
        return vel * env * (np.sin(2*np.pi*f*tt) + 0.3*np.sin(2*np.pi*2.76*f*tt)*np.exp(-tt*9))
    def bassn(m, d, vel):
        n = int(d * sr); tt = np.arange(n) / sr
        return vel * np.sin(2*np.pi*note(m)*tt) * np.minimum(1, tt/0.01) * np.exp(-tt * 4)
    cache = {}
    def pluck(m, seed):
        k = (m, seed % 2)
        if k not in cache: cache[k] = _ks(note(m), beat * 0.9, sr, decay=0.992, bright=0.35, seed=seed) * _env(int(beat * 0.9 * sr), sr, r=0.06)
        return cache[k]
    chords = [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]]  # C G Am F
    bass = [36, 43, 45, 41]
    mel = [[(0,76),(1.5,79),(2,81),(3,79)], [(0,79),(1,77),(2,74)], [(0,76),(1,72),(1.5,74),(2,76)], [(0,77),(2,76),(3,74)],
           [(0,76),(1.5,79),(2,84),(3,81)], [(0,79),(1,81),(2,79)], [(0,76),(1,79),(2,81),(3,84)], [(0,81),(1,79),(2,77),(3,76)]]
    arp = [0, 1, 2, 1, 0, 1, 2, 1]
    t = 0.0; b = 0
    while t < seconds:
        c = chords[b % 4]
        for k in range(4):
            for m in c: add(stab(m + 12, 0.10 if k % 2 else 0.14), t + k * beat)
        for j, idx in enumerate(arp): add(pluck(c[idx] + 12, b * 8 + j) * 0.22, t + j * beat / 2)
        for k in (0, 2): add(bassn(bass[b % 4], beat * 1.4, 0.38), t + k * beat)
        add(bassn(bass[b % 4] + 7, beat * 0.6, 0.22), t + 3.5 * beat)
        for off, m in mel[b % 8]: add(glock(m, 0.20), t + off * beat)
        for k in range(4):
            d = int(0.05 * sr); s = np.random.default_rng(b * 4 + k).normal(0, 1, d) * np.linspace(1, 0, d) ** 2 * 0.035
            add(np.diff(np.concatenate([[0], s])), t + k * beat + beat / 2)
        t += bar; b += 1
    mix = mix[:N]
    k = int(sr / 6000); mix = np.convolve(mix, np.ones(k) / k, mode="same")
    fi, fo = int(0.6 * sr), int(2.0 * sr)
    mix[:fi] *= np.linspace(0, 1, fi); mix[-fo:] *= np.linspace(1, 0, fo)
    return (mix / (np.max(np.abs(mix)) + 1e-9)).astype(np.float32)

def make_lullaby(seconds, sr=48000, bpm=66):
    """Lullaby bed (02/12/2026) for night / nursery / sleep themes: slow music-box arpeggios in 3/4 over a
    very soft warm pad. Major key, tender, never sad."""
    note = lambda m: 440 * 2 ** ((m - 69) / 12)
    beat = 60 / bpm; bar = 3 * beat
    N = int(seconds * sr); mix = np.zeros(N + int(6 * sr))
    def add(sig, t):
        st = int(t * sr)
        if st >= len(mix): return
        e = min(len(mix), st + len(sig)); mix[st:e] += sig[:e - st]
    def box(m, vel):
        n = int(2.2 * sr); tt = np.arange(n) / sr; f = note(m)
        env = np.minimum(1, tt / 0.003) * np.exp(-tt * 2.2)
        return vel * env * (np.sin(2*np.pi*f*tt) + 0.25*np.sin(2*np.pi*3*f*tt)*np.exp(-tt*6) + 0.1*np.sin(2*np.pi*5.4*f*tt)*np.exp(-tt*10))
    def pad(ms, dur, vel):
        n = int(dur * sr); tt = np.arange(n) / sr
        env = np.minimum(1, tt / 0.8) * np.minimum(1, (dur - tt) / 0.8)
        return vel * env * sum(np.sin(2*np.pi*note(m)*tt) + 0.2*np.sin(4*np.pi*note(m)*tt) for m in ms) / len(ms)
    chords = [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]]  # C Am F G
    mel = [[(0,76),(1,79),(2,84)], [(0,81),(1,76),(2,72)], [(0,77),(1,81),(2,84)], [(0,83),(1,79),(2,74)]]
    t = 0.0; b = 0
    while t < seconds:
        c = chords[b % 4]
        add(pad([m - 12 for m in c], bar + 0.8, 0.22), t)
        for off, m in mel[b % 4]: add(box(m, 0.28 if off == 0 else 0.2), t + off * beat)
        if b % 2: add(box(c[0] + 24, 0.09), t + 2.5 * beat)
        t += bar; b += 1
    mix = mix[:N]
    k = int(sr / 3500); mix = np.convolve(mix, np.ones(k) / k, mode="same")
    fi, fo = int(1.2 * sr), int(2.5 * sr)
    mix[:fi] *= np.linspace(0, 1, fi); mix[-fo:] *= np.linspace(1, 0, fo)
    return (mix / (np.max(np.abs(mix)) + 1e-9)).astype(np.float32)

def make_focus(seconds, sr=48000, bpm=96):
    """Focused, steady bed (02/12/2026) for first-aid / urgent themes: soft muted piano pulse in 8ths, round bass,
    no melody hooks. Serious and calm, not dark, so the step-by-step voice stays in front."""
    note = lambda m: 440 * 2 ** ((m - 69) / 12)
    beat = 60 / bpm; bar = 4 * beat
    N = int(seconds * sr); mix = np.zeros(N + int(4 * sr))
    def add(sig, t):
        st = int(t * sr)
        if st >= len(mix): return
        e = min(len(mix), st + len(sig)); mix[st:e] += sig[:e - st]
    def mute(m, vel):
        n = int(0.45 * sr); tt = np.arange(n) / sr; f = note(m)
        env = np.minimum(1, tt / 0.005) * np.exp(-tt * 7)
        return vel * env * (np.sin(2*np.pi*f*tt) + 0.2*np.sin(4*np.pi*f*tt))
    def bassn(m, d, vel):
        n = int(d * sr); tt = np.arange(n) / sr
        return vel * np.sin(2*np.pi*note(m)*tt) * np.minimum(1, tt/0.01) * np.exp(-tt * 2.5)
    chords = [[57, 64, 69], [53, 60, 65], [48, 55, 64], [55, 62, 67]]  # Am F C G (sus voicings)
    bass = [45, 41, 36, 43]
    t = 0.0; b = 0
    while t < seconds:
        c = chords[b % 4]
        for j in range(8):
            add(mute(c[j % 3] + 12, 0.16 if j % 2 == 0 else 0.10), t + j * beat / 2)
        add(bassn(bass[b % 4], bar, 0.34), t)
        for m in c: add(mute(m, 0.10), t + 2 * beat)
        t += bar; b += 1
    mix = mix[:N]
    k = int(sr / 3000); mix = np.convolve(mix, np.ones(k) / k, mode="same")
    fi, fo = int(0.8 * sr), int(2.0 * sr)
    mix[:fi] *= np.linspace(0, 1, fi); mix[-fo:] *= np.linspace(1, 0, fo)
    return (mix / (np.max(np.abs(mix)) + 1e-9)).astype(np.float32)
