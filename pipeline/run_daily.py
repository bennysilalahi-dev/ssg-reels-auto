"""Daily job: pick the next drill from queue.txt, render it, voice it, mix it, publish it, record it.

usage: python pipeline/run_daily.py [--drill ID] [--no-publish] [--out out]
"""
import os, sys, json, argparse, subprocess, datetime
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
STATE = os.path.join(ROOT, 'state', 'posted.json')
QUEUE = os.path.join(ROOT, 'queue.txt')


def run(*a):
    print('$', ' '.join(a), flush=True)
    subprocess.run(a, check=True, cwd=ROOT)


def load_state():
    return json.load(open(STATE)) if os.path.exists(STATE) else []


def next_drill(state):
    done = {s['drill'] for s in state if s.get('media_id')}
    for line in open(QUEUE):
        d = line.split('#')[0].strip()
        if d and d not in done and os.path.exists(os.path.join(ROOT, 'engine', 'drills', d + '.js')):
            return d
    return None


def caption_text(meta):
    ig = meta.get('ig', {})
    tags = ' '.join('#' + h.lstrip('#') for h in ig.get('hashtags', []))
    return (ig.get('caption', meta.get('title', '')) + '\n\n' + tags).strip()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--drill'); ap.add_argument('--out', default='out')
    ap.add_argument('--no-publish', action='store_true')
    a = ap.parse_args()
    state = load_state()
    drill = a.drill or next_drill(state)
    if not drill:
        print('::warning::Queue is empty — every drill in queue.txt has been posted. Add new drills.')
        return
    out = os.path.join(ROOT, a.out, drill)
    print('drill:', drill)
    run(sys.executable, 'pipeline/render.py', drill, out)
    run(sys.executable, 'pipeline/voice.py', os.path.join(out, 'meta.json'), os.path.join(out, 'vo.wav'))
    run(sys.executable, 'pipeline/mix.py', out)
    meta = json.load(open(os.path.join(out, 'meta.json')))
    cap = caption_text(meta)
    open(os.path.join(out, 'caption.txt'), 'w', encoding='utf-8').write(cap)
    rec = {'drill': drill, 'date': datetime.datetime.utcnow().strftime('%Y-%m-%d %H:%M UTC'), 'title': meta.get('title')}
    can = os.environ.get('IG_USER_ID') and os.environ.get('IG_TOKEN')
    if a.no_publish or not can:
        print('::notice::Not published (' + ('--no-publish' if a.no_publish else 'IG_USER_ID / IG_TOKEN secrets missing') + '). Reel is in the run artifacts.')
        return
    sys.path.insert(0, HERE)
    from publish_ig import publish
    rec.update(publish(os.path.join(out, 'reel.mp4'), cap, meta.get('ig', {}).get('cover_ms', 3000)))
    state.append(rec)
    os.makedirs(os.path.dirname(STATE), exist_ok=True)
    json.dump(state, open(STATE, 'w'), indent=1, ensure_ascii=False)
    print('::notice::Published', rec.get('permalink', ''))


if __name__ == '__main__':
    main()
