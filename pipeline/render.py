"""Render a drill reel (video only) + export its metadata.

usage:  python pipeline/render.py <drill-id> <out_dir> [--workers N] [--still f1,f2]
Writes <out_dir>/video.mp4 and <out_dir>/meta.json (vo lines, caption, sfx timings).
"""
import sys, os, json, base64, subprocess, time, argparse, functools, threading, http.server
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'engine')
FPS, DUR = 30, 60
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
ARGS = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']


def serve():
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv.server_address[1]


def open_page(p, port, drill):
    b = p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None, args=ARGS)
    pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    errs = []
    pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(f'http://127.0.0.1:{port}/reel.html?drill={drill}')
    try:
        pg.wait_for_function('window.ready===true', timeout=180000)
    except Exception:
        raise SystemExit('page failed to load: ' + ' | '.join(errs[:5]))
    return b, pg, errs


def segment(port, drill, a, z, outp):
    with sync_playwright() as p:
        b, pg, errs = open_page(p, port, drill)
        tmp = outp[:-4] + '.tmp.mp4'
        ff = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-',
                               '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', str(FPS), tmp],
                              stdin=subprocess.PIPE)
        for f in range(a, z):
            d = pg.evaluate(f'window.renderFrame({f})')
            ff.stdin.write(base64.b64decode(d.split(',')[1]))
        ff.stdin.close()
        if ff.wait() != 0:
            raise SystemExit(f'ffmpeg failed on {a}-{z}')
        os.replace(tmp, outp)
        if errs:
            print('console errors:', errs[:3])
        b.close()
    print(f'  frames {a}-{z} done', flush=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('drill'); ap.add_argument('out')
    ap.add_argument('--workers', type=int, default=int(os.environ.get('WORKERS', '2')))
    ap.add_argument('--still', default='')
    ap.add_argument('--seg', type=int, default=300)
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    port = serve()
    with sync_playwright() as p:
        b, pg, errs = open_page(p, port, a.drill)
        meta = pg.evaluate('({...window.META, sfx: window.sfx})')
        json.dump(meta, open(os.path.join(a.out, 'meta.json'), 'w'), indent=1, ensure_ascii=False)
        if a.still:
            for f in map(int, a.still.split(',')):
                d = pg.evaluate(f'window.renderFrame({f})')
                open(os.path.join(a.out, f'still_{f:04d}.jpg'), 'wb').write(base64.b64decode(d.split(',')[1]))
            if errs: print('console errors:', errs[:5])
            b.close(); return
        b.close()
    total = int(meta.get('frames') or FPS * DUR)
    jobs = [(s, min(s + a.seg, total), os.path.join(a.out, f'seg_{s:05d}.mp4')) for s in range(0, total, a.seg)]
    t0 = time.time()
    with ThreadPoolExecutor(a.workers) as ex:
        list(ex.map(lambda j: segment(port, a.drill, *j), jobs))
    lst = os.path.join(a.out, 'segs.txt')
    open(lst, 'w').write(''.join(f"file '{os.path.basename(j[2])}'\n" for j in jobs))
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', os.path.join(a.out, 'video.mp4')], check=True)
    for j in jobs: os.remove(j[2])
    os.remove(lst)
    print(f'video rendered in {time.time() - t0:.0f}s')


if __name__ == '__main__':
    main()
