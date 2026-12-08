"""Sporty, driving instrumental bed (128 BPM, four-on-the-floor) - royalty free, synthesized."""
import numpy as np
from music import SR, N, DUR, note, lp_fast, hp_fast, add, env_adsr, kick, snare, hat, write

rng = np.random.default_rng(11)
BPM = 128
BEAT = 60 / BPM
BAR = 4 * BEAT


def saw(freq, n, detune=(-0.09, 0.0, 0.08)):
    t = np.arange(n) / SR
    s = np.zeros(n)
    for d in detune:
        f = freq * 2 ** (d / 12)
        ph = (f * t + rng.random()) % 1.0
        s += 2 * ph - 1
    return s / len(detune)


def clap():
    n = int(0.22 * SR)
    t = np.arange(n) / SR
    nz = hp_fast(rng.standard_normal(n), 900) - hp_fast(rng.standard_normal(n), 5000) * 0.3
    e = np.exp(-t * 22)
    for d in (0.008, 0.017):  # flam
        i = int(d * SR); e[i:] += np.exp(-t[:n - i] * 24) * 0.6
    return nz * e * 0.6


def punch_kick():
    n = int(0.32 * SR)
    t = np.arange(n) / SR
    f = 48 + 110 * np.exp(-t * 35)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)
    click = hp_fast(rng.standard_normal(n), 3000) * np.exp(-t * 300) * 0.25
    return np.tanh((s + click) * 1.6)


def stab(freqs, dur):
    n = int(dur * SR)
    s = sum(saw(f, n) for f in freqs) / len(freqs)
    s = lp_fast(s, 2600)
    return s * env_adsr(n, 0.004, 0.12, 0.25, 0.05)


def riser(dur):
    n = int(dur * SR)
    t = np.arange(n) / SR
    nz = rng.standard_normal(n)
    out = np.zeros(n)
    # sweep by blending progressively brighter filtered noise
    for k, fc in enumerate((600, 1500, 3500, 7000)):
        w = np.clip((t / dur) * 4 - k, 0, 1)
        out += lp_fast(nz, fc) * w * 0.25
    return out * (t / dur) ** 2


def build(scenes):
    drums = np.zeros(N); bass_t = np.zeros(N); syn = np.zeros(N); fx = np.zeros(N)
    # A minor energy: Am - F - C - G
    prog = [(45, [57, 60, 64]), (41, [53, 57, 60]), (48, [55, 60, 64]), (43, [55, 59, 62])]
    nbars = int(np.ceil(DUR / BAR)) + 1
    for b in range(nbars):
        t0 = b * BAR
        root, chord = prog[b % 4]
        intro = b < 2
        for k in range(4):
            add(drums, punch_kick(), t0 + k * BEAT, 0.42 if intro else 0.62)
            add(drums, hat(True), t0 + k * BEAT + BEAT / 2, 0.06 if intro else 0.1)
            for s16 in range(4):
                add(drums, hat(False), t0 + k * BEAT + s16 * BEAT / 4, 0.03 + (0.015 if s16 % 2 else 0))
        if not intro:
            add(drums, clap(), t0 + BEAT, 0.42); add(drums, clap(), t0 + 3 * BEAT, 0.42)
        # driving 8th-note bass, octave bounce
        for e in range(8):
            m = root - 12 + (12 if e % 2 else 0)
            n = int(BEAT / 2 * SR); tt = np.arange(n) / SR
            s = saw(note(m), n, (0.0,)) * 0.6 + np.sin(2 * np.pi * note(m) * tt) * 0.8
            s = lp_fast(s, 700) * env_adsr(n, 0.005, 0.08, 0.6, 0.03)
            add(bass_t, s, t0 + e * BEAT / 2, 0.36)
        # syncopated chord stabs
        for off in (0.0, 0.75, 1.5, 2.5, 3.25):
            add(syn, stab([note(m) for m in chord], 0.22), t0 + off * BEAT, 0.16 if intro else 0.2)
        # lead hook every 4 bars (second half of phrase)
        if b % 4 == 2 and 2 <= b < nbars - 2:
            mel = [chord[2] + 12, chord[1] + 12, chord[2] + 12, chord[2] + 14]
            for k, m in enumerate(mel):
                n = int(0.3 * SR); s = lp_fast(saw(note(m), n), 3500) * env_adsr(n, 0.005, 0.1, 0.5, 0.06)
                add(syn, s, t0 + (k * 0.75) * BEAT, 0.07)
    # sidechain pump on bass + synth (duck on each kick)
    t = np.arange(N) / SR
    ph = (t % BEAT) / BEAT
    pump = 0.35 + 0.65 * np.clip(ph / 0.45, 0, 1) ** 1.5
    music = drums + (bass_t + syn) * pump
    for s in scenes:  # risers + impacts at scene changes
        add(fx, riser(1.2), max(0, s - 1.2), 0.12)
        add(fx, punch_kick() * 0.8 + hp_fast(rng.standard_normal(int(0.32 * SR)), 2000) * np.exp(-np.arange(int(0.32 * SR)) / SR * 12) * 0.2, s, 0.25)
    mix = music + fx
    mix = np.tanh(mix * 1.1) * 0.9
    fi, fo = int(0.3 * SR), int(2.5 * SR)
    mix[:fi] *= np.linspace(0, 1, fi); mix[-fo:] *= np.linspace(1, 0, fo) ** 1.5
    return mix / np.max(np.abs(mix)) * 0.6


if __name__ == '__main__':
    import sys
    scenes = [float(x) for x in sys.argv[2:]] if len(sys.argv) > 2 else []
    write(sys.argv[1] if len(sys.argv) > 1 else 'music_sport.wav', build(scenes))
    print('ok')
