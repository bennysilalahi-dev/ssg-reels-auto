"""Synthesize a soft, royalty-free lo-fi bed (60 s) + subtle SFX for the reel."""
import numpy as np, wave, sys

SR = 44100
import os as _os
DUR = float(_os.environ.get('REEL_DUR', '60'))
N = int(SR * DUR)
rng = np.random.default_rng(3)
BPM = 96
BEAT = 60 / BPM
BAR = 4 * BEAT


def note(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def onepole_lp(x, fc):
    a = np.exp(-2 * np.pi * fc / SR)
    y = np.empty_like(x)
    acc = 0.0
    for i in range(len(x)):
        acc = (1 - a) * x[i] + a * acc
        y[i] = acc
    return y


def lp_fast(x, fc):
    # vectorised 1-pole low-pass via scipy if available
    try:
        from scipy.signal import lfilter
        a = np.exp(-2 * np.pi * fc / SR)
        return lfilter([1 - a], [1, -a], x)
    except Exception:
        return onepole_lp(x, fc)


def hp_fast(x, fc):
    return x - lp_fast(x, fc)


def add(buf, sig, t0, gain=1.0):
    i = int(t0 * SR)
    if i >= len(buf):
        return
    j = min(len(buf), i + len(sig))
    buf[i:j] += sig[: j - i] * gain


def env_adsr(n, a, d, s, r):
    t = np.arange(n) / SR
    e = np.ones(n) * s
    na, nd, nr = int(a * SR), int(d * SR), int(r * SR)
    e[:na] = np.linspace(0, 1, na, endpoint=False) if na else e[:na]
    e[na:na + nd] = np.linspace(1, s, nd, endpoint=False)[: max(0, min(nd, n - na))]
    if nr:
        e[-nr:] *= np.linspace(1, 0, nr)
    return e


def epiano(freq, dur):
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = (np.sin(2 * np.pi * freq * t) + 0.35 * np.sin(2 * np.pi * 2 * freq * t) * np.exp(-t * 6)
         + 0.12 * np.sin(2 * np.pi * 3 * freq * t) * np.exp(-t * 9))
    trem = 1 + 0.08 * np.sin(2 * np.pi * 4.5 * t)
    return s * np.exp(-t * 1.6) * trem * env_adsr(n, 0.004, 0.0, 1, 0.08)


def pad(freqs, dur):
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = np.zeros(n)
    for f in freqs:
        for det in (-0.12, 0.0, 0.11):
            ph = rng.random() * 2 * np.pi
            ff = f * 2 ** (det / 12)
            # soft triangle-ish
            s += (2 / np.pi) * np.arcsin(np.sin(2 * np.pi * ff * t + ph))
    s = lp_fast(s, 900)
    return s / (len(freqs) * 3) * env_adsr(n, 0.6, 0.2, 0.85, 0.7)


def bass(freq, dur):
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = np.sin(2 * np.pi * freq * t) + 0.25 * np.sin(2 * np.pi * 2 * freq * t)
    s = np.tanh(1.6 * s)
    return s * env_adsr(n, 0.01, 0.15, 0.7, 0.06)


def kick():
    n = int(0.35 * SR)
    t = np.arange(n) / SR
    f = 45 + 75 * np.exp(-t * 28)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t * 11)


def snare():
    n = int(0.25 * SR)
    t = np.arange(n) / SR
    nz = hp_fast(rng.standard_normal(n), 1200)
    body = np.sin(2 * np.pi * 190 * t) * np.exp(-t * 30)
    return (0.5 * nz * np.exp(-t * 18) + 0.4 * body)


def hat(open_=False):
    n = int((0.18 if open_ else 0.05) * SR)
    t = np.arange(n) / SR
    nz = hp_fast(rng.standard_normal(n), 7000)
    return nz * np.exp(-t * (20 if open_ else 70))


def build_music():
    mus = np.zeros(N)
    drums = np.zeros(N)
    # Cmaj7 - Am7 - Fmaj7 - G6sus feel (bright, coaching-friendly)
    prog = [
        (48, [64, 67, 71, 74]),  # C : E G B D
        (45, [64, 67, 69, 72]),  # Am7
        (41, [65, 69, 72, 76]),  # Fmaj7
        (43, [62, 67, 71, 74]),  # G
    ]
    nbars = int(np.ceil(DUR / BAR)) + 1
    for b in range(nbars):
        t0 = b * BAR
        root, chord = prog[b % 4]
        add(mus, pad([note(m) for m in chord], BAR + 0.6), t0, 0.32)
        # e-piano comping: syncopated
        for off, g in ((0.0, 0.16), (1.5 * BEAT, 0.12), (2.5 * BEAT, 0.10)):
            for m in chord[1:]:
                add(mus, epiano(note(m), 1.6), t0 + off + rng.random() * 0.012, g / 3)
        # tiny melodic motif every 2 bars
        if b % 2 == 1 and 2 <= b < nbars - 2:
            mel = [chord[-1] + 12, chord[-2] + 12, chord[-1] + 12 + 2]
            for k, m in enumerate(mel):
                add(mus, epiano(note(m), 0.9), t0 + (2 + k * 0.5) * BEAT, 0.05)
        # bass
        for off, d in ((0, 1.2 * BEAT), (1.5 * BEAT, 0.45 * BEAT), (2.5 * BEAT, 1.3 * BEAT)):
            add(mus, bass(note(root - 12 + 12), d), t0 + off, 0.22)
        # drums (start softly after bar 1)
        if b >= 1:
            swing = 0.035
            add(drums, kick(), t0, 0.55)
            add(drums, kick(), t0 + 2.5 * BEAT, 0.42)
            add(drums, snare(), t0 + BEAT, 0.22)
            add(drums, snare(), t0 + 3 * BEAT, 0.22)
            for e in range(8):
                add(drums, hat(e == 7), t0 + e * BEAT / 2 + (swing if e % 2 else 0), 0.05 if e % 2 else 0.075)
    mix = mus + drums
    # soft vinyl noise
    mix += lp_fast(rng.standard_normal(N), 3000) * 0.004
    # warm it a bit
    mix = lp_fast(mix, 9000)
    # fades
    fi, fo = int(0.6 * SR), int(3.0 * SR)
    mix[:fi] *= np.linspace(0, 1, fi)
    mix[-fo:] *= np.linspace(1, 0, fo) ** 1.5
    return mix


def build_sfx(kicks, point_t, scenes):
    sfx = np.zeros(N)
    for t in kicks:  # soft ball touch
        n = int(0.09 * SR)
        tt = np.arange(n) / SR
        s = np.sin(2 * np.pi * (180 + 120 * np.exp(-tt * 60)) * tt) * np.exp(-tt * 45)
        s += lp_fast(rng.standard_normal(n), 2500) * np.exp(-tt * 70) * 0.5
        add(sfx, s, t - 0.02, 0.18)
    for t in scenes:  # gentle whoosh
        n = int(0.5 * SR)
        tt = np.arange(n) / SR
        nz = rng.standard_normal(n)
        sweep = lp_fast(nz, 1800) - lp_fast(nz, 300)
        e = np.sin(np.pi * np.clip(tt / 0.5, 0, 1)) ** 2
        add(sfx, sweep * e, max(0, t - 0.25), 0.12)
    # +1 point chime
    for k, m in (enumerate((84, 88, 91)) if point_t > 0 else []):
        n = int(0.8 * SR)
        tt = np.arange(n) / SR
        s = (np.sin(2 * np.pi * note(m) * tt) + 0.3 * np.sin(2 * np.pi * 2 * note(m) * tt)) * np.exp(-tt * 5)
        add(sfx, s, point_t + k * 0.07, 0.07)
    return sfx


def write(path, x):
    x = np.clip(x, -1, 1)
    st = np.stack([x, x], 1)
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((st * 32767).astype('<i2').tobytes())


if __name__ == '__main__':
    passes = [0.4, 1.3, 2.3, 3.2, 4.1, 12.3, 13.0, 14.1, 15.2, 16.2, 17.3, 18.3, 19.3, 20.3, 21.7, 22.8, 23.6,
              26.5, 27.4, 31.6, 33.2, 34.8, 36.3, 37.8, 40.2, 41.4, 45.0, 46.8, 48.7, 49.6,
              52.0, 52.8, 53.6]
    scenes = [4.6, 12.9, 24.0, 28.5, 33.0, 37.5, 42.0, 46.5, 50.5, 54.2]
    m = build_music()
    m = m / np.max(np.abs(m)) * 0.5
    write('music.wav', m)
    s = build_sfx(passes, float(sys.argv[1]) if len(sys.argv) > 1 else 20.95, scenes)
    write('sfx.wav', s)
    print('ok')
