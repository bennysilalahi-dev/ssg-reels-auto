// Drill: 3v3 Positional Play (Bahasa Indonesia)
export default function (E) {
  const { lerp, ease, easeOut, env, clamp, norm } = E;
// [time, x, z, 'J'?]  x: right, z: towards camera. Grid is ±10 (20x20 m), neutrals stand on ±11.5.
const KF = {
R1: [[0,-5,5],[1,-5,5],[2.6,-6,3.5],[4,-5.5,4],[5.5,-5,4],[12.6,-5,4],[13.6,-4,5.5],[14.4,-4,5],[15.6,-5,3],[17.5,-6,0],[19.5,-4,2],[21,-3,4],[22.4,-3,4],[23.5,-1,3],
     [24,-5,5,'J'],[24.5,-5,5],[26.2,-4.5,3.5],[27,-4.5,3.3],[28,-5,1],[29,-5,-1],[32.6,-5,-1],[34.3,-4,4],[35.4,-4,4],[36.6,-4.5,3.5],[38.5,-6,3],[40.5,-5,2.5],[42,-2.5,2],[43.5,-2.5,2],[44.6,2.5,1.5],[46,2.5,1.5],[46.9,2.6,1.6],[47.15,2.6,1.6],[48.1,3.9,1.4],[49,3.5,1.2],[50.5,0,3],[51.8,-3,3],[53.4,-3,3],[54.5,-2.5,2.5],[56,-4,1],[58,-3,3],[60,-3,3]],
R2: [[0,5,-2],[2.5,4,-3],[3.6,4,-3],[4.6,5,1],[5.5,5,4],[12,5,4],[12.6,6,2],[13.3,6,2.5],[15,5,0],[17.5,4,-4],[18.9,4,-4],[19.8,5,-2],[21,4,1],[22.4,3.5,1],[23.6,1.5,4],
     [24,5,2,'J'],[26,5,2],[27.5,5.5,0],[28.6,6,-3],[32.2,6,-3],[33.4,6,-2.5],[35,5.5,1.5],[37.4,5,4],[38.6,5,4],[40.4,5,4],[41.5,6,3],[46,6,3],[46.8,6,3],[47.2,5.8,3],[48.2,5.0,2.6],[48.8,4.9,2.5],[49.6,4.8,2.4],[50.5,3,2],[51.8,3,1.5],[53,1.5,-2],[55,2,-2.5],[57,4,1],[60,4,1]],
R3: [[0,-2,-4],[1,-4,-5],[2.6,-3,-5],[4,0,-4],[5.5,0,-5],[12.6,0,-5],[14.6,-2,-5],[16,-4,-5],[17.4,-4,-5],[18.6,-1,-3],[20.4,2.5,-2],[21,2.5,-2],[21.8,2,-2.5],[23,0,0],
     [24,1,-5,'J'],[27.8,1,-5],[28.3,0.8,-5.3],[29,0.5,-5.5],[31.8,0.5,-5.5],[33.5,0,-6],[37,-1,-6],[40.8,-1,-6],[41.6,-1.5,-6],[43,-4,-6],[46,-4.5,-5],[46.9,-3.5,-3],[47.15,-3,-2],[48.2,3.4,0.3],[49,3.2,0.6],[50.5,1,-2],[51.5,2,-3],[52.4,2,-3],[53.4,3,-1],[56,-1,-4],[58,1,-3],[60,1,-3]],
N1: [[0,2,-11.5],[1.8,1,-11.5],[3,1,-11.5],[5.5,0,-11.5],[12.6,0,-11.5],[16,-1,-11.5],[17,-1,-11.5],[19,0,-11.5],
     [24,0,-11.5,'J'],[28,1,-11.5],[29.4,4,-11.5],[32.6,4,-11.5],[35,1,-11.5],[40.4,-1,-11.5],[46,-1,-11.5],[50.8,0,-11.5],[51.8,0,-9],[60,0,-9]],
N2: [[0,11.5,1],[3.5,11.5,0],[12.6,11.5,0],[18.6,11.5,-1],[21,11.5,-1],
     [24,11.5,0,'J'],[35,11.5,-1],[36.4,11.5,-2],[37.6,11.5,-2],[40,11.5,0],[48.8,11.5,1],[50.8,11.5,1],[51.8,9,0.5],[60,9,0.5]],
N3: [[0,0,11.5],[12,0,11.5],[12.8,2,11.5],[14.2,2,11.5],[20,0,11.5],[22,-1,11.5],
     [24,0,11.5,'J'],[33,1.5,11.5],[34,2,11.5],[35,1,11.5],[50.8,0,11.5],[51.8,0,9],[60,0,9]],
N4: [[0,-11.5,2],[1,-11.5,2],[5.5,-11.5,0],[13.5,-11.5,0],[15,-11.5,1],[16.4,-11.5,1],
     [24,-11.5,2,'J'],[27,-11.5,2],[29.5,-11.5,-3],[33,-11.5,-3],[36,-11.5,0],[50.8,-11.5,0],[51.8,-9,0],[60,-9,0]],
B1: [[0,-3.5,3.5],[0.9,-6.5,3],[1.6,-8.2,2.2],[2.5,-5,-2],[3.6,-2,-3],[5.5,-4,-1],[12.6,-4,-1],[13.8,-2,3],[14.8,-3.5,4],[15.8,-7,2],[16.8,-5.5,-2.5],[17.8,-2,-6.5],[18.8,0,-4],[20,2,-3],[21,-1,0],[22.6,-2,3],[23.6,-1,5.5],
     [24,-8,0.5,'J'],[26.6,-8.4,0.8],[27.6,-5.5,1.5],[28.8,-3,-2],[32,-2.5,-1.5],[33.6,-1,1],[34.8,-2.5,2.5],[35.8,-2.5,2.8],[37.4,0,1],[38.4,-0.5,0.5],[40.6,-0.5,0.5],[41.5,-1,-3],[42.6,-6,-1],[44.5,-5.5,-1],[46,-2,0],[47.1,-0.5,0.8],[48.3,-1,1],[49.5,1,0],[50.8,-1,-1],[51.8,-1.5,-1],[53,0,0],[56,-1,-2],[60,-1,-1]],
B2: [[0,0,0],[1.3,-3,-1],[2.4,-1.5,-6],[3.4,2,-5],[4.5,6.5,-0.5],[5.5,4,-1],[12.6,4,-1],[13.2,5,1],[14.6,1,4.5],[15.6,-1,2.5],[17,-2,-3],[18.5,2,-6],[19.6,6,-2],[20.6,4,-1.5],[21.4,3,-1],[22.4,2,1],[23.6,-0.5,4],
     [24,3,-1,'J'],[27.8,3,-1.5],[28.6,1.5,-3.6],[29.2,0.6,-3.9],[31.8,0.6,-3.9],[32.4,3,-2],[33.4,4,-1],[37,4.5,0],[38.4,4.5,-1.5],[40.6,4.5,-1.5],[41.5,2,-4],[42.6,4,-6],[44.6,4,-5],[46,4.2,1.0],[46.8,4.2,2.2],[47.25,4.25,2.2],[47.9,4.6,1.8],[48.7,4.5,1.9],[49.4,5,0],[50.8,3,-2],[51.8,1,0],[53,-1,1],[56,2,0],[60,1,1]],
B3: [[0,3,2],[1.5,1,1],[3,3,-1],[4.3,6,1],[5.5,0,2],[12.6,0,2],[13.5,3,4],[14.6,0,6],[15.8,-3,3],[16.8,-4,-2],[18.4,0,-6],[19.6,4,-3],[20.6,2,0],[21.6,-0.5,0.7],[22.2,-0.5,0.9],[23.2,-1,4],
     [24,0,2.5,'J'],[26.5,0,2.5],[27.5,-1.5,0.5],[28.8,3,0],[32.6,3,0],[33.6,2.5,-1.5],[35.4,2,-2.5],[37.4,-3,2],[40.4,-5,2],[41.5,-3,-2],[42.4,-1.9,-3.5],[44.6,-1.9,-3.5],[45.6,0,-1.5],[46.5,1,0],[47,1.3,0.6],[48,3.2,1.5],[49,3,1.6],[50.8,-2,0],[51.8,-2,1],[55,0,2],[60,-1,2]],
CO: [[0,14,-14],[60,14,-14]],
AS: [[0,-15,-15],[60,-15,-15]],
};
const PIDS = ['R1','R2','R3','B1','B2','B3','N1','N2','N3','N4','CO','AS'];
const FIELD = ['R1','R2','R3','B1','B2','B3','N1','N2','N3','N4'];
const TEAM = { R1:'red',R2:'red',R3:'red',B1:'blue',B2:'blue',B3:'blue',N1:'neu',N2:'neu',N3:'neu',N4:'neu',CO:'staff',AS:'staff' };

// passes: [startTime, receiver, opts]
const PASSES = [
 [0.4,'N4'],[1.3,'R3'],[2.3,'N1'],[3.2,'R2'],[4.1,'N2'],
 [12.3,'R2'],
 [13.0,'N3'],[14.1,'R1'],[15.2,'N4'],[16.2,'R3'],[17.3,'N1'],[18.3,'R2'],[19.3,'N2'],[20.3,'R3'],
 [21.7,'B3',{nl:1}],[22.8,'N3'],[23.6,'B1'],
 [24.0,'N4',{cut:1}],
 [26.5,'R1'],[27.4,'R3'],
 [31.6,'R2'],
 [33.2,'N3'],[34.8,'R1'],[36.3,'N2'],
 [37.8,'R2'],[40.2,'R3'],[41.4,'N1'],
 [45.0,'R1'],
 [46.8,'B2',{nl:1}],[48.7,'R2',{nl:1,min:0.15}],[49.6,'N2'],
 [52.0,'R3'],[52.8,'N1'],[53.6,'R1'],[54.6,'N3'],[55.6,'R2'],[56.6,'N2'],[57.6,'R3'],[58.6,'N4'],
].map(p => ({ t: p[0], to: p[1], ...(p[2] || {}) }));

// camera: [t, targetX, targetZ, dist, elevDeg, azDeg, 'J'?]
const CAM = [
 [0, 0,-2, 84, 60,-20],[3.8, 0,0.5, 60, 42, 0],[12.6, 0,0.5,60,42,6],[13.4,0,0.5,59,41,-4],[23.8,0,0.5,59,41,4],
 [24.0,-5,2.5,38,40,-10,'J'],[26.8,-4,2,38,40,-8],[28.0,-3,-1,40,41,-6],[29.2,-0.5,-5,42,43,-3],[32.6,-0.5,-5,42,43,1],
 [33.6,0,1.5,52,42,0],[35.0,-2,2.5,42,41,-4],[36.6,1,1,50,42,0],[38.0,2,-1,42,43,6],[41.6,1,-3,44,43,4],
 [42.6,0,-4,44,44,-6],[45.8,0,-2.5,44,43,-2],[46.8,3.5,1.2,34,40,10],[49.6,3.8,1.2,35,40,12],
 [51.0,0,0,50,46,0],[54.0,0,0,50,47,4],[60,0,0,66,56,16],
];


  const gridHalf = t => { return lerp(10, 7.5, ease((t - 50.8) / 1.0)); };
  const pitch = { lines: 'pitch' };
  const cones = t => { const G = gridHalf(t); return [[-G, -G], [0, -G], [G, -G], [G, 0], [G, G], [0, G], [-G, G], [-G, 0]]; };
  const triLive = t => false;
  const facing = (id, t, x, z, ty) => {
    if (id === 'R1' && t > 24.6 && t < 26.45) ty += Math.sin((t - 24.6) * 3.4) * 1.15 * env(t, 24.6, 26.45, 0.25);
    if (id === 'R1' && t > 34.4 && t < 36.2) ty = Math.atan2(11.5 - x, 1 - z);
    return ty;
  };

  function overlay(t, f, O) {
    const { og, ox, OS, oLine, oPoly, oRing, oArrow, hull, P, fAt, hexA, C, ballState, PASSES, YAW, ATT, BLU, TEAM, triAt, env, ease, easeOut, lerp, clamp } = O;
  const G = gridHalf(t);
  // old grid ghost during shrink
  if (t > 50.6) { const a = env(t, 50.6, 53.2, 0.3) * 0.55; oPoly([[-10, -10], [10, -10], [10, 10], [-10, 10]], null, a, '#ffffff', 0.1, [0.5, 0.4]); }
  // grid
  oPoly([[-G, -G], [G, -G], [G, G], [-G, G]], null, 0.95, '#ffffff', 0.15);
  const glow = env(t, 4.9, 7.6, 0.3) * (0.55 + 0.35 * Math.sin(t * 7)) + env(t, 51.0, 53.0, 0.3) * 0.7;
  if (glow > 0) { oPoly([[-G, -G], [G, -G], [G, G], [-G, G]], hexA(C.yellow, 0.10), glow, C.yellow, 0.42); }
  // team rings (setup)
  const aT = env(t, 7.5, 12.9, 0.3), aN = env(t, 10.0, 12.9, 0.3);
  for (const id of ['R1', 'R2', 'R3']) oRing(...P(id, f), 0.85, C.red, aT);
  for (const id of ['B1', 'B2', 'B3']) oRing(...P(id, f), 0.85, C.blue, aT);
  for (const id of ['N1', 'N2', 'N3', 'N4']) oRing(...P(id, f), 0.85, C.yellow, aN);
  // 7v3 hull
  const aH = env(t, 13.1, 16.7, 0.35);
  if (aH > 0) {
    const hp = hull(['R1', 'R2', 'R3', 'N1', 'N2', 'N3', 'N4'].map(id => P(id, f)));
    oPoly(hp, hexA(C.yellow, 0.16), aH, C.yellow, 0.12, [0.5, 0.35]);
    for (const id of ['B1', 'B2', 'B3']) oRing(...P(id, f), 0.85, C.blue, aH);
  }
  // ball holder ring
  const bs = ballState(t);
  if (bs.h && t > 4.6 && t < 54.2 && TEAM[bs.h] !== 'staff') {
    const [x, z] = P(bs.h, f); oRing(x, z, 0.72, C.yellow, 0.9 * env(t, 4.6, 54.2, 0.4), 0.11, 0.12);
  }
  // pass lines
  for (const p of PASSES) {
    if (p.cut || p.nl) continue;
    if (t < p.t || t > p.tA + 0.7) continue;
    const prog = clamp((t - p.t) / (p.tA - p.t), 0, 1);
    const a = Math.min(1, (p.tA + 0.7 - t) / 0.4) * (t > 54.2 ? 0.5 : 1);
    oArrow(p.a, p.b, C.yellow, a * 0.95, prog, [0.5, 0.33], 0.13, 0.1);
  }
  // CP1 scan wedge
  const aS = env(t, 24.6, 26.6, 0.25);
  if (aS > 0) {
    const [x, z] = P('R1', f), y = YAW.R1[f];
    const pts = [[x, z]]; for (let k = -10; k <= 10; k++) { const a = y + k / 10 * 0.5; pts.push([x + Math.sin(a) * 6.5, z + Math.cos(a) * 6.5]); }
    oPoly(pts, hexA(C.blue, 0.28), aS, hexA(C.blue, 0.9), 0.08);
  }
  { const r1 = P('R1', f);
    oArrow(r1, P('R3', f), '#9fd0ff', env(t, 25.3, 27.4, 0.25) * 0.9, ease((t - 25.3) / 0.4), [0.35, 0.3], 0.1);
    oArrow(r1, P('R2', f), '#9fd0ff', env(t, 25.8, 27.0, 0.25) * 0.9, ease((t - 25.8) / 0.4), [0.35, 0.3], 0.1); }
  // CP2 triangles
  const aA = env(t, 29.0, 32.5, 0.35), aB = env(t, 29.6, 32.5, 0.35);
  oPoly(['R3', 'N1', 'R2'].map(id => P(id, f)), hexA(C.blue, 0.24), aA, C.blue, 0.12);
  oPoly(['R3', 'R1', 'N4'].map(id => P(id, f)), hexA(C.blue, 0.24), aB, C.blue, 0.12);
  // CP3 open body arrow
  const aO = env(t, 34.5, 36.3, 0.25);
  if (aO > 0) {
    const [x, z] = P('R1', f), y = YAW.R1[f], L = 3.4 * easeOut((t - 34.5) / 0.5);
    const ux = Math.sin(y), uz = Math.cos(y), nx = uz, nz = -ux, w = 0.28;
    const s = 0.7, e = s + L;
    oPoly([[x + ux * s + nx * w, z + uz * s + nz * w], [x + ux * e + nx * w, z + uz * e + nz * w], [x + ux * e + nx * w * 2.4, z + uz * e + nz * w * 2.4], [x + ux * (e + 1.1), z + uz * (e + 1.1)], [x + ux * e - nx * w * 2.4, z + uz * e - nz * w * 2.4], [x + ux * e - nx * w, z + uz * e - nz * w], [x + ux * s - nx * w, z + uz * s - nz * w]], hexA(C.blue, 0.85), aO);
  }
  // CP4 gap
  const aG = env(t, 38.5, 40.9, 0.3);
  if (aG > 0) {
    const p1 = P('B1', f), p2 = P('B2', f);
    const d = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), ux = (p2[0] - p1[0]) / d, uz = (p2[1] - p1[1]) / d, nx = -uz, nz = ux, ins = 0.9, h = 1.3;
    const A = [p1[0] + ux * ins, p1[1] + uz * ins], B = [p2[0] - ux * ins, p2[1] - uz * ins];
    oPoly([[A[0] + nx * h, A[1] + nz * h], [B[0] + nx * h, B[1] + nz * h], [B[0] - nx * h, B[1] - nz * h], [A[0] - nx * h, A[1] - nz * h]], hexA(C.yellow, 0.3), aG, C.yellow, 0.1, [0.4, 0.3]);
    oLine([p1, p2], C.red, 0.1, aG * 0.8, [0.3, 0.3]);
  }
  oArrow(P('R2', f), P('R3', f), '#ffffff', env(t, 39.0, 40.25, 0.2) * 0.85, ease((t - 39.0) / 0.5), [0.3, 0.3], 0.1);
  // CP5 cover shadow
  const aC = env(t, 42.5, 44.6, 0.3);
  if (aC > 0) {
    const p = P('N1', f), d0 = P('B3', f);
    const dd = Math.hypot(d0[0] - p[0], d0[1] - p[1]), ux = (d0[0] - p[0]) / dd, uz = (d0[1] - p[1]) / dd, nx = -uz, nz = ux;
    const L = 10, w0 = 0.55, w1 = 0.55 + L * 0.3;
    oPoly([[d0[0] + nx * w0, d0[1] + nz * w0], [d0[0] + ux * L + nx * w1, d0[1] + uz * L + nz * w1], [d0[0] + ux * L - nx * w1, d0[1] + uz * L - nz * w1], [d0[0] - nx * w0, d0[1] - nz * w0]], 'rgba(18,28,48,0.42)', aC, 'rgba(18,28,48,0.8)', 0.08, [0.3, 0.25]);
    oLine([p, d0], C.red, 0.1, aC * 0.8, [0.3, 0.3]);
  }
  oArrow([-2.5, 2], [2.5, 1.5], C.blue, env(t, 43.3, 45.0, 0.25), ease((t - 43.3) / 1.1), [0.5, 0.35], 0.15, 0.4);
  // CP6 counter-press
  const aP = env(t, 47.15, 48.6, 0.2);
  if (aP > 0) {
    const tgt = P('B2', f), f0 = fAt(47.15);
    for (const id of ['R1', 'R2', 'R3']) oArrow(P(id, f0), tgt, C.red, aP, ease((t - 47.15) / 0.6), [0.45, 0.32], 0.14, 0.5);
  }
  const aR = env(t, 47.3, 48.8, 0.2);
  if (aR > 0) {
    const [x, z] = P('B2', f), frac = 1 - clamp((t - 47.3) / 1.5, 0, 1);
    og.save(); og.globalAlpha = aR; og.fillStyle = hexA(C.red, 0.16); og.beginPath(); og.arc(ox(x), ox(z), 2.0 * OS, 0, 7); og.fill();
    og.strokeStyle = C.red; og.lineWidth = 0.18 * OS; og.lineCap = 'round'; og.beginPath(); og.arc(ox(x), ox(z), 2.0 * OS, -Math.PI / 2, -Math.PI / 2 + frac * Math.PI * 2); og.stroke(); og.restore();
  }
  }

  const TAGS = [
  { t0: 5.2, t1: 7.7, text: '20 M', at: [0, -10], style: 'ybg', ground: 1 },
  { t0: 5.4, t1: 7.7, text: '20 M', at: [-10, 4.5], style: 'ybg', ground: 1 },
  { t0: 10.2, t1: 12.9, text: 'NETRAL', at: 'N1', style: 'y' },
  { t0: 10.3, t1: 12.9, text: 'NETRAL', at: 'N2', style: 'y' },
  { t0: 10.4, t1: 12.9, text: 'NETRAL', at: 'N3', style: 'y' },
  { t0: 10.5, t1: 12.9, text: 'NETRAL', at: 'N4', style: 'y' },
  { t0: 13.4, t1: 16.7, text: '7 V 3', at: 'hull', style: 'ybg', big: 1 },
  { t0: 14.2, t1: 16.7, text: 'MAKS 2 SENTUHAN', at: 'N4', style: 'd' },
  { t0: 21.95, t1: 23.7, text: 'BOLA DIREBUT', at: 'B3', style: 'r' },
  { t0: 24.7, t1: 26.5, text: 'TENGOK BAHU', at: 'R1', style: 'ybg' },
  { t0: 27.0, t1: 28.4, text: 'UMPAN KE DEPAN', at: 'R1', style: 'd' },
  { t0: 29.4, t1: 32.4, text: '2 OPSI UMPAN', at: 'R3', style: 'ybg' },
  { t0: 34.4, t1: 36.4, text: 'BUKA BADAN', at: 'R1', style: 'ybg' },
  { t0: 38.6, t1: 40.9, text: 'CELAH', at: 'gap', style: 'ybg', big: 1 },
  { t0: 42.6, t1: 44.5, text: 'BAYANGAN LAWAN', at: 'B3', style: 'd' },
  { t0: 42.8, t1: 43.8, text: 'UMPAN: TERTUTUP', at: 'R1', style: 'r' },
  { t0: 44.6, t1: 46.0, text: 'UMPAN: TERBUKA', at: 'R1', style: 'g' },
  { t0: 47.2, t1: 48.0, text: 'BOLA HILANG', at: 'B2', style: 'r' },
  { t0: 48.0, t1: 48.8, text: 'PRESSING BALIK', at: 'B2', style: 'ybg' },
  { t0: 48.85, t1: 50.4, text: 'DIREBUT LAGI!', at: 'R2', style: 'g' },
  { t0: 51.7, t1: 54.1, text: '15 × 15 M', at: [0, -7.5], style: 'ybg', ground: 1 },
  { t0: 52.4, t1: 54.1, text: 'MAKS 2 SENTUHAN', at: 'N1', style: 'd' },
];

  const HEADERS = [
  { t0: 0, t1: 4.6, hook: ['Latihan 3v3 yang mengajarkan', 'timmu lolos dari pressing'] },
  { t0: 4.6, t1: 12.9, label: 'LANGKAH 1', title: 'Persiapan', seg: [3, 0] },
  { t0: 12.9, t1: 24.0, label: 'LANGKAH 2', title: 'Aturan Main', seg: [3, 1] },
  { t0: 24.0, t1: 28.5, label: 'POIN KUNCI 1', title: 'Scan Lebih Awal', seg: [6, 0] },
  { t0: 28.5, t1: 33.0, label: 'POIN KUNCI 2', title: 'Bentuk Segitiga', seg: [6, 1] },
  { t0: 33.0, t1: 37.5, label: 'POIN KUNCI 3', title: 'Buka Badan', seg: [6, 2] },
  { t0: 37.5, t1: 42.0, label: 'POIN KUNCI 4', title: 'Tembus Celah', seg: [6, 3] },
  { t0: 42.0, t1: 46.5, label: 'POIN KUNCI 5', title: 'Lepas dari Bayangan', seg: [6, 4] },
  { t0: 46.5, t1: 50.5, label: 'POIN KUNCI 6', title: 'Rebut Kembali', seg: [6, 5] },
  { t0: 50.5, t1: 54.3, label: 'LANGKAH 3', title: 'Tingkatkan Level', seg: [3, 2] },
];

  const CAPS = [
  [0.2, 2.3, 'SERING KEHILANGAN BOLA SAAT *DITEKAN?*'],
  [2.3, 4.6, 'COBA LATIHAN *3V3* *POSITIONAL* *PLAY* INI.'],
  [4.9, 7.5, 'BUAT KOTAK [20×20] METER.'],
  [7.5, 10.0, '3 *MERAH* LAWAN 3 {BIRU} DI DALAM.'],
  [10.0, 12.85, '+4 [NETRAL,] SATU DI TIAP SISI.'],
  [13.0, 16.6, 'PEGANG BOLA? PAKAI PEMAIN NETRAL. JADI [7V3.]'],
  [16.6, 21.5, '*8* *UMPAN* BERUNTUN = 1 POIN.'],
  [21.6, 23.95, 'BOLA DIREBUT? PERAN LANGSUNG *BERTUKAR.*'],
  [24.2, 28.45, 'TENGOK *BAHU* SEBELUM BOLA DATANG.'],
  [28.6, 32.95, 'SELALU BERI 2 OPSI UMPAN. BENTUK {SEGITIGA.}'],
  [33.1, 37.45, 'TERIMA DENGAN *KAKI* *BELAKANG,* MENGHADAP KE DEPAN.'],
  [37.6, 41.95, 'UMPAN LEWAT [CELAH] DI ANTARA DUA LAWAN.'],
  [42.1, 46.45, 'KELUAR DARI *BAYANGAN* PEMAIN LAWAN.'],
  [46.6, 50.45, 'BOLA HILANG? REBUT LAGI DALAM *5* *DETIK.*'],
  [50.6, 54.2, 'TERLALU MUDAH? KOTAK DIPERKECIL, MAKS *2* *SENTUHAN.*'],
];

  const outro = { title: '3v3 Positional Play', pills: ['10 PEMAIN', '20 × 20 M', '4 × 3 MENIT'], items: ['Scan sebelum menerima', 'Bentuk segitiga', 'Buka badan, kaki belakang', 'Umpan lewat celah', 'Lepas dari bayangan lawan', 'Rebut lagi dalam 5 detik'] };
  const vo = [[0.26, "Sering kehilangan bola saat ditekan lawan?"], [3.12, "Coba latihan tiga lawan tiga positional play ini."], [6.37, "Buat kotak dua puluh kali dua puluh meter."], [9.75, "Tiga pemain merah melawan tiga pemain biru di dalam kotak."], [13.0, "Ditambah empat pemain netral, satu di setiap sisi."], [16.9, "Tim yang pegang bola memakai pemain netral. Jadi tujuh lawan tiga."], [21.58, "Delapan umpan beruntun bernilai satu poin."], [28.08, "Bola direbut? Peran langsung bertukar."], [31.46, "Poin pertama. Tengok bahu sebelum bola datang."], [37.18, "Poin kedua. Selalu beri dua opsi umpan, bentuk segitiga."], [43.03, "Poin ketiga. Buka badan, terima dengan kaki belakang."], [48.88, "Poin keempat. Umpan lewat celah di antara dua lawan."], [54.73, "Poin kelima. Keluar dari bayangan pemain lawan."], [60.58, "Poin keenam. Bola hilang? Rebut lagi dalam lima detik."], [65.78, "Terlalu mudah? Perkecil kotaknya, maksimal dua sentuhan."], [70.98, "Simpan video ini untuk sesi latihan berikutnya, dan ikuti untuk materi lainnya."]];
  const ig = {"caption": "3v3 Positional Play: latihan yang mengajarkan timmu lolos dari pressing 🔺⚽\n\nPersiapan: kotak 20×20 m · 3 merah vs 3 biru di dalam + 4 pemain netral di tiap sisi · 4 × 3 menit\nAturan: tim yang pegang bola main 7v3 bersama netral. 8 umpan beruntun = 1 poin. Bola direbut? Peran langsung bertukar.\n\nPoin kunci:\n1️⃣ Tengok bahu sebelum bola datang\n2️⃣ Selalu beri 2 opsi umpan, bentuk segitiga\n3️⃣ Buka badan, terima dengan kaki belakang\n4️⃣ Umpan lewat celah di antara dua lawan\n5️⃣ Keluar dari bayangan pemain lawan\n6️⃣ Bola hilang? Rebut lagi dalam 5 detik\n\nProgresi: kotak 15×15 m, maksimal 2 sentuhan.\n\n💾 Simpan untuk sesi latihan berikutnya & bagikan ke tim pelatihmu.\n📲 Materi lain ada di aplikasi Small Sided Games Practice (link di bio).", "hashtags": ["positionalplay", "latihansepakbola", "smallsidedgames", "pelatihsepakbola", "sepakbolaindonesia", "grassrootsfootball", "latihanbola", "rondo", "footballdrills", "coachingtips"], "cover_ms": 3000};

  return { id: "positional-play-3v3-id", title: "3v3 Positional Play (Bahasa Indonesia)", pitch, cones, overlay, triLive, facing, boards: ["SMALL-SIDED GAMES", "POSITIONAL PLAY", "LATIHAN SEPAK BOLA", "3V3 + 4"],
    KF, PASSES, CAM, TEAM, PIDS, FIELD, TAGS, HEADERS, CAPS, outro, vo, ig, counter: { t0: 13.0, t1: 21.0, n: 8, show: [12.9, 22.0] }, FLASH: [24.0],
    slow: 1.3, look: 'day', camElev: 10, camDist: 1.0,
    kits: { red: { shirt: '#e23b3b', shorts: '#b82a2a', socks: '#e23b3b' }, blue: { shirt: '#2f7ae0', shorts: '#1c3f80', socks: '#2f7ae0' }, neu: { shirt: '#f5c518', shorts: '#1d2027', socks: '#f5c518' } },
    text: { passes: 'UMPAN', point: '+1 POIN', card: 'KARTU SESI', save: 'SIMPAN', save2: ' UNTUK SESI', save3: 'LATIHAN BERIKUTNYA.', more: 'Materi lain: aplikasi Small Sided Games Practice' } };
}
