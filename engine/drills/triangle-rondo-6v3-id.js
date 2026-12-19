// Drill: 6v3 Triangle Rondo
export default function (E) {
  const { lerp, ease, easeOut, env, clamp, norm } = E;
// 6v3 triangle rondo: R1-R4 (reds) + N1,N2 (neutrals) keep the ball vs B1-B3 (blues). Grid ±12.5 (25x25 m).
const SNAP = [
 [0,    { R1: [-8, 7], R2: [7, 8], R3: [-9, -6], R4: [6, -8], N1: [-1, 0], N2: [9, 0] }],
 [1.5,  { R3: [-10, -4], R4: [5, -9], N1: [-2, 1] }],
 [3.0,  { R1: [-9, 5], R2: [6, 9], N1: [-3, 1], N2: [9, 1] }],
 [4.0,  { R3: [-9, -6] }],
 [5.5,  { R1: [-8, 6], R2: [8, 7], R3: [-8, -7], R4: [7.5, -7.5], N1: [-2, -1], N2: [3, 2] }],
 [12.6, { R1: [-8, 6], R2: [8, 7], R3: [-8, -7], R4: [7.5, -7.5], N1: [-2, -1], N2: [3, 2] }],
 [13.4, { N1: [-3, 1] }], [14.2, { R3: [-9, -5] }], [14.9, { N2: [1, -2] }], [15.6, { R4: [8, -6] }], [16.6, { R2: [9, 5] }],
 [17.3, { N2: [4, 1] }], [18.4, { R1: [-6, 8] }], [19.0, { N1: [-2, 3] }], [19.9, { R3: [-8, -3] }], [20.6, { N2: [1, -3] }],
 [21.0, { R4: [6, -8], R2: [9, 5], R1: [-6, 8], N1: [-2, 3], R3: [-8, -3] }],
 [22.6, { R4: [9, -6], R2: [11, 0] }],
 [23.6, { R2: [12, -2], R4: [11, -5], N2: [4, -2], R1: [-4, 6], N1: [0, 2], R3: [-6, -3] }],
 [24.0, { R1: [-6, 4], R3: [-9, -4], N1: [-1, -1], N2: [4, 2], R2: [8, 6], R4: [6, -7] }, 'J'],
 [26.0, { R3: [-9, -3], N1: [-1, -1.5] }], [27.0, { R1: [-6.5, 4.5] }],
 [28.4, { R4: [6, -6.5], N2: [4.5, 2.5] }], [30.0, { R4: [6, -6] }], [31.2, { R2: [9, 4] }], [32.6, { N2: [4, 2] }],
 [33.6, { R2: [9, 4] }], [35.4, { R2: [8.5, -2] }], [36.5, { R2: [8.5, -2] }],
 [37.0, { N1: [-1, -1.5] }], [38.4, { N1: [2, -3] }], [38.6, { R3: [-9, -3] }], [39.8, { R3: [-4, -9] }], [41.0, { R3: [-5, -8.5] }],
 [42.0, { R1: [-8, 2], N1: [0, -4], R2: [8.5, -1] }], [43.6, { R2: [9, 5], R3: [-6, -8] }], [44.4, { R3: [-6, -8] }],
 [46.0, { R1: [-8, 3], N2: [4, 3], R4: [6, -6] }],
 [47.2, { R2: [11, 8], R1: [-11, 9], R3: [-11, -10], R4: [10, -10], N1: [-1, -2], N2: [1, 5] }],
 [50.4, { R2: [10.5, 8], R1: [-10.5, 9], R3: [-10.5, -10], R4: [10, -10], N1: [-0.5, -2], N2: [1.5, 5] }],
 [51.8, { R1: [-8.5, 7], R2: [8.5, 7], R3: [-8.5, -8], R4: [8, -8], N1: [0, 0], N2: [14.5, 3] }],
 [54.5, { R1: [-8, 6], R2: [8, 6.5], R3: [-8, -7.5], R4: [7.5, -7.5], N1: [0.5, -0.5], N2: [15, 3] }],
 [56.0, { N1: [-1, 1] }], [58.0, { N1: [1, 0] }],
 [60.0, { R1: [-8, 6], R2: [8, 6.5], R3: [-8, -7.5], R4: [7.5, -7.5], N1: [0.5, 0], N2: [15, 3] }],
];
const KF = { CO: [[0, 15.5, -5], [60, 15.5, -5]], AS: [[0, 16.5, -12.5], [60, 16.5, -12.5]] };
for (const [t, pos, j] of SNAP) for (const [id, p] of Object.entries(pos)) { (KF[id] = KF[id] || []).push(j ? [t, p[0], p[1], 'J'] : [t, p[0], p[1]]); }
// a hold just before the cut so players don't glide into it
for (const id of ['R1', 'R2', 'R3', 'R4', 'N1', 'N2']) { const k = KF[id]; const i = k.findIndex(e => e[3] === 'J'); if (i > 0) k.splice(i, 0, [23.99, k[i - 1][1], k[i - 1][2]]); }
const ATT = ['R1', 'R2', 'R3', 'R4', 'N1', 'N2'], BLU = ['B1', 'B2', 'B3'];
const PIDS = ATT.concat(BLU, ['CO', 'AS']);
const FIELD = ATT.concat(BLU);
const TEAM = { R1: 'red', R2: 'red', R3: 'red', R4: 'red', N1: 'neu', N2: 'neu', B1: 'blue', B2: 'blue', B3: 'blue', CO: 'staff', AS: 'staff' };
const PASSES = [
 [0.4, 'N1'], [1.2, 'R2'], [2.0, 'N2'], [2.8, 'R4'], [3.6, 'R3'], [4.4, 'R1'],
 [13.0, 'N1'], [13.8, 'R3'], [14.6, 'N2'], [15.5, 'R4'], [16.3, 'R2'], [17.2, 'N2'], [18.0, 'R1'], [19.0, 'N1'], [19.7, 'R3'], [20.5, 'N2'],
 [21.7, 'B2', { nl: 1, at: [3.6, -5.4] }],
 [24.0, 'R1', { cut: 1 }],
 [27.0, 'N1'], [30.0, 'R4'], [32.0, 'R2'], [33.6, 'N2'], [36.0, 'R2'], [38.6, 'N1'], [39.3, 'R3'], [44.4, 'R2'],
 [47.4, 'N2'], [48.3, 'R1'], [49.3, 'R3'],
 [50.8, 'N1'], [51.9, 'R4'], [52.9, 'R2'], [54.1, 'R1'], [55.4, 'N1'], [56.3, 'R3'], [57.2, 'R4'], [58.4, 'N1'],
].map(p => ({ t: p[0], to: p[1], ...(p[2] || {}) }));
// blues: scripted moments on top of the pressing AI
const OVR = {
  B2: [[21.3, 3.0, -4.6], [21.9, 3.6, -5.4], [22.6, 8, -5.8], [23.4, 13.6, -6], [23.99, 14.3, -6]],
  B1: [[42.0, -7, -3], [44.9, -7, -3]],
  B3: [[42.0, -3, -6], [44.9, -3, -6]],
};
// camera: [t, targetX, targetZ, dist, elevDeg, azDeg, 'J'?]
const CAM = [
 [0, 0, -2, 100, 64, -18], [3.8, 0, 2, 78, 43, 0], [12.6, 0, 2, 78, 43, 6], [13.4, 0, 2, 76, 42, -4], [23.8, 2, 1.5, 76, 42, 4],
 [24.0, -4, 1, 54, 41, -8, 'J'], [27.6, -3, 0, 56, 42, -4], [29.0, 2, -2.5, 56, 42, 0], [32.6, 4, -1, 56, 42, 4], [33.6, 6, 0.5, 54, 42, 6], [36.8, 5, -2, 56, 42, 2],
 [38.0, 1, -4, 56, 43, -2], [41.6, -2, -5, 56, 43, -4], [42.6, -1, -1, 70, 43, 0], [46.0, 1, 0.5, 72, 42, 0], [46.8, 0, 2, 80, 44, 0], [50.2, 0, 2, 80, 44, 2],
 [51.0, 0, 1.5, 66, 46, 0], [54.0, 0, 1.5, 66, 47, 4], [60, 0, 0, 88, 56, 16],
];

  const gridHalf = t => { return lerp(12.5, 10, ease((t - 50.8) / 1.0)); };
  const pitch = { lines: 'pitch' };
  const cones = t => { const G = gridHalf(t); return [[-G, -G], [0, -G], [G, -G], [G, 0], [G, G], [0, G], [-G, G], [-G, 0]]; };
  const triLive = t => (t > 0.2 && t < 21.7) || (t > 50.6 && t < 54.3);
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
  const glow = env(t, 4.9, 7.6, 0.3) * (0.55 + 0.35 * Math.sin(t * 7)) + env(t, 51.0, 53.0, 0.3) * 0.7;
  if (glow > 0) oPoly([[-G, -G], [G, -G], [G, G], [-G, G]], hexA(C.yellow, 0.10), glow, C.yellow, 0.42);
  // team rings (setup)
  const aT = env(t, 7.5, 12.9, 0.3), aN = env(t, 10.0, 12.9, 0.3);
  for (const id of ['R1', 'R2', 'R3', 'R4']) oRing(...P(id, f), 0.9, C.red, aT);
  for (const id of BLU) oRing(...P(id, f), 0.9, C.blue, aT);
  for (const id of ['N1', 'N2']) oRing(...P(id, f), 0.9, C.orange, aN);
  // 6v3 hull
  const aH = env(t, 13.1, 16.7, 0.35);
  if (aH > 0) { oPoly(hull(ATT.map(id => P(id, f))), hexA(C.yellow, 0.12), aH, C.yellow, 0.12, [0.5, 0.35]); for (const id of BLU) oRing(...P(id, f), 0.9, C.blue, aH); }
  // live triangle around the ball (the drill's signature)
  const tri = triAt(t);
  if (tri) {
    const pts = tri.ids.map(id => P(id, f));
    oPoly(pts, hexA('#e23b3b', 0.26), tri.a, '#e23b3b', 0.14);
  }
  // ball holder ring
  const bs = ballState(t);
  if (bs.h && t > 4.6 && t < 54.2 && TEAM[bs.h] !== 'staff') { const [x, z] = P(bs.h, f); oRing(x, z, 0.85, C.yellow, 0.9 * env(t, 4.6, 54.2, 0.4), 0.12, 0.12); }
  // pass lines: drawn just ahead of the ball, slow fade
  for (const p of PASSES) {
    if (p.cut || p.nl) continue;
    const lead = 0.45;
    if (t < p.t - lead || t > p.tA + 1.0) continue;
    const al = Math.min(1, (t - (p.t - lead)) / 0.3, (p.tA + 1.0 - t) / 0.6) * (t > 54.2 ? 0.5 : 1);
    oArrow(p.a, p.b, C.yellow, al * 0.95, easeOut((t - (p.t - lead)) / (p.tA - p.t + lead)), [0.55, 0.38], 0.14, 0.1);
  }
  // turnover: blue dribbles out
  oRing(...P('B2', f), 1.4, C.blue, env(t, 21.95, 23.9, 0.25) * 0.8, 0.14, 0.12);
  oArrow([4, -5.6], [14.6, -6], C.blue, env(t, 22.0, 23.9, 0.3), ease((t - 22.0) / 1.2), [0.6, 0.4], 0.16, 0.6);
  // CP1 key triangle
  const a1 = env(t, 24.4, 27.1, 0.35);
  if (a1 > 0) { const pts = ['R1', 'R3', 'N1'].map(id => P(id, f)); oPoly(pts, hexA('#e23b3b', 0.32), a1, '#ff6b6b', 0.18); oArrow(P('R1', f), P('R3', f), '#ffffff', a1 * 0.85, ease((t - 24.6) / 1.2), [0.35, 0.3], 0.1, 0.9); oArrow(P('R1', f), P('N1', f), '#ffffff', a1 * 0.85, ease((t - 24.9) / 1.2), [0.35, 0.3], 0.1, 0.9); }
  // CP2 open body arrow (R4)
  const aO = env(t, 30.2, 31.9, 0.3);
  if (aO > 0) {
    const [x, z] = P('R4', f), y = YAW.R4[f], L = 3.4 * easeOut((t - 30.2) / 0.8);
    const ux = Math.sin(y), uz = Math.cos(y), nx = uz, nz = -ux, w = 0.3, s0 = 0.8, e = s0 + L;
    oPoly([[x + ux * s0 + nx * w, z + uz * s0 + nz * w], [x + ux * e + nx * w, z + uz * e + nz * w], [x + ux * e + nx * w * 2.4, z + uz * e + nz * w * 2.4], [x + ux * (e + 1.1), z + uz * (e + 1.1)], [x + ux * e - nx * w * 2.4, z + uz * e - nz * w * 2.4], [x + ux * e - nx * w, z + uz * e - nz * w], [x + ux * s0 - nx * w, z + uz * s0 - nz * w]], hexA(C.blue, 0.85), aO);
  }
  // CP3 pass & move: R2 run + new triangle
  oArrow([9, 4], [8.5, -2], C.blue, env(t, 33.8, 36.2, 0.3), ease((t - 33.8) / 1.6), [0.55, 0.38], 0.16, 0.5);
  // CP4 third man run
  oArrow([-9, -3], [-4, -9], C.blue, env(t, 38.3, 40.4, 0.3), ease((t - 38.3) / 1.5), [0.55, 0.38], 0.16, 0.5);
  // CP5 blocked lanes
  const aB = env(t, 42.6, 44.5, 0.3);
  if (aB > 0) for (const [rid, bid] of [['R1', 'B1'], ['N1', 'B3']]) {
    const a = P('R3', f), b = P(rid, f); oLine([a, b], C.red, 0.12, aB * 0.8, [0.35, 0.3]);
    const [x, z] = P(bid, f); oLine([[x - 0.7, z - 0.7], [x + 0.7, z + 0.7]], C.red, 0.22, aB); oLine([[x - 0.7, z + 0.7], [x + 0.7, z - 0.7]], C.red, 0.22, aB);
  }
  // CP6 big triangles
  const aW = env(t, 47.0, 50.4, 0.4);
  if (aW > 0) { oPoly(['R1', 'R3', 'N1'].map(id => P(id, f)), hexA('#e23b3b', 0.2), aW, '#ff6b6b', 0.14); oPoly(['R2', 'R4', 'N2'].map(id => P(id, f)), hexA('#e23b3b', 0.2), aW, '#ff6b6b', 0.14); }
  }

  const TAGS = [
  { t0: 5.2, t1: 7.7, text: '25 M', at: [0, -12.5], style: 'ybg', ground: 1 },
  { t0: 5.4, t1: 7.7, text: '25 M', at: [-12.5, 4.5], style: 'ybg', ground: 1 },
  { t0: 10.2, t1: 12.9, text: 'NETRAL', at: 'N1', style: 'o' },
  { t0: 10.3, t1: 12.9, text: 'NETRAL', at: 'N2', style: 'o' },
  { t0: 13.4, t1: 16.6, text: '6 V 3', at: 'hull', style: 'ybg', big: 1 },
  { t0: 15.0, t1: 17.0, text: 'MAKS 2 SENTUHAN', at: 'N2', style: 'd' },
  { t0: 22.0, t1: 23.9, text: 'GIRING KELUAR = +1', at: 'B2', style: 'b' },
  { t0: 24.5, t1: 26.9, text: '2 OPSI UMPAN', at: 'R1', style: 'ybg' },
  { t0: 30.5, t1: 32.0, text: 'BUKA BADAN', at: 'R4', style: 'ybg' },
  { t0: 34.0, t1: 36.3, text: 'SUDUT BARU', at: 'R2', style: 'ybg' },
  { t0: 39.0, t1: 41.2, text: 'ORANG KETIGA', at: 'R3', style: 'ybg' },
  { t0: 42.7, t1: 44.3, text: 'JALUR TERTUTUP', at: 'R3', style: 'r' },
  { t0: 44.7, t1: 46.3, text: 'PINDAH SISI', at: 'R2', style: 'ybg' },
  { t0: 47.3, t1: 50.2, text: 'SEGITIGA BESAR', at: [0, 2], style: 'ybg', ground: 1 },
  { t0: 51.6, t1: 54.1, text: '20 × 20 M', at: [0, -10], style: 'ybg', ground: 1 },
  { t0: 52.2, t1: 54.1, text: '5 V 3', at: 'N1', style: 'd' },
];

  const HEADERS = [
  { t0: 0, t1: 4.6, hook: ['Rondo yang mengajarkan', 'timmu membentuk segitiga'] },
  { t0: 4.6, t1: 12.9, label: 'LANGKAH 1', title: 'Persiapan', seg: [3, 0] },
  { t0: 12.9, t1: 24.0, label: 'LANGKAH 2', title: 'Aturan Main', seg: [3, 1] },
  { t0: 24.0, t1: 28.5, label: 'POIN KUNCI 1', title: 'Bentuk Segitiga', seg: [6, 0] },
  { t0: 28.5, t1: 33.0, label: 'POIN KUNCI 2', title: 'Buka Badan', seg: [6, 1] },
  { t0: 33.0, t1: 37.5, label: 'POIN KUNCI 3', title: 'Umpan lalu Bergerak', seg: [6, 2] },
  { t0: 37.5, t1: 42.0, label: 'POIN KUNCI 4', title: 'Cari Orang Ketiga', seg: [6, 3] },
  { t0: 42.0, t1: 46.5, label: 'POIN KUNCI 5', title: 'Pindah Sisi', seg: [6, 4] },
  { t0: 46.5, t1: 50.5, label: 'POIN KUNCI 6', title: 'Tetap Melebar', seg: [6, 5] },
  { t0: 50.5, t1: 54.3, label: 'LANGKAH 3', title: 'Tambah Tantangan', seg: [3, 2] },
];

  const CAPS = [
  [0.2, 2.3, 'SERING KEHILANGAN BOLA DI *RUANG* *SEMPIT?*'],
  [2.3, 4.6, 'BENTUK *SEGITIGA* DENGAN RONDO INI.'],
  [4.9, 7.5, 'BUAT KOTAK [25×25] METER.'],
  [7.5, 10.0, '4 *MERAH* LAWAN 3 {BIRU} DI DALAM.'],
  [10.0, 12.85, '+2 [NETRAL] UNTUK TIM YANG PEGANG BOLA.'],
  [13.0, 16.6, 'JADI [6V3.] JAGA PENGUASAAN BOLA.'],
  [16.6, 21.5, '*10* *UMPAN* BERUNTUN = 1 POIN.'],
  [21.6, 23.95, 'BIRU MEREBUT? {GIRING} {KELUAR} UNTUK POIN.'],
  [24.2, 28.45, 'SELALU BENTUK *SEGITIGA* DI SEKITAR BOLA.'],
  [28.6, 32.95, 'BUKA BADAN. TERIMA DENGAN *KAKI* *BELAKANG.*'],
  [33.1, 37.45, 'UMPAN, LALU *BERGERAK* KE SUDUT BARU.'],
  [37.6, 41.95, 'JALUR TERTUTUP? CARI [ORANG] [KETIGA.]'],
  [42.1, 46.45, 'TIDAK ADA CELAH? *PINDAH* *SISI.*'],
  [46.6, 50.45, 'TETAP MELEBAR. SEGITIGA *BESAR* = WAKTU LEBIH.'],
  [50.6, 54.2, 'TERLALU MUDAH? *5V3,* 2 SENTUHAN, KOTAK LEBIH KECIL.'],
];

  const outro = { title: "Rondo Segitiga 6v3", pills: ['9 PEMAIN', '25 × 25 M', '4 × 4 MENIT'], items: ['Segitiga di sekitar bola', 'Buka badan, kaki belakang', 'Umpan, lalu bergerak', 'Cari orang ketiga', 'Pindah sisi saat tertutup', 'Tetap melebar, pakai kotak'] };
  const vo = [[0.26, "Sering kehilangan bola di ruang sempit?"], [2.99, "Bentuk segitiga dengan rondo ini."], [6.37, "Buat kotak dua puluh lima kali dua puluh lima meter."], [9.75, "Empat pemain merah melawan tiga pemain biru di dalam."], [13.0, "Ditambah dua pemain netral untuk tim yang pegang bola."], [16.9, "Jadi enam lawan tiga. Jaga penguasaan bola."], [21.58, "Sepuluh umpan beruntun bernilai satu poin."], [28.08, "Biru merebut bola? Giring keluar kotak untuk poin."], [31.46, "Poin pertama. Selalu bentuk segitiga di sekitar bola."], [37.18, "Poin kedua. Buka badan, terima dengan kaki belakang."], [43.03, "Poin ketiga. Umpan, lalu bergerak ke sudut baru."], [48.88, "Poin keempat. Jalur tertutup? Cari orang ketiga."], [54.73, "Poin kelima. Tidak ada celah? Pindahkan bola ke sisi lain."], [60.58, "Poin keenam. Tetap melebar. Segitiga besar memberi waktu lebih."], [65.78, "Terlalu mudah? Lima lawan tiga, dua sentuhan, kotak lebih kecil."], [71.24, "Simpan video ini untuk sesi latihan berikutnya, dan ikuti untuk materi lainnya."]];
  const ig = {"caption": "Rondo Segitiga 6v3: latihan yang mengajarkan timmu bermain dengan segitiga 🔺⚽\n\nPersiapan: kotak 25×25 m · 4 merah + 2 netral vs 3 biru · 4 × 4 menit\nAturan: 10 umpan beruntun = 1 poin. Biru merebut bola? Giring keluar kotak = +1.\n\nPoin kunci:\n1️⃣ Selalu bentuk segitiga di sekitar bola\n2️⃣ Buka badan, terima dengan kaki belakang\n3️⃣ Umpan, lalu bergerak ke sudut baru\n4️⃣ Jalur tertutup? Cari orang ketiga\n5️⃣ Tidak ada celah? Pindah sisi\n6️⃣ Tetap melebar: segitiga besar = waktu lebih\n\nProgresi: 5v3, maksimal 2 sentuhan, kotak 20×20 m.\n\n💾 Simpan untuk sesi latihan berikutnya & bagikan ke tim pelatihmu.\n📲 Materi lain ada di aplikasi Small Sided Games Practice (link di bio).", "hashtags": ["rondo", "latihansepakbola", "smallsidedgames", "pelatihsepakbola", "sepakbolaindonesia", "possession", "latihanbola", "grassrootsfootball", "footballdrills", "coachingtips"], "cover_ms": 3000};

  return { id: "triangle-rondo-6v3-id", slow: 1.3, look: 'day', camElev: 10,
    text: { passes: 'UMPAN', point: '+1 POIN', card: 'KARTU SESI', save: 'SIMPAN', save2: ' UNTUK SESI', save3: 'LATIHAN BERIKUTNYA.', more: 'Materi lain: aplikasi Small Sided Games Practice' }, title: "Rondo Segitiga 6v3", pitch, cones, overlay, triLive, facing, boards: ["SMALL-SIDED GAMES", "RONDO SEGITIGA", "PENGUASAAN BOLA", "6V3"],
    SNAP, KF, PASSES, CAM, OVR, TEAM, PIDS, FIELD, ATT, BLU, TAGS, HEADERS, CAPS, outro, vo, ig, counter: { t0: 13.0, t1: 21.0, n: 10, show: [12.9, 21.9] }, FLASH: [] };
}
