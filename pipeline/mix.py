"""Music + sfx synthesis and final mix (VO ducks the music).
usage: python pipeline/mix.py <out_dir>     (needs video.mp4, meta.json, vo.wav in out_dir)
"""
import sys, os, json, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np


def main(d):
    meta = json.load(open(os.path.join(d, 'meta.json')))
    dur = float(meta.get('duration', 60))
    os.environ['REEL_DUR'] = str(dur)
    import music, music_sport
    s = meta.get('sfx', {})
    scenes = s.get('scenes', [])
    m = music_sport.build(scenes)
    music.write(os.path.join(d, 'music.wav'), m)
    fx = music.build_sfx(s.get('kicks', []), s.get('point', 0) or 0, [])
    music.write(os.path.join(d, 'sfx.wav'), fx / (np.max(np.abs(fx)) or 1) * 0.5)
    vo = os.path.join(d, 'vo.wav')
    fc = ('[1:a]aformat=channel_layouts=stereo,loudnorm=I=-16:TP=-1.5,asplit=2[vo][key];'
          '[2:a]loudnorm=I=-22[mu];'
          '[mu][key]sidechaincompress=threshold=0.05:ratio=6:attack=20:release=350[duck];'
          '[3:a]volume=0.8[fx];'
          '[vo][duck][fx]amix=inputs=3:normalize=0:duration=first,alimiter=limit=0.95,apad[a]')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(d, 'video.mp4'), '-i', vo,
                    '-i', os.path.join(d, 'music.wav'), '-i', os.path.join(d, 'sfx.wav'),
                    '-filter_complex', fc, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
                    '-ar', '44100', '-movflags', '+faststart', '-t', str(dur), os.path.join(d, 'reel.mp4')], check=True)
    print('mixed ->', os.path.join(d, 'reel.mp4'))


if __name__ == '__main__':
    main(sys.argv[1])
