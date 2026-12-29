// Drill (Bahasa Indonesia): Transition Phase – Defensive Transition – Defensive Recovery
// Source: Small Sided Games app video "Transition Phase / Defensive Transition / Defensive Recovery".
// Area x±15 (30 m wide), z from -20 (big goal + keeper) to +12 (line with 2 mini goals).
// Orange defenders start behind the line (z 12..20) and must sprint back; grey attackers attack the big goal.
// Orange win the ball? Counter into one of the 2 mini goals.
export default function (E) {
  const { lerp, ease, easeOut, env, clamp, norm } = E;

  const QUEUE = { QG1: [17.2, -1.5], QG2: [17.6, 0.6], QO1: [16.8, 15.2], QO2: [17.6, 17], CO: [-16.6, 1], GK: [0, -19] };
  const SET = { G1: [-6, 2], G2: [0, 3], G3: [6, 2], O1: [-3, 16], O2: [4, 16], O3: [10, 18.5] };

  const SNAP = [
    // HOOK: orange sprints back, gets goal-side and wins it
    [0, { G1: [-2, 3], O1: [3, 11], G2: [6, 4], G3: [-8, 5], O2: [9, 17], O3: [10, 18.5], ...QUEUE }],
    [1.5, { G1: [-1.6, -1.5], O1: [1.2, 0.5], G2: [5.5, -1] }], [2.6, { G1: [-1.2, -4.8], O1: [-0.4, -6.6] }],
    [3.4, { G1: [-1.0, -6.0], O1: [-0.8, -7.0] }], [3.8, { O1: [-0.9, -6.8], G1: [-1.0, -6.2] }],
    [4.59, { O1: [-3, -3.4], G1: [-1.4, -6.6], G2: [5, -3] }],
    // SETUP
    [4.6, { ...SET, ...QUEUE }, 'J'], [12.9, { ...SET }],
    // LEVEL 1: 3v2
    [13.3, { G1: [-6, 1.8] }], [13.6, { G1: [-6, 1.2], O1: [-3, 15.4], O2: [4, 15.4] }],
    [15.0, { G1: [-4.5, -5], G2: [0.5, -4], G3: [5.5, -4.5], O1: [-1.5, 0], O2: [3.5, 1] }],
    [16.3, { G1: [-4, -10], G2: [0.8, -9], G3: [6, -10.5], O1: [-1, -8], O2: [3.6, -8.6] }],
    [17.0, { G3: [5.8, -12], O2: [4.4, -11.4] }], [18.39, { G3: [5, -13], O2: [4.4, -12.6], G1: [-3.6, -11], G2: [0.6, -11], O1: [-1, -10] }],
    // LEVEL 2: 3v3 (third defender starts later)
    [18.4, { ...SET }, 'J'], [18.9, { G1: [-6, 1.8] }], [19.4, { O3: [10, 18.5], O1: [-3, 14.4], O2: [4, 14.4] }],
    [20.6, { G1: [-4.5, -5.2], G2: [0, -5], G3: [5.5, -5], O1: [-3.6, -7.2], O2: [1, -8], O3: [6.2, 3] }],
    [21.2, { G1: [-4.3, -5.8], O1: [-4, -6.3], O3: [5.6, 0.8] }], [21.8, { O1: [-4.4, -4.2], O3: [5.4, 0.4], G1: [-4.2, -6.6] }],
    [22.8, { O3: [6, 8], O1: [-4, -1], G3: [5.4, -1], G2: [0.4, -2] }], [23.99, { O3: [6, 9.6], O1: [-3.8, 0.6], G3: [5.4, 2.4], G2: [0.6, 0], G1: [-4, -3] }],
    // CP1: react straight away
    [24.0, { G1: [-4, 3], G2: [1, 4], G3: [7, 3], O1: [0, 16], O2: [6, 16], O3: [10, 18.5] }, 'J'],
    [24.4, { G1: [-4, 2.6], O1: [0, 15.8] }], [25.8, { O1: [0, 4], O2: [5.6, 13], G1: [-3.6, 0.4] }],
    [27.2, { O1: [-1.5, -4], G1: [-3, -2], O2: [4.4, 2], G2: [1, 0], G3: [6.6, 0] }], [28.49, { O1: [-2.2, -6], G1: [-2.8, -4], O2: [4, -3] }],
    // CP2: run to the goal side, not to the ball
    [28.5, { G1: [-6, 4], G2: [1, 4], G3: [7, 4], O1: [5, 16], O2: [8, 18.5] }, 'J'],
    [30.2, { O1: [1.5, 4], G1: [-5.8, 1.6] }], [32.0, { O1: [-2.5, -6], G1: [-5.2, -2.4] }], [32.99, { O1: [-4, -7], G1: [-5, -4] }],
    // CP3: protect the middle first
    [33.0, { G1: [-8, 0], G2: [0, 2], G3: [8, 1], O1: [-2, 15], O2: [3, 15] }, 'J'],
    [36.0, { O1: [-1.5, -6], O2: [2, -7], G1: [-8, -6], G2: [0, -4], G3: [8, -5] }], [37.49, { O1: [-3, -8], O2: [1.6, -9], G1: [-8, -8], G2: [0, -6], G3: [8, -7] }],
    // CP4: nearest man delays, does not dive in
    [37.5, { G1: [-3, 2], G2: [4, 3], G3: [9, 4], O1: [-1, -6], O2: [5, 14] }, 'J'],
    [40.0, { G1: [-2.7, -1.6], O1: [-2.2, -4.2] }], [41.5, { O2: [3, -4.5], G2: [3.6, -1] }], [41.99, { G1: [-2.6, -2.6], O1: [-2.4, -4.8], O2: [2.6, -5.4] }],
    // CP5: talk and mark the runners
    [42.0, { G1: [-4, -2], G2: [1, -3], G3: [6, -2.5], O1: [-3.4, -4.8], O2: [0.4, -6.8], O3: [5, -7] }, 'J'],
    [46.49, { G1: [-3.4, -4.2], O1: [-3.2, -5.8], G2: [1.5, -6], O2: [1, -7.6], G3: [6, -6], O3: [5.4, -7.8] }],
    // CP6: win it, counter into a mini goal
    [46.5, { G1: [-3.4, -4.2], O1: [-3.2, -5.8], G2: [1.5, -6], O2: [1, -7.6], G3: [6, -6], O3: [5.4, -7.8] }, 'J'],
    [47.3, { G1: [-3.3, -4.8], O1: [-3.3, -5.4] }], [48.0, { O1: [-3.8, -3.2], O2: [-0.5, -2], G1: [-3.1, -5.6] }],
    [48.4, { O2: [-1.5, 1] }], [49.2, { O2: [-4.4, 8], O1: [-3.4, 1], G2: [0, -1], G1: [-3, -2] }],
    [50.49, { O2: [-4.8, 9.6], O1: [-3.2, 3], G2: [-0.6, 2.4], G1: [-3, 0], G3: [5, -3], O3: [4, -2] }],
    // PROGRESSION: defenders start further back
    [50.5, { ...SET, O1: [-3, 19.6], O2: [4, 19.6] }, 'J'], [50.9, { G1: [-6, 1.8] }], [51.1, { O1: [-3, 19.4], O2: [4, 19.4] }],
    [53.5, { G1: [-4.4, -6], G2: [0.5, -6.5], G3: [5.5, -6], O1: [-2, 4], O2: [3, 5] }],
    [60, { G1: [-4.2, -7], G2: [0.5, -7.4], G3: [5.6, -7], O1: [-2, 1.5], O2: [3, 2.4], O3: [10, 18.5], ...QUEUE }],
  ];
  const KF = {};
  for (const [t, pos, j] of SNAP) for (const [id, p] of Object.entries(pos)) {
    const k = (KF[id] = KF[id] || []);
    if (j && k.length) { const last = k[k.length - 1]; if (last[0] < t - 0.011) k.push([t - 0.01, last[1], last[2]]); }
    k.push(j ? [t, p[0], p[1], 'J'] : [t, p[0], p[1]]);
  }
  const ATT = ['G1', 'G2', 'G3'], BLU = [];
  const PIDS = ['G1', 'G2', 'G3', 'O1', 'O2', 'O3', 'GK', 'CO', 'QG1', 'QG2', 'QO1', 'QO2'];
  const FIELD = ['G1', 'G2', 'G3', 'O1', 'O2', 'O3', 'GK'];
  const TEAM = { G1: 'gry', G2: 'gry', G3: 'gry', QG1: 'gry', QG2: 'gry', O1: 'ora', O2: 'ora', O3: 'ora', QO1: 'ora', QO2: 'ora', GK: 'gk1', CO: 'staff' };
  const CUTS = [4.6, 12.9, 18.4, 24.0, 28.5, 33.0, 37.5, 42.0, 46.5, 50.5];
  const PASSES = [
    [0, 'G1', { cut: 1 }], [3.8, 'O1', { nl: 1 }],
    [4.6, 'CO', { cut: 1 }],
    [12.9, 'CO', { cut: 1 }], [13.3, 'G1'], [15.0, 'G2'], [16.3, 'G3'], [17.1, null, { shot: [-2.6, -20.6, 1.1], speed: 20 }],
    [18.4, 'CO', { cut: 1 }], [18.9, 'G1'], [21.2, 'O1', { nl: 1 }], [21.8, 'O3'], [22.9, null, { shot: [6.2, 12.9, 0.4], speed: 18 }],
    [24.0, 'CO', { cut: 1 }], [24.4, 'G1'],
    [28.5, 'G1', { cut: 1 }],
    [33.0, 'G1', { cut: 1 }],
    [37.5, 'G1', { cut: 1 }],
    [42.0, 'G1', { cut: 1 }],
    [46.5, 'G1', { cut: 1 }], [47.3, 'O1', { nl: 1 }], [48.0, 'O2'], [49.3, null, { shot: [-6.2, 12.9, 0.4], speed: 18 }],
    [50.5, 'CO', { cut: 1 }], [50.9, 'G1'],
  ].map(p => ({ t: p[0], to: p[1], ...(p[2] || {}) }));
  const OVR = {};
  const CAM = [
    [0, -1, -1, 50, 46, -8], [4.5, -1, -3, 48, 44, 0],
    [4.6, 0, 3, 76, 50, 0, 'J'], [12.6, 0, 3, 74, 50, 4],
    [12.9, 0, 2, 66, 47, 0, 'J'], [15.5, 0, -4, 60, 45, -4], [18.3, 1, -8, 58, 45, -6],
    [18.4, 0, 2, 66, 47, 0, 'J'], [21.0, 0, -3, 60, 45, 0], [23.9, 2, 3, 60, 45, 4],
    [24.0, 0, 4, 60, 46, 0, 'J'], [28.4, -1, -1, 54, 45, 0],
    [28.5, 0, 6, 60, 46, 0, 'J'], [32.9, -2, 0, 54, 45, 4],
    [33.0, 0, 3, 64, 47, 0, 'J'], [37.4, 0, -4, 60, 46, 4],
    [37.5, 0, 2, 56, 45, 0, 'J'], [41.9, 0, -2, 52, 44, 0],
    [42.0, 0, -4, 50, 44, 4, 'J'], [46.4, 0, -5, 48, 44, 0],
    [46.5, 0, -3, 52, 45, 0, 'J'], [50.4, -2, 4, 56, 45, 4],
    [50.5, 0, 3, 70, 48, 0, 'J'], [54.0, 0, 0, 72, 49, 4], [60, 0, 0, 84, 55, 14],
  ];

  const pitch = { lines: 'none', goalList: [
    { x: 0, z: -20, sz: -1 },
    { x: -6, z: 12, sz: 1, hw: 1.5, gh: 1.0, dp: 0.9 }, { x: 6, z: 12, sz: 1, hw: 1.5, gh: 1.0, dp: 0.9 } ] };
  const cones = t => [[-15, -20], [15, -20], [-15, 12], [15, 12], [-15, 20], [15, 20], [-15, -4], [15, -4]];

  function overlay(t, f, O) {
    const { oLine, oPoly, oRing, oArrow, P, hexA, C, ballState } = O;
    const GRY = '#e9edf2', ORA = '#ff8a3d', YEL = C.yellow;
    // pitch: area, box, recovery line, start zone
    oLine([[-15, -20], [15, -20], [15, 12], [-15, 12], [-15, -20]], '#ffffff', 0.12, 0.9);
    oLine([[-10, -20], [-10, -9], [10, -9], [10, -20]], '#ffffff', 0.1, 0.75);
    oLine([[-4.5, -20], [-4.5, -16], [4.5, -16], [4.5, -20]], '#ffffff', 0.08, 0.6);
    oLine([[-15, 12], [-15, 20], [15, 20], [15, 12]], '#ffffff', 0.08, 0.5, [0.6, 0.45]);
    // setup highlights
    oPoly([[-15, 12], [15, 12], [15, 20], [-15, 20]], hexA(ORA, 0.16), env(t, 9.9, 12.9, 0.3), ORA, 0.12);
    const aG = env(t, 7.4, 10.1, 0.3) * (0.6 + 0.3 * Math.sin(t * 7));
    if (aG > 0) for (const x of [-6, 6]) oRing(x, 12, 2.2, YEL, aG, 0.14, 0.12);
    oPoly([[-15, -20], [15, -20], [15, 12], [-15, 12]], hexA(GRY, 0.1), env(t, 4.9, 7.6, 0.3), null);
    for (const id of ['G1', 'G2', 'G3']) oRing(...P(id, f), 0.95, GRY, env(t, 5.0, 12.9, 0.3));
    for (const id of ['O1', 'O2', 'O3']) oRing(...P(id, f), 0.95, ORA, env(t, 5.0, 12.9, 0.3));
    // ball holder ring
    const bs = ballState(t);
    if (bs.h && t > 12.9 && t < 54.2 && !['CO', 'GK'].includes(bs.h)) { const [x, z] = P(bs.h, f); oRing(x, z, 0.9, '#ffffff', 0.85 * env(t, 12.9, 54.2, 0.4), 0.12, 0.14); }
    // pass / shot lines
    for (const p of PASSES) {
      if (p.cut || p.nl) continue;
      const lead = 0.45;
      if (t < p.t - lead || t > p.tA + 1.0) continue;
      const al = Math.min(1, (t - (p.t - lead)) / 0.3, (p.tA + 1.0 - t) / 0.6);
      oArrow(p.a, p.b, p.shot ? '#ffffff' : YEL, al * 0.95, easeOut((t - (p.t - lead)) / (p.tA - p.t + lead)), [0.55, 0.38], 0.15, 0.1);
    }
    // recovery runs (levels)
    for (const [t0, t1, a, b] of [[13.4, 16.0, [-3, 15.4], [-1.2, -6.5]], [13.4, 16.0, [4, 15.4], [3.6, -7]], [19.0, 20.8, [-3, 14.4], [-3.6, -6.4]], [19.0, 20.8, [4, 14.4], [1, -7.2]], [19.5, 21.0, [10, 18.5], [6.2, 3.4]]]) {
      const al = env(t, t0, t1, 0.25); if (al > 0) oArrow(a, b, ORA, al, ease((t - t0) / (t1 - t0 - 0.3)), [0.7, 0.45], 0.2, 0.6);
    }
    // counter into the mini goals
    for (const [t0, t1, x] of [[21.8, 23.9, 6], [48.0, 50.4, -6]]) { const a = env(t, t0, t1, 0.3); if (a > 0) oPoly([[x - 2.6, 10.4], [x + 2.6, 10.4], [x + 2.6, 13.4], [x - 2.6, 13.4]], hexA(ORA, 0.22), a, ORA, 0.12); }
    // CP1: straight away
    oArrow([0, 15.6], [-1.8, -5.4], ORA, env(t, 24.4, 27.6, 0.25), ease((t - 24.4) / 2.6), null, 0.22, 0.5);
    // CP2: wrong (to the ball) vs right (goal side)
    const a2 = env(t, 28.7, 32.8, 0.3);
    if (a2 > 0) { oArrow([5, 15.4], [-5.4, 4.6], C.red, a2 * 0.9, 1, [0.5, 0.4], 0.15, 0.5); oArrow([5, 15.4], [-3.4, -6.6], YEL, a2, ease((t - 28.7) / 2.4), null, 0.22, 0.6); }
    // CP3: the middle corridor first
    oPoly([[-4.5, -20], [4.5, -20], [4.5, 6], [-4.5, 6]], hexA(YEL, 0.18), env(t, 33.3, 37.3, 0.3), YEL, 0.1);
    // CP4: delay distance + help coming
    const a4 = env(t, 38.0, 41.8, 0.3);
    if (a4 > 0) { oLine([P('O1', f), P('G1', f)], '#ffffff', 0.1, a4 * 0.9, [0.3, 0.25]); oArrow([5, 13.6], [3, -4.6], ORA, env(t, 38.2, 41.6, 0.25), ease((t - 38.2) / 3.2), [0.7, 0.45], 0.2, 0.6); }
    // CP5: marking lines
    const a5 = env(t, 44.0, 46.3, 0.3);
    if (a5 > 0) { oLine([P('O2', f), P('G2', f)], YEL, 0.12, a5, [0.4, 0.3]); oLine([P('O3', f), P('G3', f)], YEL, 0.12, a5, [0.4, 0.3]); }
    // progression: longer runs
    for (const x of [-3, 4]) oArrow([x, 19.4], [x + (x < 0 ? 1 : -1), 4.4], ORA, env(t, 51.0, 54.0, 0.3), ease((t - 51.0) / 2.6), [0.7, 0.45], 0.2, 0.6);
  }

  const TAGS = [
    { t0: 1.0, t1: 2.8, text: 'TRANSISI BERTAHAN!', at: 'O1', style: 'ybg' },
    { t0: 3.9, t1: 4.5, text: 'REBUT!', at: 'O1', style: 'g' },
    { t0: 5.0, t1: 7.6, text: 'AREA SERANG', at: [0, -4], style: 'ybg', ground: 1, big: 1 },
    { t0: 5.2, t1: 7.6, text: 'KIPER', at: 'GK', style: 'd' },
    { t0: 7.6, t1: 10.0, text: '2 GAWANG MINI', at: [0, 8.4], style: 'ybg', ground: 1, big: 1 },
    { t0: 10.0, t1: 12.8, text: 'BEK MULAI DI SINI', at: [0, 16], style: 'o', ground: 1 },
    { t0: 10.2, t1: 12.8, text: 'PELATIH', at: 'CO', style: 'd' },
    { t0: 13.4, t1: 14.9, text: '3 V 2', at: [0, 5.5], style: 'ybg', ground: 1, big: 1 },
    { t0: 17.6, t1: 18.3, text: 'GOL', at: [-2, -17.2], style: 'ybg', ground: 1, big: 1 },
    { t0: 19.5, t1: 20.8, text: 'BEK KETIGA', at: 'O3', style: 'o' },
    { t0: 20.6, t1: 21.2, text: '3 V 3', at: [0, -1.6], style: 'ybg', ground: 1, big: 1 },
    { t0: 21.3, t1: 22.2, text: 'REBUT!', at: 'O1', style: 'g' },
    { t0: 23.1, t1: 23.95, text: '+1', at: [6, 9.6], style: 'ybg', ground: 1, big: 1 },
    { t0: 24.5, t1: 26.3, text: 'LANGSUNG LARI', at: 'O1', style: 'ybg' },
    { t0: 26.5, t1: 28.3, text: 'SPRINT PENUH', at: 'O1', style: 'ybg' },
    { t0: 29.0, t1: 32.8, text: 'SALAH', at: [-3.2, 7.2], style: 'r', ground: 1 },
    { t0: 30.4, t1: 32.8, text: 'BENAR', at: [0.2, -3.4], style: 'g', ground: 1 },
    { t0: 34.0, t1: 37.3, text: 'TENGAH DULU', at: [0, -12.4], style: 'ybg', ground: 1, big: 1 },
    { t0: 38.0, t1: 40.0, text: 'TUNDA', at: 'O1', style: 'ybg' },
    { t0: 40.1, t1: 41.9, text: 'BANTUAN DATANG', at: 'O2', style: 'o' },
    { t0: 42.3, t1: 44.2, text: 'BICARA!', at: 'O1', style: 'ybg' },
    { t0: 44.2, t1: 46.3, text: 'TANDAI', at: 'O2', style: 'ybg' },
    { t0: 44.4, t1: 46.3, text: 'TANDAI', at: 'O3', style: 'ybg' },
    { t0: 47.4, t1: 48.3, text: 'REBUT!', at: 'O1', style: 'g' },
    { t0: 48.5, t1: 50.3, text: 'SERANG BALIK', at: [-6, 9.2], style: 'ybg', ground: 1 },
    { t0: 51.0, t1: 54.0, text: 'MULAI LEBIH JAUH', at: [0, 17.6], style: 'o', ground: 1 },
  ];
  const HEADERS = [
    { t0: 0, t1: 4.6, hook: ['Bola hilang?', 'Transisi bertahan secepatnya'] },
    { t0: 4.6, t1: 12.9, label: 'LANGKAH 1', title: 'Persiapan', seg: [4, 0] },
    { t0: 12.9, t1: 18.4, label: 'LEVEL 1', title: 'Pulih 3v2', seg: [4, 1] },
    { t0: 18.4, t1: 24.0, label: 'LEVEL 2', title: 'Pulih 3v3', seg: [4, 2] },
    { t0: 24.0, t1: 28.5, label: 'POIN KUNCI 1', title: 'Reaksi Cepat', seg: [6, 0] },
    { t0: 28.5, t1: 33.0, label: 'POIN KUNCI 2', title: 'Lari ke Sisi Gawang', seg: [6, 1] },
    { t0: 33.0, t1: 37.5, label: 'POIN KUNCI 3', title: 'Lindungi Tengah', seg: [6, 2] },
    { t0: 37.5, t1: 42.0, label: 'POIN KUNCI 4', title: 'Recovery Defensive', seg: [6, 3] },
    { t0: 42.0, t1: 46.5, label: 'POIN KUNCI 5', title: 'Bicara & Tandai', seg: [6, 4] },
    { t0: 46.5, t1: 50.5, label: 'POIN KUNCI 6', title: 'Rebut, Serang Balik', seg: [6, 5] },
    { t0: 50.5, t1: 54.3, label: 'PROGRESI', title: 'Tambah Tantangan', seg: [4, 3] },
  ];
  const CAPS = [
    [0.2, 2.3, 'BOLA HILANG, TIMMU *TERLAMBAT* PULANG?'],
    [2.3, 4.5, 'LATIH *TRANSISI* *BERTAHAN* (TRANSITION DEFENSIVE).'],
    [4.9, 7.5, 'AREA [30×32] M, 1 GAWANG DAN KIPER.'],
    [7.5, 10.0, '2 [GAWANG] [MINI] DI GARIS TENGAH.'],
    [10.0, 12.8, 'BEK *ORANYE* MULAI DI BELAKANG GARIS.'],
    [13.0, 15.6, 'PELATIH OPER KE 3 PENYERANG. 2 BEK TRANSISI BERTAHAN.'],
    [15.7, 18.3, 'PENYERANG MENCOBA MENCETAK GOL.'],
    [18.5, 21.0, 'BEK KETIGA MASUK SEDIKIT TERLAMBAT. JADI *3V3.*'],
    [21.1, 23.95, 'BEK MEREBUT? GOL DI [GAWANG] [MINI] = +1.'],
    [24.2, 28.45, 'BOLA HILANG? *LANGSUNG* LARI, JANGAN JALAN.'],
    [28.6, 32.95, 'LARI KE *SISI* *GAWANG,* BUKAN KE ARAH BOLA.'],
    [33.1, 37.45, 'TUTUP [TENGAH] DULU, BARU KEJAR BOLA.'],
    [37.6, 41.95, 'PEMAIN TERDEKAT *TUNDA,* LALU RECOVERY DEFENSIVE.'],
    [42.1, 46.45, 'BICARA. TANDAI PENYERANG YANG LARI.'],
    [46.6, 50.45, 'REBUT BOLA, SERANG [GAWANG] [MINI.]'],
    [50.6, 54.2, 'TERLALU MUDAH? BEK MULAI LEBIH *JAUH.*'],
  ];
  const outro = { title: 'Transisi Bertahan', pills: ['3V3 + KIPER', '30 × 32 M', '6 × 3 MENIT'],
    items: ['Bola hilang? Langsung lari', 'Lari ke sisi gawang', 'Lindungi tengah dulu', 'Tunda, recovery defensive', 'Bicara & tandai pelari', 'Rebut, serang gawang mini'] };

  const SL = 1.3;
  const vo = [
    [0.2, 'Bola hilang, tapi timmu terlambat pulang?'],
    [2.4, 'Latih transisi bertahan, atau transition defensive.'],
    [4.9, 'Area tiga puluh kali tiga puluh dua meter, satu gawang dan kiper.'],
    [7.6, 'Dua gawang mini di garis tengah.'],
    [10.0, 'Bek oranye mulai di belakang garis itu.'],
    [13.0, 'Pelatih mengoper ke tiga penyerang. Dua bek langsung transisi bertahan.'],
    [15.9, 'Penyerang mencoba mencetak gol.'],
    [18.5, 'Level dua: bek ketiga masuk sedikit terlambat. Tiga lawan tiga.'],
    [21.4, 'Bek merebut bola? Cetak gol di gawang mini, satu poin.'],
    [24.2, 'Poin pertama. Bola hilang? Langsung lari, jangan jalan.'],
    [28.6, 'Poin kedua. Lari ke sisi gawang, bukan ke arah bola.'],
    [33.1, 'Poin ketiga. Tutup area tengah dulu, baru kejar bola.'],
    [37.6, 'Poin keempat. Pemain terdekat menunda, lalu recovery defensive.'],
    [42.1, 'Poin kelima. Saling bicara, dan tandai penyerang yang lari.'],
    [46.6, 'Poin keenam. Rebut bola, langsung serang gawang mini.'],
    [50.6, 'Terlalu mudah? Bek mulai dari posisi lebih jauh.'],
    [54.8, 'Simpan video ini untuk sesi latihan berikutnya, dan ikuti untuk materi lainnya.'],
  ].map(([t, x]) => [Math.round(t * SL * 100) / 100, x]);

  const ig = {
    caption: `Transisi Bertahan (Transition Defensive): latihan setelah bola hilang 🔁🛡️

Persiapan: area 30×32 m · 1 gawang + kiper · 2 gawang mini di garis tengah · bek mulai di belakang garis · 6 × 3 menit
Level 1 – 3v2: pelatih oper ke 3 penyerang, 2 bek langsung transisi bertahan.
Level 2 – 3v3: bek ketiga masuk sedikit terlambat. Bek merebut bola? Gol di gawang mini = +1.

Poin kunci:
1️⃣ Bola hilang? Langsung lari, jangan jalan
2️⃣ Lari ke sisi gawang, bukan ke arah bola
3️⃣ Tutup area tengah dulu, baru kejar bola
4️⃣ Pemain terdekat menunda, lalu recovery defensive
5️⃣ Saling bicara, tandai penyerang yang lari
6️⃣ Rebut bola, langsung serang gawang mini

Progresi: bek mulai dari posisi lebih jauh.

💾 Simpan untuk sesi latihan berikutnya & bagikan ke tim pelatihmu.
📲 Materi lain ada di aplikasi Small Sided Games Practice (link di bio).`,
    hashtags: ['transisi', 'transisibertahan', 'defensivetransition', 'latihansepakbola', 'smallsidedgames', 'pelatihsepakbola', 'sepakbolaindonesia', 'latihanbola', 'footballdrills', 'coachingtips'],
    cover_ms: 3000,
  };

  return {
    id: 'defensive-recovery-id', title: 'Transisi Bertahan', pitch, cones, overlay,
    slow: 1.3, look: 'day', camElev: 10, startHolder: 'G1',
    kits: { gry: { shirt: '#a3a9b2', shorts: '#2a2d33', socks: '#2a2d33' }, ora: { shirt: '#ff7a2f', shorts: '#2a2d33', socks: '#2a2d33' } },
    text: { passes: 'UMPAN', point: '+1 POIN', card: 'KARTU SESI', save: 'SIMPAN', save2: ' UNTUK SESI', save3: 'LATIHAN BERIKUTNYA.', more: 'Materi lain: aplikasi Small Sided Games Practice' },
    boards: ['TRANSISI BERTAHAN', 'SMALL-SIDED GAMES', 'TRANSITION DEFENSIVE', 'LATIHAN SEPAK BOLA'],
    SNAP, KF, PASSES, CAM, CUTS, OVR, TEAM, PIDS, FIELD, ATT, BLU, TAGS, HEADERS, CAPS, outro, vo, ig, counter: null,
  };
}
