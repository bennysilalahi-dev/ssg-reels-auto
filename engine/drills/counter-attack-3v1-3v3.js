// Drill: SSG Counter Attack 3v1 -> Counter Press 3v3  (source: Small Sided Games app, drill 19)
export default function (E) {
  const { lerp, ease, easeOut, env, clamp, norm } = E;
// SSG Counter Attack 3v1 -> Counter Press 3v3. Pitch x±15, z±20 (40x30 m). Goals at z=-20 (top) and z=+20.
// A,B,C = reds (attack top goal). W1 top end-zone defender, W2 bottom end-zone defender, W3 recovering defender.
const GK = [['GT', 0, -19.3], ['GB', 0, 19.3]];
const SET = { A: [0, 6], B: [-8, 7], C: [8, 7], W1: [0, -14], W2: [0, 14], W3: [16.8, 1], GT: [0, -19.3], GB: [0, 19.3] };
const SNAP = [
 [0,    { A: [0, 2], B: [-8, 4], C: [8, 4], W1: [0, -14], W2: [0, 14], W3: [16.8, 1], GT: [0, -19.3], GB: [0, 19.3] }],
 [1.2,  { A: [0, -4] }], [1.5, { W1: [0.3, -12] }], [2.0, { A: [0.5, -7], B: [-9, -8], C: [9, -9] }], [2.2, { W1: [2, -12.5] }],
 [2.6,  { C: [8, -13], GT: [2, -19] }], [2.8, { W1: [5, -14] }], [3.2, { C: [7.2, -14.5] }], [3.3, { GT: [2.6, -19.2] }],
 [4.59, { A: [0, -6], B: [-8, -10], C: [7, -14], W1: [4, -15], GT: [1, -19.3] }],
 [4.6, { ...SET }, 'J'], [12.9, { ...SET }],
 // LEVEL 1: 3v1
 [14.6, { A: [0, -2], B: [-10, -4], C: [10, -4] }], [15.5, { W1: [0, -11.5] }], [16.0, { A: [0, -8.5] }], [17.0, { B: [-9, -12], C: [9, -11] }],
 [17.6, { W1: [-1, -13.6] }], [17.8, { A: [-1.5, -12.3] }], [18.4, { C: [8, -13] }], [18.6, { W1: [2.5, -14.6] }], [18.8, { GT: [0.5, -19.3] }],
 [19.3, { C: [7, -14], GT: [2.6, -19.3] }], [19.4, { W1: [4, -15.5] }], [21.5, { A: [-1, -12], B: [-9, -12], C: [7, -14] }],
 [23.99, { A: [0, -6], B: [-6, -6], C: [5, -7], W1: [0, -14], GT: [0, -19.3] }],
 // LEVEL 2: 3v2 (recovering defender)
 [24.0, { ...SET, W3: [0, 10] }, 'J'], [24.8, { W3: [0, 9] }], [25.8, { B: [-9, -2] }], [27.0, { A: [0, -4], C: [9, -4] }], [27.4, { W1: [-3, -13] }],
 [27.6, { W3: [-2, -5] }], [28.0, { B: [-8, -9] }], [28.3, { A: [0, -11], C: [8, -10] }], [28.6, { W1: [-1.5, -13.5] }], [29.2, { GT: [-0.5, -19.3] }],
 [29.3, { W3: [-2.5, -11] }], [29.6, { GT: [2, -19.3] }],
 [33.99, { A: [0, -8], B: [-6, -8], C: [6, -8], W1: [0, -14], W3: [-2, -9], GT: [0, -19.3] }],
 // LEVEL 3: 3v3 counter press
 [34.0, { A: [0, 4], B: [-8, 5], C: [8, 5], W1: [0, -13], W2: [-5, -6], W3: [5, -6], GT: [0, -19.3], GB: [0, 19.3] }, 'J'],
 [35.2, { C: [9, -3] }], [35.6, { W3: [7, -5] }], [36.5, { A: [0, -6], B: [-8, -8] }], [36.6, { C: [8, -10], W3: [7, -9], W1: [3, -13] }],
 [36.9, { GT: [1.2, -19.4] }], [37.5, { W2: [-8, -14] }], [37.6, { B: [-8, -8.2], A: [-0.5, -6.5], C: [7.6, -10] }],
 [37.9, { W2: [-8, -14] }], [38.6, { B: [-8, -10.6], A: [-2.5, -8.5], C: [5, -9] }], [38.8, { W2: [-7.6, -11.8], W3: [4, -7], W1: [0, -11] }],
 [39.8, { C: [6, -11], A: [-3, -9] }], [40.6, { GT: [0, -19.3] }], [41.0, { GT: [2, -19.3] }], [42.6, { GT: [0.5, -19.2] }],
 [43.0, { W1: [0, -13], A: [-3, -9], B: [-8, -10], C: [6, -12], W2: [-8, -9], W3: [6, -8] }],
 [45.6, { W1: [0, 3], W2: [-9, 3], W3: [9, 3], A: [-1, -1], B: [-5, 0], C: [4, -2] }],
 [46.99, { W1: [0, 6], W2: [-9, 5], W3: [9, 5], A: [-1, 2], B: [-5, 3], C: [4, 1] }],
 // PROGRESSION
 [47.0, { ...SET, W3: [0, 9] }, 'J'], [48.2, { B: [-9, -4] }], [48.4, { C: [9, -6] }], [49.0, { B: [-8, -9], A: [0, -11] }], [49.2, { C: [8, -10] }],
 [49.5, { W3: [1, -5], W1: [3, -13] }], [50.1, { GT: [0.4, -19.3] }], [50.5, { GT: [-2.4, -19.3] }],
 [54.0, { A: [0, -8], B: [-6, -8], C: [6, -8], W3: [1, -7] }], [60, { A: [0, -8], B: [-6, -8], C: [6, -8], W3: [1, -7], W1: [3, -13], GT: [0, -19.3], GB: [0, 19.3], W2: [0, 14] }],
];
const KF = {
  X1: [[0, -17.6, 2], [60, -17.6, 2]], X2: [[0, -17.6, 4], [60, -17.6, 4]], X4: [[0, 17.6, -5], [60, 17.6, -5]],
  X3: [[0, 17.6, -3], [50.8, 17.6, -3], [52.4, 7, -3], [54.0, 4, -5], [60, 4, -5]],
};
for (const [t, pos, j] of SNAP) for (const [id, p] of Object.entries(pos)) {
  const k = (KF[id] = KF[id] || []);
  if (j && k.length) { const last = k[k.length - 1]; if (last[0] < t - 0.011) k.push([t - 0.01, last[1], last[2]]); }
  k.push(j ? [t, p[0], p[1], 'J'] : [t, p[0], p[1]]);
}
const ATT = ['A', 'B', 'C'], BLU = [];
const PIDS = ['A', 'B', 'C', 'W1', 'W2', 'W3', 'GT', 'GB', 'X1', 'X2', 'X3', 'X4'];
const FIELD = ['A', 'B', 'C', 'W1', 'W2', 'W3', 'GT', 'GB'];
const TEAM = { A: 'red', B: 'red', C: 'red', W1: 'white', W2: 'white', W3: 'white', GT: 'gk1', GB: 'gk2', X1: 'red', X2: 'red', X3: 'white', X4: 'white' };
const LETTER = { A: 'A', B: 'B', C: 'C' };
const CUTS = [4.6, 24.0, 34.0, 47.0];
const PASSES = [
 [0, 'A', { cut: 1 }], [2.1, 'C'], [3.1, null, { shot: [-2.6, -20.8, 0.9], speed: 22 }],
 [4.6, 'A', { cut: 1 }], [18.0, 'C'], [19.0, null, { shot: [-2.6, -20.8, 0.9], speed: 22 }],
 [24.0, 'A', { cut: 1 }], [25.0, 'B'], [28.4, 'A'], [29.2, null, { shot: [2.5, -20.8, 0.8], speed: 22 }],
 [34.0, 'A', { cut: 1 }], [34.6, 'C'], [36.8, 'GT', { speed: 22, nl: 1 }], [37.6, 'W2', { nl: 1 }], [39.0, 'A', { nl: 1, at: [-3, -8.4] }],
 [39.8, 'C'], [40.6, null, { shot: [-2.4, -20.8, 0.9], speed: 22 }], [42.7, 'GT', { cut: 1 }], [43.0, 'W1', { nl: 1 }],
 [47.0, 'A', { cut: 1 }], [47.6, 'B'], [49.4, 'C'], [50.1, null, { shot: [-2.5, -20.8, 0.9], speed: 22 }],
].map(p => ({ t: p[0], to: p[1], ...(p[2] || {}) }));
const COUNT_FROM = 999, COUNT_TO = 999, NCOUNT = 10;
const OVR = {};
const CAM = [
 [0, 2, -10, 62, 50, -12], [2.5, 3, -13, 52, 44, -6], [4.5, 0, -6, 60, 46, 0],
 [4.6, 0, 0, 84, 52, 0, 'J'], [12.6, 0, 0, 82, 52, 4],
 [13.2, 0, -2, 68, 47, 0], [16.0, 0, -9, 56, 43, -4], [18.4, 1, -13, 48, 38, -8], [21.5, 1, -14, 54, 41, -6], [23.9, 0, -8, 64, 46, 0],
 [24.0, 0, -1, 68, 47, 0, 'J'], [27.0, -3, -8, 58, 43, -6], [29.0, -1, -13, 50, 39, -4], [33.9, 0, -8, 66, 46, 0],
 [34.0, 2, -4, 64, 46, 4, 'J'], [36.8, 4, -12, 56, 43, 6], [38.6, -3, -10, 54, 42, -4], [41.0, 0, -13, 54, 41, 0], [43.5, 0, -6, 64, 46, 0], [46.9, 0, 2, 68, 47, 0],
 [47.0, 0, -4, 66, 46, 0, 'J'], [50.5, 0, -12, 58, 43, 0], [54, 0, -6, 72, 49, 4], [60, 0, 0, 94, 58, 16],
];

  const facing = (id, t, x, z, ty) => (id === 'R4' && t > 30.1 && t < 31.9) ? Math.atan2(9 - x, 4 - z) : ty;

  const pitch = { lines: 'ssg', w: 30, l: 40, goals: true };
  const cones = t => [[-15, -10], [15, -10], [-15, 10], [15, 10], [-15, 0], [15, 0], [-15.6, -20], [15.6, 20]];

  function overlay(t, f, O) {
    const { og, ox, OS, oLine, oPoly, oRing, oArrow, hull, P, fAt, hexA, C, ballState } = O;
  // zones: end zones (1 defender each) + middle zone
  const zA = t < 34 || t > 46.9 ? 1 : 1 - env(t, 34, 46.9, 0.6) * 0.7;
  for (const sz of [-1, 1]) { const z0 = 10 * sz, z1 = 20 * sz; oPoly([[-15, z0], [15, z0], [15, z1], [-15, z1]], 'rgba(15,40,90,0.16)', zA, null); oLine([[-15, z0], [15, z0]], '#ffffff', 0.12, 0.85 * zA, [0.6, 0.4]); }
  const zg = env(t, 4.9, 8.2, 0.3) * (0.55 + 0.35 * Math.sin(t * 7));
  if (zg > 0) for (const sz of [-1, 1]) oPoly([[-15, 10 * sz], [15, 10 * sz], [15, 20 * sz], [-15, 20 * sz]], hexA(C.yellow, 0.12), zg, C.yellow, 0.3);
  // setup rings
  const aT = env(t, 5.0, 12.9, 0.3);
  for (const id of ['A', 'B', 'C']) oRing(...P(id, f), 0.95, C.red, aT);
  for (const id of ['W1', 'W2']) oRing(...P(id, f), 0.95, C.blue, env(t, 8.0, 12.9, 0.3));
  // ball holder ring
  const bs = ballState(t);
  if (bs.h && t > 4.6 && t < 54.2 && !['X1', 'X2', 'X3', 'X4'].includes(bs.h)) { const [x, z] = P(bs.h, f); oRing(x, z, 0.9, '#ff4d4d', 0.9 * env(t, 4.6, 54.2, 0.4), 0.13, 0.16); }
  // pass / shot lines
  for (const p of PASSES) {
    if (p.cut || p.nl) continue;
    const lead = 0.45;
    if (t < p.t - lead || t > p.tA + 1.0) continue;
    const al = Math.min(1, (t - (p.t - lead)) / 0.3, (p.tA + 1.0 - t) / 0.6) * (t > 54.2 ? 0.5 : 1);
    oArrow(p.a, p.b, p.shot ? '#ffffff' : C.yellow, al * 0.95, easeOut((t - (p.t - lead)) / (p.tA - p.t + lead)), [0.55, 0.38], 0.15, 0.1);
  }
  // L1: three lanes + forward runs
  const aL = env(t, 13.1, 16.5, 0.35);
  if (aL > 0) { for (const x of [-5, 5]) oLine([[x, 9], [x, -19]], '#ffffff', 0.1, aL * 0.7, [0.6, 0.45]);
    oArrow([-8, 7], [-9, -11], C.red, aL, ease((t - 13.1) / 2.2), [0.6, 0.4], 0.17, 0.8); oArrow([8, 7], [9, -10], C.red, aL, ease((t - 13.1) / 2.2), [0.6, 0.4], 0.17, 0.8); oArrow([0, 6], [0, -8], C.red, aL, ease((t - 13.1) / 2.2), [0.6, 0.4], 0.17, 0.8); }
  // L1: commit the defender
  const aCm = env(t, 16.3, 18.2, 0.25);
  if (aCm > 0) { oRing(...P('W1', f), 1.6, C.red, aCm * 0.8, 0.14, 0.1); oArrow(P('A', f), P('W1', f), C.red, aCm, 1, [0.4, 0.3], 0.13, 0.9); }
  // L2: recovering run
  oArrow([0, 9.5], [-2.5, -10.5], C.blue, env(t, 24.9, 28.6, 0.3), ease((t - 24.9) / 2.6), [0.7, 0.45], 0.2, 0.6, 1.3);
  // L3: counter-press timer ring + press arrows
  const aP = env(t, 37.7, 39.1, 0.2);
  if (aP > 0) {
    const [x, z] = P('W2', f), frac = 1 - clamp((t - 37.7) / 1.4, 0, 1);
    og.save(); og.globalAlpha = aP; og.fillStyle = hexA(C.red, 0.16); og.beginPath(); og.arc(ox(x), ox(z), 2.2 * OS, 0, 7); og.fill();
    og.strokeStyle = C.red; og.lineWidth = 0.2 * OS; og.lineCap = 'round'; og.beginPath(); og.arc(ox(x), ox(z), 2.2 * OS, -Math.PI / 2, -Math.PI / 2 + frac * Math.PI * 2); og.stroke(); og.restore();
    const f0 = fAt(37.6);
    oArrow(P('B', f0), [-8, -10.8], C.red, aP, ease((t - 37.7) / 0.8), [0.45, 0.32], 0.15, 0.6);
    oArrow(P('A', f0), [-2.6, -8.6], C.red, aP, ease((t - 37.7) / 0.8), [0.45, 0.32], 0.15, 0.6);
    oArrow(P('C', f0), [5, -9], C.red, aP, ease((t - 37.7) / 0.8), [0.45, 0.32], 0.15, 0.6);
  }
  // L3 end: whites attack the other way
  const aWh = env(t, 43.4, 46.8, 0.35);
  for (const [a, b] of [[[0, -12], [0, 4]], [[-8, -9], [-9, 4]], [[6, -8], [9, 4]]]) oArrow(a, b, C.blue, aWh, ease((t - 43.4) / 2.0), [0.7, 0.45], 0.2, 0.6, 1.3);
  // progression: second recovering defender
  oArrow([17, -3], [5, -4.5], C.blue, env(t, 50.8, 53.8, 0.3), ease((t - 50.8) / 1.6), [0.7, 0.45], 0.2, 0.6, 1.3);
  }

  const TAGS = [
  { t0: 5.4, t1: 8.0, text: '40 × 30 M', at: [-15, -4], style: 'ybg', ground: 1 },
  { t0: 5.6, t1: 8.0, text: 'END ZONE', at: [8, -15], style: 'ybg', ground: 1 },
  { t0: 8.2, t1: 12.8, text: '1 DEFENDER', at: 'W1', style: 'b' },
  { t0: 8.3, t1: 12.8, text: '1 DEFENDER', at: 'W2', style: 'b' },
  { t0: 13.4, t1: 16.3, text: '3 LANES', at: [0, -1], style: 'ybg', ground: 1, big: 1 },
  { t0: 16.4, t1: 18.0, text: 'COMMIT HIM', at: 'A', style: 'ybg' },
  { t0: 19.6, t1: 21.6, text: 'GOAL', at: [0, -16.5], style: 'ybg', ground: 1, big: 1 },
  { t0: 24.8, t1: 26.4, text: 'PLAY FORWARD', at: 'B', style: 'ybg' },
  { t0: 25.8, t1: 28.2, text: 'RECOVERING', at: 'W3', style: 'b' },
  { t0: 28.3, t1: 29.6, text: 'FINISH EARLY', at: 'A', style: 'ybg' },
  { t0: 29.9, t1: 31.8, text: 'GOAL', at: [0, -16.5], style: 'ybg', ground: 1, big: 1 },
  { t0: 37.0, t1: 37.9, text: 'SAVED', at: 'GT', style: 'd' },
  { t0: 37.8, t1: 39.0, text: 'COUNTER-PRESS', at: 'W2', style: 'r' },
  { t0: 39.2, t1: 40.4, text: 'WON IT BACK', at: 'A', style: 'g' },
  { t0: 41.2, t1: 43.0, text: 'GOAL', at: [0, -16.5], style: 'ybg', ground: 1, big: 1 },
  { t0: 43.6, t1: 46.5, text: 'WHITES ATTACK', at: [0, -3], style: 'b', ground: 1 },
  { t0: 51.0, t1: 53.8, text: '+1 DEFENDER', at: 'X3', style: 'b' },
];

  const HEADERS = [
  { t0: 0, t1: 4.6, hook: ['Counter attack 3v1', 'to counter press 3v3'] },
  { t0: 4.6, t1: 12.9, label: 'STEP 1', title: 'The Setup', seg: [5, 0] },
  { t0: 12.9, t1: 24.0, label: 'LEVEL 1', title: '3v1 Counter Attack', seg: [5, 1] },
  { t0: 24.0, t1: 34.0, label: 'LEVEL 2', title: '3v2 Beat the Recovery', seg: [5, 2] },
  { t0: 34.0, t1: 47.0, label: 'LEVEL 3', title: '3v3 Counter Press', seg: [5, 3] },
  { t0: 47.0, t1: 54.3, label: 'PROGRESSION', title: 'Make It Harder', seg: [5, 4] },
];

  const CAPS = [
  [0.2, 2.3, 'WIN THE BALL... THEN *SCORE* *FAST.*'],
  [2.3, 4.6, 'COUNTER ATTACK 3V1 TO COUNTER PRESS *3V3.*'],
  [4.9, 8.0, '[40×30] M, TWO GOALS, THREE ZONES.'],
  [8.0, 12.85, '1 {DEFENDER} LOCKED IN EACH END ZONE.'],
  [13.0, 16.4, '3 *ATTACKERS* BREAK IN 3 LANES.'],
  [16.4, 20.0, 'DRIBBLE AT HIM. *COMMIT* THE DEFENDER.'],
  [20.0, 23.95, 'THEN PASS AND *FINISH.* 3V1 = GOAL.'],
  [24.2, 27.4, 'NOW A {DEFENDER} CHASES BACK. 3V2.'],
  [27.4, 30.6, 'PLAY FORWARD FAST. *FINISH* *EARLY.*'],
  [30.6, 33.95, 'BEAT THE *RECOVERY* RUN.'],
  [34.2, 37.6, '3V3. THE KEEPER SAVES...'],
  [37.6, 40.6, 'LOST IT? *COUNTER-PRESS* NOW.'],
  [40.6, 43.6, 'WIN IT BACK. *SCORE* AGAIN.'],
  [43.6, 46.95, 'THEN THE {WHITES} ATTACK THE OTHER WAY.'],
  [47.2, 50.6, 'TOO EASY? *8* *SECONDS* TO FINISH.'],
  [50.6, 54.2, 'ADD A SECOND {RECOVERING} DEFENDER.'],
];

  function ui(t, f, U) {
    const { ctx, rr, C, W } = U;
    function drawTimer(t) {
  const a = env(t, 47.2, 52.0, 0.3); if (a <= 0) return;
  const goalT = 50.55, done = t >= goalT, left = Math.max(0, 8 - (Math.min(t, goalT) - 47.3));
  ctx.save(); ctx.globalAlpha = a;
  const w = 330, h = 74, x = W / 2 - w / 2, y = 330;
  ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 12; rr(x, y, w, h, 37); ctx.fillStyle = done ? C.green : 'rgba(22,26,33,0.88)'; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.font = '700 24px Poppins'; ctx.letterSpacing = '3px'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillStyle = done ? '#10251a' : '#fff';
  ctx.fillText(done ? 'SCORED IN TIME' : 'TIME LEFT', x + 34, y + h / 2 + 2);
  if (!done) { ctx.font = '700 34px Poppins'; ctx.letterSpacing = '0px'; ctx.textAlign = 'right'; ctx.fillStyle = C.yellow; ctx.fillText(left.toFixed(1) + 's', x + w - 32, y + h / 2 + 2); }
  ctx.restore();
}

    drawTimer(t);
  }

  const outro = {
    title: 'Counter Attack SSG',
    pills: ['6 + 2 GK', '40 × 30 M', '6 × 3 MIN'],
    items: ['Break in 3 lanes', 'Commit the defender', 'Play forward fast', 'Finish early', 'Lost it? Counter-press', 'Win it, score again'],
  };

  const vo = [
    [0.2, 'Win the ball, then score fast.'],
    [2.5, 'Counter attack three versus one, to counter press three versus three.'],
    [6.7, 'Forty by thirty metres, two goals, three zones. One defender is locked in each end zone.'],
    [13.1, 'Level one: three versus one. Break forward in three lanes.'],
    [17.5, 'Dribble at the defender to commit him, then pass and finish.'],
    [24.0, 'Level two: now a defender chases back. Play forward fast and finish early.'],
    [31.3, 'Beat the recovery run.'],
    [33.9, 'Level three: three versus three.'],
    [36.9, 'The keeper saves.'],
    [38.4, 'Lost it? Counter-press now. Win it back and score again.'],
    [43.6, 'Then the whites attack the other way.'],
    [47.1, 'Too easy? Eight seconds to finish, and add a second recovering defender.'],
    [54.8, 'Save this for your next session, and follow for more small-sided games.'],
  ];

  const ig = {
    caption: `Counter Attack 3v1 → Counter Press 3v3: the SSG that trains transitions ⚡⚽

Setup: 40×30 m · 2 goals + 2 GKs · 3 zones · 1 defender locked in each end zone · 6 × 3 min

Level 1 – 3v1: break in 3 lanes, commit the defender, finish.
Level 2 – 3v2: a defender chases back. Play forward fast, finish early.
Level 3 – 3v3: lose it? Counter-press straight away, win it back, score again.

Coaching points:
1️⃣ Break forward in 3 lanes
2️⃣ Dribble at the defender to commit him
3️⃣ Play forward fast
4️⃣ Finish early, before the recovery run
5️⃣ Lost it? Counter-press now
6️⃣ Win it back, score again

Progression: 8 seconds to finish, add a second recovering defender.

💾 Save this for your next session & share it with your coaching staff.
📲 More drills in the Small Sided Games Practice app (link in bio).`,
    hashtags: ['counterattack', 'counterpress', 'transition', 'smallsidedgames', 'footballcoaching', 'soccercoach', 'grassrootsfootball', 'footballdrills', 'soccerdrills', 'coachingtips'],
  };

  return { id: 'counter-attack-3v1-3v3', ballStart: 'A', facing, title: 'Counter Attack 3v1 to Counter Press 3v3', pitch, cones, overlay, ui,
    SNAP, KF, PASSES, CAM, CUTS, OVR, TEAM, PIDS, FIELD, ATT, BLU, TAGS, HEADERS, CAPS, outro, vo, ig, counter: null };
}
