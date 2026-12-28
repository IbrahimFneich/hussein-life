// العصر: the afternoon of the tenth at Karbala, after he was killed, told only through symbols (the owner's decision:
// nothing is drawn on al-Husayn; he does not appear in this scene at all). A pinhole camera in metres (x across, y up,
// z away), low among the tents of his camp, looking east over the plain toward the Euphrates, a thin line of light far
// off under the palms; the army's tents stand small along it in the haze. The sun is low behind the viewer on the right
// (south-west): the tents are lit on their right and throw long shadows to the left, longer as it sinks.
// Each symbol keeps to a checked text (dev/quotes-asr.txt):
//   the dust: black, dark, a red wind in it, nothing seen; an hour, then it clears (al-Malhuf p177, a late source)
//   the horse: his horse comes running and neighing, the women come out: the horse without a rider (al-Amali of
//     al-Saduq p226, from al-Sadiq from his father from his grandfather). The clause on its mane is left out of the
//     caption and is not drawn: the horse is clean.
//   the camp: the tents plundered, their bundles, jars and camels gone, the door-curtains torn, ropes down (al-Amali
//     p228–229, Fatima bint al-Husayn; and al-Irshad 2:112 «وانتهبوا رحله وإبله وأثقاله», in the ghadiriyya prose)
//   the sky: it turns red, and the ground with it (Kamil al-Ziyarat p94, Abu Basir from al-Sadiq)
// Everything follows from p; t only drifts the dust and the red wind, flutters the torn cloth and swishes the tail.
//   -.06–.09 the dust rises over the plain        .09–.15 nothing is seen       .15–.27 it clears; a haze stays low
//   .27–.43  the riderless horse runs in out of the haze and stops by the great tent; .42–.47 head up, then down
//   .40–.47  three veiled women come out to its door; .50–.54 they go back in
//   .53–.71  the camp is emptied, tent by tent    .70–.92 the sky turns red, the ground with it    .92– stillness
// Invented: 15 tents, 3 kneeling camels, about 40 bundles, jars, saddlebags and rolled mats, 3 women, the horse's colour
// and saddle and where it stops, a rag or broken jar left by each emptied tent, 90 far tents of the army (their camp is
// implied by al-Irshad 2:113 «ثمّ عاد إلى مضربه»; the placement is invented), the wind dropping at the end, 120 tufts,
// 40 stones, 140 palms beyond the river, the clouds. The horse's rim light stays pale: nothing red on its mane.
(() => {
const R = rng(6110);
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const lerp3 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const mulc = (a, l, f = 1) => [a[0] * l[0] / 255 * f, a[1] * l[1] / 255 * f, a[2] * l[2] / 255 * f];
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const blob = (g, P) => { const n = P.length; let a = P[n - 1], b = P[0]; g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); for (let i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } g.closePath(); };
const hull = (P) => { // convex hull of [x, z] points (monotone chain)
  P = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = []; for (const v of P) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], v) <= 0) lo.pop(); lo.push(v); }
  for (let i = P.length - 1; i >= 0; i--) { const v = P[i]; while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], v) <= 0) up.pop(); up.push(v); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
};
// the light through the afternoon, flat: [p, zenith, mid sky, horizon, far ground, near ground, sunlit, shade]
const K = [
  [-.06, 78, 104, 142, 156, 162, 166, 214, 196, 166, 190, 164, 126, 152, 120, 88, 250, 226, 186, 96, 76, 66],
  [.32, 84, 104, 140, 166, 162, 156, 224, 194, 156, 196, 160, 118, 150, 112, 80, 252, 214, 166, 92, 68, 58],
  [.62, 80, 94, 130, 176, 152, 140, 234, 182, 132, 194, 146, 102, 140, 96, 66, 252, 194, 136, 84, 58, 50],
  [.77, 104, 56, 66, 192, 104, 84, 238, 146, 96, 196, 116, 80, 128, 72, 52, 248, 156, 108, 78, 40, 38],
  [.9, 84, 20, 30, 166, 42, 38, 228, 92, 60, 176, 72, 50, 112, 40, 32, 242, 116, 80, 62, 20, 22],
  [1.05, 50, 13, 22, 120, 30, 32, 196, 70, 48, 138, 52, 38, 82, 28, 26, 208, 92, 66, 46, 15, 18],
];
const keyAt = (p) => { let i = 1; while (i < K.length - 1 && p > K[i][0]) i++; const A = K[i - 1], B = K[i], k = smooth(c01((p - A[0]) / (B[0] - A[0]))); const v = A.slice(1).map((x, j) => x + (B[j + 1] - x) * k); return [0, 1, 2, 3, 4, 5, 6].map((j) => v.slice(j * 3, j * 3 + 3)); };

// ----- the camp: [x, z, size, cloth (0 goat hair, 1 pale wool), sags when emptied, emptied from p] -----
const TENTS = [[-6.5, 24, 1.05, 1, 0, .535], [-19, 31, .95, 0, 1, .55], [5.5, 38, .9, 0, 0, .56], [-31, 41, .95, 0, 0, .57], [-12, 45, .9, 1, 1, .58],
  [-43, 53, .95, 0, 0, .59], [-24, 58, .85, 0, 1, .6], [13, 56, .85, 0, 0, .61], [-4, 64, .85, 0, 0, .62], [-56, 66, .9, 0, 1, .63],
  [-36, 74, .85, 1, 0, .64], [-16, 80, .85, 0, 0, .65], [4, 84, .8, 0, 1, .66], [22, 74, .8, 0, 0, .67], [-50, 88, .8, 0, 0, .68]];
const BIG = TENTS[0];
// what the plunderers leave behind, by each tent: [x, z, type (0 rag, 1 broken jar), size, tent]
const LEFT = TENTS.map(([x, z, k], i) => [x + (i % 2 ? 1.6 : -1.4) * k - 2.2 * k, z - 1.6 - R() * 1.2, i % 3 === 1 ? 1 : 0, .9 + R() * .4, i]);
const ROPES = [];
TENTS.forEach(([x, z], i) => TENTS.map(([x2, z2], j) => [Math.hypot(x - x2, z - z2), j]).filter(([, j]) => j > i).sort((a, b) => a[0] - b[0]).slice(0, 2).forEach(([dd, j]) => { if (dd < 17) ROPES.push([i, j, R() < .45]); }));
// their goods: [x, z, type (0 bundle, 1 jar, 2 saddlebag, 3 rolled mat), size, colour, tent]
const CLOTHS = [[150, 96, 56], [182, 150, 100], [92, 80, 100], [204, 186, 146], [112, 82, 60], [70, 86, 70]];
const GEAR = [];
TENTS.forEach(([x, z, k], ti) => {
  const n = ti === 0 ? 5 : 2 + (R() * 2.2 | 0);
  for (let i = 0; i < n; i++) { const side = ti === 0 || i % 2 ? -1 : 1; GEAR.push([x + side * (3.7 + R() * 1.8) * k, z - 1.2 + R() * 2.6, R() * 4 | 0, .8 + R() * .5, CLOTHS[R() * CLOTHS.length | 0], ti]); }
});
// kneeling camels with their loads, behind the camp on the left: [x, z, dir, gone from p]
const CAMELS = [[-34, 47, 1, .575], [-28, 50.5, -1, .595], [-38, 57, 1, .615]];
const TUFTS = [], STONES = [];
while (TUFTS.length < 120) {
  const z = 4 + R() ** 1.5 * 190, x = -8 + (R() - .5) * z * 1.9;
  if (TENTS.every(([tx, tz, k]) => Math.hypot(tx - x, (tz - z) * 1.4) > 5 * k) && Math.hypot(x + .4, z - 21.8) > 3) TUFTS.push([x, z, .35 + R() * .6, R()]);
}
while (STONES.length < 40) { const z = 3 + R() ** 1.3 * 40, x = -6 + (R() - .5) * z * 2; if (Math.hypot(x + .4, z - 21.8) > 2.5) STONES.push([x, z, .12 + R() * .3, R()]); }
const PATCHES = Array.from({ length: 70 }, () => { const z = 6 + R() ** 1.4 * 500; return [-8 + (R() - .5) * z * 2, z, 3 + R() * 18 * (1 + z / 120), R() < .55 ? 1 : 0, .5 + R() * .5]; });
const MARKS = Array.from({ length: 220 }, () => { const z = 8 + R() ** 1.6 * 900; return [-10 + (R() - .5) * z * 2, z, R(), R()]; });
const PALMS = Array.from({ length: 140 }, () => { const z = 1240 + R() ** .8 * 520; return [(R() - .5) * z * 1.8, z, 12 + R() * 9, R()]; });
const ARMY = Array.from({ length: 90 }, () => { const z = 760 + R() * 300; return [(R() - .5) * z * 1.3, z, .8 + R() * .5, R() < .07]; });
// cloud banks: [x, y (fractions of the sky), width, puffs [dx, dy, r]]
const CLOUDS = Array.from({ length: 7 }, (_, i) => [.02 + i * .155 + R() * .06, .1 + R() * .45, .1 + R() * .14, Array.from({ length: 9 }, () => [(R() - .5) * 2, (R() - .5) * .5, .25 + R() * .5])]);
// the horse's way: out of the haze far on the right to the great tent's side
const HA = [28, 320], HB = [-.4, 21.8];
const HDIST = Math.hypot(HA[0] - HB[0], HA[1] - HB[1]);
// the women at the great tent's door: [dx across, height in m]
const WOMEN = [[-.85, 1.58], [.05, 1.52], [.8, 1.48]];

// ----- painters -----
// a tent at ground point (X, Y), s px per m-ish (khiyam's ridge shape), lit from the right; sg sags it, op draws its
// door-curtain back, tr tears it away; fl flutters the torn cloth
function tent(g, X, Y, s, c) {
  const sg = c.sg, top = 2.6 - .95 * sg, shL = 1.4 - .75 * sg, shR = 1.4 - .12 * sg, cL = 2.25 - 1 * sg, cR = 2.25 - .4 * sg, px = X + .5 * sg * s;
  const path = () => { g.beginPath(); g.moveTo(X - 3.3 * s, Y); g.lineTo(X - 2.9 * s, Y - shL * s); g.quadraticCurveTo(X - 1.6 * s, Y - cL * s, px, Y - top * s); g.quadraticCurveTo(X + 1.6 * s, Y - cR * s, X + 2.9 * s, Y - shR * s); g.lineTo(X + 3.3 * s, Y); g.closePath(); };
  // guy ropes to their stakes; the left one hangs slack once the tent is emptied and sags
  g.strokeStyle = css(c.rope, .6); g.lineWidth = Math.max(.5, s * .03);
  g.beginPath();
  for (const sd of [-1, 1]) {
    const ax = X + sd * 2.9 * s, ay = Y - (sd < 0 ? shL : shR) * s, bx = X + sd * 4.9 * s, by = Y + .25 * s, sl = sd < 0 ? sg : 0;
    g.moveTo(ax, ay); g.quadraticCurveTo((ax + bx) / 2, (ay + by) / 2 + sl * 1.4 * s, bx, by);
  }
  g.stroke();
  let gr = g.createLinearGradient(0, Y - top * s, 0, Y);
  gr.addColorStop(0, css(lerp3(c.cloth, c.lit2, .22))); gr.addColorStop(.55, css(c.cloth)); gr.addColorStop(1, css(c.low));
  g.fillStyle = gr; path(); g.fill();
  g.save(); path(); g.clip();
  // the left of it turned from the sun, seams, a woven band
  gr = g.createLinearGradient(X - 3.3 * s, 0, X + 3.3 * s, 0);
  gr.addColorStop(0, css(c.shade, .5)); gr.addColorStop(.45, css(c.shade, .16)); gr.addColorStop(.62, css(c.shade, 0)); gr.addColorStop(1, css(c.lit2, .1));
  g.fillStyle = gr; g.fillRect(X - 3.4 * s, Y - 3 * s, 6.8 * s, 3 * s);
  g.strokeStyle = css(c.shade, .3); g.lineWidth = Math.max(.5, s * .025); g.beginPath();
  for (const u of [-2.1, -1.2, 1.2, 2.1]) { g.moveTo(X + u * s, Y); g.lineTo(X + u * s * .92, Y - (2.6 - Math.abs(u) * .42) * s); }
  g.stroke();
  g.fillStyle = css(c.band); g.fillRect(X - 3.4 * s, Y - .62 * s, 6.8 * s, .16 * s); g.fillStyle = css(c.band, .55); g.fillRect(X - 3.4 * s, Y - .38 * s, 6.8 * s, .07 * s);
  g.restore();
  g.strokeStyle = css(c.lit2, .35); g.lineWidth = Math.max(.6, s * .05); g.beginPath(); g.moveTo(px, Y - top * s); g.quadraticCurveTo(X + 1.6 * s, Y - cR * s, X + 2.9 * s, Y - shR * s); g.stroke(); // the sun along the right slope
  // the doorway, the curtain over it, or what is left of it
  const dw = .55 * s, dh = 1.45 * s;
  g.fillStyle = css(c.dark); g.beginPath(); g.moveTo(X - dw, Y); g.lineTo(X - dw * .7, Y - dh); g.lineTo(X + dw * .7, Y - dh); g.lineTo(X + dw, Y); g.closePath(); g.fill();
  const cv = (1 - c.tr) * (1 - c.op * .72); // how much of the door the curtain still covers (drawn back to the right)
  if (cv > .01) {
    const l = X + dw - 2 * dw * cv;
    gr = g.createLinearGradient(l, 0, X + dw, 0); // its folds
    for (let i = 0; i <= 6; i++) gr.addColorStop(i / 6, css(mulc(c.curt, [255, 255, 255], i % 2 ? .78 : 1.04)));
    g.fillStyle = gr; g.beginPath(); g.moveTo(l - .02 * s, Y); g.lineTo(l + dw * .3 * (1 - cv) - .02 * s, Y - dh); g.lineTo(X + dw * .7, Y - dh); g.lineTo(X + dw, Y); g.closePath(); g.fill();
    g.fillStyle = css(c.curt2, .85); const x0 = Math.min(l, X - dw); g.fillRect(x0, Y - dh * .66, X + dw - x0, dh * .06); g.fillRect(x0, Y - dh * .34, X + dw - x0, dh * .045);
  }
  if (c.tr > .01) { // a torn strip hangs from the lintel and stirs in the wind
    g.fillStyle = css(c.curt, c.tr); const w = c.fl;
    g.beginPath(); g.moveTo(X - dw * .7, Y - dh); g.lineTo(X - dw * .3, Y - dh);
    g.quadraticCurveTo(X - dw * .25 + w * s * .12, Y - dh * .55, X - dw * .42 + w * s * .2, Y - dh * .18);
    g.lineTo(X - dw * .58 + w * s * .16, Y - dh * .3); g.quadraticCurveTo(X - dw * .62 + w * s * .06, Y - dh * .6, X - dw * .7, Y - dh); g.fill();
    if (sg > 0) { g.beginPath(); g.moveTo(X + 1.9 * s, Y - 1.85 * s); g.quadraticCurveTo(X + 2.2 * s + w * s * .15, Y - 1.2 * s, X + 2.05 * s + w * s * .3, Y - .7 * s); g.lineTo(X + 1.8 * s + w * s * .2, Y - .9 * s); g.closePath(); g.fill(); }
  }
}
// a kneeling camel, facing +x, h px per metre (hump about 1.9 m), and its load
const CAMEL = [[-.95, 0], [-1.05, -.4], [-.85, -.95], [-.45, -1.32], [-.05, -1.22], [.3, -.95], [.48, -.62], [.6, -.6], [.7, -1.1], [.78, -1.62], [.9, -1.75], [1.12, -1.7], [1.18, -1.6], [1.02, -1.55], [.92, -1.48], [.86, -1.05], [.82, -.45], [.72, -.08], [.55, 0]];
function camel(g, x, y, h, dir, col, load, shade) {
  g.save(); g.translate(x, y); g.scale(h * dir, h);
  g.fillStyle = css(col); g.beginPath(); blob(g, CAMEL); g.fill();
  g.fillStyle = css(shade, .35); g.beginPath(); g.ellipse(-.2, -.25, .75, .25, 0, 0, TAU); g.fill();
  g.fillStyle = css(load); g.beginPath(); blob(g, [[-.7, -.9], [-.75, -1.3], [-.45, -1.62], [0, -1.6], [.25, -1.25], [.2, -.9], [-.25, -1.05]]); g.fill();
  g.fillStyle = css(shade, .3); g.fillRect(-.6, -1.2, .8, .06);
  g.restore();
}
// a woman of the Household: a faceless veiled silhouette, head to foot in one dark cloak; h px tall
const VEIL = [[-.22, 0], [-.2, -.28], [-.17, -.55], [-.16, -.72], [-.13, -.8], [-.09, -.86], [-.085, -.93], [-.03, -.995], [.04, -.995], [.085, -.93], [.09, -.86], [.13, -.8], [.17, -.72], [.18, -.55], [.2, -.28], [.23, 0]];
function veiled(g, x, y, h, col, rim) {
  g.save(); g.translate(x, y); g.scale(h, h);
  g.fillStyle = rim; g.beginPath(); blob(g, VEIL.map(([a, b]) => [a + .025, b - .006])); g.fill();
  g.fillStyle = col; g.beginPath(); blob(g, VEIL); g.fill();
  g.restore();
}
// the dust: a tile of dark billows, wrapped in x, made once
function dustTile() {
  const c = mk(512, 256), q = c.getContext('2d'), r = rng(177);
  q.fillStyle = 'rgb(40,28,24)'; q.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 420; i++) {
    const x = r() * 512, y = r() * 256, rad = 10 + r() ** 2 * 80, v = r(), col = v < .45 ? [14, 10, 10] : v < .8 ? [70, 48, 38] : v < .93 ? [104, 70, 50] : [120, 50, 34];
    for (const ox of [-512, 0, 512]) { const gr = q.createRadialGradient(x + ox, y - rad * .2, 0, x + ox, y, rad); gr.addColorStop(0, css(col, .34)); gr.addColorStop(1, css(col, 0)); q.fillStyle = gr; q.fillRect(x + ox - rad, y - rad, rad * 2, rad * 2); }
  }
  return c;
}

S.asr = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const H = S.husam && S.husam.H;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, phone = W < Hh * .8;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const [zen, mid, hor, gFar, gNear, lit, shade] = keyAt(p);
    const lit2 = lerp3(lit, [255, 255, 255], .2), red = smooth(seg(p, .68, .9));
    // ----- the dust's course and the wind -----
    const rise = smooth(seg(p, -.06, .1)), dens = smooth(seg(p, -.06, .02)), clear = smooth(seg(p, .15, .27)), storm = dens * (1 - clear);
    const haze = (1 - clear) * .9 + clear * (1 - smooth(seg(p, .27, .8))) * .55; // the low dust that settles after
    const wind = 1 - .75 * smooth(seg(p, .78, 1)); // and the wind drops
    // ----- camera: a slow walk in toward the great tent -----
    const push = ease.io(seg(p, -.06, 1.05));
    let EX = mix(1.4, -1.2, push), EY = mix(1.75, 1.55, push), EZ = mix(-2, 5.5, push);
    const CX = W / 2, CY = Hh * (phone ? .66 : .56), F = phone ? W * 1.45 : Math.min(Hh * 1.5, W * .95);
    if (phone) EX -= 2.6;
    let PX = 0, PY = 0, PS = 0;
    const pj = (x, y, z) => { const zc = z - EZ; if (zc < .4) return false; PS = F / zc; PX = CX + (x - EX) * PS; PY = CY + (EY - y) * PS; return true; };
    const zf = mix(1100, 140, haze); // the air: far things sink into the haze colour
    const hz = lerp3(hor, gFar, .35);
    const fog = (c, z) => lerp3(c, hz, 1 - Math.exp(-Math.max(0, z - EZ) / zf));
    // the sun low behind on the right: shadows run to the left and a little away, longer as it sinks
    const sunEl = mix(32, 5, smooth(seg(p, -.06, 1))) * Math.PI / 180, SL = 1 / Math.tan(sunEl), SX = -.92, SZ = .4;
    const shadowCol = css(mulc(shade, [255, 255, 255], .55), .56 * (1 - storm * .8));
    const castShadow = (P3) => { // P3: [x, y, z] points of a thing; its shadow on the ground
      const pts = hull(P3.map(([x, y, z]) => [x + y * SL * SX, z + y * SL * SZ]).concat(P3.filter(([, y]) => y < .05).map(([x, , z]) => [x, z]))), out = [];
      for (const [a, b] of pts) { if (!pj(a, 0, Math.max(b, EZ + .5))) return; out.push([PX, PY]); }
      g.beginPath(); out.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.closePath(); g.fill();
    };
    // ----- the sky -----
    let q = g.createLinearGradient(0, 0, 0, CY);
    q.addColorStop(0, css(zen)); q.addColorStop(.5, css(mid)); q.addColorStop(.88, css(lerp3(mid, hor, .7))); q.addColorStop(1, css(hor));
    g.fillStyle = q; g.fillRect(0, 0, W, CY + 1);
    q = g.createLinearGradient(0, 0, W, 0); q.addColorStop(0, 'rgba(20,14,24,.12)'); q.addColorStop(.6, 'rgba(20,14,24,0)'); q.addColorStop(1, css(lit2, .1));
    g.fillStyle = q; g.fillRect(0, 0, W, CY + 1);
    // cloud banks, lit from the right, which take the red first
    if (storm < .98) for (const [cx, cy, cw, puffs] of CLOUDS) {
      const X = cx * W, Y = (phone ? .28 + cy * 1.1 : cy) * CY, sw = cw * W * (phone ? 1.6 : 1), top = lerp3(lerp3(lit2, [255, 248, 236], .35), [255, 116, 76], red * .8), und = lerp3(lerp3(mid, zen, .25), [120, 30, 34], red * .7);
      for (const [dx, dy, r] of puffs) {
        const x = X + dx * sw, y = Y + dy * sw * .18, rx = r * sw * .7, ry = r * sw * .16;
        g.save(); g.translate(x, y); g.scale(rx, ry);
        const gr = g.createRadialGradient(.25, -.3, 0, 0, 0, 1); gr.addColorStop(0, css(top, .34)); gr.addColorStop(.55, css(und, .16)); gr.addColorStop(1, css(und, 0));
        g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore();
      }
    }
    // the glow low in the east once the red comes
    if (red > 0) { q = g.createLinearGradient(0, CY * .4, 0, CY); q.addColorStop(0, 'rgba(255,90,60,0)'); q.addColorStop(1, `rgba(255,112,72,${(.3 * red).toFixed(3)})`); g.fillStyle = q; g.fillRect(0, CY * .4, W, CY * .6 + 1); }
    // ----- beyond the river: palms against the sky, the far bank -----
    const palmCol = (z) => fog(lerp3(mulc(gNear, [255, 255, 255], .45), [36, 22, 22], .5), z * .55);
    for (const [x, z, hgt, v] of PALMS) {
      if (!pj(x, 0, z)) continue; const ph = hgt * PS; if (PX < -10 || PX > W + 10) continue;
      g.strokeStyle = css(palmCol(z)); g.lineWidth = Math.max(.7, ph * .05);
      const tx = PX + (v - .5) * ph * .2, ty = PY - ph;
      g.beginPath(); g.moveTo(PX, PY); g.lineTo(tx, ty); g.stroke();
      g.lineWidth = Math.max(.7, ph * .04);
      for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * .55; g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(tx + Math.cos(a) * ph * .22, ty + Math.sin(a) * ph * .16, tx + Math.cos(a) * ph * .36, ty + Math.sin(a) * ph * .12 + ph * .14); g.stroke(); }
    }
    g.fillStyle = css(palmCol(1300)); g.beginPath(); g.moveTo(0, CY + 1);
    for (let X = 0; X <= W + 4; X += 4) g.lineTo(X, CY - Hh * (.003 + .004 * Math.max(0, Math.sin(X * .011 + 1)) * (.6 + .4 * Math.sin(X * .23) * Math.sin(X * .13))));
    g.lineTo(W + 8, CY + 1); g.closePath(); g.fill();
    // ----- the plain -----
    q = g.createLinearGradient(0, CY, 0, Hh);
    q.addColorStop(0, css(lerp3(gFar, hz, .5))); q.addColorStop(.06, css(gFar)); q.addColorStop(.4, css(lerp3(gFar, gNear, .6))); q.addColorStop(1, css(gNear));
    g.fillStyle = q; g.fillRect(0, CY, W, Hh - CY);
    if (pj(0, 0, 1180)) { // the Euphrates: a line of the sky's light below the palms
      g.fillStyle = css(lerp3(hor, [255, 250, 240], .3), .8 * (1 - storm)); g.fillRect(0, PY - .7, W, 1.5);
      g.fillStyle = css(lerp3(gFar, [40, 30, 30], .4), .35 * (1 - storm)); g.fillRect(0, PY + 1, W, 1);
    }
    // the army's tents, small along the river in the haze
    for (const [x, z, k, flag] of ARMY) {
      if (!pj(x, 0, z) || PX < -10 || PX > W + 10) continue; const s = PS * k;
      g.fillStyle = css(fog(mulc([96, 74, 62], lit, .8), z)); g.beginPath(); g.moveTo(PX - 3 * s, PY); g.quadraticCurveTo(PX - 1.2 * s, PY - 2.6 * s, PX, PY - 2.6 * s); g.quadraticCurveTo(PX + 1.2 * s, PY - 2.6 * s, PX + 3 * s, PY); g.closePath(); g.fill();
      if (flag) { g.strokeStyle = g.fillStyle; g.lineWidth = .8; g.beginPath(); g.moveTo(PX, PY); g.lineTo(PX, PY - 9 * s); g.stroke(); }
    }
    // the ground's own light and dark: drifts of pale sand, darker trodden earth
    for (const [x, z, r, light, a] of PATCHES) {
      if (!pj(x, 0, z)) continue; const rx = r * PS, ry = Math.max(1.5, rx * (EY + .3) / (z - EZ)); if (PX < -rx || PX > W + rx) continue;
      g.save(); g.translate(PX, PY); g.scale(rx, ry);
      const gr = g.createRadialGradient(0, 0, 0, 0, 0, 1), col = light ? lerp3(gFar, lit2, .3) : mulc(shade, [255, 255, 255], .9);
      gr.addColorStop(0, css(col, (light ? .26 : .2) * a)); gr.addColorStop(1, css(col, 0)); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore();
    }
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .16; g.fillStyle = st.pat; g.fillRect(0, CY, W, Hh - CY); g.restore();
    for (const [mx, mz, a, b] of MARKS) { // ruts and ridges
      if (!pj(mx, 0, mz)) continue; const l = Math.min(34, PS * (.6 + a * 1.4)); if (PX < -l || PX > W + l) continue;
      g.strokeStyle = b < .55 ? css(shade, .2) : css(lit2, .16); g.lineWidth = Math.max(.6, Math.min(2.2, PS * .05));
      g.beginPath(); g.moveTo(PX - l, PY); g.lineTo(PX + l, PY); g.stroke();
    }
    // ----- the low haze over the plain: the dust settling -----
    if (haze > .01) {
      const hh = Hh * mix(.03, .17, haze);
      q = g.createLinearGradient(0, CY - hh, 0, CY + hh * .8);
      q.addColorStop(0, css(hz, 0)); q.addColorStop(.55, css(lerp3(hz, [150, 110, 84], .3), .75 * haze)); q.addColorStop(1, css(hz, 0));
      g.fillStyle = q; g.fillRect(0, CY - hh, W, hh * 1.8);
    }
    // ----- shadows on the ground, all before anything that stands -----
    g.fillStyle = shadowCol;
    TENTS.forEach(([x, z, k, , sags, tp]) => {
      const h = 2.6 * k * (1 - .35 * sags * smooth(seg(p, tp, tp + .04))), sh = 1.4 * k;
      castShadow([[x - 3.3 * k, 0, z], [x + 3.3 * k, 0, z], [x - 3.3 * k, 0, z + 3.6 * k], [x + 3.3 * k, 0, z + 3.6 * k], [x - 2.9 * k, sh, z + .3], [x - 2.9 * k, sh, z + 3.3 * k], [x, h, z + .3], [x, h, z + 3.3 * k]]);
    });
    CAMELS.forEach(([x, z, dir, gp]) => { const a = 1 - smooth(seg(p, gp, gp + .04)); if (a > .02) { g.globalAlpha = a; castShadow([[x - 1, 0, z - .4], [x + .6, 0, z + .4], [x - .3, 1.3, z], [x + 1.1 * dir, 1.7, z]]); g.globalAlpha = 1; } });
    for (const [x, z, k] of STONES) castShadow([[x - k, 0, z], [x + k, 0, z], [x, k * .8, z]]);
    // ----- what stands, far to near -----
    const L2 = [];
    const rope = lerp3(lit, [150, 130, 104], .5);
    TUFTS.forEach(([x, z, k, v]) => L2.push([z, () => {
      if (!pj(x, 0, z) || PX < -30 || PX > W + 30) return; const s = PS * k; if (s < 1.6) return;
      g.strokeStyle = css(fog(mulc([128, 108, 70], lit, .85), z)); g.lineWidth = Math.max(.6, s * .045);
      for (let i = 0; i < 7; i++) { const a = (i / 6 - .5) * 1.9 + Math.sin(v * 20 + i) * .2 + Math.sin(t * 1.3 + v * 9 + i) * .05 * wind; g.beginPath(); g.moveTo(PX, PY); g.quadraticCurveTo(PX + Math.sin(a) * s * .2, PY - s * .3, PX + Math.sin(a) * s * .6, PY - Math.cos(a) * s * .55); g.stroke(); }
    }]));
    STONES.forEach(([x, z, k, v]) => L2.push([z, () => {
      if (!pj(x, 0, z) || PX < -20 || PX > W + 20) return; const s = PS * k;
      g.fillStyle = css(fog(mulc([150, 130, 104], lit, .8), z)); g.beginPath(); blob(g, [[PX - s, PY], [PX - .8 * s, PY - .5 * s], [PX - .1 * s, PY - .75 * s + v * .2 * s], [PX + .7 * s, PY - .45 * s], [PX + s, PY]]); g.fill();
      g.fillStyle = css(shade, .35); g.beginPath(); g.ellipse(PX - .45 * s, PY - .2 * s, .5 * s, .2 * s, 0, 0, TAU); g.fill();
    }]));
    TENTS.forEach(([x, z, k, cl, sags, tp], i) => L2.push([z, () => {
      if (!pj(x, 0, z)) return;
      const em = smooth(seg(p, tp, tp + .04)), base = cl ? [200, 172, 128] : [66, 50, 42];
      tent(g, PX, PY, PS * k, {
        cloth: fog(mulc(base, lit), z), low: fog(mulc(base, lit, .72), z), lit2: fog(lit2, z), shade: fog(mulc(shade, [255, 255, 255], .5), z),
        band: fog(mulc(cl ? [120, 74, 44] : [176, 140, 96], lit, cl ? 1 : .8), z),
        dark: fog([22, 13, 11], z * 1.5), curt: fog(mulc(cl ? [96, 70, 52] : [84, 76, 104], lit), z), curt2: fog(mulc([214, 176, 110], lit), z), rope: fog(rope, z),
        sg: sags * em, tr: em, op: i === 0 ? smooth(seg(p, .385, .415)) : 0, fl: Math.sin(t * 2.3 + i * 1.7) * Math.sin(t * 3.1 + i) * wind,
      });
    }]));
    // the ropes between the tents; some cut when the camp is emptied
    ROPES.forEach(([i, j, cut]) => L2.push([Math.max(TENTS[i][1], TENTS[j][1]) - .01, () => {
      const [x1, z1, k1, , , t1] = TENTS[i], [x2, z2, k2, , , t2] = TENTS[j], e = smooth(seg(p, Math.min(t1, t2), Math.min(t1, t2) + .04)), a = cut ? 1 - e : 1;
      if (a < .02) return;
      if (!pj(x1 + Math.sign(x2 - x1) * 2.9 * k1, 1.4 * k1, z1)) return; const ax = PX, ay = PY, aw = PS;
      if (!pj(x2 - Math.sign(x2 - x1) * 3.6 * k2, 0, z2 - .5)) return;
      g.strokeStyle = css(fog(rope, Math.max(z1, z2)), .45 * a); g.lineWidth = Math.max(.4, Math.min(aw, PS) * .025);
      g.beginPath(); g.moveTo(ax, ay); g.quadraticCurveTo((ax + PX) / 2, (ay + PY) / 2 + e * Math.abs(PX - ax) * .08, PX, PY); g.stroke();
    }]));
    // their goods, gone when the camp is emptied
    GEAR.forEach(([x, z, ty, sz, col, ti]) => L2.push([z, () => {
      const tp = TENTS[ti][5], a = 1 - smooth(seg(p, tp + .005, tp + .035)); if (a < .02 || !pj(x, 0, z)) return;
      const s = PS * sz, c = fog(mulc(col, lit), z), c2 = fog(mulc(col, lit, .62), z);
      g.globalAlpha = a; g.fillStyle = css(c);
      if (ty === 0) { g.beginPath(); blob(g, [[PX - .5 * s, PY], [PX - .52 * s, PY - .32 * s], [PX - .2 * s, PY - .58 * s], [PX + .25 * s, PY - .55 * s], [PX + .5 * s, PY - .3 * s], [PX + .48 * s, PY]]); g.fill(); g.fillStyle = css(c2); g.beginPath(); g.ellipse(PX, PY - .6 * s, .1 * s, .08 * s, 0, 0, TAU); g.fill(); g.fillRect(PX - .5 * s, PY - .12 * s, s, .12 * s); g.fillRect(PX - .5 * s, PY - .5 * s, .35 * s, .38 * s); }
      else if (ty === 1) { g.fillStyle = css(fog(mulc([176, 116, 74], lit), z)); g.beginPath(); g.ellipse(PX, PY - .32 * s, .2 * s, .3 * s, 0, 0, TAU); g.fill(); g.fillRect(PX - .07 * s, PY - .7 * s, .14 * s, .16 * s); g.fillStyle = css(fog(mulc([176, 116, 74], lit, .6), z)); g.beginPath(); g.ellipse(PX - .07 * s, PY - .3 * s, .12 * s, .26 * s, 0, 0, TAU); g.fill(); }
      else if (ty === 2) { for (const o of [-.28, .28]) { g.beginPath(); blob(g, [[PX + (o - .24) * s, PY], [PX + (o - .25) * s, PY - .42 * s], [PX + (o + .24) * s, PY - .44 * s], [PX + (o + .25) * s, PY]]); g.fill(); } g.fillStyle = css(c2); g.fillRect(PX - .5 * s, PY - .3 * s, s, .06 * s); }
      else { g.beginPath(); g.ellipse(PX, PY - .17 * s, .62 * s, .17 * s, 0, 0, TAU); g.fill(); g.fillStyle = css(c2); g.beginPath(); g.ellipse(PX - .58 * s, PY - .17 * s, .06 * s, .16 * s, 0, 0, TAU); g.fill(); }
      g.globalAlpha = 1;
    }]));
    LEFT.forEach(([x, z, ty, sz, ti]) => L2.push([z, () => {
      const tp = TENTS[ti][5], a = smooth(seg(p, tp + .015, tp + .045)); if (a < .02 || !pj(x, 0, z)) return;
      const s = PS * sz; g.globalAlpha = a;
      if (ty === 0) { g.fillStyle = css(fog(mulc(ti % 2 ? [204, 186, 146] : [92, 84, 108], lit, .9), z)); g.beginPath(); blob(g, [[PX - .6 * s, PY], [PX - .3 * s, PY - .07 * s], [PX + .1 * s, PY - .04 * s], [PX + .55 * s, PY - .09 * s], [PX + .7 * s, PY + .02 * s], [PX + .1 * s, PY + .05 * s]]); g.fill(); }
      else { g.fillStyle = css(fog(mulc([176, 116, 74], lit), z)); g.beginPath(); g.ellipse(PX, PY - .14 * s, .22 * s, .14 * s, -.3, Math.PI * .05, Math.PI * 1.1); g.fill(); g.beginPath(); g.ellipse(PX + .35 * s, PY - .04 * s, .1 * s, .05 * s, .4, 0, TAU); g.fill(); g.beginPath(); g.ellipse(PX - .3 * s, PY - .03 * s, .07 * s, .04 * s, 0, 0, TAU); g.fill(); }
      g.globalAlpha = 1;
    }]));
    CAMELS.forEach(([x, z, dir, gp], i) => L2.push([z, () => {
      const a = 1 - smooth(seg(p, gp, gp + .04)); if (a < .02 || !pj(x, 0, z)) return;
      g.globalAlpha = a; camel(g, PX, PY, PS, dir, fog(mulc([162, 128, 90], lit), z), fog(mulc(CLOTHS[(i * 2 + 1) % CLOTHS.length], lit), z), fog(shade, z)); g.globalAlpha = 1;
    }]));
    // the women at the great tent's door («فخرجن»), back inside before the camp is emptied
    const wv = smooth(seg(p, .405, .45)) * (1 - smooth(seg(p, .5, .54)));
    if (wv > .01) WOMEN.forEach(([dx, hm], i) => { const z = BIG[1] - .3 - 1.3 * wv + i * .05, x = BIG[0] + dx * (.4 + .6 * wv); L2.push([z, () => {
      g.globalAlpha = wv; g.fillStyle = shadowCol; castShadow([[x - .2, 0, z], [x + .2, 0, z], [x, hm, z]]);
      if (!pj(x, 0, z)) { g.globalAlpha = 1; return; }
      veiled(g, PX, PY, PS * hm, css(fog(mulc([36, 28, 30], lit), z)), css(fog(lit2, z), .55));
      g.globalAlpha = 1;
    }]); });
    // the horse: out of the haze on the right, running, then still by the great tent; no rider, a saddle, the reins down
    const hp = seg(p, .27, .43);
    if (H && hp > 0) {
      const e = ease.out(hp), x = mix(HA[0], HB[0], e), z = mix(HA[1], HB[1], e), gait = 1 - smooth(seg(hp, .86, 1));
      const up = smooth(seg(p, .42, .45)), low = smooth(seg(p, .48, .58)), neck = hp < 1 ? .14 * (1 - up) : mix(mix(.14, 0, up), .64, low);
      L2.push([z, () => {
        if (!pj(x, 0, z)) return; const h = PS * 1.5, ph = e * HDIST / .5;
        if (h < 2) { g.fillStyle = css(fog([90, 60, 44], z)); g.fillRect(PX - 1, PY - 2, 2, 2); return; }
        g.fillStyle = shadowCol; castShadow([[x - .9, 1.3, z], [x + .8, 1.25, z], [x - 1.15, 1.9 - neck, z], [x - .6, 0, z - .2], [x + .6, 0, z + .2], [x - .6, 0, z + .2], [x + .6, 0, z - .2]]);
        pj(x, 0, z);
        const top = fog(mulc([122, 74, 46], lit), z), bot = fog(mulc([42, 27, 21], lit), z), far = fog(mulc([70, 44, 30], lit, .75), z);
        const C = { horse: [css(top), css(bot)], far: [css(far), css(bot)], rim: css(lerp3(lit2, hor, red * .3), .4 - .1 * red), rx: .014, ry: -.016 };
        const res = H.draw(g, PX, PY, h, -1, { rider: false, neck, gait, ph, rest: p > .6, swish: Math.sin(t * .7) * .6 * wind }, C, t);
        // the saddle and its cloth, an empty stirrup, the reins hanging
        g.save(); g.translate(PX, PY); g.scale(-h, h);
        const sv = Math.sin(ph) * .12 * gait;
        g.fillStyle = css(fog(mulc([44, 56, 74], lit), z)); g.beginPath(); g.moveTo(-.24, -1.0); g.lineTo(.15, -.99); g.lineTo(.17, -.76); g.lineTo(-.26, -.75); g.closePath(); g.fill();
        g.fillStyle = css(fog(mulc([214, 176, 110], lit), z)); g.fillRect(-.26, -.79, .43, .03);
        g.fillStyle = css(fog(mulc([60, 38, 26], lit), z)); g.beginPath(); blob(g, [[-.22, -.99], [-.2, -1.1], [-.12, -1.05], [.04, -1.04], [.1, -1.12], [.14, -1.0]]); g.fill();
        g.strokeStyle = css(fog(mulc([60, 40, 30], lit), z)); g.lineWidth = Math.max(.012, .8 / h);
        g.beginPath(); g.moveTo(-.04, -1.0); g.lineTo(-.04 + sv, -.66); g.stroke();
        g.beginPath(); g.ellipse(-.04 + sv, -.64, .035, .025, 0, 0, TAU); g.stroke();
        g.restore();
        g.strokeStyle = css(fog(mulc([50, 32, 24], lit), z)); g.lineWidth = Math.max(.6, h * .012);
        const [jx, jy] = res.jaw, kx = PX - .1 * h, ky = PY - 1.08 * h;
        g.beginPath(); g.moveTo(jx, jy); g.quadraticCurveTo((jx + kx) / 2, Math.max(jy, ky) + h * (.18 + .25 * low), kx, ky); g.stroke();
      }]);
    }
    L2.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
    // ----- the dust: a dark wall rising off the plain into the sky, a red wind running through it -----
    if (storm > .005) {
      const tw = Math.ceil(W / 4), th = Math.ceil(Hh / 4);
      if (!st.dt || st.dt.width !== tw || st.dt.height !== th) { st.dt = mk(tw, th); st.dtile = st.dtile || dustTile(); }
      const c = st.dt.getContext('2d'), cy = CY / 4, sc = th / 256 * 1.5, w = 512 * sc;
      c.filter = 'none'; c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(0, 0, tw, th);
      let ox = -((t * 6 + p * 700) % w) - w;
      for (let X = ox; X < tw; X += w) c.drawImage(st.dtile, X, -th * .2, w, 256 * sc);
      ox = -((t * 15 + p * 1500) % w) - w; c.globalAlpha = .55;
      for (let X = ox; X < tw; X += w) c.drawImage(st.dtile, X + w * .37, th * .15, w, 256 * sc * .8);
      // the red wind: long thin wisps
      c.globalAlpha = 1; c.globalCompositeOperation = 'lighter'; c.filter = `blur(${Math.max(1.5, th * .022).toFixed(1)}px)`;
      const rr = rng(91);
      for (let i = 0; i < 26; i++) {
        const sp = .6 + rr(), y = th * (.08 + rr() * .8), len = tw * (.12 + rr() * .28), x = ((rr() * tw * 1.8 + t * 10 * sp + p * 600 * sp) % (tw * 1.8)) - tw * .4, amp = th * (.02 + rr() * .05), ph = rr() * TAU + t * .4 * sp;
        c.strokeStyle = `rgba(${180 + rr() * 50 | 0},${44 + rr() * 30 | 0},24,${(.07 + rr() * .12).toFixed(2)})`; c.lineWidth = th * (.02 + rr() * .04);
        c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + len * .35, y + amp * Math.sin(ph), x + len * .7, y - amp * Math.cos(ph * 1.3), x + len, y + amp * Math.sin(ph * .7) * .6); c.stroke();
      }
      // the wall's billowing top: rises with the storm, sinks back as it clears; below the horizon it takes the
      // near ground only once the storm is full
      const topY = cy - rise * (1 - .75 * clear) * cy * 1.3, amp = th * .05;
      c.globalCompositeOperation = 'destination-in'; c.filter = `blur(${Math.max(1, th * .015).toFixed(1)}px)`; c.fillStyle = '#000';
      c.beginPath(); c.moveTo(-10, th + 10);
      for (let X = -10; X <= tw + 10; X += 4) c.lineTo(X, topY + amp * (.6 * Math.sin(X * .021 + 2 + p * 3) + .3 * Math.sin(X * .067 + 1.3 + t * .15) + .15 * Math.sin(X * .17 + p * 9)));
      c.lineTo(tw + 10, th + 10); c.closePath(); c.fill();
      c.filter = 'none';
      const fg = smooth(seg(p, 0, .09)), gm = c.createLinearGradient(0, 0, 0, th);
      gm.addColorStop(0, '#000'); gm.addColorStop(c01((cy + th * .03) / th), '#000'); gm.addColorStop(1, `rgba(0,0,0,${(.25 + .75 * fg).toFixed(3)})`);
      c.fillStyle = gm; c.fillRect(0, 0, tw, th);
      // the sun on its crest
      c.globalCompositeOperation = 'source-atop';
      const cr = c.createLinearGradient(0, topY - amp, 0, topY + th * .2); cr.addColorStop(0, css(lerp3(lit, [150, 100, 70], .5), .6)); cr.addColorStop(1, 'rgba(150,100,70,0)');
      c.fillStyle = cr; c.fillRect(0, 0, tw, th);
      c.globalCompositeOperation = 'source-over';
      g.globalAlpha = Math.min(1, storm * 1.04); g.drawImage(st.dt, 0, 0, W, Hh); g.globalAlpha = 1;
      g.fillStyle = `rgba(14,8,8,${(.3 * storm * fg).toFixed(3)})`; g.fillRect(0, 0, W, Hh);
    }
    // the red over everything at the end, and a vignette
    if (red > 0) { g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = `rgba(220,60,40,${(.3 * red).toFixed(3)})`; g.fillRect(0, 0, W, Hh); g.restore(); }
    q = g.createRadialGradient(W * .4, Hh * .58, Math.min(W, Hh) * .3, W * .4, Hh * .58, Math.hypot(W, Hh) * .64);
    q.addColorStop(0, 'rgba(10,4,4,0)'); q.addColorStop(1, `rgba(10,4,4,${(.34 + .3 * red).toFixed(3)})`); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
  },
};
})();
