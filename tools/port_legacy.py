"""One-off: convert an old single-file reel (reel/*.html) into engine/drills/<id>.js."""
import re, sys, json
src_path, drill_id, extra_path, out = sys.argv[1:5]
s = open(src_path).read()
X = json.load(open(extra_path))
def between(a, b, inc_a=True):
    i = s.index(a); j = s.index(b, i + len(a))
    return s[i if inc_a else i + len(a):j]
choreo = between('// ================= CHOREOGRAPHY =================\n', '// ================= PATH SAMPLING', False)
scene = between('  const G = gridHalf(t);\n', '  ovTex.needsUpdate = true;')
tags = between('const TAGS = [', 'function drawTag(')
heads = between('const HEADERS = [', 'function titleWithDot(')
caps = between('const CAPS = [', 'function parseWords(')
grid = re.search(r'function gridHalf\(t\) \{ (return .*?;) \}', s).group(1)
_lv = re.search(r'const live = (.*?);\n', s); live = _lv.group(1) if _lv else 'false'
facing = re.findall(r"    if \((id === .*?)\) (ty [+]?=) (.*?);\n", s)
title = re.search(r"titleWithDot\('([^']+)', W / 2, 340", s).group(1)
pills = re.search(r"const pills = (\[.*?\]);", s).group(1)
items = re.search(r"const items = (\[.*?\]);", s).group(1)
cf = re.search(r'const COUNT_FROM = ([\d.]+), COUNT_TO = ([\d.]+)(?:, NCOUNT = (\d+))?;', s)
counter = 'null' if float(cf.group(1)) > 100 else f"{{ t0: {X['count'][0]}, t1: {X['count'][1]}, n: {cf.group(3) or X.get('ncount', 8)}, show: [{cf.group(1)}, {cf.group(2)}] }}"
flash = '[]' if 'const CUTS' not in s else 'CUTS' if 'for (const cc of CUTS) {' in s else 'CUTS.slice(1)'
fac = '\n'.join(f"    if ({c}) ty {'+=' if op == 'ty +=' else '='} {e};" for c, op, e in facing)
choreo = re.sub(r'^const COUNT_FROM.*\n', '', choreo, flags=re.M)
has = lambda n: re.search(r'(\bconst |, )' + n + r' = ', choreo) is not None
ret = ', '.join(n for n in ['SNAP', 'KF', 'PASSES', 'CAM', 'CUTS', 'OVR', 'TEAM', 'PIDS', 'FIELD', 'ATT', 'BLU'] if has(n))
js = f"""// Drill: {X['title']}
export default function (E) {{
  const {{ lerp, ease, easeOut, env, clamp, norm }} = E;
{choreo}
  const gridHalf = t => {{ {grid} }};
  const pitch = {{ lines: 'pitch' }};
  const cones = t => {{ const G = gridHalf(t); return [[-G, -G], [0, -G], [G, -G], [G, 0], [G, G], [0, G], [-G, G], [-G, 0]]; }};
  const triLive = t => {live};
  const facing = (id, t, x, z, ty) => {{
{fac}
    return ty;
  }};

  function overlay(t, f, O) {{
    const {{ og, ox, OS, oLine, oPoly, oRing, oArrow, hull, P, fAt, hexA, C, ballState, PASSES, YAW, ATT, BLU, TEAM, triAt, env, ease, easeOut, lerp, clamp }} = O;
{scene}  }}

  {tags}
  {heads}
  {caps}
  const outro = {{ title: {json.dumps(title)}, pills: {pills}, items: {items} }};
  const vo = {json.dumps(X['vo'], indent=1)};
  const ig = {json.dumps(X['ig'], indent=1, ensure_ascii=False)};

  return {{ id: {json.dumps(drill_id)}, title: {json.dumps(X['title'])}, pitch, cones, overlay, triLive, facing, boards: {json.dumps(X['boards'])},
    {ret}, TAGS, HEADERS, CAPS, outro, vo, ig, counter: {counter}, FLASH: {flash} }};
}}
"""
open(out, 'w').write(js)
print('wrote', out)
