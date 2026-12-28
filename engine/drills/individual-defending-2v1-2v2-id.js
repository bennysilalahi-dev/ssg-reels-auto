// Drill (Bahasa Indonesia): Individual Defending 2v1 to 2v2 (+4 mini goals)
// Source: Small Sided Games app, video 12 "Individual Defending 2v1 To 2v2 (+4 Gawang Mini)".
// Area x±10 (20 m wide), z±12.5 (25 m long). Two mini goals at each end (x = ±5).
// A1, A2 = grey attackers (attack the top goals, z = -12.5). D1, D2 = yellow defenders.
// S1 / S2 = blue servers behind the goals ("+2"). QA*/QD* = waiting queues, CO = coach.
export default function (E) {
  const { lerp, ease, easeOut, env, clamp, norm } = E;

  const QUEUE = { QA1: [-12.6, 3], QA2: [-12.6, 5], QD1: [12.8, -3.4], QD2: [12.8, -5.4], CO: [-13.4, -9.5] };
  const SET = { A1: [-3, 8], A2: [4, 8.5], D1: [0, -6], D2: [11.2, -1.4], S1: [0, -14.2], S2: [0, 14.2] };

  const SNAP = [
    // HOOK: 2v1, the defender jockeys and wins it
    [0, { A1: [-2, 6], A2: [5, 5], D1: [0, -4], D2: [11.2, -1.4], S1: [0, -14.2], S2: [0, 14.2], ...QUEUE }],
    [1.2, { A1: [-1.5, 2.2], D1: [-0.8, -1.6] }], [2.2, { A1: [-1.1, 0.7], D1: [-0.9, -0.6], A2: [6, -1] }],
    [3.0, { A1: [-1.0, 0.4], D1: [-0.8, 0.0] }], [3.6, { D1: [-1.6, 2.6], A1: [-1.6, -0.2] }],
    [4.59, { D1: [-3, 6], A1: [-2, 1.5], A2: [4, 1] }],
    // SETUP
    [4.6, { ...SET }, 'J'], [12.9, { ...SET }],
    // LEVEL 1: 2v1
    [13.4, { A1: [-3, 7.6] }], [15.0, { A1: [-2, 1.5], A2: [5, 0.5], D1: [-0.5, -3.5] }],
    [15.6, { A2: [5.5, -2], A1: [-1.6, 0.2], D1: [0.6, -4.2] }], [16.6, { A2: [6, -7], D1: [3.2, -6.4] }],
    [17.4, { A2: [5.8, -8], A1: [0, -4], D1: [4.2, -7.6] }], [18.39, { A2: [5, -7], A1: [0, -4], D1: [3.6, -7] }],
    // LEVEL 2: 2v2 (second defender comes in from the side)
    [18.4, { ...SET }, 'J'], [19.0, { A1: [-3, 7.4], D2: [11.2, -1.4] }],
    [19.7, { D2: [7.2, -4.2] }], [20.4, { A1: [-2, 1.6], A2: [5, 1], D1: [-1.5, -0.5], D2: [3.4, -5.6] }],
    [21.0, { A1: [-1.9, 0.9], D1: [-1.8, 0.3], D2: [3, -4.4] }], [21.6, { D1: [-2.2, 2.2], A1: [-1.4, -0.4], D2: [3.2, -2.2] }],
    [22.6, { D2: [4.4, 6.2], D1: [-2.5, 3.6], A2: [3.6, 2.6], A1: [-1.8, 1.6] }], [23.99, { D2: [4.6, 8], D1: [-2.5, 4.2], A2: [3.6, 4.6], A1: [-1.8, 2.6] }],
    // CP1: approach fast, then brake
    [24.0, { A1: [-1, 7], A2: [6, 7], D1: [0, -9], D2: [11.2, -1.4] }, 'J'],
    [25.4, { D1: [-0.6, -1.2], A1: [-1, 5.6] }], [26.8, { D1: [-0.8, 0.5], A1: [-0.9, 3.3] }], [28.49, { D1: [-0.9, 0.8], A1: [-1, 2.8] }],
    // CP2: side-on, knees bent (jockeying backwards)
    [28.5, { A1: [-1, 4], D1: [-1, 1.6], A2: [6, 7] }, 'J'], [31.5, { A1: [1, 0.6], D1: [1.2, -1.5] }], [32.99, { A1: [1.5, -0.4], D1: [1.6, -2.4] }],
    // CP3: close the inside, force him outside
    [33.0, { A1: [0, 5], D1: [-0.8, 0.8], A2: [-6, 7] }, 'J'], [34.6, { A1: [4, 2], D1: [3, -0.6] }],
    [36.0, { A1: [7.5, -1], D1: [6.2, -2.6] }], [37.49, { A1: [8.6, -2], D1: [7.6, -3.2] }],
    // CP4: 2v1, delay and close the passing lane
    [37.5, { A1: [-3, 6], A2: [4, 6], D1: [0, -3] }, 'J'], [40.0, { A1: [-2.5, 1.5], A2: [4.5, 1], D1: [0.4, -4.6] }],
    [40.6, { A1: [-2.4, 1.2], A2: [4.6, 0.6], D1: [0.5, -4.4] }], [41.99, { A1: [-2, 0.2], A2: [4, 0], D1: [0.2, -3.2] }],
    // CP5: second defender's recovery run, then cover
    [42.0, { A1: [-2, 6], A2: [4.5, 6.5], D1: [-0.5, -3], D2: [10.6, 0] }, 'J'], [43.0, { D2: [7, -4] }],
    [44.0, { D2: [3.8, -5.5], A1: [-1.5, 2], A2: [4.5, 2], D1: [-1.2, 0.3] }], [44.4, { D1: [-1.3, 0.6] }],
    [46.49, { A1: [-1.5, 1.6], A2: [4, 1.5], D1: [-1.4, -0.1], D2: [1.6, -3.4] }],
    // CP6: win it, attack straight away
    [46.5, { A1: [-1.5, 2.4], A2: [4, 2], D1: [-1.3, 0.2], D2: [1.6, -3.4] }, 'J'],
    [47.4, { A1: [-1.4, 1.2], D1: [-1.3, 0.6] }], [48.2, { D1: [-2, 3.4], A1: [-1.4, 0.4], D2: [2.8, 1.5] }],
    [48.6, { D2: [3.2, 3.2], A2: [3.2, 1] }], [49.3, { D2: [4, 6.6], D1: [-2.4, 4.6], A1: [-1.8, 2.4], A2: [3, 3.6] }],
    [50.49, { D2: [4.4, 8], D1: [-2.4, 5.2], A1: [-1.8, 3.4], A2: [3, 5] }],
    // PROGRESSION: second defender starts further away
    [50.5, { A1: [-3, 7], A2: [4, 7], D1: [0, -5], D2: [11, -11] }, 'J'],
    [53.0, { A1: [-2.5, 1.2], A2: [4.5, 1], D1: [-1, -2] }], [53.5, { D2: [4, -7] }],
    [60, { A1: [-2.4, 0.8], A2: [4.6, 0.4], D1: [-1.1, -1.6], D2: [3.6, -6], S1: [0, -14.2], S2: [0, 14.2], ...QUEUE }],
  ];
  const KF = {};
  for (const [t, pos, j] of SNAP) for (const [id, p] of Object.entries(pos)) {
    const k = (KF[id] = KF[id] || []);
    if (j && k.length) { const last = k[k.length - 1]; if (last[0] < t - 0.011) k.push([t - 0.01, last[1], last[2]]); }
    k.push(j ? [t, p[0], p[1], 'J'] : [t, p[0], p[1]]);
  }
  const ATT = ['A1', 'A2'], BLU = [];
  const PIDS = ['A1', 'A2', 'D1', 'D2', 'S1', 'S2', 'QA1', 'QA2', 'QD1', 'QD2', 'CO'];
  const FIELD = ['A1', 'A2', 'D1', 'D2', 'S1', 'S2'];
  const TEAM = { A1: 'gry', A2: 'gry', QA1: 'gry', QA2: 'gry', D1: 'yel', D2: 'yel', QD1: 'yel', QD2: 'yel', S1: 'srv', S2: 'srv', CO: 'staff' };
  const CUTS = [4.6, 12.9, 18.4, 24.0, 28.5, 33.0, 37.5, 42.0, 46.5, 50.5];
  const GT = [-5.2, -13.3, 0.45], GT2 = [5.3, -13.3, 0.45], GB = [-5.2, 13.3, 0.45], GB2 = [5.3, 13.3, 0.45];
  const PASSES = [
    [0, 'A1', { cut: 1 }], [3.0, 'D1', { nl: 1 }],
    [4.6, 'S2', { cut: 1 }],
    [12.9, 'S2', { cut: 1 }], [13.4, 'A1'], [15.6, 'A2'], [16.9, null, { shot: GT2, speed: 18 }],
    [18.4, 'S2', { cut: 1 }], [19.0, 'A1'], [21.0, 'D1', { nl: 1 }], [21.7, 'D2'], [22.8, null, { shot: GB2, speed: 18 }],
    [24.0, 'A1', { cut: 1 }],
    [28.5, 'A1', { cut: 1 }],
    [33.0, 'A1', { cut: 1 }],
    [37.5, 'A1', { cut: 1 }], [40.6, 'D1', { nl: 1, speed: 9 }],
    [42.0, 'A1', { cut: 1 }],
    [46.5, 'A1', { cut: 1 }], [47.4, 'D1', { nl: 1 }], [48.3, 'D2'], [49.4, null, { shot: GB2, speed: 18 }],
    [50.5, 'A1', { cut: 1 }],
  ].map(p => ({ t: p[0], to: p[1], ...(p[2] || {}) }));
  const OVR = {};
  const CAM = [
    [0, -1, 1, 44, 44, -8], [4.5, -1, 3, 42, 42, 0],
    [4.6, 0, 0, 60, 48, 0, 'J'], [12.6, 0, 0, 58, 48, 4],
    [12.9, 0, 3, 52, 45, 0, 'J'], [15.5, 1, -1, 48, 43, -4], [18.3, 3, -5, 48, 43, -6],
    [18.4, 0, 2, 52, 45, 0, 'J'], [21.0, 0, 0, 48, 43, 0], [23.9, 2, 5, 48, 43, 4],
    [24.0, 0, -1, 44, 43, 0, 'J'], [28.4, -0.5, 2, 38, 41, 0],
    [28.5, 0, 1.5, 38, 41, 0, 'J'], [32.9, 1, -0.5, 38, 41, 4],
    [33.0, 1, 2, 42, 42, 0, 'J'], [37.4, 5, -1, 42, 42, 6],
    [37.5, 0, 2, 46, 43, 0, 'J'], [41.9, 0, 0, 44, 43, 0],
    [42.0, 3, 1, 48, 44, 4, 'J'], [46.4, 1, 0, 44, 43, 0],
    [46.5, 0, 0, 44, 43, 0, 'J'], [50.4, 2, 5, 46, 44, 4],
    [50.5, 2, -1, 54, 45, 0, 'J'], [54.0, 0, 0, 58, 47, 4], [60, 0, 0, 70, 54, 14],
  ];

  // side-on stance during coaching point 2
  const facing = (id, t, x, z, ty) => (id === 'D1' && t > 28.6 && t < 33.0) ? ty + 0.62 : ty;

  const pitch = { lines: 'none', goalList: [
    { x: -5, z: -12.5, sz: -1, hw: 1.5, gh: 1.0, dp: 0.9 }, { x: 5, z: -12.5, sz: -1, hw: 1.5, gh: 1.0, dp: 0.9 },
    { x: -5, z: 12.5, sz: 1, hw: 1.5, gh: 1.0, dp: 0.9 }, { x: 5, z: 12.5, sz: 1, hw: 1.5, gh: 1.0, dp: 0.9 } ] };
  const cones = t => [[-10, -12.5], [10, -12.5], [-10, 12.5], [10, 12.5], [-10, 0], [10, 0], [-10, -6.25], [10, 6.25]];

  function overlay(t, f, O) {
    const { og, ox, OS, oLine, oPoly, oRing, oArrow, P, fAt, hexA, C, ballState } = O;
    const GRY = '#e9edf2', YEL = C.yellow;
    // area outline + halfway line
    oLine([[-10, -12.5], [10, -12.5], [10, 12.5], [-10, 12.5], [-10, -12.5]], '#ffffff', 0.12, 0.9);
    oLine([[-10, 0], [10, 0]], '#ffffff', 0.08, 0.5, [0.6, 0.45]);
    // setup highlights
    const aG = env(t, 7.4, 10.1, 0.3) * (0.6 + 0.3 * Math.sin(t * 7));
    if (aG > 0) for (const [x, z] of [[-5, -12.5], [5, -12.5], [-5, 12.5], [5, 12.5]]) oRing(x, z, 2.2, YEL, aG, 0.14, 0.12);
    for (const id of ['S1', 'S2']) oRing(...P(id, f), 0.95, C.blue, env(t, 9.9, 12.9, 0.3));
    for (const id of ['A1', 'A2']) oRing(...P(id, f), 0.95, GRY, env(t, 5.0, 12.9, 0.3));
    for (const id of ['D1', 'D2']) oRing(...P(id, f), 0.95, YEL, env(t, 5.0, 12.9, 0.3));
    // ball holder ring
    const bs = ballState(t);
    if (bs.h && t > 12.9 && t < 54.2 && !['S1', 'S2'].includes(bs.h)) { const [x, z] = P(bs.h, f); oRing(x, z, 0.9, '#ffffff', 0.85 * env(t, 12.9, 54.2, 0.4), 0.12, 0.14); }
    // pass / shot lines
    for (const p of PASSES) {
      if (p.cut || p.nl) continue;
      const lead = 0.45;
      if (t < p.t - lead || t > p.tA + 1.0) continue;
      const al = Math.min(1, (t - (p.t - lead)) / 0.3, (p.tA + 1.0 - t) / 0.6);
      oArrow(p.a, p.b, p.shot ? '#ffffff' : YEL, al * 0.95, easeOut((t - (p.t - lead)) / (p.tA - p.t + lead)), [0.55, 0.38], 0.15, 0.1);
    }
    // L1: attackers go for the top goals
    const aL = env(t, 13.6, 15.4, 0.3);
    if (aL > 0) { oArrow([-3, 7], [-5, -10.5], GRY, aL, ease((t - 13.6) / 1.4), [0.6, 0.4], 0.16, 0.6); oArrow([4, 7.5], [5, -10.5], GRY, aL, ease((t - 13.6) / 1.4), [0.6, 0.4], 0.16, 0.6); }
    // L2: second defender enters
    oArrow([11.2, -1.4], [3.4, -5.6], YEL, env(t, 19.0, 20.8, 0.25), ease((t - 19.0) / 1.3), [0.7, 0.45], 0.2, 0.6);
    // L2 + CP6: counter attack to the bottom goals
    for (const [t0, t1] of [[21.7, 23.9], [48.3, 50.4]]) { const a = env(t, t0, t1, 0.3); if (a > 0) oPoly([[2.5, 11], [8, 11], [8, 13.8], [2.5, 13.8]], hexA(YEL, 0.2), a, YEL, 0.12); }
    // CP1: sprint, then brake
    oArrow([0, -9], [-0.6, -1.8], YEL, env(t, 24.1, 25.6, 0.25), ease((t - 24.1) / 1.2), null, 0.22, 0.5);
    const aB = env(t, 25.5, 28.3, 0.3);
    if (aB > 0) { const [x, z] = P('D1', f), [ax, az] = P('A1', f); oLine([[x, z + 0.6], [ax, az - 0.6]], '#ffffff', 0.1, aB * 0.9, [0.3, 0.25]); }
    // CP2: stance bar across the defender (side-on)
    const aS = env(t, 28.8, 32.8, 0.3);
    if (aS > 0) { const [x, z] = P('D1', f); oLine([[x - 0.9, z - 0.7], [x + 0.9, z + 0.7]], YEL, 0.18, aS); }
    // CP3: inside closed, forced outside
    const aI = env(t, 33.3, 37.3, 0.3);
    if (aI > 0) {
      const [x, z] = P('D1', f);
      oPoly([[x, z], [-5.5, -12.5], [3.5, -12.5]], hexA(C.red, 0.18), aI, null);
      oArrow([0, 4.4], [8.6, -1.6], YEL, aI, ease((t - 33.3) / 2.4), [0.6, 0.4], 0.17, 0.6);
    }
    // CP4: cover shadow behind the defender (passing lane closed)
    const aC = env(t, 38.0, 40.7, 0.3);
    if (aC > 0) {
      const [bx, bz] = P('A1', f), [x, z] = P('D1', f), [ux, uz] = norm(x - bx, z - bz), L = 6, Wd = 1.6;
      oPoly([[x - uz * 0.5, z + ux * 0.5], [x + uz * 0.5, z - ux * 0.5], [x + ux * L + uz * Wd, z + uz * L - ux * Wd], [x + ux * L - uz * Wd, z + uz * L + ux * Wd]], 'rgba(20,30,45,0.32)', aC, null);
      oArrow([0, -3], [0.4, -4.8], YEL, aC, 1, null, 0.16, 0.2);
    }
    // CP5: recovery run + cover line
    oArrow([10.6, 0], [3.8, -5.5], YEL, env(t, 42.1, 44.2, 0.25), ease((t - 42.1) / 1.8), [0.7, 0.45], 0.2, 0.6);
    const aV = env(t, 44.2, 46.3, 0.3);
    if (aV > 0) oLine([P('D1', f), P('D2', f)], YEL, 0.12, aV, [0.4, 0.3]);
    // progression: longer recovery run
    oArrow([11, -11], [4, -7], YEL, env(t, 50.9, 53.9, 0.3), ease((t - 50.9) / 2.4), [0.7, 0.45], 0.2, 0.6);
  }

  const TAGS = [
    { t0: 3.1, t1: 4.4, text: 'REBUT!', at: 'D1', style: 'g' },
    { t0: 5.0, t1: 7.6, text: '25 M', at: [-10, 3], style: 'ybg', ground: 1 },
    { t0: 5.2, t1: 7.6, text: '20 M', at: [0, 12.5], style: 'ybg', ground: 1 },
    { t0: 7.6, t1: 10.0, text: '4 GAWANG MINI', at: [0, -10.2], style: 'ybg', ground: 1, big: 1 },
    { t0: 10.0, t1: 12.8, text: 'PENGUMPAN', at: 'S1', style: 'b' },
    { t0: 10.1, t1: 12.8, text: 'PENGUMPAN', at: 'S2', style: 'b' },
    { t0: 13.6, t1: 15.4, text: '2 V 1', at: [0, 3], style: 'ybg', ground: 1, big: 1 },
    { t0: 17.4, t1: 18.3, text: 'GOL', at: [5, -10.6], style: 'ybg', ground: 1, big: 1 },
    { t0: 19.1, t1: 20.6, text: 'BEK KEDUA', at: 'D2', style: 'ybg' },
    { t0: 20.4, t1: 21.0, text: '2 V 2', at: [1, -2], style: 'ybg', ground: 1, big: 1 },
    { t0: 21.1, t1: 22.0, text: 'REBUT!', at: 'D1', style: 'g' },
    { t0: 23.0, t1: 23.95, text: '+1', at: [5, 10.4], style: 'ybg', ground: 1, big: 1 },
    { t0: 24.3, t1: 25.5, text: 'LARI CEPAT', at: 'D1', style: 'ybg' },
    { t0: 25.6, t1: 28.3, text: 'REM, LANGKAH KECIL', at: 'D1', style: 'ybg' },
    { t0: 28.9, t1: 30.9, text: 'MENYAMPING', at: 'D1', style: 'ybg' },
    { t0: 31.0, t1: 32.8, text: 'LUTUT DITEKUK', at: 'D1', style: 'ybg' },
    { t0: 33.5, t1: 35.4, text: 'TUTUP DALAM', at: 'D1', style: 'ybg' },
    { t0: 35.5, t1: 37.3, text: 'PAKSA KE LUAR', at: [8.4, 1], style: 'ybg', ground: 1 },
    { t0: 38.0, t1: 39.4, text: 'TUNDA', at: 'D1', style: 'ybg' },
    { t0: 39.4, t1: 40.6, text: 'JALUR TERTUTUP', at: [1.5, -1], style: 'r', ground: 1 },
    { t0: 40.8, t1: 41.9, text: 'POTONG!', at: 'D1', style: 'g' },
    { t0: 42.3, t1: 44.0, text: 'LARI PULANG', at: 'D2', style: 'ybg' },
    { t0: 44.3, t1: 46.3, text: 'TEKAN', at: 'D1', style: 'ybg' },
    { t0: 44.5, t1: 46.3, text: 'COVER', at: 'D2', style: 'ybg' },
    { t0: 47.5, t1: 48.4, text: 'REBUT!', at: 'D1', style: 'g' },
    { t0: 48.5, t1: 50.3, text: 'SERANG BALIK', at: [5.2, 9.4], style: 'ybg', ground: 1 },
    { t0: 51.0, t1: 54.0, text: 'MULAI LEBIH JAUH', at: 'D2', style: 'ybg' },
  ];
  const HEADERS = [
    { t0: 0, t1: 4.6, hook: ['Bertahan individu', '2v1 sampai 2v2'] },
    { t0: 4.6, t1: 12.9, label: 'LANGKAH 1', title: 'Persiapan', seg: [4, 0] },
    { t0: 12.9, t1: 18.4, label: 'LEVEL 1', title: 'Bertahan 2v1', seg: [4, 1] },
    { t0: 18.4, t1: 24.0, label: 'LEVEL 2', title: 'Bertahan 2v2', seg: [4, 2] },
    { t0: 24.0, t1: 28.5, label: 'POIN KUNCI 1', title: 'Dekati, lalu Rem', seg: [6, 0] },
    { t0: 28.5, t1: 33.0, label: 'POIN KUNCI 2', title: 'Badan Menyamping', seg: [6, 1] },
    { t0: 33.0, t1: 37.5, label: 'POIN KUNCI 3', title: 'Paksa ke Luar', seg: [6, 2] },
    { t0: 37.5, t1: 42.0, label: 'POIN KUNCI 4', title: 'Tunda di 2v1', seg: [6, 3] },
    { t0: 42.0, t1: 46.5, label: 'POIN KUNCI 5', title: 'Lari Pulang & Cover', seg: [6, 4] },
    { t0: 46.5, t1: 50.5, label: 'POIN KUNCI 6', title: 'Rebut, Serang Balik', seg: [6, 5] },
    { t0: 50.5, t1: 54.3, label: 'PROGRESI', title: 'Tambah Tantangan', seg: [4, 3] },
  ];
  const CAPS = [
    [0.2, 2.3, 'PENYERANG LEWAT DENGAN *MUDAH?*'],
    [2.3, 4.5, 'LATIH BERTAHAN INDIVIDU 2V1 SAMPAI *2V2.*'],
    [4.9, 7.5, 'AREA [25×20] METER.'],
    [7.5, 10.0, '4 [GAWANG] [MINI,] 2 DI TIAP UJUNG.'],
    [10.0, 12.8, '+2 {PENGUMPAN} DI BELAKANG GAWANG.'],
    [13.0, 15.6, '{PENGUMPAN} OPER KE 2 PENYERANG. JADI 2V1.'],
    [15.7, 18.3, 'PENYERANG MENCETAK GOL DI GAWANG MINI.'],
    [18.5, 21.0, '[BEK] [KEDUA] MASUK DARI SAMPING. JADI 2V2.'],
    [21.1, 23.95, 'BEK MEREBUT? SERANG BALIK = *+1.*'],
    [24.2, 28.45, 'DEKATI *CEPAT,* LALU REM DENGAN LANGKAH KECIL.'],
    [28.6, 32.95, 'BADAN *MENYAMPING,* LUTUT DITEKUK.'],
    [33.1, 37.45, 'TUTUP SISI DALAM. PAKSA KE *LUAR.*'],
    [37.6, 41.95, '2V1? *TUNDA* DAN TUTUP JALUR UMPAN.'],
    [42.1, 46.45, 'BEK KEDUA: LARI PULANG, LALU [COVER.]'],
    [46.6, 50.45, 'REBUT BOLA, LANGSUNG *SERANG* *BALIK.*'],
    [50.6, 54.2, 'TERLALU MUDAH? BEK KEDUA MULAI LEBIH *JAUH.*'],
  ];
  const outro = { title: 'Bertahan 2v1 ke 2v2', pills: ['2V2 + 2', '25 × 20 M', '6 × 2 MENIT'],
    items: ['Dekati cepat, lalu rem', 'Badan menyamping', 'Tutup dalam, paksa ke luar', '2v1: tunda & tutup jalur', 'Lari pulang, lalu cover', 'Rebut, serang balik'] };

  const SL = 1.3;
  const vo = [
    [0.2, 'Penyerang terlalu mudah melewati bekmu?'],
    [2.4, 'Latih bertahan individu, dua lawan satu sampai dua lawan dua.'],
    [4.9, 'Area dua puluh lima kali dua puluh meter.'],
    [7.5, 'Empat gawang mini, dua di setiap ujung.'],
    [10.0, 'Dan dua pengumpan di belakang gawang.'],
    [13.0, 'Pengumpan mengoper ke dua penyerang. Dua lawan satu.'],
    [15.7, 'Penyerang mencetak gol di gawang mini.'],
    [18.5, 'Lalu bek kedua masuk dari samping. Dua lawan dua.'],
    [21.1, 'Bek merebut bola? Serang balik untuk satu poin.'],
    [24.2, 'Poin pertama. Dekati dengan cepat, lalu rem dengan langkah kecil.'],
    [28.6, 'Poin kedua. Badan menyamping, lutut ditekuk.'],
    [33.1, 'Poin ketiga. Tutup sisi dalam, paksa penyerang ke luar.'],
    [37.6, 'Poin keempat. Saat dua lawan satu, tunda, dan tutup jalur umpan.'],
    [42.1, 'Poin kelima. Bek kedua lari pulang, lalu jadi cover.'],
    [46.6, 'Poin keenam. Rebut bola, langsung serang balik.'],
    [50.6, 'Terlalu mudah? Bek kedua mulai dari posisi lebih jauh.'],
    [54.8, 'Simpan video ini untuk sesi latihan berikutnya, dan ikuti untuk materi lainnya.'],
  ].map(([t, x]) => [Math.round(t * SL * 100) / 100, x]);

  const ig = {
    caption: `Bertahan Individu 2v1 → 2v2 (+4 gawang mini): cara bek menahan penyerang 🛡️⚽

Persiapan: area 25×20 m · 4 gawang mini (2 di tiap ujung) · 2 pengumpan di belakang gawang · 6 × 2 menit
Level 1 – 2v1: pengumpan oper ke 2 penyerang, mereka mencetak gol di gawang mini.
Level 2 – 2v2: bek kedua masuk dari samping. Bek merebut bola? Serang balik ke gawang mini lawan = +1.

Poin kunci:
1️⃣ Dekati dengan cepat, lalu rem dengan langkah kecil
2️⃣ Badan menyamping, lutut ditekuk
3️⃣ Tutup sisi dalam, paksa penyerang ke luar
4️⃣ Saat 2v1: tunda dan tutup jalur umpan
5️⃣ Bek kedua: lari pulang, lalu jadi cover
6️⃣ Rebut bola, langsung serang balik

Progresi: bek kedua mulai dari posisi lebih jauh.

💾 Simpan untuk sesi latihan berikutnya & bagikan ke tim pelatihmu.
📲 Materi lain ada di aplikasi Small Sided Games Practice (link di bio).`,
    hashtags: ['bertahan', 'defending', '1v1', 'latihansepakbola', 'smallsidedgames', 'pelatihsepakbola', 'sepakbolaindonesia', 'latihanbola', 'footballdrills', 'coachingtips'],
    cover_ms: 3000,
  };

  return {
    id: 'individual-defending-2v1-2v2-id', title: 'Bertahan Individu 2v1 sampai 2v2', pitch, cones, overlay, facing,
    slow: 1.3, look: 'day', camElev: 10, startHolder: 'A1',
    kits: { gry: { shirt: '#8e949d', shorts: '#2a2d33', socks: '#2a2d33' }, yel: { shirt: '#d8ef2b', shorts: '#2a2d33', socks: '#2a2d33' }, srv: { shirt: '#2f7ae0', shorts: '#2a2d33', socks: '#2f7ae0' } },
    text: { passes: 'UMPAN', point: '+1 POIN', card: 'KARTU SESI', save: 'SIMPAN', save2: ' UNTUK SESI', save3: 'LATIHAN BERIKUTNYA.', more: 'Materi lain: aplikasi Small Sided Games Practice' },
    boards: ['BERTAHAN INDIVIDU', 'SMALL-SIDED GAMES', '2V1 SAMPAI 2V2', 'LATIHAN SEPAK BOLA'],
    SNAP, KF, PASSES, CAM, CUTS, OVR, TEAM, PIDS, FIELD, ATT, BLU, TAGS, HEADERS, CAPS, outro, vo, ig, counter: null,
  };
}
