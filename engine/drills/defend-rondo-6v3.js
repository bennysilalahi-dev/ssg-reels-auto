// Drill: How to Defend the 6v3 Rondo
export default function (E) {
  const { lerp, ease, easeOut, env, clamp, norm } = E;
// Defending the 6v3 rondo: focus on the 3 blues. Grid ±12.5.
const A0 = { R1: [-8, 6], R2: [8, 7], R3: [-8, -7], R4: [7.5, -7.5], N1: [-2, -1], N2: [3, 2] };
const SNAP = [
 [0,    { R1: [-8, 7], R2: [7, 8], R3: [-9, -6], R4: [6, -8], N1: [-1, 0], N2: [9, 0] }],
 [1.5,  { R3: [-10, -4], R4: [5, -9], N1: [-2, 1] }],
 [3.0,  { R1: [-9, 5], R2: [6, 9], N1: [-3, 1], N2: [9, 1] }],
 [4.0,  { R3: [-9, -6] }],
 [5.5, A0], [10.8, A0],
 // the trap
 [11.8, { N1: [-3, 1] }], [12.6, { R3: [-9, -5] }], [13.4, { N2: [1, -2] }], [14.2, { R4: [8, -6] }], [14.8, { R4: [8.3, -6.4] }],
 [15.5, { R2: [9.5, 0.5], N2: [3, -4] }], [15.9, { R4: [9.6, -8.6] }], [16.6, { R4: [9.6, -8.4] }],
 [18.0, { R4: [10.5, -5], R2: [11.5, -1.5], N2: [5, -3], N1: [-1, 0], R3: [-7, -4], R1: [-6, 4] }],
 [19.49, { R4: [10.8, -4.5], R2: [11.8, -2], N2: [5.5, -3], N1: [-1, 0], R3: [-7, -4], R1: [-6, 4] }],
 // DP1 press the ball
 [19.5, { ...A0 }, 'J'], [23.99, { ...A0 }],
 // DP2 cut the lane
 [24.0, { ...A0 }, 'J'], [26.6, { R3: [-8, -7] }], [27.99, { ...A0 }],
 // DP3 stay compact
 [28.5, { ...A0 }, 'J'], [30.0, { N2: [3.5, 1] }], [31.5, { R4: [7, -7] }], [32.99, { ...A0, N2: [3.5, 1], R4: [7, -7] }],
 // DP4 force it wide
 [33.0, { ...A0, R2: [6.5, 1.5], N2: [2, 1] }, 'J'], [33.9, { R2: [6.5, 1.5] }], [35.4, { R2: [9.6, 4.2] }], [36.4, { R2: [10, 4.6], N2: [3, 3] }], [37.49, { ...A0, R2: [10, 4.6], N2: [3, 3] }],
 // DP5 read the trigger + DP6 win it & go
 [37.5, { ...A0, N1: [-1, -2] }, 'J'], [38.7, { R4: [7.6, -7.6] }], [39.6, { R4: [9.2, -9.1] }], [40.6, { R4: [9.2, -9.0] }],
 [42.5, { R4: [9.3, -9.6] }], [44.0, { R4: [9.5, -11.5] }], [46.49, { ...A0, N1: [-1, -2], R4: [9.5, -11.6] }],
 // progression
 [46.5, { ...A0 }, 'J'], [47.4, { N1: [-3, 1] }], [48.2, { R3: [-9, -5] }], [49.0, { N2: [1, -2] }], [49.9, { R4: [8, -6] }],
 [52.0, { R4: [9, -7], N2: [3, -3] }], [60, { ...A0, R4: [9, -7], N2: [3, -3] }],
];
const KF = { CO: [[0, 15.5, -5], [60, 15.5, -5]], AS: [[0, 16.5, -12.5], [60, 16.5, -12.5]] };
for (const [t, pos, j] of SNAP) for (const [id, p] of Object.entries(pos)) {
  const k = (KF[id] = KF[id] || []);
  if (j && k.length) { const last = k[k.length - 1]; if (last[0] < t - 0.011) k.push([t - 0.01, last[1], last[2]]); }
  k.push(j ? [t, p[0], p[1], 'J'] : [t, p[0], p[1]]);
}
const ATT = ['R1', 'R2', 'R3', 'R4', 'N1', 'N2'], BLU = ['B1', 'B2', 'B3'];
const PIDS = ATT.concat(BLU, ['CO', 'AS']);
const FIELD = ATT.concat(BLU);
const TEAM = { R1: 'red', R2: 'red', R3: 'red', R4: 'red', N1: 'neu', N2: 'neu', B1: 'blue', B2: 'blue', B3: 'blue', CO: 'staff', AS: 'staff' };
const CUTS = [19.5, 24.0, 28.5, 33.0, 37.5, 46.5];
const PASSES = [
 [0.4, 'N1'], [1.2, 'R2'], [2.0, 'N2'], [2.8, 'R4'], [3.6, 'R3'], [4.4, 'R1'],
 [11.4, 'N1'], [12.2, 'R3'], [13.0, 'N2'], [13.9, 'R4'], [16.3, 'B2', { nl: 1, at: [9.2, -3.6] }],
 [19.5, 'N1', { cut: 1 }], [20.0, 'R3'], [22.2, 'R1'],
 [24.0, 'R1', { cut: 1 }], [26.6, 'R3'],
 [28.5, 'R2', { cut: 1 }], [28.9, 'N2'], [30.1, 'R4'], [31.3, 'N1'], [32.4, 'R1'],
 [33.0, 'N2', { cut: 1 }], [33.3, 'R2'], [36.6, 'N2'],
 [37.5, 'N1', { cut: 1 }], [37.9, 'R4'], [38.7, 'R4', { nl: 1, at: [9.6, -9.6], speed: 4 }], [40.4, 'B1', { nl: 1, at: [8.6, -8.4] }],
 [46.5, 'R1', { cut: 1 }], [47.0, 'N1'], [47.8, 'R3'], [48.6, 'N2'], [49.5, 'R4'], [50.4, 'B3', { nl: 1, at: [3.2, -4.6] }],
].map(p => ({ t: p[0], to: p[1], ...(p[2] || {}) }));
const OVR = {
  B1: [[14.0, 4.5, -3.5], [14.9, 7.2, -5.8], [15.9, 8.2, -7.4], [17.0, 8.4, -7.0], [19.49, 8, -6]],
  B2: [[15.2, 8.6, -2.6], [16.0, 9.0, -3.2], [16.6, 9.3, -3.8], [17.4, 11.6, -3.4], [18.2, 13.8, -3.0], [19.49, 14.4, -3]],
  B3: [[14.2, 3, -2], [15.0, 5.2, -5.2], [16.4, 5.6, -5.6], [19.49, 5, -5]],
};
const addO = (id, pts) => { OVR[id + '_' + pts[0][0]] = pts; (OVR._list = OVR._list || []).push([id, pts]); };
addO('B1', [[19.5, -1.5, -3.2], [20.3, -3.6, -3.4], [21.0, -5.6, -4.6], [21.6, -6.6, -5.7], [23.99, -6.8, -5.6]]);
addO('B2', [[24.0, -5.3, 2.9], [27.99, -5.2, 2.8]]);
addO('B1', [[24.0, -5, 5.5], [25.0, -6.4, 5.3], [27.99, -6.6, 5.1]]);
addO('B3', [[24.0, -3, -4], [26.6, -4.5, -5], [27.7, -6.6, -5.6], [27.99, -6.6, -5.6]]);
addO('B3', [[33.0, 2, -1], [33.9, 4.8, 0.3], [35.4, 8.3, 2.7], [36.5, 8.9, 3.4], [37.49, 8.6, 3.2]]);
addO('B1', [[37.5, 3, -3], [38.8, 3.8, -4.2], [40.0, 7.6, -8.0], [40.5, 8.4, -8.3], [41.0, 8.4, -8.6], [42.3, 8.6, -10.8], [43.4, 9, -13.8], [46.49, 9.2, -14.6]]);
addO('B2', [[37.5, 5, 0], [38.8, 6.2, -1.2], [40.1, 9.8, -6.6], [46.49, 10, -6.4]]);
addO('B3', [[37.5, 0, -6], [38.8, 1.5, -7.2], [40.1, 6.6, -10.4], [46.49, 6.8, -10.2]]);
addO('B3', [[49.6, 2, -3], [50.6, 3.2, -4.6], [51.6, 5.5, -5.8], [52.8, 9, -8], [54.2, 13.6, -10], [60, 15, -11]]);
const CAM = [
 [0, 0, -2, 100, 64, -18], [3.8, 0, 2, 78, 43, 0], [10.8, 0, 2, 78, 43, 4], [12.6, 3, -1, 64, 43, 2], [16.5, 7, -3, 56, 43, 4], [19.4, 8, -2, 58, 43, 4],
 [19.5, -5, -3, 54, 42, -6, 'J'], [23.9, -5, -2, 56, 42, -4],
 [24.0, -6, 2, 54, 42, -6, 'J'], [27.9, -6, 0, 56, 42, -4],
 [28.5, 2, 0.5, 70, 43, 0, 'J'], [32.9, 2, 0.5, 70, 43, 2],
 [33.0, 6, 2, 54, 42, 4, 'J'], [37.4, 7, 2.5, 54, 42, 6],
 [37.5, 5, -5, 58, 43, 2, 'J'], [41.9, 7, -7, 54, 42, 4], [46.4, 7, -8.5, 56, 42, 4],
 [46.5, 0, 1.5, 72, 44, 0, 'J'], [54, 1, 0.5, 72, 45, 4], [60, 0, 0, 88, 56, 16],
];

  const gridHalf = t => { return 12.5; };
  const pitch = { lines: 'pitch' };
  const cones = t => { const G = gridHalf(t); return [[-G, -G], [0, -G], [G, -G], [G, 0], [G, G], [0, G], [-G, G], [-G, 0]]; };
  const triLive = t => false;
  const facing = (id, t, x, z, ty) => {
    if (id === 'R4' && t > 30.1 && t < 31.9) ty = Math.atan2(9 - x, 4 - z);
    return ty;
  };

  function overlay(t, f, O) {
    const { pathPts, oArrowHeadAt, og, ox, OS, oLine, oPoly, oRing, oArrow, hull, P, fAt, hexA, C, ballState, PASSES, YAW, ATT, BLU, TEAM, triAt, env, ease, easeOut, lerp, clamp } = O;
  const G = gridHalf(t);
  // old grid ghost during shrink
  if (t > 50.6) { const a = env(t, 50.6, 53.2, 0.3) * 0.55; oPoly([[-12.5, -12.5], [12.5, -12.5], [12.5, 12.5], [-12.5, 12.5]], null, a, '#ffffff', 0.1, [0.5, 0.4]); }
  oPoly([[-G, -G], [G, -G], [G, G], [-G, G]], null, 0.95, '#ffffff', 0.16);
  const glow = env(t, 4.9, 7.6, 0.3) * (0.55 + 0.35 * Math.sin(t * 7));
  if (glow > 0) oPoly([[-G, -G], [G, -G], [G, G], [-G, G]], hexA(C.yellow, 0.10), glow, C.yellow, 0.42);
  // the blue unit: compact triangle between the 3 defenders
  const bt = BLU.map(id => P(id, f));
  const aU = Math.max(env(t, 4.8, 10.9, 0.4) * 0.9, env(t, 28.7, 32.9, 0.4), env(t, 11.0, 54.2, 0.5) * 0.35);
  oPoly(bt, hexA(C.blue, 0.2), aU, C.blue, 0.13);
  for (const id of BLU) oRing(...P(id, f), 0.9, C.blue, Math.max(env(t, 4.8, 10.9, 0.3), env(t, 28.7, 32.9, 0.3)));
  if (env(t, 28.7, 32.9, 0.4) > 0) { // side lengths
    for (let i = 0; i < 3; i++) { const a = bt[i], b = bt[(i + 1) % 3]; oLine([a, b], '#ffffff', 0.08, env(t, 28.7, 32.9, 0.4) * 0.8, [0.3, 0.25]); }
  }
  // ball holder ring
  const bs = ballState(t);
  if (bs.h && t > 4.6 && t < 54.2 && TEAM[bs.h] !== 'staff') { const [x, z] = P(bs.h, f); oRing(x, z, 0.85, BLU.includes(bs.h) ? C.green : C.yellow, 0.9 * env(t, 4.6, 54.2, 0.4), 0.12, 0.12); }
  // pass lines
  for (const p of PASSES) {
    if (p.cut || p.nl) continue;
    const lead = 0.45;
    if (t < p.t - lead || t > p.tA + 1.0) continue;
    const al = Math.min(1, (t - (p.t - lead)) / 0.3, (p.tA + 1.0 - t) / 0.6) * (t > 54.2 ? 0.5 : 1);
    oArrow(p.a, p.b, C.yellow, al * 0.95, easeOut((t - (p.t - lead)) / (p.tA - p.t + lead)), [0.55, 0.38], 0.14, 0.1);
  }
  const curve = (pts, color, a, prog, w = 0.17) => { if (a <= 0) return; const n = Math.max(2, Math.floor(pts.length * clamp(prog, 0, 1))); const sub = pts.slice(0, n); oLine(sub, color, w, a, [0.55, 0.38]); oArrowHeadAt(sub, color, a); };
  // step 1: dribble out
  oArrow([2, 0], [14.2, 0], C.green, env(t, 7.8, 10.9, 0.3), ease((t - 7.8) / 1.2), [0.6, 0.4], 0.17, 0.3);
  // trap: press + blocked lanes + win + dribble out
  const aTr = env(t, 14.3, 16.4, 0.3);
  if (aTr > 0) for (const [rid, bid] of [['N2', 'B3'], ['R2', 'B2']]) { oLine([P('R4', f), P(rid, f)], C.red, 0.12, aTr * 0.8, [0.35, 0.3]); const [x, z] = P(bid, f); oX(x, z, aTr); }
  curve(pathPts('B1', 14.0, 15.9), C.blue, env(t, 14.0, 16.3, 0.3), (t - 14.0) / 1.2);
  oArrow([9.4, -3.4], [14.2, -3], C.green, env(t, 16.7, 19.3, 0.3), ease((t - 16.7) / 1.2), [0.6, 0.4], 0.17, 0.3);
  // DP1 curved press
  curve(pathPts('B1', 19.6, 21.6), C.blue, env(t, 19.7, 23.6, 0.3), (t - 19.7) / 1.6);
  oLine([P('R3', f), P('N1', f)], C.red, 0.12, env(t, 21.2, 23.0, 0.3) * 0.8, [0.35, 0.3]);
  // DP2 cover shadow from R1 through B2
  const aC = env(t, 24.4, 27.6, 0.3);
  if (aC > 0) {
    const p = P('R1', f), d0 = P('B2', f); const [ux, uz] = norm(d0[0] - p[0], d0[1] - p[1]), nx = -uz, nz = ux, L = 7, w0 = 0.5, w1 = 0.5 + L * 0.3;
    oPoly([[d0[0] + nx * w0, d0[1] + nz * w0], [d0[0] + ux * L + nx * w1, d0[1] + uz * L + nz * w1], [d0[0] + ux * L - nx * w1, d0[1] + uz * L - nz * w1], [d0[0] - nx * w0, d0[1] - nz * w0]], 'rgba(18,28,48,0.42)', aC, 'rgba(18,28,48,0.8)', 0.08, [0.3, 0.25]);
  }
  // DP4 force it wide: inside blocked, outside arrow
  const aW = env(t, 33.8, 36.8, 0.3);
  oArrow([6.8, 1.8], [10.2, 4.8], C.yellow, aW, ease((t - 33.8) / 1.2), [0.5, 0.35], 0.15, 0.4);
  if (aW > 0) { oLine([P('R2', f), [2.5, -1]], C.red, 0.12, aW * 0.8, [0.35, 0.3]); oX(4.2, 0.0, aW); }
  // DP5 press together
  const aP = env(t, 39.2, 41.0, 0.25);
  if (aP > 0) { const tg = P('R4', f); for (const id of BLU) oArrow(P(id, fAt(38.9)), tg, C.blue, aP, ease((t - 39.2) / 0.9), [0.45, 0.32], 0.15, 0.9); oRing(...tg, 2.4, C.red, aP * 0.8, 0.15, 0.1); }
  // DP6 dribble out
  oArrow([8.5, -9.2], [9.1, -14.2], C.green, env(t, 42.0, 45.8, 0.3), ease((t - 42.0) / 1.2), [0.6, 0.4], 0.17, 0.3);
  // progression: interception + out
  oArrow([3.4, -4.8], [13.4, -10], C.green, env(t, 50.8, 54.0, 0.3), ease((t - 50.8) / 1.4), [0.6, 0.4], 0.17, 0.3);
  }

  const TAGS = [
  { t0: 5.2, t1: 7.6, text: '3 DEFENDERS', at: 'bhull', style: 'b', big: 1 },
  { t0: 8.0, t1: 10.8, text: 'DRIBBLE OUT = +1', at: [12.5, 1.5], style: 'g', ground: 1 },
  { t0: 14.2, t1: 15.6, text: 'PRESS', at: 'B1', style: 'ybg' },
  { t0: 14.8, t1: 16.3, text: 'TRAPPED', at: 'R4', style: 'r' },
  { t0: 16.6, t1: 18.6, text: 'WON IT!', at: 'B2', style: 'g' },
  { t0: 20.2, t1: 22.6, text: 'CURVED RUN', at: 'B1', style: 'ybg' },
  { t0: 22.0, t1: 23.6, text: 'BACK PASS CUT', at: 'R3', style: 'r' },
  { t0: 24.6, t1: 27.5, text: 'CUT THE LANE', at: 'B2', style: 'ybg' },
  { t0: 29.0, t1: 32.6, text: 'STAY COMPACT', at: 'bhull', style: 'ybg' },
  { t0: 33.8, t1: 36.8, text: 'FORCE IT WIDE', at: 'B3', style: 'ybg' },
  { t0: 38.8, t1: 39.8, text: 'BAD TOUCH', at: 'R4', style: 'r' },
  { t0: 39.6, t1: 41.6, text: 'PRESS TOGETHER', at: 'bhull', style: 'ybg' },
  { t0: 42.3, t1: 44.4, text: 'GO!', at: 'B1', style: 'g' },
  { t0: 50.8, t1: 53.0, text: 'WON IN 5 PASSES', at: 'B3', style: 'g' },
];

  const HEADERS = [
  { t0: 0, t1: 4.6, hook: ['How to defend', 'the 6v3 triangle rondo'] },
  { t0: 4.6, t1: 11.0, label: 'STEP 1', title: 'The Job', seg: [3, 0] },
  { t0: 11.0, t1: 19.5, label: 'STEP 2', title: 'Set the Trap', seg: [3, 1] },
  { t0: 19.5, t1: 24.0, label: 'DEFENDING POINT 1', title: 'Press the Ball', seg: [6, 0] },
  { t0: 24.0, t1: 28.5, label: 'DEFENDING POINT 2', title: 'Cut the Lane', seg: [6, 1] },
  { t0: 28.5, t1: 33.0, label: 'DEFENDING POINT 3', title: 'Stay Compact', seg: [6, 2] },
  { t0: 33.0, t1: 37.5, label: 'DEFENDING POINT 4', title: 'Force It Wide', seg: [6, 3] },
  { t0: 37.5, t1: 42.0, label: 'DEFENDING POINT 5', title: 'Read the Trigger', seg: [6, 4] },
  { t0: 42.0, t1: 46.5, label: 'DEFENDING POINT 6', title: 'Win It & Go', seg: [6, 5] },
  { t0: 46.5, t1: 54.3, label: 'STEP 3', title: 'Make It Harder', seg: [3, 2] },
];

  const CAPS = [
  [0.2, 2.3, 'CAN\'T WIN THE BALL IN THE *RONDO?*'],
  [2.3, 4.6, 'HERE\'S HOW 3 {DEFENDERS} DO IT.'],
  [4.9, 7.8, '3 {BLUES} VS 6 ON THE BALL.'],
  [7.8, 10.85, 'WIN IT, THEN [DRIBBLE] [OUT] TO SCORE.'],
  [11.2, 14.2, 'WAIT FOR THE BALL TO GO *WIDE...*'],
  [14.2, 16.4, 'PRESS. CUT THE LANES. *TRAP.*'],
  [16.5, 19.3, 'WON IT. [DRIBBLE] [OUT.] +1.'],
  [19.7, 23.95, 'CLOSEST MAN *PRESSES.* FAST, CURVED RUN.'],
  [24.2, 28.45, 'STAND IN THE LANE. *CUT* ONE OPTION.'],
  [28.6, 32.95, 'STAY *COMPACT.* NEVER MORE THAN 8 M APART.'],
  [33.1, 37.45, 'SHOW HIM *OUTSIDE.* USE THE LINE.'],
  [37.6, 41.95, 'BAD TOUCH? *ALL* *THREE* PRESS TOGETHER.'],
  [42.1, 46.45, 'WIN IT, LOOK UP, [GO.] FIRST THOUGHT: OUT.'],
  [46.6, 50.4, 'WIN IT IN *6* *PASSES* = 2 POINTS.'],
  [50.5, 54.2, 'ROTATE DEFENDERS EVERY *90* *SECONDS.*'],
];

  const outro = { title: "Defend the Rondo", pills: ['3 DEFENDERS', '25 × 25 M', '90 S ROTATION'], items: ['Closest man presses fast', 'Curve your run', 'Cut a passing lane', 'Stay compact, max 8 m', 'Force it wide, use the line', 'Bad touch = press together'] };
  const vo = [
 [
  0.2,
  "Can't win the ball in the rondo?"
 ],
 [
  2.3,
  "Here's how three defenders do it."
 ],
 [
  4.9,
  "Three blues against six on the ball."
 ],
 [
  7.8,
  "Win it, then dribble out to score."
 ],
 [
  11.2,
  "Wait for the ball to go wide."
 ],
 [
  14.2,
  "Press. Cut the lanes. Trap."
 ],
 [
  16.5,
  "Won it. Dribble out, plus one."
 ],
 [
  19.7,
  "The closest man presses, with a fast, curved run."
 ],
 [
  24.2,
  "Stand in the lane and cut one option."
 ],
 [
  28.6,
  "Stay compact. Never more than eight metres apart."
 ],
 [
  33.1,
  "Show him outside and use the line."
 ],
 [
  37.6,
  "Bad touch? All three press together."
 ],
 [
  42.1,
  "Win it, look up, and go. First thought: out."
 ],
 [
  46.6,
  "Win it within six passes for two points."
 ],
 [
  50.5,
  "Rotate defenders every ninety seconds."
 ],
 [
  54.8,
  "Save this for your next session, and follow for more drills."
 ]
];
  const ig = {
 "caption": "How to DEFEND the 6v3 rondo: 3 defenders, 1 plan 🛡️⚽\n\nSetup: 25×25 m grid · 3 defenders vs 6 on the ball · rotate every 90 s\nWin the ball, then dribble out of the grid to score.\n\nDefending points:\n1️⃣ Closest man presses: fast, curved run\n2️⃣ Stand in the lane, cut one option\n3️⃣ Stay compact, never more than 8 m apart\n4️⃣ Force it wide, use the line\n5️⃣ Bad touch? All three press together\n6️⃣ Win it, look up, go: first thought is out\n\nProgression: win it within 6 passes = 2 points.\n\n💾 Save this for your next session & share it with your coaching staff.\n📲 More drills in the Small Sided Games Practice app (link in bio).",
 "hashtags": [
  "defending",
  "pressing",
  "rondo",
  "smallsidedgames",
  "footballcoaching",
  "soccercoach",
  "grassrootsfootball",
  "footballdrills",
  "soccerdrills",
  "coachingtips"
 ],
 "cover_ms": 3000
};

  return { id: "defend-rondo-6v3", title: "How to Defend the 6v3 Rondo", pitch, cones, overlay, triLive, facing, boards: ["SMALL-SIDED GAMES", "DEFENDING", "PRESSING", "RONDO"],
    SNAP, KF, PASSES, CAM, CUTS, OVR, TEAM, PIDS, FIELD, ATT, BLU, TAGS, HEADERS, CAPS, outro, vo, ig, counter: null, FLASH: CUTS };
}
