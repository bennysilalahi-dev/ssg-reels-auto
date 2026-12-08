"""Publish a Reel to Instagram (official Graph API, resumable upload — no public video URL needed).

env:
  IG_USER_ID   Instagram professional account id
  IG_TOKEN     access token with instagram_content_publish (or instagram_business_content_publish)
  IG_API_HOST  graph.facebook.com (Facebook-login token, default) or graph.instagram.com (Instagram-login token)
usage: python pipeline/publish_ig.py <reel.mp4> <caption.txt> [cover_ms]
"""
import os, sys, time, json, requests

V = os.environ.get('IG_API_VERSION', 'v21.0')
HOST = os.environ.get('IG_API_HOST', 'graph.facebook.com')


def api(method, path, **params):
    r = requests.request(method, f'https://{HOST}/{V}/{path}', params=params, timeout=120)
    try: j = r.json()
    except Exception: j = {'raw': r.text}
    if r.status_code >= 400 or 'error' in j:
        raise SystemExit(f'Instagram API error on {path}: {json.dumps(j)[:600]}')
    return j


def publish(video, caption, cover_ms=3000):
    uid, tok = os.environ['IG_USER_ID'], os.environ['IG_TOKEN']
    c = api('POST', f'{uid}/media', media_type='REELS', upload_type='resumable', caption=caption,
            share_to_feed='true', thumb_offset=str(int(cover_ms)), access_token=tok)
    cid = c['id']
    uri = c.get('uri') or f'https://rupload.facebook.com/ig-api-upload/{V}/{cid}'
    size = os.path.getsize(video)
    with open(video, 'rb') as fh:
        r = requests.post(uri, data=fh, timeout=900, headers={
            'Authorization': f'OAuth {tok}', 'offset': '0', 'file_size': str(size)})
    if r.status_code >= 400:
        raise SystemExit(f'upload failed {r.status_code}: {r.text[:400]}')
    print('uploaded', size, 'bytes; container', cid)
    for i in range(60):                              # up to ~10 min of processing
        s = api('GET', cid, fields='status_code,status', access_token=tok)
        code = s.get('status_code')
        if code == 'FINISHED': break
        if code in ('ERROR', 'EXPIRED'):
            raise SystemExit(f'processing failed: {s}')
        time.sleep(10)
    else:
        raise SystemExit('processing timed out')
    p = api('POST', f'{uid}/media_publish', creation_id=cid, access_token=tok)
    mid = p['id']
    link = api('GET', mid, fields='permalink', access_token=tok).get('permalink', '')
    print('published', mid, link)
    return {'media_id': mid, 'permalink': link}


if __name__ == '__main__':
    print(publish(sys.argv[1], open(sys.argv[2], encoding='utf-8').read(), int(sys.argv[3]) if len(sys.argv) > 3 else 3000))
