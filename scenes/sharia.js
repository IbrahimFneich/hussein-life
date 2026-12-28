// الشريعة: dusk at Karbala, three days before the tenth (al-Irshad 2:86–87). A pinhole camera in metres (x across, y up,
// z away), looking east across the plain to the Euphrates, which sweeps in from the far left to the near right. Five
// hundred horsemen ride in along the near bank, a column out of the far left, and stand in four ranks on the bank between
// his camp and the water; a few let their horses drink at the edge. The camp is small on the left, its lamps lit as the
// light goes; al-Husayn (Holy.draw) stands before it, looking toward the river. Behind the viewer the sun has set:
// the east holds the earth's shadow and a band of pink over it, mirrored in the river; a half moon stands high.
// The horsemen are drawn by S.husam.H (husam.js loads first). Everything follows from p; t only for ripples and lamps.
//   -.05–.4  the column rides in along the bank, the near slots first     .4–1.05 they hold the bank
//   0–1      dusk deepens; the lamps of the camp come up from .3; stars from .55; the camera eases toward him
// Invented: 4 ranks × 125 (500), 6 drinking at the edge, 8 tents, 4 companions, 60 palms, the moon's place.
(() => {
const R = rng(8687);
const zN = (x) => 34 + (28 - x) * 1.15; // the near bank
const RW = 62; // the river's width in z
const zF = (x) => zN(x) + RW + 6 * Math.sin(x * .02);
// a slot on the bank: u 0 (near, right) .. 1 (far, left); rank 0 at the water's edge side
const slot = (u, rank) => { const x = 26 - u * 205, z = zN(x) - 4 - rank * 3.1; return [x + rank * .9, z]; };
const MEN = [];
for (let r = 0; r < 4; r++) for (let i = 0; i < 125; i++) {
  const u = i / 124 + (R() - .5) * .004, [x, z] = slot(u, r);
  MEN.push({ u, r, x: x + (R() - .5) * .8, z: z + (R() - .5) * .8, fam: (R() * 3) | 0, ph: R() * TAU, spear: R() < .8 ? 1 : 3, shield: R() < .3, flag: R() < .02, rest: R() < .3 });
}
// six at the edge let their horses drink («فنزلوا على الشريعة»)
[3, 9, 17, 28, 41, 56].forEach((i) => { const m = MEN[i]; m.drink = 1; m.z += 2.6; m.x -= 1.2; });
const PALMS = Array.from({ length: 150 }, () => { const x = 60 - R() * 420; return [x, zF(x) + 5 + R() ** 1.3 * 260, 9 + R() * 8, (R() * 3) | 0, (R() - .5) * .3]; });
const REEDS = Array.from({ length: 200 }, (_, i) => { const far = i % 2 === 0, x = 40 - R() * 300; return [x, far ? zF(x) + .3 + R() * 1.5 : zN(x) + .2 + R() * .6, .8 + R() * 1.4, R() * TAU, far]; });
const RIPS = Array.from({ length: 360 }, () => { const x = 60 - R() * 320; return [x, zN(x) + 3 + R() * (RW - 6), R(), R()]; });
const TENTS = [[-38, 68, 1], [-46, 74, .9], [-32, 78, .85], [-54, 66, .95], [-42, 84, .8], [-28, 70, .8], [-60, 80, .85], [-50, 90, .75]];
const COMP = [[-15.5, 33, 1], [-17, 35.5, .95], [-19.2, 34, 1], [-16.4, 38, .9]];
const TUFTS = Array.from({ length: 120 }, () => { const x = -90 + R() * 150; return [x, 12 + R() ** 1.3 * (zN(x) - 18), .4 + R() * .7, R()]; }).filter(([x, z]) => z < zN(x) - 6);
const MARKS = Array.from({ length: 260 }, () => [-80 + R() * 140, 8 + R() ** 1.4 * 140, R(), R()]);
const STARS = Array.from({ length: 160 }, () => [R(), R() ** 1.6, .3 + R() * .9, R() * TAU]);
const lerp3 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
// the sky at dusk, looking east: [zenith, mid, pink band, earth shadow] at the start and at the end of the scene
const SKY0 = [[74, 92, 128], [138, 140, 166], [214, 166, 160], [98, 104, 138]];
const SKY1 = [[14, 18, 34], [40, 42, 66], [104, 80, 96], [46, 48, 72]];
// horsemen tones: a near silhouette against the bright water, and three hazes
const FAMS = [[[42, 32, 34], [14, 10, 12]], [[54, 38, 34], [18, 12, 12]], [[36, 34, 42], [12, 11, 15]]];
const HAZE = [104, 96, 118];
const tone = (f, k) => { const [a, b] = FAMS[f]; return { horse: [css(lerp3(a, HAZE, k)), css(lerp3(b, HAZE, k))], far: [css(lerp3(a.map((v) => v * .7), HAZE, k)), css(lerp3(b.map((v) => v * .7), HAZE, k))], man: [css(lerp3([46, 38, 38], HAZE, k)), css(lerp3([14, 11, 12], HAZE, k))], rim: k < .5 ? `rgba(240,200,184,${.45 * (1 - k * 2)})` : null, ry: -.02 }; };
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
// a date palm sprite: a leaning trunk and a crown of drooping fronds
function palmSprite(v, col) {
  const c = mk(160, 200), g = c.getContext('2d'), r = rng(31 + v * 11), lean = (r() - .5) * 30, cx = 80 + lean, cy = 46;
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

S.sharia = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const H = S.husam && S.husam.H; if (!H) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, phone = W < Hh * .8;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    if (!st.spr) {
      const poses = [{ neck: .1, spear: 1 }, { neck: .15, spear: 3, shield: 1 }, { neck: .1, spear: 1, flag: 1, flagCol: '#5a1e1a' }, { neck: .2, rest: 1, spear: 1 }, { neck: .1, gait: 1, ph: 0, spear: 1 }, { neck: .1, gait: 1, ph: Math.PI, spear: 1 }];
      st.spr = [.12, .28, .44, .58].map((k) => [0, 1, 2].map((f) => [H.sprites(poses, [tone(f, k)], -1)[0], H.sprites(poses, [tone(f, k)], 1)[0]]));
      st.palm = [0, 1, 2].map((v) => [palmSprite(v, '#1c1820'), palmSprite(v, '#2e2a38')]);
    }
    // ----- light: dusk deepens through the scene -----
    const dk = smooth(seg(p, -.05, 1.05)), sky = SKY0.map((c, i) => lerp3(c, SKY1[i], dk));
    // ----- camera -----
    const push = ease.io(seg(p, .3, 1.05));
    let EX = mix(0, -2, push), EZ = mix(0, 6, push), EY = mix(10, 8.6, push);
    const CX = W / 2, CY = Hh * (phone ? .6 : .5), F = phone ? W * .98 : Math.min(Hh * 1.2, W * .8);
    if (phone) { EX += 1.5; EY += 2; }
    let PX = 0, PY = 0, PS = 0;
    const pj = (x, y, z) => { const zc = z - EZ; if (zc < .4) return false; PS = F / zc; PX = CX + (x - EX) * PS; PY = CY + (EY - y) * PS; return true; };
    // ----- sky -----
    let q = g.createLinearGradient(0, 0, 0, CY);
    q.addColorStop(0, css(sky[0])); q.addColorStop(.55, css(sky[1])); q.addColorStop(.86, css(sky[2])); q.addColorStop(.96, css(lerp3(sky[2], sky[3], .6))); q.addColorStop(1, css(sky[3]));
    g.fillStyle = q; g.fillRect(0, 0, W, CY + 1);
    const sa = smooth(seg(p, .5, 1));
    if (sa > 0) for (const [sx, sy, sr, sp] of STARS) { g.fillStyle = `rgba(236,232,244,${(sa * (.25 + .5 * sr) * (.7 + .3 * Math.sin(t * 1.5 + sp)) * (1 - sy)).toFixed(3)})`; g.fillRect(sx * W, sy * CY * .8, sr * 1.3, sr * 1.3); }
    // a half moon, high in the south (to the right of east), lit from the set sun
    { const mx = W * (phone ? .2 : .44), my = Hh * (phone ? .4 : .13), mr = Math.max(7, Math.min(W, Hh) * .016);
      g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(mx, my, 0, mx, my, mr * 6); gr.addColorStop(0, `rgba(220,214,236,${.12 + .1 * dk})`); gr.addColorStop(1, 'rgba(220,214,236,0)'); g.fillStyle = gr; g.fillRect(mx - mr * 6, my - mr * 6, mr * 12, mr * 12); g.globalCompositeOperation = 'source-over';
      g.save(); g.translate(mx, my); g.rotate(-.35); g.fillStyle = `rgba(246,240,226,${.75 + .2 * dk})`; g.beginPath(); g.arc(0, 0, mr, -Math.PI / 2, Math.PI / 2); g.ellipse(0, 0, mr * .12, mr, 0, Math.PI / 2, -Math.PI / 2, true); g.fill(); g.restore(); }
    // ----- the far land beyond the river: a low line of groves -----
    g.fillStyle = css(lerp3(sky[3], [20, 18, 26], .3)); g.beginPath(); g.moveTo(0, CY + 1);
    for (let X = 0; X <= W + 4; X += 4) g.lineTo(X, CY - Hh * (.003 + .004 * Math.max(0, Math.sin(X * .013 + 2)) * (.6 + .4 * Math.sin(X * .31) * Math.sin(X * .17))));
    g.lineTo(W + 8, CY + 1); g.closePath(); g.fill();
    // ----- the plain on this side -----
    q = g.createLinearGradient(0, CY, 0, Hh);
    q.addColorStop(0, css(lerp3([150, 132, 140], [62, 54, 66], dk))); q.addColorStop(.3, css(lerp3([158, 132, 120], [70, 58, 60], dk))); q.addColorStop(1, css(lerp3([118, 92, 78], [42, 34, 36], dk)));
    g.fillStyle = q; g.fillRect(0, CY, W, Hh - CY);
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .12; g.fillStyle = st.pat; g.fillRect(0, CY, W, Hh - CY); g.restore();
    // ----- the river: between the two banks, mirroring the sky -----
    const bank = (fn, X0, X1) => { const pts = []; for (let x = X0; x <= X1; x += 2) { if (pj(x, 0, fn(x))) pts.push([PX, PY]); } return pts; };
    const xL = EX - 320, xR = EX + 80;
    const nb = bank(zN, xL, xR), fb = bank(zF, xL, xR);
    // the far bank's land strip, then the water
    q = g.createLinearGradient(0, CY, 0, fb.length ? Math.max(...fb.map((v) => v[1])) : CY + 1);
    q.addColorStop(0, css(lerp3(sky[3], [60, 52, 64], .3))); q.addColorStop(1, css(lerp3([84, 70, 76], [30, 26, 34], dk)));
    g.fillStyle = q; g.beginPath(); g.moveTo(-4, CY); fb.forEach(([x, y]) => g.lineTo(Math.max(-4, x), y)); g.lineTo(W + 4, fb.length ? fb[fb.length - 1][1] : CY); g.lineTo(W + 4, CY); g.closePath(); g.fill();
    g.beginPath(); nb.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); for (let i = fb.length - 1; i >= 0; i--) g.lineTo(fb[i][0], fb[i][1]); g.closePath();
    const wd = (c) => css(lerp3(c, [20, 22, 40], .22)); // the water: the sky mirrored about the horizon, a little darker
    q = g.createLinearGradient(0, CY, 0, CY * 2);
    q.addColorStop(0, wd(sky[3])); q.addColorStop(.04, wd(lerp3(sky[2], sky[3], .6))); q.addColorStop(.14, wd(sky[2])); q.addColorStop(.45, wd(sky[1])); q.addColorStop(1, wd(sky[0]));
    g.fillStyle = q; g.fill();
    g.save(); g.clip();
    g.lineWidth = 1;
    for (const [x, z, a, b] of RIPS) {
      if (!pj(x + Math.sin(t * .4 + a * 9) * 1.5, 0, z)) continue; const l = Math.min(40, PS * (1.5 + a * 3));
      g.strokeStyle = b < .6 ? `rgba(250,226,220,${(.28 * (1 - dk * .5)).toFixed(3)})` : `rgba(30,30,50,${(.25).toFixed(3)})`;
      g.beginPath(); g.moveTo(PX - l, PY); g.lineTo(PX + l, PY); g.stroke();
    }
    g.restore();
    // the shore: a lighter wet edge along the near bank
    g.strokeStyle = css(lerp3([196, 168, 160], [80, 70, 84], dk), .55); g.lineWidth = 1.5; g.beginPath(); nb.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke();
    // ground marks on this side
    for (const [mx, mz, a, b] of MARKS) { if (!pj(mx, 0, mz) || mz > zN(mx) - 2) continue; const l = Math.min(30, PS * (.5 + a)); g.strokeStyle = b < .5 ? 'rgba(20,14,16,.22)' : 'rgba(230,200,190,.12)'; g.lineWidth = Math.max(.6, Math.min(2, PS * .04)); g.beginPath(); g.moveTo(PX - l, PY); g.lineTo(PX + l, PY); g.stroke(); }
    // ----- what stands, far to near -----
    const L2 = [];
    // far-bank palms (and reeds) against the sky
    for (const [x, z, hgt, v, ln] of PALMS) L2.push([z, () => { if (!pj(x, 0, z)) return; const ph = hgt * PS; if (ph < 3 || PX < -ph || PX > W + ph) return; g.drawImage(st.palm[v][z - EZ > 200 ? 1 : 0], PX - ph * .4, PY - ph, ph * .8, ph); }]);
    for (const [x, z, k, ph, far] of REEDS) L2.push([z, () => {
      if (!pj(x, 0, z) || PX < -10 || PX > W + 10) return; const s = PS * k * 1.6;
      g.strokeStyle = far ? css(lerp3([40, 36, 48], [16, 14, 22], dk)) : css(lerp3([52, 44, 40], [18, 14, 16], dk)); g.lineWidth = Math.max(.6, PS * .03);
      for (let i = 0; i < 5; i++) { const a = (i - 2) * .16 + Math.sin(t * .8 + ph + i) * .04; g.beginPath(); g.moveTo(PX + (i - 2) * PS * .08, PY); g.quadraticCurveTo(PX + Math.sin(a) * s * .4, PY - s * .6, PX + Math.sin(a) * s, PY - s * Math.cos(a)); g.stroke(); }
    }]);
    // low tufts of grass on this side
    for (const [x, z, k, v] of TUFTS) L2.push([z, () => {
      if (!pj(x, 0, z) || PX < -20 || PX > W + 20) return; const s = PS * k; if (s < 2) return;
      g.strokeStyle = css(lerp3([92, 80, 62], [30, 26, 24], dk)); g.lineWidth = Math.max(.6, s * .04);
      for (let i = 0; i < 7; i++) { const a = (i / 6 - .5) * 1.8 + Math.sin(v * 30 + i) * .2; g.beginPath(); g.moveTo(PX, PY); g.quadraticCurveTo(PX + Math.sin(a) * s * .2, PY - s * .4, PX + Math.sin(a) * s * .7, PY - Math.cos(a) * s * .7); g.stroke(); }
    }]);
    // the camp: small tents, their lamps lit as the light goes
    const lamp = smooth(seg(p, .25, .6));
    TENTS.forEach(([x, z, k], i) => L2.push([z, () => {
      if (!pj(x, 0, z)) return; const s = PS * k, X = PX, Y = PY;
      g.fillStyle = css(lerp3([84, 62, 52], [28, 20, 20], dk)); g.beginPath(); g.moveTo(X - 3.2 * s, Y); g.lineTo(X - 2.8 * s, Y - 1.3 * s); g.quadraticCurveTo(X - 1.5 * s, Y - 2.1 * s, X, Y - 2.4 * s); g.quadraticCurveTo(X + 1.5 * s, Y - 2.1 * s, X + 2.8 * s, Y - 1.3 * s); g.lineTo(X + 3.2 * s, Y); g.closePath(); g.fill();
      const fl = lamp * (.8 + .2 * Math.sin(t * 3 + i * 2.1) * Math.sin(t * 5.3 + i));
      g.fillStyle = `rgba(255,${(170 + 50 * fl) | 0},110,${(.15 + .8 * fl).toFixed(3)})`; g.beginPath(); g.moveTo(X - .45 * s, Y); g.lineTo(X, Y - 1.3 * s); g.lineTo(X + .45 * s, Y); g.closePath(); g.fill();
      if (fl > 0) { g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(X, Y - .5 * s, 0, X, Y - .5 * s, 3.5 * s); gr.addColorStop(0, `rgba(255,160,80,${(.28 * fl).toFixed(3)})`); gr.addColorStop(1, 'rgba(255,160,80,0)'); g.fillStyle = gr; g.fillRect(X - 3.5 * s, Y - 4 * s, 7 * s, 7 * s); g.globalCompositeOperation = 'source-over'; }
    }]));
    // a few of his companions behind him, and al-Husayn, looking toward the river
    COMP.forEach(([x, z, k]) => L2.push([z, () => { if (!pj(x, 0, z)) return; H.man(g, PX, PY, PS * 1.75 * k, 1, { sword: 1 }, css(lerp3([44, 34, 34], [16, 12, 14], dk)), `rgba(230,190,176,${(.35 * (1 - dk)).toFixed(3)})`); }]));
    L2.push([31, () => {
      if (!pj(-12, 0, 31) || !window.Holy) return;
      g.fillStyle = 'rgba(10,8,12,.3)'; g.beginPath(); g.ellipse(PX + PS * .4, PY, PS * .6, PS * .08, 0, 0, TAU); g.fill();
      Holy.draw(g, { who: 'husayn', pose: 'stand', x: PX, y: PY, h: PS * 1.8, t, amb: mix(.55, .3, dk) });
    }]);
    // the five hundred: a column out of the far left, along the bank, each to its place; then they turn to the camp
    const head = mix(1.15, -1.05, seg(p, -.04, .4));
    for (const m of MEN) {
      const u = Math.max(m.u, head + m.u * 2), moving = u > m.u + 1e-4, [x0, z0] = slot(u, m.r);
      const x = moving ? x0 : m.x, z = moving ? z0 : m.z;
      if (u > 1.08) continue;
      L2.push([z, () => {
        if (!pj(x, 0, z) || PX < -80 || PX > W + 80) return; const h = PS * 1.5, k = z - EZ;
        if (h < 1.2) { g.fillStyle = 'rgba(40,34,44,.6)'; g.fillRect(PX - 1, PY - 2, 2, 2); return; }
        const dir = moving ? 1 : -1, ph = m.ph + (u - m.u) * 205 / 1.1;
        if (k < 40) {
          const neck = m.drink && !moving ? .78 + .12 * Math.sin(t * .9 + m.ph) : .12;
          g.fillStyle = 'rgba(10,8,12,.28)'; g.beginPath(); g.ellipse(PX + PS * .6, PY, PS * 1.2, PS * .1, 0, 0, TAU); g.fill();
          H.draw(g, PX, PY, h, m.drink && !moving ? 1 : dir, { neck, gait: moving ? 1 : 0, ph, spear: m.spear, shield: m.shield, flag: m.flag, flagCol: '#5a1e1a', fph: m.ph, rest: m.rest && !moving, swish: Math.sin(t * .6 + m.ph) * .5 }, tone(m.fam, c01((k - 20) / 400)), t);
        } else {
          const lv = k < 90 ? 0 : k < 150 ? 1 : k < 230 ? 2 : 3, pose = moving ? 4 + ((ph / Math.PI) & 1) : m.flag ? 2 : m.spear === 3 ? 1 : m.rest ? 3 : 0;
          H.stamp(g, st.spr[lv][m.fam][dir > 0 ? 1 : 0][pose], PX, PY, h);
        }
      }]);
    }
    L2.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
    // the label over the line
    const la = smooth(seg(p, .36, .44));
    if (la > 0) {
      const [lx, lz] = slot(phone ? .14 : .2, 2);
      if (pj(lx, phone ? 7 : 6.5, lz)) {
        g.globalAlpha = la; g.direction = enDir(); g.textAlign = 'center'; g.textBaseline = 'alphabetic';
        g.font = `600 ${Math.round(Math.max(13, Math.min(19, W * .014)))}px ${FONT.ui}`; g.fillStyle = 'rgba(243,217,143,.92)';
        g.shadowColor = 'rgba(10,8,14,.8)'; g.shadowBlur = 8; { const s = enTr('خمسمائة فارس على الشريعة'), hw = g.measureText(s).width / 2; g.fillText(s, Math.max(hw + 8, Math.min(W - hw - 8, PX)), PY); } // kept on screen (the English is wider) g.shadowBlur = 0;
        g.strokeStyle = 'rgba(243,217,143,.5)'; g.lineWidth = 1; g.beginPath(); g.moveTo(PX, PY + 6); g.lineTo(PX, PY + 6 + Hh * .03); g.stroke();
        g.globalAlpha = 1;
      }
    }
    // the dusk over everything, and a vignette
    q = g.createRadialGradient(W * .45, Hh * .5, Math.min(W, Hh) * .3, W * .45, Hh * .5, Math.hypot(W, Hh) * .62);
    q.addColorStop(0, 'rgba(8,6,14,0)'); q.addColorStop(1, `rgba(8,6,14,${(.35 + .25 * dk).toFixed(3)})`); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
  },
};
})();
