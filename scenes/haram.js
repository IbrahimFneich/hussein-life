// الحائر: Karbala after the army left, the graves alone, then the shrine and the pilgrims. A pinhole camera in metres
// (x across, y up, z away) over the plain; the Euphrates on the left with its palms, the road on its embankment
// (المسنّاة) running back to the village of al-Ghadiriyya. His grave is at the origin. Nothing of him or of the martyrs
// is ever drawn: men of Banu Asad come from al-Ghadiriyya, stand in a row («فصلّوا عليهم», al-Irshad 2:114), dig, and
// mounds rise: his grave, his son 'Ali's at his feet, one long grave for the rest by his feet (2:114, 2:126), and
// al-'Abbas's apart on the embankment by the road (2:126). Through the night the mounds lie alone; three visitors come
// with a shaded lamp and hurry away (Kamil al-Ziyarat 135–136). At dawn the courtyard, the sanctuary and the gold dome
// rise over his grave and a second shrine by the river; a town gathers; pilgrims walk in on every road, up from the
// river too (Kamil 217). The shrines and the town are art, with no claim about when or how they were built.
// Everything follows from p; t only for lamp flicker and the water.
//   -.07–.1 dusk; the men walk in along the river road   .1–.135 they stand in a row   .15–.275 they dig; pits, then
//   mounds   .21–.345 a long lens turns left to al-'Abbas's place   .345–.44 they go home   .25–.56 night; stars wheel
//   .4–.555 three visitors with a lamp   .55–.66 dawn; the camera draws back   .62–.76 the two shrines rise, gilded
//   .7–.8   .66–.82 the town   .68– pilgrims on five roads   .79–.9 the names over the two domes
// Invented: 14 men (12 at his grave, 2 at al-'Abbas's), 2 lanterns, 3 night visitors and their lamp, every size and form
// of both shrines and the town, the moon's place and phase, 1010 pilgrims and their pennants, the five roads, the palms.
(() => {
const R = rng(21126);
const lerp3 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
// the river runs across the middle distance (zN: its near bank), the road on its embankment toward al-Ghadiriyya,
// off to the left
const RW = 46;
const zN = (x) => 140 - .3 * x + 18 * Math.sin(x / 110);
const zF = (x) => zN(x) + RW + 8 * Math.sin(x / 70);
const zRoad = (x) => zN(x) - 9;
const ABB = [-137, 150]; // al-'Abbas's place, by the road («على المسنّاة بطريق الغاضريّة», 2:126)
// the light: [p, zenith, mid, low sky, horizon, far ground, near ground, lit]
const LK = [
  [-.05, [52, 58, 96], [140, 110, 124], [226, 150, 104], [244, 186, 120], [168, 128, 96], [104, 78, 60], .62],
  [.12, [40, 44, 80], [118, 88, 108], [210, 124, 90], [232, 160, 104], [150, 110, 86], [92, 68, 54], .55],
  [.28, [16, 18, 38], [40, 38, 62], [98, 62, 64], [124, 76, 66], [74, 60, 60], [46, 38, 40], .25],
  [.38, [6, 8, 18], [14, 17, 34], [28, 30, 50], [38, 40, 60], [46, 48, 64], [26, 27, 38], .17],
  [.54, [8, 10, 22], [18, 20, 40], [34, 34, 56], [44, 42, 62], [48, 48, 64], [28, 28, 38], .18],
  [.63, [44, 54, 96], [108, 100, 134], [222, 146, 122], [248, 190, 140], [150, 118, 100], [92, 72, 62], .5],
  [.75, [86, 128, 180], [150, 176, 204], [226, 212, 194], [244, 222, 188], [208, 182, 142], [170, 140, 102], .92],
  [1.05, [80, 124, 178], [146, 174, 204], [224, 214, 198], [242, 224, 192], [212, 186, 146], [174, 144, 106], 1],
];
const lightAt = (p) => {
  let i = 1; while (i < LK.length - 1 && p > LK[i][0]) i++;
  const A = LK[i - 1], B = LK[i], k = smooth(c01((p - A[0]) / (B[0] - A[0])));
  return A.slice(1).map((v, j) => (Array.isArray(v) ? lerp3(v, B[j + 1], k) : mix(v, B[j + 1], k)));
};
// the camera: [p, x, height, z, yaw, zoom]; low over the graves, a long lens turned left to al-'Abbas's place, back
// over the night, then wide over the shrines
const KEYS = [[-.05, 0, 2.8, -24, 0, 1], [.15, 0, 3, -17, 0, 1], [.21, -2, 3.6, -20, -.06, 1], [.3, -6, 5, -34, -.55, 3.2], [.345, -6, 5.2, -36, -.5, 2.8],
  [.43, -4, 4.2, -26, 0, 1], [.53, -4, 4.6, -30, 0, 1], [.66, 0, 12, -150, 0, 1], [.76, 0, 14, -172, 0, 1], [1.05, 0, 15, -185, 0, 1]];
const camAt = (p) => { let i = 1; while (i < KEYS.length - 1 && p > KEYS[i][0]) i++; const A = KEYS[i - 1], B = KEYS[i], k = ease.io(c01((p - A[0]) / (B[0] - A[0]))); return A.slice(1).map((v, j) => mix(v, B[j + 1], k)); };
// the graves: [x, z, length, width, height]
const MOUNDS = [
  [0, 0, 2.6, 1.3, .55], //   his grave «حيث قبره الآن» (2:114)
  [-2.5, .05, 1.9, 1.1, .42], // his son 'Ali «عند رجليه» (2:114)
  [-7, .4, 7, 2.4, .5], //     the martyrs of his house and his companions, by his feet, together (2:114, 2:126)
  [ABB[0], ABB[1], 2.4, 1.2, .5], // al-'Abbas, where he fell (2:126)
];
// the men of Banu Asad: [x, z, facing, grave] where each digs; the last two go to al-'Abbas's place
const SLOTS = [[-1.3, -1.4, 1, 0], [1.5, -1.3, -1, 0], [.3, 1.5, -1, 0], [-3.1, -1.2, 1, 1], [-1.9, 1.3, -1, 1], [-9.8, -1.6, 1, 2], [-8.4, -1.7, 1, 2],
  [-7, -1.6, -1, 2], [-5.6, -1.7, 1, 2], [-4.3, -1.6, -1, 2], [-8.6, 2.6, 1, 2], [-5.6, 2.6, -1, 2], [ABB[0] - 1.4, ABB[1] - 1.3, 1, 3], [ABB[0] + 1.5, ABB[1] + 1.1, -1, 3]];
const MEN = SLOTS.map(([x, z, dir, mi], i) => ({ x, z, dir, mi, i, sx: -38 - R() * 26, sz: 112 + R() * 40, a0: -.07 + R() * .03, ph: R(), lamp: i === 0 || i === 7, ab: mi === 3, tone: R() }));
// three visitors at night: start [x, z], stand [x, z]
const VIS = [[-22, -9, -.7, -1.9], [-23.5, -10.5, .5, -2.3], [-21, -11.5, 1.6, -2]];
// the shrines (art): courtyard half-size, wall height, sanctuary half-size and height, drum radius and height,
// dome radius and height, minarets' offset and height, gate
const SHR = [
  { x: 0, z: 0, C: 28, Hw: 11, B: 11, Hb: 17, rd: 8.4, dh: 6, dr: 9.6, dt: 15, M: 9, Hm: 46, gate: 7 },
  { x: ABB[0], z: ABB[1], C: 19, Hw: 9, B: 8, Hb: 13, rd: 6, dh: 4.4, dr: 6.9, dt: 11, M: 6.4, Hm: 37, gate: 5 },
];
// pilgrim roads (polylines on the ground) and how many walk each
const ROADS = [
  { pts: [[0, -150], [0, -30]], w: 9, n: 260 }, //                                         the near plain to the front gate
  { pts: [[330, -80], [70, -14], [29, -3]], w: 4, n: 150 }, //                               from the east
  { pts: [[150, zN(150) - 2], [60, 30], [29, 8]], w: 5, n: 210 }, //                        up from the river (Kamil 217)
  { pts: [[-118, 136], [-29, 22]], w: 7, n: 240, two: 1 }, //                                between the two shrines
  { pts: [[-460, zRoad(-460)], [-300, zRoad(-300)], [-170, zRoad(-170)], [ABB[0], ABB[1] - 20]], w: 4, n: 150 }, // the river road
];
ROADS.forEach((r) => { r.L = [0]; for (let i = 1; i < r.pts.length; i++) r.L.push(r.L[i - 1] + Math.hypot(r.pts[i][0] - r.pts[i - 1][0], r.pts[i][1] - r.pts[i - 1][1])); });
const along = (r, f) => {
  const d = f * r.L[r.L.length - 1]; let i = 1; while (i < r.L.length - 1 && d > r.L[i]) i++;
  const [ax, az] = r.pts[i - 1], [bx, bz] = r.pts[i], k = (d - r.L[i - 1]) / (r.L[i] - r.L[i - 1]), l = Math.hypot(bx - ax, bz - az);
  return [ax + (bx - ax) * k, az + (bz - az) * k, -(bz - az) / l, (bx - ax) / l, Math.sign(bx - ax) || 1];
};
const PILS = [];
ROADS.forEach((r, ri) => { for (let i = 0; i < r.n; i++) PILS.push({ r, ri, off: R(), sp: .7 + R() * .6, j: (R() - .5) * 2 * (R() < .8 ? 1 : .4), back: r.two && R() < .5, ap: .68 + R() * .12, c: R(), fl: R() < .025 ? 1 + ((R() * 3) | 0) : 0, ph: R() * TAU }); });
// a point's distance to a segment, for keeping the town off the roads
const dseg = (x, z, [ax, az], [bx, bz]) => { const dx = bx - ax, dz = bz - az, k = c01(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)); return Math.hypot(x - ax - dx * k, z - az - dz * k); };
const free = (x, z, r) => {
  if (Math.abs(x) < 42 + r && Math.abs(z) < 42 + r) return false;
  if (z < -28 && Math.abs(x) < 34 + (-z - 28) * .7 + r) return false;
  if (Math.abs(x - ABB[0]) < 31 + r && Math.abs(z - ABB[1]) < 31 + r) return false;
  if (z > zRoad(x) - 8 - r) return false;
  return ROADS.every((rd) => rd.pts.every((q, i) => i === 0 || dseg(x, z, rd.pts[i - 1], q) > rd.w + 5 + r));
};
const HOUSES = [];
for (let n = 0; n < 2000 && HOUSES.length < 300; n++) {
  const x = (R() - .5) * 700, z = -70 + R() ** 1.1 * 250, w = 5 + R() * 8, d = 5 + R() * 8;
  if (free(x, z, Math.max(w, d) / 2)) HOUSES.push({ x, z, w, d, h: (z < -20 ? 3.5 : 4.5) + R() * 4 + (z > 0 && R() < .15 ? 5 : 0), a: .66 + R() * .1, t: (R() * 4) | 0, win: R() < .5, dx: R() });
}
const HT = [[226, 210, 180], [214, 196, 166], [200, 178, 146], [232, 220, 198]]; // plaster tones
// palms: thick on the far bank, a few on the near bank, groves beyond
const PALMS = [];
for (let i = 0; i < 260; i++) { const x = -700 + R() * 1500; PALMS.push([x, zF(x) + 2 + R() ** 1.4 * 160, 9 + R() * 8, (R() * 3) | 0]); }
for (let i = 0; i < 40; i++) { const x = -600 + R() * 1200; if (Math.abs(x - ABB[0]) > 30) PALMS.push([x, zN(x) - 1 - R() * 6, 8 + R() * 7, (R() * 3) | 0]); }
for (let i = 0; i < 120; i++) { const x = -1600 + R() * 3200; PALMS.push([x, 500 + R() * 1500, 10 + R() * 7, (R() * 3) | 0]); }
const MARKS = Array.from({ length: 520 }, () => [-80 + R() * 160, -18 + R() ** 1.5 * 170, R(), R()]);
// low shrubs, and soft swells and hollows of the plain
const TUFTS = Array.from({ length: 220 }, () => [-90 + R() * 180, -18 + R() ** 1.3 * 140, .25 + R() * .5, R()]).filter(([x, z]) => Math.hypot(x + 4, z) > 7 && z < zRoad(x) - 4);
const SWELL = Array.from({ length: 46 }, () => [-160 + R() * 320, -10 + R() ** 1.2 * 150, 6 + R() * 22, R() < .5 ? 1 : -1]);
const STARS = Array.from({ length: 260 }, () => [R(), R() ** 1.4, .3 + R() * .9, R() * TAU]);
// a date palm sprite: a leaning trunk and a crown of drooping fronds
function palmSprite(v, col) {
  const c = mk(160, 200), g = c.getContext('2d'), r = rng(57 + v * 13), lean = (r() - .5) * 30, cx = 80 + lean, cy = 46;
  g.fillStyle = g.strokeStyle = col; g.lineCap = 'round';
  g.beginPath(); g.moveTo(76, 200); g.quadraticCurveTo(78 + lean * .2, 120, cx - 2.5, cy + 4); g.lineTo(cx + 2.5, cy + 4); g.quadraticCurveTo(84 + lean * .2, 120, 84, 200); g.closePath(); g.fill();
  for (let i = 0; i < 14; i++) {
    const a = -Math.PI * (1.08 - (i / 13) * 1.16) + (r() - .5) * .2, L = 52 + r() * 18, droop = .3 + Math.abs(i / 13 - .5) * 1.4;
    const ex = cx + Math.cos(a) * L * .55, ey = cy + Math.sin(a) * L * .45 - 8, tx = cx + Math.cos(a) * L, ty = cy + Math.sin(a) * L * .5 + droop * 30;
    g.lineWidth = 3.2; g.beginPath(); g.moveTo(cx, cy); g.quadraticCurveTo(ex, ey, tx, ty); g.stroke();
    for (let j = 1; j < 9; j++) { const s = j / 9, px = (1 - s) ** 2 * cx + 2 * (1 - s) * s * ex + s * s * tx, py = (1 - s) ** 2 * cy + 2 * (1 - s) * s * ey + s * s * ty, l = 9 * (1 - s * .6); g.lineWidth = 1.4; g.beginPath(); g.moveTo(px, py); g.lineTo(px - l * .5, py + l); g.moveTo(px, py); g.lineTo(px + l * .5, py + l); g.stroke(); }
  }
  return c;
}

S.haram = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const H = S.husam && S.husam.H; if (!H) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, phone = W < Hh * .8;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    if (!st.palm) st.palm = [0, 1, 2].map((v) => palmSprite(v, '#1c1712'));
    const [zen, mid, low, hor, gfar, gnear, lit] = lightAt(p);
    const night = seg(p, .2, .34) * (1 - seg(p, .56, .64)), dusk = 1 - seg(p, .05, .32), dawn = seg(p, .55, .63) * (1 - seg(p, .7, .8));
    // ----- camera -----
    const [EX, EY, EZ, YAW, ZM] = camAt(p), cy0 = Math.cos(YAW), sy0 = Math.sin(YAW);
    const CX = W * (phone ? .62 : .38), CY = Hh * (phone ? .62 : .5), F = (phone ? W * 1.15 : Math.min(Hh * 1.2, W * .8)) * ZM;
    let PX = 0, PY = 0, PS = 0;
    const pj = (x, y, z) => { const dx = x - EX, dz = z - EZ, zc = dx * sy0 + dz * cy0; if (zc < .5) return false; PS = F / zc; PX = CX + (dx * cy0 - dz * sy0) * PS; PY = CY + (EY - y) * PS; return true; };
    const sy = (x, y, z) => CY + (EY - y) * F / Math.max(.5, (x - EX) * sy0 + (z - EZ) * cy0);
    const haze = (z) => c01((z - EZ - 80) / 1200) * (.25 + .5 * lit);
    const glow = (x, y, r, col, a) => { if (a <= 0 || r <= 0) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, css(col, a)); q.addColorStop(1, css(col, 0)); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
    // ----- sky -----
    let q = g.createLinearGradient(0, 0, 0, CY);
    q.addColorStop(0, css(zen)); q.addColorStop(.5, css(mid)); q.addColorStop(.86, css(low)); q.addColorStop(1, css(hor));
    g.fillStyle = q; g.fillRect(0, 0, W, CY + 1);
    g.globalCompositeOperation = 'lighter';
    glow(W * (phone ? .02 : .06), CY, Math.max(W, Hh) * .5, [255, 150, 90], .32 * dusk); // the sun has set in the west, over the river
    glow(W * .96, CY, Math.max(W, Hh) * .55, [255, 196, 140], .4 * dawn); //            and rises in the east
    g.globalCompositeOperation = 'source-over';
    const sa = smooth(seg(p, .16, .32)) * (1 - smooth(seg(p, .56, .64)));
    if (sa > 0) {
      const rot = (p - .2) * .5;
      for (const [sx, sy0, sr, sp] of STARS) {
        const xx = ((sx + rot * (1 - sy0 * .6)) % 1 + 1) % 1 * W, yy = sy0 * CY * .92 + Math.sin(sx * 9 + rot * 3) * 6;
        g.fillStyle = `rgba(236,232,244,${(sa * (.25 + .55 * sr) * (.75 + .25 * Math.sin(t * 1.3 + sp)) * (1 - sy0 * .5)).toFixed(3)})`; g.fillRect(xx, yy, sr * 1.4, sr * 1.4);
      }
    }
    // the moon, a few nights before full, climbing as the night goes
    const ma = smooth(seg(p, .02, .16)) * (1 - smooth(seg(p, .6, .7)));
    if (ma > 0) {
      const mk2 = seg(p, 0, .6), mx = W * (phone ? .78 - .1 * mk2 : .2 + .06 * mk2), my = phone ? Hh * (.5 - .06 * mk2) : Hh * (.3 - .16 * mk2), mr = Math.max(7, Math.min(W, Hh) * .015);
      g.globalCompositeOperation = 'lighter'; glow(mx, my, mr * 7, [214, 210, 236], (.1 + .14 * night) * ma); g.globalCompositeOperation = 'source-over';
      g.save(); g.translate(mx, my); g.rotate(Math.PI - .6);
      g.fillStyle = `rgba(150,156,190,${(ma * (.12 + .1 * night)).toFixed(3)})`; g.beginPath(); g.arc(0, 0, mr, 0, TAU); g.fill();
      const mq = g.createRadialGradient(-mr * .2, 0, 0, 0, 0, mr); mq.addColorStop(0, `rgba(252,248,236,${(ma * (.7 + .3 * night)).toFixed(3)})`); mq.addColorStop(1, `rgba(226,222,212,${(ma * (.6 + .3 * night)).toFixed(3)})`);
      g.fillStyle = mq; g.beginPath(); g.arc(0, 0, mr, -Math.PI / 2, Math.PI / 2); g.ellipse(0, 0, mr * .62, mr, 0, Math.PI / 2, Math.PI * 1.5, false); g.fill();
      g.fillStyle = `rgba(150,146,150,${(ma * .18).toFixed(3)})`; [[.3, -.3, .22], [.5, .2, .16], [.1, .35, .12]].forEach(([a, b, c]) => { g.beginPath(); g.arc(mr * a, mr * b, mr * c, 0, TAU); g.fill(); });
      g.restore();
    }
    // ----- the far line of palm groves and the ground -----
    const band = lerp3(lerp3(hor, [26, 24, 30], .55), [92, 104, 98], lit * .35);
    g.fillStyle = css(band); g.beginPath(); g.moveTo(0, CY + 1);
    for (let X = 0; X <= W + 4; X += 3) g.lineTo(X, CY - Hh * (.002 + .006 * Math.max(0, Math.sin(X * .011 + 1.3)) * (.55 + .45 * Math.sin(X * .29) * Math.sin(X * .13))));
    g.lineTo(W + 8, CY + 1); g.closePath(); g.fill();
    q = g.createLinearGradient(0, CY, 0, Hh);
    q.addColorStop(0, css(lerp3(gfar, hor, .25))); q.addColorStop(.25, css(gfar)); q.addColorStop(1, css(gnear));
    g.fillStyle = q; g.fillRect(0, CY, W, Hh - CY);
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .14; g.fillStyle = st.pat; g.fillRect(0, CY, W, Hh - CY); g.restore();
    // ----- swells and hollows of the plain -----
    for (const [x, z, r, sgn] of SWELL) {
      if (!pj(x, 0, z) || PS * r < 6) continue; const rx = r * PS, ry = Math.max(2, rx * (EY + 1.5) / (z - EZ + r) * .9);
      g.save(); g.translate(PX, PY); g.scale(1, ry / rx);
      const gr = g.createRadialGradient(0, 0, 0, 0, 0, rx); gr.addColorStop(0, sgn > 0 ? `rgba(255,236,200,${(.05 + .06 * lit).toFixed(3)})` : `rgba(30,20,20,${(.08 + .05 * lit).toFixed(3)})`); gr.addColorStop(1, 'rgba(30,20,20,0)');
      g.fillStyle = gr; g.fillRect(-rx, -rx, rx * 2, rx * 2); g.restore();
    }
    // ----- the river across the middle distance, mirroring the sky -----
    const nb = [], fb = [];
    for (let x = -2400; x <= 2600; x += Math.abs(x) < 600 ? 8 : 40) { if (pj(x, 0, zN(x))) nb.push([PX, PY]); if (pj(x, 0, zF(x))) fb.push([PX, PY]); }
    if (nb.length > 1 && fb.length > 1) {
      const yb = Math.max(...nb.map((v) => v[1]));
      g.beginPath(); nb.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); for (let i = fb.length - 1; i >= 0; i--) g.lineTo(fb[i][0], fb[i][1]); g.closePath();
      q = g.createLinearGradient(0, CY, 0, Math.max(CY + 4, yb));
      q.addColorStop(0, css(lerp3(low, [20, 22, 36], .18))); q.addColorStop(.5, css(lerp3(mid, [20, 22, 36], .22))); q.addColorStop(1, css(lerp3(zen, [10, 12, 22], .25)));
      g.fillStyle = q; g.fill();
      g.save(); g.clip(); g.lineWidth = 1;
      for (let i = 0; i < 200; i++) {
        const x = -900 + ((i * 97) % 200) / 200 * 1800 + Math.sin(t * .4 + i) * 3, z = zN(x) + 2 + ((i * 53) % 100) / 100 * (zF(x) - zN(x) - 4);
        if (!pj(x, 0, z)) continue; const l = Math.min(40, PS * (2 + (i % 5) * 1.5));
        g.strokeStyle = i % 3 ? `rgba(255,240,226,${(.14 + .22 * lit).toFixed(3)})` : 'rgba(20,20,34,.25)'; g.beginPath(); g.moveTo(PX - l, PY); g.lineTo(PX + l, PY); g.stroke();
      }
      g.restore();
      g.strokeStyle = css(lerp3(gfar, [240, 230, 210], .3), .22 + .2 * lit); g.lineWidth = 1; g.beginPath(); nb.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke();
    }
    // the road on the embankment, a pale trodden line toward al-Ghadiriyya
    { g.strokeStyle = css(lerp3(gfar, [236, 220, 190], .25 + .1 * lit), .6); let first = true; g.beginPath();
      for (let x = -1800; x < 400; x += 6) { if (!pj(x, 0, zRoad(x))) { first = true; continue; } g.lineWidth = Math.max(.6, Math.min(6, PS * 3)); if (first) { g.moveTo(PX, PY); first = false; } else g.lineTo(PX, PY); }
      g.stroke(); }
    // marks on the near ground
    for (const [mx, mz, a, b] of MARKS) {
      if (!pj(mx, 0, mz) || PS < 2) continue; const l = Math.min(28, PS * (.25 + a * .6));
      g.strokeStyle = b < .55 ? `rgba(20,14,12,${(.16 + .08 * lit).toFixed(3)})` : `rgba(255,236,206,${(.06 + .08 * lit).toFixed(3)})`; g.lineWidth = Math.max(.6, Math.min(2, PS * .03));
      g.beginPath(); g.moveTo(PX - l, PY); g.lineTo(PX + l, PY); g.stroke();
    }

    // ----- colours of this light -----
    const man0 = lerp3([30, 24, 24], [70, 58, 50], lit), rim = dusk > .05 ? `rgba(255,190,140,${(.5 * dusk).toFixed(3)})` : null;
    const earthTop = lerp3(lerp3([150, 108, 76], [70, 70, 90], night), [196, 162, 118], seg(p, .6, .8)), earthBot = lerp3(earthTop, [16, 12, 14], .55);
    const stone = lerp3([30, 28, 34], [214, 192, 154], lit), stoneSh = lerp3(stone, [40, 36, 48], .42), tile = lerp3([14, 22, 32], [46, 124, 150], lit), dark = lerp3([10, 8, 12], [52, 38, 30], lit);
    const L2 = [];
    // a small lantern: a dark frame round a warm flame
    const lamp = (x, y, z, a) => { if (a > .01) L2.push([z - .01, () => {
      if (!pj(x, y, z)) return; const fl = a * (.85 + .15 * Math.sin(t * 7 + x) * Math.sin(t * 4.3 + z)), s = PS;
      g.globalCompositeOperation = 'lighter'; glow(PX, PY, s * 2.2, [255, 160, 80], .24 * fl); glow(PX, PY + s * .7, s * 1.1, [255, 150, 80], .1 * fl); g.globalCompositeOperation = 'source-over';
      g.fillStyle = 'rgba(20,14,10,.9)'; g.fillRect(PX - s * .07, PY - s * .12, s * .14, s * .22);
      g.fillStyle = `rgba(255,222,160,${Math.min(1, fl * 1.2).toFixed(3)})`; g.fillRect(PX - s * .045, PY - s * .08, s * .09, s * .14);
    }]); };
    // ----- the palms, and low shrubs on the near plain -----
    for (const [x, z, hgt, v] of PALMS) L2.push([z, () => {
      if (!pj(x, 0, z)) return; const ph = hgt * PS; if (ph < 2 || PX < -ph || PX > W + ph) return;
      g.globalAlpha = 1 - haze(z) * .9; g.drawImage(st.palm[v], PX - ph * .4, PY - ph, ph * .8, ph); g.globalAlpha = 1;
    }]);
    const tuftC = css(lerp3([40, 32, 26], [104, 92, 66], lit));
    for (const [x, z, k, v] of TUFTS) L2.push([z, () => {
      if (!pj(x, 0, z) || PX < -20 || PX > W + 20) return; const s = PS * k; if (s < 2.5) return;
      g.strokeStyle = tuftC; g.lineWidth = Math.max(.6, s * .045);
      for (let i = 0; i < 7; i++) { const a = (i / 6 - .5) * 1.9 + Math.sin(v * 30 + i) * .2; g.beginPath(); g.moveTo(PX, PY); g.quadraticCurveTo(PX + Math.sin(a) * s * .2, PY - s * .4, PX + Math.sin(a) * s * .7, PY - Math.cos(a) * s * .6); g.stroke(); }
    }]);
    // ----- the graves: a pit, the earth beside it, then the mound -----
    const moundPath = (X, cy, rx, ry, top, flat) => { g.beginPath(); g.ellipse(X, cy, rx, ry, 0, 0, Math.PI); g.bezierCurveTo(X - rx * flat, cy - top * 1.32, X + rx * flat, cy - top * 1.32, X + rx, cy); g.closePath(); };
    MOUNDS.forEach(([x, z, l, w, h], i) => {
      const a = i === 3 ? .15 : .15 + i * .006, dig = seg(p, a, a + .06), fill = seg(p, a + .065, .27);
      if (dig <= 0) return;
      L2.push([z, () => {
        if (!pj(x, 0, z)) return; const X = PX, s = PS, yb = sy(x, 0, z + w / 2), yf = sy(x, 0, z - w / 2), cy = (yb + yf) / 2, rx = l / 2 * s, ry = Math.max(.6, (yf - yb) / 2);
        const pit = dig * (1 - fill);
        if (pit > 0) { g.fillStyle = css(lerp3(earthBot, [6, 4, 6], .5)); g.beginPath(); g.ellipse(X, cy, rx * (.5 + .5 * dig), ry * (.5 + .5 * dig), 0, 0, TAU); g.fill(); }
        const ph = dig * (1 - fill * .9) * .55, pz = z + w / 2 + .9;
        if (ph > .01) { const pyb = sy(x, 0, pz + .5), pyf = sy(x, 0, pz - .5); q = g.createLinearGradient(0, (pyb + pyf) / 2 - ph * s, 0, (pyb + pyf) / 2); q.addColorStop(0, css(earthTop)); q.addColorStop(1, css(earthBot)); g.fillStyle = q; moundPath(X + rx * .2, (pyb + pyf) / 2, rx * .8, (pyf - pyb) / 2, ph * s, .8); g.fill(); }
        if (fill > 0) {
          const top = h * s * smooth(fill);
          q = g.createLinearGradient(0, cy - top * 1.1, 0, cy + ry); q.addColorStop(0, css(earthTop)); q.addColorStop(1, css(earthBot)); g.fillStyle = q;
          moundPath(X, cy, rx, ry, top, l > 4 ? .82 : .95); g.fill();
          if (night > .05) { g.strokeStyle = `rgba(200,210,240,${(.4 * night * fill).toFixed(3)})`; g.lineWidth = Math.max(.6, s * .035); g.beginPath(); g.moveTo(X - rx * .7, cy - top * .7); g.bezierCurveTo(X - rx * .5, cy - top * 1.25, X + rx * .3, cy - top * 1.3, X + rx * .6, cy - top * .9); g.stroke(); }
          if (dusk > .05) { g.strokeStyle = `rgba(255,200,150,${(.35 * dusk * fill).toFixed(3)})`; g.lineWidth = Math.max(.6, s * .03); g.beginPath(); g.moveTo(X - rx, cy); g.bezierCurveTo(X - rx * .95, cy - top * 1.32, X - rx * .2, cy - top * 1.32, X, cy - top); g.stroke(); }
        }
      }]);
    });
    // a soft light on al-'Abbas's grave while the words speak of it
    const abA = seg(p, .25, .29) * (1 - seg(p, .34, .38));
    // ----- the men of Banu Asad: they come along the river road, stand in a row behind the place, dig, and go home -----
    const walkPos = (ax, az, bx, bz, u) => [mix(ax, bx, u), mix(az, bz, u), Math.hypot(bx - ax, bz - az) * u * 4.2];
    const AB0 = -330; // where the two bound for al-'Abbas's place start along the road
    const roadPos = (m, u) => { const x = mix(AB0 - m.i * 2, m.x, u); return [x, zRoad(x) + (m.z - zRoad(m.x)) * u ** 4, Math.abs(x - AB0) * 4.2]; };
    for (const m of MEN) {
      let x, z, pose = 0, dir = m.dir, ph = 0, dig = -1, al = 1, lampHeld = m.lamp, lampOn = null;
      const rx = -9.5 + m.i * 1.0, rz = 4.2;
      if (p < .15) {
        const end = m.ab ? .13 : .1;
        if (p < end) { const u = seg(p, m.a0, end); if (m.ab) { [x, z, ph] = roadPos(m, u); dir = 1; } else { [x, z, ph] = walkPos(m.sx, m.sz, rx, rz, u); dir = rx > m.sx ? 1 : -1; } pose = 1; }
        else if (m.ab || p < .135) { x = m.ab ? m.x : rx; z = m.ab ? m.z : rz; dir = m.ab ? m.dir : -1; }
        else { [x, z, ph] = walkPos(rx, rz, m.x, m.z, seg(p, .135, .15)); pose = 1; dir = m.x < rx ? -1 : 1; }
      } else if (p < .345) {
        x = m.x; z = m.z; if (p < .275) dig = ((p - .15) * 64 + m.ph) % 1;
        if (m.lamp) { lampHeld = false; lampOn = [m.x + .6 * m.dir, .12, m.z - .5]; }
      } else {
        const u = seg(p, .345 + m.i * .002, .44);
        if (m.ab) { [x, z, ph] = roadPos(m, 1 - u); dir = -1; }
        else { [x, z, ph] = walkPos(m.x, m.z, m.sx, m.sz, u); dir = m.sx > m.x ? 1 : -1; }
        pose = u > 0 ? 1 : 0; al = 1 - seg(p, .4, .44);
      }
      if (al <= 0) continue;
      if (lampOn) lamp(...lampOn, (1 - lit) * 1.1);
      L2.push([z, () => {
        if (!pj(x, 0, z)) return; const h = 1.75 * PS; if (PX < -40 || PX > W + 40) return;
        g.globalAlpha = al * (1 - haze(z) * .7);
        if (h < 2.5) { g.fillStyle = css(man0); g.fillRect(PX - .6, PY - Math.max(1.5, h), 1.2, Math.max(1.5, h)); g.globalAlpha = 1; return; }
        const col = css(lerp3(man0, [10, 8, 10], m.tone * .3));
        g.fillStyle = 'rgba(10,8,10,.22)'; g.beginPath(); g.ellipse(PX + PS * .3, PY, PS * .5, PS * .07, 0, 0, TAU); g.fill();
        if (dig < 0) H.man(g, PX, PY, h, dir, { pose, ph }, col, rim);
        else {
          const stoop = dig < .55, k = stoop ? dig / .55 : (dig - .55) / .45;
          H.man(g, PX, PY, h, dir, { pose: stoop ? 2 : 0 }, col, rim);
          g.save(); g.translate(PX, PY); g.scale(h * dir, h); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = .026;
          if (stoop) { const dy = Math.sin(k * Math.PI) * .05; g.beginPath(); g.moveTo(.27, -.58 + dy); g.lineTo(.5, -.04 + dy); g.stroke(); g.beginPath(); g.moveTo(.46, -.06 + dy); g.lineTo(.56, -.09 + dy); g.lineTo(.6, .02 + dy); g.lineTo(.5, .05 + dy); g.closePath(); g.fill(); }
          else {
            const a = -.4 - k * .9, hx = .08, hy = -.52, bx = hx + Math.cos(a) * .45, by = hy + Math.sin(a) * .45;
            g.beginPath(); g.moveTo(hx, hy); g.lineTo(bx, by); g.stroke(); g.beginPath(); g.ellipse(bx, by, .06, .035, a, 0, TAU); g.fill();
            if (k > .35) { g.fillStyle = css(earthTop, .9); for (let e = 0; e < 4; e++) { const f = (k - .35) / .65 + e * .06; g.fillRect(bx + f * .5 + e * .03 - .015, by - Math.sin(f * Math.PI) * .25 + f * .5 - .015, .03, .03); } }
          }
          g.restore();
        }
        g.globalAlpha = 1;
      }]);
      if (lampHeld && p < .44) lamp(x + .32 * dir, .82, z - .1, (1 - lit) * 1.1 * al);
    }
    // ----- three visitors in the night, with a shaded lamp (Kamil al-Ziyarat 135–136) -----
    if (p > .39 && p < .56) VIS.forEach(([ax, az, bx, bz], i) => {
      const u1 = seg(p, .4 + i * .004, .45), u2 = seg(p, .5, .555 - i * .003), al = seg(p, .39, .41) * (1 - seg(p, .535, .555));
      let x, z, pose = 1, dir = 1, ph;
      if (u2 > 0) { x = mix(bx, ax, u2); z = mix(bz, az, u2); dir = -1; ph = u2 * 92; }
      else { x = mix(ax, bx, u1); z = mix(az, bz, u1); ph = u1 * 92; if (u1 >= 1) { pose = i === 0 && p > .46 && p < .49 ? 2 : 0; } }
      if (i === 1) lamp(x + .3 * dir, .8, z - .1, .55 * al);
      L2.push([z, () => {
        if (!pj(x, 0, z)) return; g.globalAlpha = al;
        H.man(g, PX, PY, 1.75 * PS, dir, { pose, ph }, css([14, 12, 16]), `rgba(150,160,200,${(.35 * al).toFixed(3)})`); g.globalAlpha = 1;
      }]);
    });

    // ----- the shrines (art): courtyard walls with two tiers of arches, the sanctuary with its gilded iwan, the drum,
    // the gold dome and two gold minarets. Morning sun from the right (east). They rise course by course with hb.
    const goldG = (x0, x1, k) => { const gg = g.createLinearGradient(x0, 0, x1, 0); gg.addColorStop(0, css(lerp3([60, 44, 20], [150, 104, 34], k))); gg.addColorStop(.42, css(lerp3([110, 90, 44], [255, 236, 168], k))); gg.addColorStop(.62, css(lerp3([96, 76, 32], [234, 186, 84], k))); gg.addColorStop(1, css(lerp3([52, 38, 16], [136, 92, 30], k))); return gg; };
    const quad = (P, fill) => { g.beginPath(); let ok = true; P.forEach(([x, y, z], i) => { if (!pj(x, y, z)) ok = false; if (i) g.lineTo(PX, PY); else g.moveTo(PX, PY); }); if (!ok) return; g.closePath(); g.fillStyle = fill; g.fill(); };
    const vq = (x0, x1, y0, y1, z, cTop, cBot) => { const ya = sy(x0, y1, z), yb = sy(x0, y0, z), gg = g.createLinearGradient(0, ya, 0, yb); gg.addColorStop(0, css(cTop)); gg.addColorStop(1, css(cBot)); quad([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], gg); };
    const clipUp = (hb, x, z, fn) => { const y = sy(x, hb, z); g.save(); g.beginPath(); g.rect(-10, y, W + 20, Hh - y + 10); g.clip(); fn(); g.restore(); };
    const arches = (x0, x1, z, y0, y1, n, col, inset = 0) => { // a row of pointed arches on a face at depth z, world units
      const w = (x1 - x0) / n; g.fillStyle = col; g.beginPath();
      for (let k = 0; k < n; k++) {
        const ax = x0 + w * (k + .18 + inset), bx = x0 + w * (k + .82 - inset), b0 = y0 + inset * w * .5, hgt = y1 - y0 - inset * w; if (!pj(ax, b0, z)) return;
        const X0 = PX, Y0 = PY; pj(bx, b0, z); const X1 = PX, s = PS, mx = (X0 + X1) / 2;
        g.moveTo(X0, Y0); g.lineTo(X0, Y0 - hgt * .62 * s); g.quadraticCurveTo(X0, Y0 - hgt * .95 * s, mx, Y0 - hgt * s); g.quadraticCurveTo(X1, Y0 - hgt * .95 * s, X1, Y0 - hgt * .62 * s); g.lineTo(X1, Y0); g.closePath();
      }
      g.fill();
    };
    const lampsIn = (1 - lit) * .9 + .08, sun = lerp3([255, 214, 168], [255, 250, 240], lit);
    const st0 = lerp3(stone, sun, .14), stTop = lerp3(stone, [255, 246, 226], .22), stBot = lerp3(stone, [60, 50, 56], .22);
    const tileHi = lerp3(tile, [140, 210, 220], .25), niche = lerp3(tile, [8, 14, 26], .55);
    // a face of the courtyard wall: plinth, two tiers of arched niches, the tiled band at the top
    const courtFace = (x0, x1, z, Hw, n, shade) => {
      const k = shade ? .3 : 0;
      vq(x0, x1, 0, Hw, z, lerp3(stTop, [40, 36, 48], k), lerp3(stBot, [30, 26, 36], k));
      arches(x0, x1, z - .02, .8, Hw * .5, n, css(lerp3(tileHi, [30, 40, 60], k))); arches(x0, x1, z - .03, .8, Hw * .5, n, css(niche), .07);
      arches(x0, x1, z - .02, Hw * .54, Hw * .84, n, css(lerp3(tileHi, [30, 40, 60], k))); arches(x0, x1, z - .03, Hw * .54, Hw * .84, n, css(niche), .07);
      vq(x0, x1, Hw * .87, Hw, z - .04, lerp3(tile, [20, 30, 50], k), lerp3(tile, [10, 16, 28], .2 + k));
      quad([[x0, Hw * .87, z - .05], [x1, Hw * .87, z - .05], [x1, Hw * .885, z - .05], [x0, Hw * .885, z - .05]], css(lerp3([120, 96, 50], [240, 204, 120], lit)));
    };
    const shrine = (o, hb, gl, al) => {
      if (hb <= 0) return;
      const { x: cx, z: cz, C, Hw, B, Hb } = o, wallH = Math.min(hb, Hw), sanH = Math.min(hb, Hb), gk = lit * gl + .2 * (1 - gl), nW = Math.round(C / 2.6);
      // the back wall's inner face and the side walls' inner faces (the east-facing one in the sun)
      L2.push([cz + C, () => clipUp(hb, cx, cz + C, () => courtFace(cx - C, cx + C, cz + C, Hw, nW * 2, 1))]);
      L2.push([cz + C - .1, () => {
        quad([[cx - C, 0, cz - C], [cx - C, 0, cz + C], [cx - C, wallH, cz + C], [cx - C, wallH, cz - C]], css(lerp3(st0, sun, .18)));
        quad([[cx + C, 0, cz - C], [cx + C, 0, cz + C], [cx + C, wallH, cz + C], [cx + C, wallH, cz - C]], css(stoneSh));
        quad([[cx - C, wallH, cz - C], [cx + C, wallH, cz - C], [cx + C, wallH, cz + C], [cx - C, wallH, cz + C]], css(lerp3(stTop, [250, 240, 220], .1), .0));
      }]);
      // the sanctuary roof, the drum and the dome
      L2.push([cz + B, () => quad([[cx - B, sanH, cz - B], [cx + B, sanH, cz - B], [cx + B, sanH, cz + B], [cx - B, sanH, cz + B]], css(stTop))]);
      L2.push([cz, () => {
        if (hb <= Hb || !pj(cx, Hb, cz)) return;
        const s = PS, X = PX, Yb = PY, rd = o.rd * s, dh = o.dh * s, dr = o.dr * s, dt = o.dt * s;
        clipUp(hb, cx, cz, () => {
          g.fillStyle = gl > 0 ? goldG(X - rd, X + rd, gk) : css(st0); g.fillRect(X - rd, Yb - dh, rd * 2, dh);
          g.fillStyle = css(tile); g.fillRect(X - rd, Yb - dh, rd * 2, dh * .2);
          g.fillStyle = css(niche); for (let k = -3; k <= 3; k++) { const wx = X + k * rd * .27; g.beginPath(); g.moveTo(wx - rd * .05, Yb - dh * .2); g.lineTo(wx - rd * .05, Yb - dh * .6); g.quadraticCurveTo(wx, Yb - dh * .75, wx + rd * .05, Yb - dh * .6); g.lineTo(wx + rd * .05, Yb - dh * .2); g.closePath(); g.fill(); }
          const Y = Yb - dh;
          const dome = () => { g.beginPath(); g.moveTo(X - dr, Y); g.bezierCurveTo(X - dr * 1.24, Y - dt * .36, X - dr * 1.08, Y - dt * .76, X - dr * .34, Y - dt * .9); g.quadraticCurveTo(X - dr * .07, Y - dt * .95, X, Y - dt); g.quadraticCurveTo(X + dr * .07, Y - dt * .95, X + dr * .34, Y - dt * .9); g.bezierCurveTo(X + dr * 1.08, Y - dt * .76, X + dr * 1.24, Y - dt * .36, X + dr, Y); g.closePath(); };
          dome(); g.fillStyle = css(st0); g.fill();
          if (gl > 0) {
            g.globalAlpha = gl; dome(); g.fillStyle = goldG(X - dr * 1.25, X + dr * 1.25, lit); g.fill();
            g.save(); dome(); g.clip(); g.strokeStyle = css(lerp3([90, 66, 24], [176, 128, 44], lit), .5); g.lineWidth = Math.max(.6, s * .12);
            for (let k = -4; k <= 4; k++) { const f = k / 4.6; g.beginPath(); g.moveTo(X + dr * f, Y); g.bezierCurveTo(X + dr * f * 1.22, Y - dt * .4, X + dr * f * .9, Y - dt * .78, X, Y - dt); g.stroke(); }
            g.restore(); g.globalAlpha = 1;
          }
          g.strokeStyle = css(lerp3(st0, [255, 236, 168], gl), .9); g.lineWidth = Math.max(1, s * .25); g.beginPath(); g.moveTo(X, Y - dt); g.lineTo(X, Y - dt - 4 * s); g.stroke();
          g.fillStyle = css(lerp3(st0, [255, 232, 160], gl)); g.beginPath(); g.arc(X, Y - dt - 3.2 * s, Math.max(1, s * .6), 0, TAU); g.fill();
          if (gl > 0) { g.globalCompositeOperation = 'lighter'; glow(X + dr * .4, Y - dt * .52, dr * .9, [255, 248, 220], .3 * gl * lit * al); glow(X, Y - dt * .45, dr * 2.8, [255, 214, 140], .14 * gl * al); g.globalCompositeOperation = 'source-over'; }
        });
      }]);
      // the sanctuary's front: tiled, with the gilded iwan
      L2.push([cz - B, () => clipUp(hb, cx, cz - B, () => {
        vq(cx - B, cx + B, 0, Hb, cz - B, lerp3(tile, [255, 255, 255], .08), lerp3(tile, [0, 0, 0], .2));
        arches(cx - B, cx - B * .5, cz - B - .02, 1, Hb * .8, 2, css(niche)); arches(cx + B * .5, cx + B, cz - B - .02, 1, Hb * .8, 2, css(niche));
        if (!pj(cx, 0, cz - B)) return; const s = PS, X = PX, Y = PY, iw = B * .5 * s;
        g.fillStyle = gl > 0 ? goldG(X - iw, X + iw, gk) : css(st0); g.fillRect(X - iw, Y - Hb * s * .98, iw * 2, Hb * s * .98);
        arches(cx - B * .36, cx + B * .36, cz - B - .05, 0, Hb * .8, 1, css(lerp3([90, 66, 24], [190, 140, 50], gk * gl)));
        arches(cx - B * .3, cx + B * .3, cz - B - .06, 0, Hb * .72, 1, css(dark));
        g.globalCompositeOperation = 'lighter'; glow(X, Y - Hb * s * .3, iw * 1.4, [255, 200, 130], .5 * lampsIn * al); g.globalCompositeOperation = 'source-over';
      })]);
      // two minarets before the sanctuary
      [-1, 1].forEach((sd) => { const mx = cx + sd * o.M, mzz = cz - B - 1.5; L2.push([mzz, () => {
        if (!pj(mx, 0, mzz)) return; const s = PS, X = PX, Y = PY, r = 1.4 * s, Hm = o.Hm * s;
        clipUp(hb, mx, mzz, () => {
          const sh = g.createLinearGradient(X - r, 0, X + r, 0); sh.addColorStop(0, css(lerp3(tile, [0, 0, 0], .3))); sh.addColorStop(.65, css(lerp3(tile, [255, 255, 255], .12))); sh.addColorStop(1, css(tile));
          g.fillStyle = sh; g.fillRect(X - r, Y - Hm * .7, r * 2, Hm * .7);
          g.fillStyle = css(lerp3(st0, [255, 236, 168], gl * .6)); for (let k = 1; k < 6; k++) g.fillRect(X - r, Y - Hm * .7 * k / 6, r * 2, Math.max(1, s * .3));
          const gd = gl > 0 ? goldG(X - r * 1.8, X + r * 1.8, gk) : css(st0);
          g.fillStyle = gd; g.fillRect(X - r * 1.8, Y - Hm * .72, r * 3.6, Hm * .03); g.fillRect(X - r * .85, Y - Hm * .88, r * 1.7, Hm * .16); g.fillRect(X - r * 1.3, Y - Hm * .89, r * 2.6, Hm * .02);
          g.beginPath(); g.moveTo(X - r * .9, Y - Hm * .89); g.bezierCurveTo(X - r * 1.4, Y - Hm * .93, X - r * .4, Y - Hm * .97, X, Y - Hm); g.bezierCurveTo(X + r * .4, Y - Hm * .97, X + r * 1.4, Y - Hm * .93, X + r * .9, Y - Hm * .89); g.closePath(); g.fill();
          g.strokeStyle = css(lerp3(st0, [255, 236, 168], gl)); g.lineWidth = Math.max(.8, s * .2); g.beginPath(); g.moveTo(X, Y - Hm); g.lineTo(X, Y - Hm - 2.5 * s); g.stroke();
          g.globalCompositeOperation = 'lighter'; glow(X, Y - Hm * .8, r * 3, [255, 200, 130], .45 * lampsIn * al); g.globalCompositeOperation = 'source-over';
        });
      }]); });
      // the front wall of the courtyard, its corner towers and its gate
      L2.push([cz - C, () => clipUp(hb, cx, cz - C, () => {
        courtFace(cx - C, cx - o.gate, cz - C, Hw, nW, 0); courtFace(cx + o.gate, cx + C, cz - C, Hw, nW, 0);
        [-1, 1].forEach((sd) => { const tx = cx + sd * C; vq(tx - 2, tx + 2, 0, Hw * 1.3, cz - C - .3, stTop, stBot); vq(tx - 2, tx + 2, Hw * 1.08, Hw * 1.24, cz - C - .31, tileHi, tile); vq(tx - 2.3, tx + 2.3, Hw * 1.3, Hw * 1.36, cz - C - .32, stTop, stTop); });
        if (!pj(cx, 0, cz - C)) return; const s = PS, X = PX, Y = PY, gw = o.gate * s, gh = Hw * 1.55 * s;
        g.fillStyle = gl > 0 ? goldG(X - gw, X + gw, gk) : css(st0); g.fillRect(X - gw, Y - gh, gw * 2, gh);
        g.strokeStyle = css(lerp3([90, 66, 24], [190, 140, 50], gk * gl), .9); g.lineWidth = Math.max(.8, s * .25); g.strokeRect(X - gw * .9, Y - gh * .96, gw * 1.8, gh * .96);
        arches(cx - o.gate * .62, cx + o.gate * .62, cz - C - .1, 0, Hw * 1.22, 1, css(lerp3([90, 66, 24], [190, 140, 50], gk * gl)));
        arches(cx - o.gate * .55, cx + o.gate * .55, cz - C - .11, 0, Hw * 1.12, 1, css(dark));
        g.globalCompositeOperation = 'lighter'; glow(X, Y - gh * .3, gw * 1.6, [255, 196, 120], .55 * lampsIn * al); g.globalCompositeOperation = 'source-over';
      })]);
    };
    // a paved forecourt before the gate, and the shrine's ground
    const pa = seg(p, .64, .74);
    if (pa > 0) L2.push([1e5, () => {
      g.globalAlpha = pa; quad([[-12, 0, -28], [12, 0, -28], [40, 0, -150], [-40, 0, -150]], css(lerp3(lerp3(gnear, [236, 226, 206], .35), [255, 250, 240], .1 * lit)));
      quad([[-34, 0, -32], [34, 0, -32], [34, 0, 32], [-34, 0, 32]], css(lerp3(gfar, [236, 226, 206], .3))); g.globalAlpha = 1;
    }]);
    shrine(SHR[0], 52 * ease.io(seg(p, .62, .74)), seg(p, .7, .78), 1);
    shrine(SHR[1], 42 * ease.io(seg(p, .65, .76)), seg(p, .72, .8), 1);
    // ----- the town gathers: plastered houses, lit on the east, a door and a window or two -----
    if (p > .65) for (const h of HOUSES) {
      const k = ease.out(seg(p, h.a, h.a + .06)); if (k <= 0) continue;
      L2.push([h.z, () => {
        const hh = h.h * k, x0 = h.x - h.w / 2, x1 = h.x + h.w / 2, z0 = h.z - h.d / 2, z1 = h.z + h.d / 2, hz = haze(h.z) * .8;
        const base = lerp3(lerp3(HT[h.t], [24, 22, 30], 1 - lit), hor, hz);
        quad([[x0, hh, z0], [x1, hh, z0], [x1, hh, z1], [x0, hh, z1]], css(lerp3(base, [255, 250, 236], .14 * lit)));
        if (h.x > EX) quad([[x0, 0, z0], [x0, 0, z1], [x0, hh, z1], [x0, hh, z0]], css(lerp3(base, [60, 50, 64], .32)));
        else quad([[x1, 0, z0], [x1, 0, z1], [x1, hh, z1], [x1, hh, z0]], css(lerp3(base, [255, 236, 200], .12 * lit)));
        quad([[x0, 0, z0], [x1, 0, z0], [x1, hh, z0], [x0, hh, z0]], css(lerp3(base, [70, 60, 66], .12)));
        if (!pj(h.x, 0, z0) || h.w * PS < 7 || k < .9) return; const s = PS, X = PX, Y = PY;
        g.fillStyle = css(lerp3(base, [30, 24, 26], .55)); g.fillRect(X - h.w * s * .5, Y - hh * s, h.w * s, Math.max(1, s * .25));
        g.fillRect(X + h.w * s * (h.dx - .5) * .6 - s * .5, Y - s * 2.1, s, s * 2.1);
        g.fillStyle = h.win ? css(lerp3(lerp3(base, [30, 24, 26], .6), [255, 196, 120], lampsIn * .9)) : css(lerp3(base, [30, 24, 26], .5));
        for (let w = 0; w < (h.w > 9 ? 2 : 1); w++) g.fillRect(X + h.w * s * (w ? .2 : -.3), Y - hh * s * .7, s * .9, s * 1.1);
      }]);
    }
    // ----- pilgrims on every road -----
    if (p > .67) {
      const flow = (p - .6) * 1.6, cB = [26, 22, 26], cW = lerp3([70, 66, 70], [236, 230, 216], lit), cBr = lerp3([40, 32, 30], [120, 92, 68], lit);
      const FL = [null, [40, 112, 72], [20, 18, 20], [150, 44, 36]];
      for (const m of PILS) {
        const al = seg(p, m.ap, m.ap + .02); if (al <= 0) continue;
        let f = (m.off + flow * m.sp) % 1; if (m.back) f = 1 - f;
        const [ax, az, nx, nz, dx] = along(m.r, f), x = ax + nx * m.j * m.r.w, z = az + nz * m.j * m.r.w, fade = Math.min(1, f * 12, (1 - f) * 12);
        L2.push([z, () => {
          if (!pj(x, 0, z)) return; const h = 1.7 * PS; if (PX < -20 || PX > W + 20 || PY - h > Hh) return;
          const col = css(lerp3(m.c < .55 ? cB : m.c < .85 ? cW : cBr, hor, haze(z) * .8));
          g.globalAlpha = al * fade;
          if (h < 3) { g.fillStyle = col; g.fillRect(PX - .7, PY - Math.max(1.6, h), 1.4, Math.max(1.6, h)); }
          else if (h < 16) {
            g.fillStyle = col; const bw = h * .17, sw = Math.sin(m.ph + flow * 60 * m.sp) * h * .05;
            g.beginPath(); g.moveTo(PX - bw, PY); g.lineTo(PX - bw * .8 + sw, PY - h * .78); g.lineTo(PX + bw * .8 + sw, PY - h * .78); g.lineTo(PX + bw, PY); g.closePath(); g.fill();
            g.beginPath(); g.arc(PX + sw, PY - h * .86, h * .1, 0, TAU); g.fill();
          } else H.man(g, PX, PY, h * 1.03, m.back ? -dx : dx, { pose: 1, ph: m.ph + flow * 60 * m.sp }, col, lit > .5 ? 'rgba(255,248,230,.35)' : null);
          if (m.fl && h > 2) { g.strokeStyle = col; g.lineWidth = Math.max(.6, h * .03); g.beginPath(); g.moveTo(PX + h * .12, PY - h * .5); g.lineTo(PX + h * .12, PY - h * 1.45); g.stroke(); g.fillStyle = css(lerp3(FL[m.fl], hor, haze(z) * .7)); g.fillRect(PX + h * .12, PY - h * 1.45, h * .32, h * .2); }
          g.globalAlpha = 1;
        }]);
      }
    }
    L2.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
    // ----- names over the places -----
    const label = (txt, x, y, z, a) => {
      if (a <= 0 || !pj(x, y, z)) return;
      g.globalAlpha = a; g.direction = enDir(); g.textAlign = 'center'; g.textBaseline = 'alphabetic';
      g.font = `600 ${Math.round(Math.max(13, Math.min(19, W * .014)))}px ${FONT.ui}`; g.fillStyle = 'rgba(243,217,143,.95)';
      const s = enTr(txt), hw = g.measureText(s).width / 2; // a name kept on screen (the English ones are wider)
      g.shadowColor = 'rgba(10,8,14,.85)'; g.shadowBlur = 8; g.fillText(s, Math.max(hw + 8, Math.min(W - hw - 8, PX)), PY - 14); g.shadowBlur = 0;
      g.strokeStyle = 'rgba(243,217,143,.55)'; g.lineWidth = 1; g.beginPath(); g.moveTo(PX, PY - 8); g.lineTo(PX, PY); g.stroke(); g.globalAlpha = 1;
    };
    if (abA > 0 && pj(ABB[0], 0, ABB[1])) { g.globalCompositeOperation = 'lighter'; glow(PX, PY, Math.max(14, PS * 6), [255, 210, 150], .35 * abA); g.globalCompositeOperation = 'source-over'; }
    label('العبّاس بن عليّ', ABB[0], 3, ABB[1], abA);
    const nm = seg(p, .79, .82) * (1 - seg(p, .87, .9));
    label('مرقد الحسين عليه السلام', 0, SHR[0].Hb + SHR[0].dh + SHR[0].dt + 12, 0, nm);
    label('مرقد العبّاس بن عليّ', ABB[0], SHR[1].Hb + SHR[1].dh + SHR[1].dt + 10, ABB[1], nm);
    // the air: a warm haze over the plain by day, and a vignette
    if (lit > .5) { q = g.createLinearGradient(0, CY - Hh * .15, 0, CY + Hh * .12); q.addColorStop(0, css(hor, 0)); q.addColorStop(.6, css(hor, .16 * (lit - .5) * 2)); q.addColorStop(1, css(hor, 0)); g.fillStyle = q; g.fillRect(0, CY - Hh * .15, W, Hh * .27); }
    q = g.createRadialGradient(W * .42, Hh * .5, Math.min(W, Hh) * .3, W * .42, Hh * .5, Math.hypot(W, Hh) * .62);
    q.addColorStop(0, 'rgba(10,8,14,0)'); q.addColorStop(1, `rgba(10,8,14,${(.22 + .3 * (1 - lit)).toFixed(3)})`); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
  },
};
})();
