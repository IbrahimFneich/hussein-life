// الغلاف: the night of the tenth of Muharram at Karbala. A pinhole camera in metres (x across, y up, z away), looking east
// over the camp to the Euphrates, a thin line of light on the horizon with the fires of the army all along it. The tents
// stand close, their ropes run one into the next (al-Irshad 2:94: «أن يقرّب بعضهم بيوتهم من بعض، وأن يدخلوا الأطناب
// بعضها في بعض»); lamps in the doorways; the companions pray between them, faceless silhouettes standing, bowing,
// prostrate and seated (2:94: «وقام أصحابه كذلك يصلّون ويدعون»), facing the qibla to the right. al-Husayn (Holy.draw, who
// 'husayn': veil and gold disc) sits before the central tent in supplication. A waxing gibbous moon (the ninth night)
// stands to the left. Everything follows from p; t only twinkles the stars, flickers the lamps and fires.
//   -.05–.3  the camp from above, the title     .1–1.05  the camera comes down toward him
//   .3–.42   the title goes                      .4–.72 the first quote    .74– the second
// Invented: 17 tents, 26 at prayer, 520 fires, 40 far palms, the moon's place.
(() => {
const R = rng(1061);
const FX = .4, FZ = 27; // his place, before the central tent
const TENTS = [[0, 31, 1.25, 1]]; // [x, z, size, lamp]
for (let i = 0; i < 16; i++) {
  for (let k = 0; k < 40; k++) {
    const a = R() * Math.PI, r = 9 + R() * 24, x = Math.cos(a) * r * 1.15, z = 33 + Math.sin(a) * r * .9 - 6;
    if (TENTS.every(([tx, tz, s]) => Math.hypot(tx - x, (tz - z) * 1.2) > 6.6 * Math.max(s, .9)) && z > 24) { TENTS.push([x, z, .78 + R() * .35, R() < .78 ? .5 + R() * .5 : 0]); break; }
  }
}
// ropes between neighbours: each tent's nearest two
const ROPES = [];
TENTS.forEach(([x, z], i) => TENTS.map(([x2, z2], j) => [Math.hypot(x - x2, z - z2), j]).filter(([, j]) => j > i).sort((a, b) => a[0] - b[0]).slice(0, 2).forEach(([dd, j]) => { if (dd < 15) ROPES.push([i, j]); }));
const PRAY = [];
for (let i = 0; i < 26; i++) {
  for (let k = 0; k < 60; k++) {
    const x = (R() - .5) * 44, z = 22 + R() * 34;
    if (Math.hypot(x - FX, z - FZ) < 3) continue;
    if (TENTS.every(([tx, tz, s]) => Math.hypot(tx - x, tz - z) > 4.2 * s) && PRAY.every((o) => Math.hypot(o.x - x, o.z - z) > 1.6)) {
      const lit = TENTS.filter((tt) => tt[3] > 0).map(([tx, tz]) => [Math.hypot(tx - x, tz - z), tx]).sort((a, b) => a[0] - b[0])[0];
      PRAY.push({ x, z, o: R(), sp: 1.4 + R() * 1.6, hs: .96 + R() * .1, side: Math.sign(lit[1] - x) || 1, la: Math.max(.25, Math.min(1, 7 / lit[0])) }); break;
    }
  }
}
const FIRES = Array.from({ length: 520 }, () => { const z = 520 + R() ** .7 * 1250; return [(R() - .5) * z * 1.9, z, .5 + R() * .7, R() * TAU, 2 + R() * 4]; });
const PALMS = Array.from({ length: 40 }, () => { const z = 1950 + R() * 300; return [(R() - .5) * z * 1.8, z, 11 + R() * 7, R()]; });
const STARS = Array.from({ length: 260 }, () => [R(), Math.pow(R(), 1.4), .35 + R() * 1.1, .2 + R() * .6, R() * TAU, .4 + R() * 1.4]);
const SHRUBS = Array.from({ length: 70 }, () => [(R() - .5) * 90, 6 + R() ** 1.3 * 70, .4 + R() * .6, R()]);
const blob = (g, P) => { const n = P.length; let a = P[n - 1], b = P[0]; g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); for (let i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } g.closePath(); };
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
// prayer postures, in units of a standing man (1 = 1.75 m), facing +x (the qibla): [outline, head]
const POSE = [
  [[[-.13, 0], [-.15, -.35], [-.13, -.62], [-.12, -.8], [-.06, -.86], [.07, -.86], [.11, -.8], [.12, -.6], [.14, -.32], [.13, 0]], [.02, -.92]],
  [[[-.11, 0], [-.11, -.42], [-.06, -.57], [.18, -.62], [.42, -.6], [.45, -.48], [.22, -.46], [.08, -.42], [.08, 0]], [.5, -.56]],
  [[[-.34, 0], [-.36, -.14], [-.27, -.32], [-.06, -.36], [.14, -.26], [.3, -.12], [.34, 0]], [.36, -.07]],
  [[[-.23, 0], [-.25, -.13], [-.13, -.2], [-.12, -.5], [-.06, -.62], [.08, -.62], [.12, -.5], [.11, -.24], [.25, -.12], [.27, 0]], [.02, -.69]],
];
const poseAt = (u) => { u -= Math.floor(u); return u < .36 ? 0 : u < .5 ? 1 : u < .62 ? 2 : u < .7 ? 3 : u < .82 ? 2 : 3; }; // stand, bow, prostrate, sit, prostrate, sit
// the moon: a waxing gibbous, lit on the right (cached by size)
function moonCanvas(mr) {
  const n = Math.ceil(mr * 2 + 4), c = mk(n, n), g = c.getContext('2d'), o = n / 2;
  let q = g.createRadialGradient(o + mr * .3, o - mr * .2, 0, o, o, mr);
  q.addColorStop(0, '#fbf8ef'); q.addColorStop(.8, '#e8e2d2'); q.addColorStop(1, '#cfc7b4');
  g.fillStyle = q; g.beginPath(); g.arc(o, o, mr, -Math.PI / 2, Math.PI / 2); g.ellipse(o, o, mr * .42, mr, 0, Math.PI / 2, Math.PI * 1.5); g.fill(); // the terminator bulges to the left: about seven tenths lit
  g.save(); g.clip();
  [[.25, -.2, .3, .16], [-.05, .25, .24, .14], [.35, .3, .18, .1], [.1, -.45, .14, .08]].forEach(([dx, dy, r, a]) => { q = g.createRadialGradient(o + dx * mr, o + dy * mr, 0, o + dx * mr, o + dy * mr, r * mr); q.addColorStop(0, `rgba(120,118,112,${a * 1.8})`); q.addColorStop(1, 'rgba(120,118,112,0)'); g.fillStyle = q; g.fillRect(0, 0, n, n); });
  g.restore();
  // the dark limb faintly seen (earthshine)
  g.fillStyle = 'rgba(70,72,86,.18)'; g.beginPath(); g.ellipse(o, o, mr * .42, mr, 0, Math.PI / 2, Math.PI * 1.5); g.arc(o, o, mr, Math.PI * 1.5, Math.PI / 2, true); g.fill();
  return c;
}

S.khiyam = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, wide = W >= 820;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const L = wide ? { cy: Hh * .55, F: Math.min(Hh * 1.25, W * .9), sx: [.3, .3], mx: W * .14, my: Hh * .17, mr: Math.max(18, Math.min(40, Hh * .038)) }
      : { cy: Hh * .62, F: W * 1.15, sx: [.5, .44], mx: W * .8, my: Hh * .47, mr: Math.max(14, W * .045) };
    // ----- camera: from above and back, down toward him; he keeps his place on screen -----
    const push = ease.io(seg(p, .06, .98));
    const EZ = mix(-16, 14.5, push), EY = mix(9.5, 3.2, push), F = L.F, CX = W / 2, CY = L.cy;
    const EX = FX - (mix(L.sx[0], L.sx[1], push) * W - CX) * (FZ - EZ) / F;
    let PX = 0, PY = 0, PS = 0;
    const pj = (x, y, z) => { const zc = z - EZ; if (zc < .3) return false; PS = F / zc; PX = CX + (x - EX) * PS; PY = CY + (EY - y) * PS; return true; };
    // ----- sky (cached per size) -----
    const key = `${cv.width}x${cv.height}`;
    if (st.key !== key) {
      st.key = key; const c = mk(cv.width, Math.ceil(CY * d) + 2), q = c.getContext('2d'); q.scale(d, d);
      let gr = q.createLinearGradient(0, 0, 0, CY); gr.addColorStop(0, '#020308'); gr.addColorStop(.5, '#070914'); gr.addColorStop(.85, '#140d14'); gr.addColorStop(1, '#2c1610');
      q.fillStyle = gr; q.fillRect(0, 0, W, CY + 2);
      gr = q.createRadialGradient(L.mx, L.my, L.mr, L.mx, L.my, L.mr * 10); gr.addColorStop(0, 'rgba(190,196,210,.22)'); gr.addColorStop(.3, 'rgba(150,160,180,.07)'); gr.addColorStop(1, 'rgba(150,160,180,0)');
      q.fillStyle = gr; q.fillRect(0, 0, W, CY + 2);
      const r2 = rng(77); // thin moonlit cloud
      for (let i = 0; i < 6; i++) { const cx = L.mx + (r2() - .2) * W * .6, cy = L.my + (r2() - .4) * CY * .5, rx = W * (.1 + r2() * .16), ry = Math.max(3, CY * (.008 + r2() * .012)), near = Math.exp(-Math.hypot((cx - L.mx) / rx, (cy - L.my) / (L.mr * 5))); q.save(); q.translate(cx, cy); q.scale(rx, ry); gr = q.createRadialGradient(0, 0, 0, 0, 0, 1); gr.addColorStop(0, `rgba(${120 + near * 60 | 0},${124 + near * 56 | 0},${140 + near * 50 | 0},${.05 + near * .18})`); gr.addColorStop(1, 'rgba(120,124,140,0)'); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, 1, 0, TAU); q.fill(); q.restore(); }
      st.sky = c; st.moon = moonCanvas(L.mr * d);
    }
    g.drawImage(st.sky, 0, 0, W, st.sky.height / d);
    for (const [sx, sy, sr, sa, sp, sw] of STARS) {
      const x = sx * W, y = sy * CY * .9, dm = Math.hypot(x - L.mx, y - L.my) / L.mr; if (dm < 4) continue;
      g.fillStyle = `rgba(236,232,222,${(sa * (.6 + .4 * Math.sin(t * sw + sp)) * Math.min(1, (dm - 4) / 6) * (1 - .7 * sy)).toFixed(3)})`; g.fillRect(x, y, sr, sr);
    }
    g.drawImage(st.moon, L.mx - st.moon.width / d / 2, L.my - st.moon.height / d / 2, st.moon.width / d, st.moon.height / d);
    // the glow of the fires on the smoke over the horizon
    let q = g.createLinearGradient(0, CY - Hh * .08, 0, CY + 2);
    q.addColorStop(0, 'rgba(120,52,24,0)'); q.addColorStop(.7, 'rgba(150,66,28,.18)'); q.addColorStop(1, 'rgba(190,90,40,.32)');
    g.fillStyle = q; g.fillRect(0, CY - Hh * .08, W, Hh * .08 + 2);
    // far palms beyond the river, then the river: a thin line of light
    for (const [x, z, hgt, v] of PALMS) { if (!pj(x, 0, z)) continue; const ph = hgt * PS; if (PX < -10 || PX > W + 10) continue; g.strokeStyle = g.fillStyle = '#0a0607'; g.lineWidth = Math.max(.7, ph * .06); g.beginPath(); g.moveTo(PX, PY); g.lineTo(PX + (v - .5) * ph * .2, PY - ph); g.stroke(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * .6; g.beginPath(); g.moveTo(PX + (v - .5) * ph * .2, PY - ph); g.lineTo(PX + (v - .5) * ph * .2 + Math.cos(a) * ph * .35, PY - ph + Math.sin(a) * ph * .2 + ph * .12); g.stroke(); } }
    // the ground: dark, a little moonlight and the warmth of the fires near the horizon
    q = g.createLinearGradient(0, CY, 0, Hh);
    q.addColorStop(0, '#2a1710'); q.addColorStop(.06, '#160d0b'); q.addColorStop(.4, '#0d0909'); q.addColorStop(1, '#070506');
    g.fillStyle = q; g.fillRect(0, CY, W, Hh - CY);
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .08; g.fillStyle = st.pat; g.fillRect(0, CY, W, Hh - CY); g.restore();
    if (pj(0, 0, 2100)) { const ry = PY; g.fillStyle = 'rgba(150,170,186,.5)'; g.fillRect(0, ry - .5, W, 1.2); g.fillStyle = 'rgba(210,150,100,.25)'; g.fillRect(0, ry + .8, W, 1.5); }
    // the army's fires along the river
    g.globalCompositeOperation = 'lighter';
    if (!st.fire) { const c = mk(64, 64), q2 = c.getContext('2d'), gr = q2.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,150,70,.32)'); gr.addColorStop(1, 'rgba(255,150,70,0)'); q2.fillStyle = gr; q2.fillRect(0, 0, 64, 64); st.fire = c; }
    g.fillStyle = 'rgb(255,214,150)';
    for (const [x, z, k, ph, sp] of FIRES) {
      if (!pj(x, 0, z) || PX < -8 || PX > W + 8) continue;
      const a = k * (.65 + .35 * Math.sin(t * sp + ph) * Math.sin(t * sp * .7 + ph * 2)), r = Math.max(2.2, PS * 6) * 2.2;
      g.globalAlpha = a; g.drawImage(st.fire, PX - r, PY - r, r * 2, r * 2);
      g.fillRect(PX - .6, PY - Math.max(1, PS * 1.2), 1.2, Math.max(1, PS * 1.2));
    }
    g.globalAlpha = 1;
    g.globalCompositeOperation = 'source-over';
    // ----- the camp, far to near -----
    const L2 = [], lamps = [];
    SHRUBS.forEach(([x, z, k, v]) => L2.push([z, () => { if (!pj(x, 0, z) || PX < -30 || PX > W + 30) return; const s = PS * k; if (s < 1.5) return; g.strokeStyle = '#1a1210'; g.lineWidth = Math.max(.6, s * .04); for (let i = 0; i < 7; i++) { const a = (i / 6 - .5) * 2 + Math.sin(v * 20 + i) * .2; g.beginPath(); g.moveTo(PX, PY); g.quadraticCurveTo(PX + Math.sin(a) * s * .2, PY - s * .3, PX + Math.sin(a) * s * .6, PY - Math.cos(a) * s * .55); g.stroke(); } }]));
    TENTS.forEach(([x, z, k, lamp], i) => L2.push([z, () => {
      if (!pj(x, 0, z)) return; const s = PS * k, X = PX, Y = PY;
      const fl = lamp ? lamp * (.82 + .18 * Math.sin(t * 2.7 + i * 1.9) * Math.sin(t * 4.3 + i)) : 0;
      // the body of the tent: a ridge of goat-hair cloth, the moon on its left slope
      g.fillStyle = '#140d0b'; g.beginPath(); g.moveTo(X - 3.3 * s, Y); g.lineTo(X - 2.9 * s, Y - 1.4 * s); g.quadraticCurveTo(X - 1.6 * s, Y - 2.25 * s, X, Y - 2.6 * s); g.quadraticCurveTo(X + 1.6 * s, Y - 2.25 * s, X + 2.9 * s, Y - 1.4 * s); g.lineTo(X + 3.3 * s, Y); g.closePath(); g.fill();
      g.fillStyle = 'rgba(132,140,160,.07)'; g.beginPath(); g.moveTo(X - 2.9 * s, Y - 1.4 * s); g.quadraticCurveTo(X - 1.6 * s, Y - 2.25 * s, X, Y - 2.6 * s); g.lineTo(X - .2 * s, Y - 2.2 * s); g.quadraticCurveTo(X - 1.5 * s, Y - 1.9 * s, X - 2.5 * s, Y - 1.2 * s); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = Math.max(.5, s * .025); g.beginPath();
      for (const u of [-2.1, -1.2, 1.2, 2.1]) { g.moveTo(X + u * s, Y); g.lineTo(X + u * s * .92, Y - (2.6 - Math.abs(u) * .42) * s); }
      g.moveTo(X, Y - 2.6 * s); g.lineTo(X, Y - 1.5 * s); g.stroke();
      if (fl > 0) { // the lamp warms the cloth round the door, and the ground before it
        g.save(); g.beginPath(); g.moveTo(X - 3.3 * s, Y); g.lineTo(X - 2.9 * s, Y - 1.4 * s); g.quadraticCurveTo(X - 1.6 * s, Y - 2.25 * s, X, Y - 2.6 * s); g.quadraticCurveTo(X + 1.6 * s, Y - 2.25 * s, X + 2.9 * s, Y - 1.4 * s); g.lineTo(X + 3.3 * s, Y); g.closePath(); g.clip();
        g.globalCompositeOperation = 'lighter'; let gr = g.createRadialGradient(X, Y - .6 * s, 0, X, Y - .6 * s, 2.6 * s); gr.addColorStop(0, `rgba(200,110,50,${(.4 * fl).toFixed(3)})`); gr.addColorStop(1, 'rgba(200,110,50,0)'); g.fillStyle = gr; g.fillRect(X - 3.4 * s, Y - 2.7 * s, 6.8 * s, 2.8 * s); g.restore();
        g.save(); g.globalCompositeOperation = 'lighter'; g.translate(X, Y + .5 * s); g.scale(1, .28); gr = g.createRadialGradient(0, 0, 0, 0, 0, 4.2 * s); gr.addColorStop(0, `rgba(230,130,60,${(.3 * fl).toFixed(3)})`); gr.addColorStop(1, 'rgba(230,130,60,0)'); g.fillStyle = gr; g.fillRect(-4.2 * s, -4.2 * s, 8.4 * s, 8.4 * s); g.restore();
      }
      // the doorway: dark, or warm with a lamp inside
      const dw = .55 * s, dh = 1.45 * s;
      if (fl > 0) {
        const gr = g.createLinearGradient(0, Y - dh, 0, Y); gr.addColorStop(0, `rgba(255,170,90,${(.5 * fl).toFixed(3)})`); gr.addColorStop(1, `rgba(255,214,150,${(.95 * fl).toFixed(3)})`);
        g.fillStyle = gr; lamps.push([X, Y - dh * .3, s * 3.2, fl]);
      } else g.fillStyle = '#060404';
      g.beginPath(); g.moveTo(X - dw, Y); g.lineTo(X - dw * .7, Y - dh); g.lineTo(X + dw * .7, Y - dh); g.lineTo(X + dw, Y); g.closePath(); g.fill();
    }]));
    // the companions at prayer, each in his own round
    PRAY.forEach((o) => L2.push([o.z, () => {
      const near = c01((o.z - EZ - 10) / 5); if (near <= 0 || !pj(o.x, 0, o.z)) return; const h = PS * 1.75 * o.hs; if (h < 2) return;
      const [pts, hd] = POSE[poseAt(o.o + p * o.sp)];
      g.save(); g.globalAlpha = near; g.translate(PX, PY); g.scale(h, h);
      const draw = (col, dx, dy) => { g.fillStyle = col; g.beginPath(); blob(g, pts.map(([a, b]) => [a + dx, b + dy])); g.fill(); g.beginPath(); g.arc(hd[0] + dx, hd[1] + dy, .068, 0, TAU); g.fill(); };
      draw(`rgba(255,178,108,${(.85 * o.la).toFixed(3)})`, .024 * o.side, -.012); draw('#170f0c', 0, 0);
      g.restore();
    }]));
    // al-Husayn, seated before the central tent, his hands raised («ويدعو ويتضرّع», 2:94)
    L2.push([FZ, () => {
      if (!pj(FX, 0, FZ) || !window.Holy) return;
      const lx = PX + PS * 1.1, ly = PY, fl = .85 + .15 * Math.sin(t * 6.1) * Math.sin(t * 3.7);
      g.globalCompositeOperation = 'lighter'; let gr = g.createRadialGradient(lx, ly - PS * .2, 0, lx, ly - PS * .2, PS * 2.6); gr.addColorStop(0, `rgba(255,170,90,${(.3 * fl).toFixed(3)})`); gr.addColorStop(1, 'rgba(255,170,90,0)'); g.fillStyle = gr; g.fillRect(lx - PS * 2.6, ly - PS * 2.8, PS * 5.2, PS * 5.2); g.globalCompositeOperation = 'source-over';
      g.fillStyle = '#2a1c14'; g.beginPath(); g.ellipse(lx, ly - PS * .04, PS * .13, PS * .05, 0, 0, TAU); g.fill();
      g.fillStyle = `rgba(255,220,150,${fl.toFixed(3)})`; g.beginPath(); g.ellipse(lx + PS * .06, ly - PS * .12, PS * .022, PS * .05 * fl, 0, 0, TAU); g.fill();
      g.fillStyle = 'rgba(70,24,20,.9)'; g.beginPath(); g.ellipse(PX + PS * .1, PY, PS * .75, PS * .12, 0, 0, TAU); g.fill(); // his mat
      Holy.draw(g, { who: 'husayn', pose: 'sit', x: PX, y: PY, h: PS * 1.8, t, amb: .3, arms: [[.2, -.62]] });
    }]);
    // the ropes, run one into the next between the tents, drawn with the farther tent
    ROPES.forEach(([i, j]) => L2.push([Math.max(TENTS[i][1], TENTS[j][1]) - .01, () => {
      const [x1, z1, k1] = TENTS[i], [x2, z2, k2] = TENTS[j];
      if (!pj(x1 + Math.sign(x2 - x1) * 2.9 * k1, 1.4 * k1, z1)) return; const ax = PX, ay = PY, aw = PS;
      if (!pj(x2 - Math.sign(x2 - x1) * 3.6 * k2, 0, z2 - .5)) return;
      g.strokeStyle = 'rgba(150,120,96,.32)'; g.lineWidth = Math.max(.4, Math.min(aw, PS) * .025); g.beginPath(); g.moveTo(ax, ay); g.lineTo(PX, PY); g.stroke();
    }]));
    L2.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
    // the lamps' light
    g.globalCompositeOperation = 'lighter';
    for (const [x, y, r, a] of lamps) { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(255,160,80,${(.22 * a).toFixed(3)})`); gr.addColorStop(1, 'rgba(255,160,80,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); }
    g.globalCompositeOperation = 'source-over';
    // a vignette
    q = g.createRadialGradient(W * .4, Hh * .58, Math.min(W, Hh) * .3, W * .4, Hh * .58, Math.hypot(W, Hh) * .65);
    q.addColorStop(0, 'rgba(2,2,4,0)'); q.addColorStop(1, 'rgba(2,2,4,.6)'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
  },
};
})();
