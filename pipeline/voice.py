"""Free, offline English voice-over: Kokoro-82M (Apache-2.0) via kokoro-onnx.
Fallback: edge-tts (free Microsoft neural voices, needs internet).

usage: python pipeline/voice.py <meta.json> <out vo.wav>
Each VO line is spoken, fitted into its slot (until the next line) and placed at its time.
"""
import sys, os, json, subprocess, tempfile, asyncio
import numpy as np, soundfile as sf

SR = 44100
DUR = 60.0
MODELS = os.environ.get('KOKORO_DIR', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'models'))
VOICE = os.environ.get('VOICE', 'am_michael')          # kokoro voice
EDGE_VOICE = os.environ.get('EDGE_VOICE', 'en-US-AndrewNeural')
SPEED = float(os.environ.get('VO_SPEED', '1.05'))

_k = None
def kokoro():
    global _k
    if _k is None:
        from kokoro_onnx import Kokoro
        _k = Kokoro(os.path.join(MODELS, 'kokoro-v1.0.onnx'), os.path.join(MODELS, 'voices-v1.0.bin'))
    return _k


def resample(x, sr):
    if sr == SR: return x.astype(np.float32)
    with tempfile.TemporaryDirectory() as d:
        sf.write(f'{d}/a.wav', x, sr)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{d}/a.wav', '-ar', str(SR), '-ac', '1', f'{d}/b.wav'], check=True)
        y, _ = sf.read(f'{d}/b.wav', dtype='float32')
    return y


def trim(x, thr=0.01):
    idx = np.where(np.abs(x) > thr)[0]
    if not len(idx): return x
    a, b = max(0, idx[0] - int(0.02 * SR)), min(len(x), idx[-1] + int(0.08 * SR))
    return x[a:b]


def say_kokoro(text, speed):
    x, sr = kokoro().create(text, voice=VOICE, speed=speed, lang='en-us')
    return trim(resample(np.asarray(x), sr))


def say_edge(text, speed):
    import time
    for k in range(8):                          # the free service sometimes drops a connection: retry
        try:
            return _say_edge(text, speed)
        except Exception as e:
            print(f'  edge-tts retry {k + 1}: {e}', file=sys.stderr); time.sleep(5 + 8 * k)
    return _say_edge(text, speed)


def _say_edge(text, speed):
    import edge_tts
    rate = f'{int(round((speed - 1) * 100)):+d}%'
    with tempfile.TemporaryDirectory() as d:
        asyncio.run(edge_tts.Communicate(text, EDGE_VOICE, rate=rate).save(f'{d}/a.mp3'))
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{d}/a.mp3', '-ar', str(SR), '-ac', '1', f'{d}/a.wav'], check=True)
        y, _ = sf.read(f'{d}/a.wav', dtype='float32')
    return trim(y)


CACHE = None
def say(text, speed):
    if CACHE:
        import hashlib
        key = os.path.join(CACHE, hashlib.sha1(f'{text}|{speed:.3f}|{EDGE_VOICE}|{VOICE}'.encode()).hexdigest()[:16] + '.wav')
        if os.path.exists(key):
            return sf.read(key, dtype='float32')[0]
        x = _say(text, speed); sf.write(key, x, SR); return x
    return _say(text, speed)


def _say(text, speed):
    if os.environ.get('TTS_ENGINE') == 'edge':
        return say_edge(text, speed)
    try:
        return say_kokoro(text, speed)
    except Exception as e:
        print('kokoro failed, using edge-tts:', e, file=sys.stderr)
        return say_edge(text, speed)


def main(meta_path, out):
    global DUR, CACHE
    CACHE = os.path.join(os.path.dirname(os.path.abspath(out)), 'lines'); os.makedirs(CACHE, exist_ok=True)
    meta = json.load(open(meta_path))
    DUR = float(meta.get('duration', DUR))
    lines = sorted(meta['vo'])
    buf = np.zeros(int(DUR * SR), np.float32)
    for i, (t, text) in enumerate(lines):
        end = lines[i + 1][0] - 0.15 if i + 1 < len(lines) else DUR - 0.4
        slot = end - t
        sp = SPEED
        x = say(text, sp)
        for _ in range(3):                      # speed up (max 1.35) until the line fits its slot
            if len(x) / SR <= slot or sp >= 1.35: break
            sp = min(1.35, sp * (len(x) / SR) / slot * 1.02)
            x = say(text, sp)
        if len(x) / SR > slot:
            print(f'  warn: line {i} overruns by {len(x) / SR - slot:.2f}s', file=sys.stderr)
        a = int(t * SR); x = x[:len(buf) - a]
        buf[a:a + len(x)] += x
        print(f'  vo {t:5.1f}s  {len(x) / SR:4.1f}s/{slot:4.1f}s  x{sp:.2f}  {text[:50]}')
    peak = np.max(np.abs(buf)) or 1
    sf.write(out, buf / peak * 0.9, SR)


if __name__ == '__main__':
    main(*sys.argv[1:3])
