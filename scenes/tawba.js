// توبة الحرّ: the morning of the tenth of Muharram 61 at Karbala (al-Irshad 2:99–100). A pinhole camera in metres
// (x across, right +; y up; z away) with a small yaw. Ibn Sa'd's army stands on the right, its front along x = 100,
// running deep into the haze and facing left. al-Husayn's camp is on the left: his companions in a line before the
// tents («وجعلوا البيوت في ظهورهم», 2:95), the trench of wood and reeds burning behind the tents (2:95–96),
// al-Abbas with the banner («وأعطى رايته العبّاس أخاه», 2:95).
// The sun is low on the right, in the east, behind the dust of the army; long shadows run left and toward us.
// al-Hurr, a faceless horseman with husam's look, edges out of the near corner of the army step by step
// («قليلاً قليلاً»); al-Muhajir b. Aws rides up beside him; he trembles («الأفكل»: the rider only, t-driven), stands,
// strikes his horse and gallops across the empty ground, and reins in before al-Husayn STILL MOUNTED: al-Husayn
// then tells him «فانزل» and he answers «فأنا لك فارساً خيرٌ منّي راجلاً» (2:100). The horsemen are S.husam.H.
//   -.05–.03 the field from above: both camps, the empty middle      .03–.13 down to him at the army's corner
//   .06–.155 two steps    .155–.2 al-Muhajir comes beside him    .2–.58 he trembles    .33–.42 two more steps
//   .42–.565 still    .565–.6 he strikes his horse    .595–.77 the gallop, the camera beside him
//   .77–.815 he reins in    .815–1.05 before al-Husayn, the camera turning a little toward the camp
// Invented: 16 columns of the army (about 2,500 drawn), its depth, 18 tents, the trench's line, the wind from the
// east, the banner's colour, the far palms, the clouds, the shrubs, his hoof tracks and the gallop's dust, al-Muhajir's
// spear and shield, the sun's place, the camera. al-Husayn stands: he had dismounted after his sermon (2:98).
// Counted from the source: with al-Husayn 32 horsemen and 40 on foot (2:95), drawn as 16 + 16 horsemen on the wings and 40 in the line.
(() => {
const DISMOUNT = false; // true: al-Hurr stands beside his horse at the end (against 2:100, see above)
const R = rng(9917);
const FRONT = 100, LINE = 17, HUS = [-23, 17], STOP = -17.5;
const HORSES = [[[138, 90, 56], [58, 36, 22]], [[92, 58, 38], [36, 22, 14]], [[154, 94, 52], [70, 40, 26]], [[185, 173, 156], [106, 96, 82]], [[58, 48, 44], [20, 16, 16]]];
const CLOAKS = [[[74, 62, 54], [30, 24, 20]], [[122, 102, 80], [58, 46, 34]], [[201, 188, 162], [125, 112, 90]], [[96, 52, 40], [44, 24, 18]]];
const FAM = [[1, 0], [2, 1], [3, 2], [4, 0]]; // husam's families: dark bay (al-Hurr), chestnut, grey, black
const DUST = [216, 198, 168];
const mixc = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const dim = (c, s) => c.map((v) => v * s);
// backlit: the side we see is in shade (.74), a warm rim on the top and the sunward (right) edge
const tone = (fi, k) => {
  const [hi, ci] = FAM[fi], [h0, h1] = HORSES[hi], [c0, c1] = CLOAKS[ci], s = .74;
  return { horse: [css(mixc(dim(h0, s), DUST, k)), css(mixc(dim(h1, s), DUST, k))], far: [css(mixc(dim(h0, s * .64), DUST, k)), css(mixc(dim(h1, s * .62), DUST, k))],
    man: [css(mixc(dim(c0, s), DUST, k)), css(mixc(dim(c1, s), DUST, k))], rim: k < .5 ? `rgba(255,226,172,${(.9 * (1 - k * 2)).toFixed(2)})` : null, rx: .03, ry: -.02 };
};
// ----- the army: 16 columns, front to back, each running from the near corner into the haze -----
const ARMY = [];
for (let c = 0; c < 16; c++) {
  let z = c < 2 ? 19 : 12.5 + R() * 2;
  while (z < 760) {
    const foot = c < 3 && z > 44; // spearmen in the front lines beyond the near squadron
    ARMY.push({ x: FRONT + c * 2.8 + (R() - .5) * (foot ? .5 : 1.1), z: z + (R() - .5) * .7, foot, fi: (R() * 4) | 0, v: (R() * (foot ? 2 : 5)) | 0, ph: R() * TAU, sw: R() * TAU });
    z += (foot ? 1.15 : 2.1) * (1 + z * .005) + R() * .35;
  }
}
// clear the places of al-Hurr and al-Muhajir at the near corner
for (let i = ARMY.length - 1; i >= 0; i--) { const m = ARMY[i]; if (Math.hypot(m.x - 98, m.z - 16.5) < 2.6 || Math.hypot(m.x - 101.5, m.z - 20.5) < 2.4) ARMY.splice(i, 1); }
const H_POSES = [{ neck: .3, spear: 1 }, { neck: .45, spear: 1, shield: 1 }, { neck: .35, spear: 3, shield: 1 }, { neck: .3, spear: 1, flag: 1, flagCol: '#6a2a20' }, { neck: .5, spear: 1, rest: 1 }];
const LV = [.1, .3, .5, .7];
const lvOf = (k) => (k < .2 ? 0 : k < .4 ? 1 : k < .6 ? 2 : 3);
const hazeAt = (d) => c01((d - 14) / 330) * .82;
// ----- his camp -----
const COMP = [];
for (let i = 0; i < 40; i++) COMP.push({ foot: 1, x: -28.4 - (i % 2) * 1.1 + (R() - .5) * .5, z: 9.5 + i * .95 + (R() - .5) * .3, c: i % 4, hs: .95 + R() * .1 });
for (let i = 0; i < 32; i++) { const j = i % 16; COMP.push({ foot: 0, x: -31.5 - (j % 2) * 2.7 - R() * .4, z: i < 16 ? .5 + (j >> 1) * 2.3 : 49 + (j >> 1) * 2.5, fi: (R() * 4) | 0, ph: R() * TAU }); }
const ABBAS = [-26.4, 21];
const TENTS = Array.from({ length: 18 }, (_, i) => [-40 - (i % 3) * 8.5 - R() * 3, 5 + i * 8.6 + R() * 3, .9 + R() * .35]);
const TRENCH = -79;
const FLAMES = Array.from({ length: 44 }, (_, i) => [TRENCH + Math.sin(i * .7) * .6, -4 + i * 4, .6 + R() * .8, R() * TAU]);
const SMOKE = [6, 22, 38, 55, 73, 92, 114, 138, 164];
// ----- the plain -----
const SHRUBS = Array.from({ length: 110 }, () => [-60 + R() * 200, 4 + R() ** 1.5 * 260, .45 + R() * .8, R()]).filter(([x, z]) => !(x > FRONT - 2 && x < FRONT + 46 && z > 10));
SHRUBS.push(...Array.from({ length: 46 }, () => [-45 + R() * 160, 2.5 + R() * 6, .5 + R() * .6, R()]));
const MARKS = Array.from({ length: 900 }, () => [-90 + R() * 260, 2 + R() ** 1.6 * 420, R(), R()]);
const DUSTS = Array.from({ length: 54 }, (_, i) => [FRONT - 4 + R() * 56, 14 + (i / 53) ** 1.7 * 640, 1.5 + R() * 4, 9 + R() * 22, R() * TAU]);
const PALMS = Array.from({ length: 70 }, () => [.12 + R() * .62, .55 + R() * .45, R()]);
// ----- al-Hurr's path along z = LINE: four small steps, the stand, the gallop, the rein-in -----
const WALK = 1.8, RUN = 3.6; // metres per stride
const STEPS = [[.06, .1, 98, 94.6], [.12, .155, 94.6, 91.8], [.33, .365, 91.8, 89], [.39, .42, 89, 86.4]];
const G0 = .595, G1 = .77, GX = -11.5, H1 = .815;
function hurr(p) {
  let x = 98, gait = 0, run = 0;
  for (const [a, b, x0, x1] of STEPS) { if (p >= b) x = x1; else if (p > a) { const u = (p - a) / (b - a); x = mix(x0, x1, smooth(u)); gait = Math.min(1, 3 * Math.sin(Math.PI * u)); } }
  if (p > G0) { const u = c01((p - G0) / (G1 - G0)); x = mix(86.4, GX, (1 - Math.cos(Math.PI * u)) / 2); run = Math.min(1, 1.8 * Math.sin(Math.PI * u)); gait = 1; }
  if (p > G1) { const u = c01((p - G1) / (H1 - G1)); x = mix(GX, STOP, ease.out(u)); run = 0; gait = 1 - u; }
  const ph = (98 - Math.max(x, 86.4)) / WALK * TAU + Math.max(0, 86.4 - Math.max(x, GX)) / RUN * TAU + Math.max(0, GX - x) / WALK * TAU;
  return { x, z: LINE - .5, gait: gait + run * 1.1, run, ph };
}
const muhajir = (p) => { const u = seg(p, .155, .2); return { x: mix(101.5, 93.6, smooth(u)), z: mix(20.5, 19.6, smooth(u)), gait: Math.min(1, 3 * Math.sin(Math.PI * u)), ph: (101.5 - mix(101.5, 93.6, smooth(u))) / WALK * TAU }; };
// ----- the camera: [p, metres to the right of al-Hurr, z, height, yaw, wide (0 close .. 1 the field)] -----
const KEYS = [[-.05, -52, -120, 50, 0, 1], [.02, -52, -120, 50, 0, 1], [.13, 2.3, 3, 2.7, 0, 0], [.3, 2.4, 3.5, 2.6, 0, 0], [.44, 2.4, 3.5, 2.6, 0, 0],
  [.575, 2.6, 4.5, 2.5, 0, 0], [.62, 3.5, 1, 2.4, 0, .05], [.7, 3, -1, 1.8, -.04, .05], [.76, 3.2, 0, 2.2, -.09, 0], [.84, 2.8, 0, 2.6, -.1, 0], [1.05, 2.6, 2, 2.6, -.11, 0]];
const camAt = (p) => { let i = 1; while (i < KEYS.length - 1 && p > KEYS[i][0]) i++; const A = KEYS[i - 1], B = KEYS[i], k = ease.io(c01((p - A[0]) / (B[0] - A[0]))); return A.map((v, j) => mix(v, B[j], k)); };
const SUN = [.95, .3]; // azimuth right of north (rad), elevation (rad)
const SHX = -Math.sin(SUN[0]) / Math.tan(SUN[1]), SHZ = -Math.cos(SUN[0]) / Math.tan(SUN[1]); // the shadow of 1 m of height
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const puff = (rgb) => { const c = mk(64, 64), q = c.getContext('2d'), r = q.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, `rgba(${rgb},.62)`); r.addColorStop(.5, `rgba(${rgb},.3)`); r.addColorStop(1, `rgba(${rgb},0)`); q.fillStyle = r; q.fillRect(0, 0, 64, 64); return c; };

S.tawba = {
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const H = S.husam && S.husam.H; if (!H) return;
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hh = cv.clientHeight; if (W < 2 || Hh < 2) return;
    const g = st.g, d = cv.width / W, phone = W < Hh * .8;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    const SU = 56, SOY = 152, SW = 120, SH = 160;
    if (!st.hs) { // far sprites, facing left: horsemen [level][family][pose], men on foot [level][family][pose]
      st.hs = LV.map((k) => [0, 1, 2, 3].map((fi) => H.sprites(H_POSES, [tone(fi, k)], -1)[0]));
      st.fs = LV.map((k) => [0, 1, 2, 3].map((fi) => [0, 1].map((v) => {
        const c = mk(SW, SH), q = c.getContext('2d'), T = tone(fi, k), h = SU * 1.167; c.ox = SW - 46;
        H.man(q, c.ox, SOY, h, -1, { sword: v }, T.man[1], T.rim);
        q.save(); q.translate(c.ox, SOY); q.scale(-h, h); q.strokeStyle = q.fillStyle = T.man[1]; q.lineWidth = .02;
        q.beginPath(); q.moveTo(.2, -.25); q.lineTo(.13 - v * .05, -1.9); q.stroke();
        q.beginPath(); q.moveTo(.12 - v * .05, -1.88); q.lineTo(.115 - v * .05, -2.02); q.lineTo(.145 - v * .05, -1.88); q.fill(); q.restore();
        return c;
      })));
      st.dust = puff('250,236,208'); st.smoke = puff('150,140,128'); st.glow = puff('255,170,80');
    }
    // ----- camera -----
    let [off, EZ, EY, yaw, wide] = camAt(p).slice(1);
    const hu = hurr(p);
    const CX = W / 2, CY = Hh * (phone ? .6 : mix(.55, .4, wide)), F = phone ? W * 1.3 : Math.min(Hh * 1.2, W * .86);
    if (phone) { // a narrow frame: wider still for the field, al-Hurr centred, and both of them in frame at the end
      const e = smooth(seg(p, .76, .84)), k = mix(mix(.58, .88, e), 2, wide); off = mix(mix(off * .1, -1.25, e), off * 1.3, wide); EZ = LINE - (LINE - EZ) * k; EY = mix(EY * .9, EY * 1.8, wide); }
    const EX = hu.x + off, cy = Math.cos(yaw), sy = Math.sin(yaw);
    let PX = 0, PY = 0, PS = 0, PD = 0;
    const pj = (x, y, z) => { const dx = x - EX, dz = z - EZ, zc = dx * sy + dz * cy; if (zc < .4) return false; PD = zc; PS = F / zc; PX = CX + (dx * cy - dz * sy) * PS; PY = CY + (EY - y) * PS; return true; };
    const depth = (x, z) => (x - EX) * sy + (z - EZ) * cy;
    // ----- sky (cached per size): pale morning blue above, warm dust at the horizon -----
    const key = `${cv.width}x${cv.height}`;
    if (st.key !== key) {
      st.key = key; const c = mk(cv.width, cv.height), q = c.getContext('2d'); q.scale(d, d);
      const gr = q.createLinearGradient(0, 0, 0, Hh * .5); gr.addColorStop(0, '#8ea3b4'); gr.addColorStop(.4, '#b9c1c0'); gr.addColorStop(.75, '#dccfb4'); gr.addColorStop(.93, '#ecdcbc'); gr.addColorStop(1, '#f1e2c4');
      q.fillStyle = gr; q.fillRect(0, 0, W, Hh); st.sky = c;
      // high streaks of cloud, warm on the sun's side, on a wider sheet that slides with the yaw
      const k = mk(Math.ceil(W * 1.5 * d), Math.ceil(Hh * .5 * d)), r = k.getContext('2d'), RC = rng(611); r.scale(d, d);
      for (let i = 0; i < 26; i++) {
        const x = RC() * W * 1.5, y = Hh * (.05 + RC() ** 1.3 * .36), rx = Math.max(W, Hh * .9) * (.06 + RC() * .22), ry = Hh * (.004 + RC() * .012), warm = x / (W * 1.5);
        r.filter = `blur(${(4 + RC() * 10).toFixed(1)}px)`;
        r.fillStyle = `rgba(120,124,140,${(.1 + RC() * .08).toFixed(3)})`; r.beginPath(); r.ellipse(x, y + ry * 1.2, rx, ry * 1.1, (RC() - .5) * .04, 0, TAU); r.fill();
        r.fillStyle = `rgba(255,${(236 + warm * 10) | 0},${(214 - warm * 30) | 0},${(.22 + warm * .3 + RC() * .12).toFixed(3)})`; r.beginPath(); r.ellipse(x, y, rx, ry, (RC() - .5) * .04, 0, TAU); r.fill();
      }
      st.cloud = k;
    }
    if (CY > Hh * .5) { g.fillStyle = '#8ea3b4'; g.fillRect(0, 0, W, CY - Hh * .5 + 1); }
    g.drawImage(st.sky, 0, CY - Hh * .5, W, Hh);
    g.drawImage(st.cloud, -W * .25 - yaw * F * .95, CY - Hh * .5, W * 1.5, Hh * .5);
    // the low sun, off the frame to the right, behind the dust of the army
    const sx = CX + Math.tan(SUN[0] - yaw) * F, syy = CY - Math.tan(SUN[1]) * F;
    let q = g.createRadialGradient(sx, syy, 0, sx, syy, W * 1.25);
    q.addColorStop(0, 'rgba(255,244,214,.95)'); q.addColorStop(.3, 'rgba(255,232,190,.5)'); q.addColorStop(.7, 'rgba(250,224,180,.14)'); q.addColorStop(1, 'rgba(250,224,180,0)');
    g.fillStyle = q; g.fillRect(0, 0, W, CY + 2);
    // far palm groves to the east, low and blue in the haze
    g.fillStyle = 'rgba(150,152,150,.55)'; g.beginPath(); g.moveTo(W + 4, CY + 1);
    for (let X = W + 4; X >= 0; X -= 5) { const az = Math.atan((X - CX) / F) + yaw; const k = smooth(c01((az - .08) / .12)); g.lineTo(X, CY - Hh * k * (.006 + .005 * Math.sin(X * .05 + 1) * Math.sin(X * .013))); }
    g.lineTo(0, CY + 1); g.closePath(); g.fill();
    for (const [az, s, v] of PALMS) {
      const X = CX + Math.tan(az - yaw) * F; if (X < -20 || X > W + 20) continue;
      const hgt = Hh * .022 * s, Y = CY - Hh * .004; g.strokeStyle = g.fillStyle = 'rgba(140,144,144,.6)'; g.lineWidth = Math.max(1, hgt * .06);
      g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X + (v - .5) * hgt * .3, Y - hgt * .5, X + (v - .5) * hgt * .2, Y - hgt); g.stroke();
      for (let i = 0; i < 7; i++) { const a = -Math.PI * (1 - i / 6) + (v - .5) * .3, cx2 = X + (v - .5) * hgt * .2, cy2 = Y - hgt; g.beginPath(); g.moveTo(cx2, cy2); g.quadraticCurveTo(cx2 + Math.cos(a) * hgt * .35, cy2 + Math.sin(a) * hgt * .3 - hgt * .06, cx2 + Math.cos(a) * hgt * .5, cy2 + Math.sin(a) * hgt * .2 + hgt * .12); g.stroke(); }
    }
    // ----- the plain -----
    q = g.createLinearGradient(0, CY, 0, Hh);
    q.addColorStop(0, '#e2d0ac'); q.addColorStop(.1, '#d5b98e'); q.addColorStop(.45, '#c39f70'); q.addColorStop(1, '#a07a4c');
    g.fillStyle = q; g.fillRect(0, CY, W, Hh - CY);
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = .1; g.fillStyle = st.pat; g.fillRect(0, CY, W, Hh - CY); g.restore();
    // the ground under the army, trodden and in its shadow
    const poly = (P, fill) => { const Q = []; for (const [x, z] of P) { if (!pj(x, 0, z)) return; Q.push([PX, PY]); } g.fillStyle = fill; g.beginPath(); Q.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.closePath(); g.fill(); };
    poly([[FRONT - 1.5, 11], [FRONT - 1.5, 780], [FRONT + 48, 780], [FRONT + 48, 11]], 'rgba(96,70,46,.14)');
    // wind-laid streaks and stones, smeared sideways while the camera runs with him
    const smear = Math.abs(hurr(p + .002).x - hurr(p - .002).x) / .004 * .0011;
    for (const [mx, mz, a, b] of MARKS) {
      if (!pj(mx, 0, mz) || PX < -30 || PX > W + 30) continue; const s = PS;
      if (b < .6) { const l = Math.min(70 + smear * s, s * (.6 + a * 1.6 + smear)); g.strokeStyle = `rgba(${b < .32 ? '118,86,56' : '248,232,200'},${(.3 * c01(PD / 6)).toFixed(3)})`; g.lineWidth = Math.min(2.5, Math.max(.6, s * .04)); g.beginPath(); g.moveTo(PX - l, PY); g.quadraticCurveTo(PX, PY - Math.min(3, s * .03), PX + l, PY + Math.min(2, s * .02)); g.stroke(); }
      else if (s > 2.5) { g.fillStyle = 'rgba(92,66,42,.5)'; g.beginPath(); g.ellipse(PX, PY, s * (.1 + a * .18), s * (.035 + a * .045), 0, 0, TAU); g.fill(); g.fillStyle = 'rgba(250,236,206,.4)'; g.beginPath(); g.ellipse(PX + s * .03, PY - s * .025, s * (.06 + a * .1), s * .02, 0, 0, TAU); g.fill(); }
    }
    // ----- what stands on the plain, far to near -----
    const L2 = [];
    const at = (x, z, f) => L2.push([depth(x, z), f]);
    // a long morning shadow on the ground: a footprint [half-length along x, half-depth], the figure's height
    const shadow = (x, z, hl, ht, a = .26) => {
      const P = [[x - hl, z], [x + hl, z], [x + hl * .4 + SHX * ht, z + SHZ * ht], [x - hl * .6 + SHX * ht, z + SHZ * ht]], Q = [];
      for (const [a2, b2] of P) { if (!pj(a2, 0, b2)) return; Q.push([PX, PY]); }
      g.fillStyle = `rgba(78,54,34,${a})`; g.beginPath(); g.moveTo(Q[0][0], Q[0][1]); g.lineTo(Q[1][0], Q[1][1]); g.quadraticCurveTo((Q[1][0] + Q[2][0]) / 2, Q[2][1], Q[2][0], Q[2][1]); g.lineTo(Q[3][0], Q[3][1]); g.quadraticCurveTo(Q[3][0], (Q[3][1] + Q[0][1]) / 2, Q[0][0], Q[0][1]); g.fill();
    };
    // low shrubs
    for (const [x, z, k, v] of SHRUBS) at(x, z, () => {
      if (!pj(x, 0, z) || PX < -60 || PX > W + 60) return; const s = PS * k; if (s < 1.5) return;
      shadow(x, z, k * .5, k * .5, .2);
      if (!pj(x, 0, z)) return;
      g.strokeStyle = '#5c4a32'; g.lineWidth = Math.max(.6, s * .025);
      for (let i = 0; i < 8; i++) { const a = (i / 7 - .5) * 2.2 + Math.sin(v * 40 + i) * .2, l = s * (.35 + .25 * Math.cos(i * 1.7 + v * 9)); g.beginPath(); g.moveTo(PX, PY); g.quadraticCurveTo(PX + Math.sin(a) * l * .3, PY - l * .5, PX + Math.sin(a) * l, PY - Math.cos(a) * l * .9); g.stroke(); }
      for (let i = 0; i < 4; i++) { const a = i / 3 - .5; g.fillStyle = i % 2 ? 'rgba(118,112,80,.9)' : 'rgba(98,92,62,.9)'; g.beginPath(); g.ellipse(PX + a * s * .55, PY - s * (.3 + .1 * Math.cos(a * 2.6 + v)), s * (.16 + v * .06), s * .1, a * .5, 0, TAU); g.fill(); }
    });
    // the trench behind the tents: the fire low in it, its smoke going up and away on the east wind (2:95–96)
    FLAMES.forEach(([x, z, k, ph], i) => at(x, z, () => {
      const nx = FLAMES[Math.min(FLAMES.length - 1, i + 1)];
      if (!pj(nx[0], 0, nx[1])) return; const X1 = PX, Y1 = PY;
      if (!pj(x, 0, z) || Math.max(PX, X1) < -40 || Math.min(PX, X1) > W + 40) return;
      const s = PS * k, fl = .75 + .25 * Math.sin(t * 7 + ph) * Math.sin(t * 4.3 + ph * 2);
      // the ditch, one continuous line, and the embers glowing along it
      g.strokeStyle = 'rgba(60,36,22,.85)'; g.lineWidth = Math.max(1.2, PS * .9); g.beginPath(); g.moveTo(PX, PY); g.lineTo(X1, Y1); g.stroke();
      g.globalCompositeOperation = 'lighter'; g.strokeStyle = `rgba(255,${(120 + 50 * fl) | 0},50,${(.5 * fl).toFixed(3)})`; g.lineWidth = Math.max(.8, PS * .3); g.beginPath(); g.moveTo(PX, PY - PS * .1); g.lineTo(X1, Y1 - PS * .1); g.stroke(); g.globalCompositeOperation = 'source-over';
      if (s < 4) return;
      g.fillStyle = `rgba(255,${(150 + 60 * fl) | 0},70,${(.6 * fl).toFixed(3)})`; g.beginPath(); g.moveTo(PX - s * .5, PY); g.quadraticCurveTo(PX - s * .2, PY - s * .9 * fl, PX + Math.sin(t * 5 + ph) * s * .15, PY - s * 1.4 * fl); g.quadraticCurveTo(PX + s * .15, PY - s * .7, PX + s * .5, PY); g.closePath(); g.fill();
      g.globalCompositeOperation = 'lighter'; g.globalAlpha = .35 * fl * c01(s / 14); g.drawImage(st.glow, PX - s * 2, PY - s * 2.2, s * 4, s * 3); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    }));
    SMOKE.forEach((z, i) => { for (let j = 0; j < 9; j++) {
      const a = (t * .045 + j / 9 + i * .37) % 1, y = 1 + a * 46, x = TRENCH - a * 22 - a * a * 14, s = 5 + a * 18;
      at(x, z + a * 6, () => { if (!pj(x, y, z + a * 6) || PX < -PS * s || PX > W + PS * s) return; const r = PS * s; g.globalAlpha = .62 * (1 - a) * Math.min(1, a * 8); g.drawImage(st.smoke, PX - r, PY - r * .8, r * 2, r * 1.6); g.globalAlpha = 1; });
    } });
    // his tents, at the companions' backs; dark hair-cloth, the morning on their eastern slopes
    TENTS.forEach(([x, z, k]) => at(x, z, () => {
      if (!pj(x, 0, z) || PX < -PS * 6 || PX > W + PS * 6) return; const s = PS * k, X = PX, Y = PY;
      shadow(x, z, 3.4 * k, 2.4 * k, .24); pj(x, 0, z);
      g.fillStyle = '#4c3828'; g.beginPath(); g.moveTo(X - 3.4 * s, Y); g.lineTo(X - 3.0 * s, Y - 1.3 * s); g.quadraticCurveTo(X - 1.6 * s, Y - 2.1 * s, X, Y - 2.4 * s); g.quadraticCurveTo(X + 1.6 * s, Y - 2.1 * s, X + 3.0 * s, Y - 1.3 * s); g.lineTo(X + 3.4 * s, Y); g.closePath(); g.fill();
      g.fillStyle = 'rgba(248,214,160,.34)'; g.beginPath(); g.moveTo(X, Y - 2.4 * s); g.quadraticCurveTo(X + 1.6 * s, Y - 2.1 * s, X + 3.0 * s, Y - 1.3 * s); g.lineTo(X + 3.4 * s, Y); g.lineTo(X + 2.2 * s, Y); g.lineTo(X + 2.0 * s, Y - 1.2 * s); g.quadraticCurveTo(X + 1.0 * s, Y - 1.9 * s, X, Y - 2.4 * s); g.closePath(); g.fill();
      g.fillStyle = '#21160e'; g.fillRect(X - .45 * s, Y - 1.3 * s, .9 * s, 1.3 * s);
      g.strokeStyle = 'rgba(58,40,24,.6)'; g.lineWidth = Math.max(.6, s * .04); g.beginPath(); g.moveTo(X - 3.4 * s, Y); g.lineTo(X - 4.6 * s, Y + .1 * s); g.moveTo(X + 3.4 * s, Y); g.lineTo(X + 4.6 * s, Y + .1 * s); g.stroke();
    }));
    // his companions: 40 on foot in the line, 16 horsemen on each wing, facing the army (2:95)
    const CT = tone(0, .08);
    for (const c of COMP) at(c.x, c.z, () => {
      if (!pj(c.x, 0, c.z) || PX < -PS * 3 || PX > W + PS * 3) return; const X = PX, Y = PY, s = PS, k = hazeAt(PD);
      if (c.foot) { shadow(c.x, c.z, .3, 1.75, .24); H.man(g, X, Y, s * 1.75 * c.hs, 1, { sword: 1 }, css(mixc(dim(CLOAKS[c.c][1], .8), DUST, k)), k < .4 ? 'rgba(255,226,172,.75)' : null); return; }
      shadow(c.x, c.z, 1.1, 2.4); pj(c.x, 0, c.z);
      if (s * 1.5 < 1.2) return;
      H.draw(g, X, Y, s * 1.5, 1, { neck: .35, spear: 1, shield: c.fi % 2, swish: Math.sin(t * .7 + c.ph) * .5 }, tone(c.fi, k), t);
    });
    // al-Abbas with the banner (2:95): a silhouette; the cloth streams west on the east wind
    at(ABBAS[0], ABBAS[1], () => {
      if (!pj(ABBAS[0], 0, ABBAS[1])) return; const X = PX, Y = PY, h = PS * 1.78;
      shadow(ABBAS[0], ABBAS[1], .3, 4.2, .24); pj(ABBAS[0], 0, ABBAS[1]);
      H.man(g, X, Y, h, 1, { sword: 1 }, '#2a1d16', 'rgba(255,226,172,.8)');
      const px = X + .16 * h, top = Y - 2.25 * h, w = h * .85, fh = h * .46;
      g.strokeStyle = '#24170f'; g.lineWidth = Math.max(1, h * .02); g.beginPath(); g.moveTo(px, Y - .3 * h); g.lineTo(px, top - h * .06); g.stroke();
      const wv = (u, o2) => Math.sin(u * 5.5 - t * 3.2 + o2) * h * .045 * u;
      g.fillStyle = '#5a1c16'; g.beginPath(); g.moveTo(px, top);
      for (let i = 1; i <= 10; i++) { const u = i / 10; g.lineTo(px - u * w, top + wv(u, 0) + u * h * .03); }
      for (let i = 10; i >= 0; i--) { const u = i / 10; g.lineTo(px - u * w, top + fh + wv(u, .5) - u * h * .02); }
      g.closePath(); g.fill();
      g.strokeStyle = 'rgba(255,214,160,.5)'; g.lineWidth = Math.max(.8, h * .012); g.beginPath(); g.moveTo(px, top); for (let i = 1; i <= 10; i++) { const u = i / 10; g.lineTo(px - u * w, top + wv(u, 0) + u * h * .03); } g.stroke();
    });
    // al-Husayn, standing before his companions
    at(HUS[0], HUS[1], () => {
      if (!pj(HUS[0], 0, HUS[1]) || !window.Holy) return; const X = PX, Y = PY, h = PS * 1.8;
      shadow(HUS[0], HUS[1], .32, 1.8, .26);
      Holy.draw(g, { who: 'husayn', pose: 'stand', x: X, y: Y, h, t, amb: .92, glow: 0 });
    });
    // the army: near ones drawn in full, the rest stamped; dust hangs over it, lit from behind
    for (const m of ARMY) {
      if (!pj(m.x, 0, m.z)) continue; const X = PX, Y = PY, s = PS, D = PD;
      if (X < -s * 3 || X > W + s * 3) continue;
      L2.push([D, () => {
        const h = s * 1.5, k = hazeAt(D);
        if (h < 1.1) { g.fillStyle = css(mixc([120, 96, 74], DUST, k), .6); g.fillRect(X - .8, Y - 2, 1.6, 2); return; }
        if (D < 42) {
          shadow(m.x, m.z, m.foot ? .3 : 1.1, m.foot ? 1.75 : 2.4);
          if (m.foot) { H.man(g, X, Y, s * 1.75, -1, { sword: m.v }, css(mixc(dim(CLOAKS[FAM[m.fi][1]][1], .74), DUST, k)), k < .5 ? 'rgba(255,226,172,.8)' : null); g.strokeStyle = css(mixc(dim(CLOAKS[FAM[m.fi][1]][1], .74), DUST, k)); g.lineWidth = Math.max(1, s * .035); g.beginPath(); g.moveTo(X - .2 * s * 1.75, Y - .25 * s * 1.75); g.lineTo(X - .13 * s * 1.75, Y - 1.95 * s * 1.75); g.stroke(); }
          else { const o = { ...H_POSES[m.v], swish: Math.sin(t * .7 + m.sw) * .5, fph: m.ph }; H.draw(g, X, Y, h, -1, o, tone(m.fi, k), t); }
        } else H.stamp(g, (m.foot ? st.fs : st.hs)[lvOf(k)][m.fi][m.v], X, Y, h);
      }]);
    }
    DUSTS.forEach(([x, z, y, sz, ph]) => { const xx = x + Math.sin(t * .08 + ph) * 3; at(xx, z, () => { if (!pj(xx, y, z)) return; const r = PS * sz; if (PX < -r || PX > W + r) return; g.globalAlpha = .42; g.drawImage(st.dust, PX - r, PY - r * .55, r * 2, r * 1.1); g.globalAlpha = 1; }); });
    // al-Muhajir b. Aws, who rides up beside him (2:99)
    const mu = muhajir(p);
    at(mu.x, mu.z, () => {
      if (!pj(mu.x, 0, mu.z)) return; const X = PX, Y = PY, s = PS;
      shadow(mu.x, mu.z, 1.1, 2.4); pj(mu.x, 0, mu.z);
      H.draw(g, X, Y, s * 1.5, -1, { neck: mu.gait > 0 ? .2 : .35, gait: mu.gait, ph: mu.ph, spear: 3, shield: 1, swish: Math.sin(t * .7 + 2) * .5 }, tone(1, hazeAt(PD)), t);
    });
    // al-Hurr: his horse by H.draw, the rider by hand so that he alone trembles (2:99: «وأخذه مثل الأفكل ـ وهي الرعدة»)
    const trem = smooth(seg(p, .19, .23)) * (1 - smooth(seg(p, .56, .59)));
    const spur = Math.sin(Math.PI * seg(p, .565, .605));
    at(hu.x, hu.z, () => {
      if (!pj(hu.x, 0, hu.z)) return; const X = PX, Y = PY, h = PS * 1.5, dir = -1, T = tone(0, hazeAt(PD) * .6);
      shadow(hu.x, hu.z, 1.1, 2.4, .3);
      // his tracks across the empty ground, from the army's corner to where he is
      g.fillStyle = 'rgba(92,64,40,.3)';
      for (let tx = Math.ceil(hu.x / 1.6) * 1.6, i = 0; tx < 86.4; tx += 1.6 + Math.sin(tx * 3.1) * .25, i++) { if (!pj(tx, 0, hu.z + (i % 2 ? .25 : -.25) + Math.sin(tx * 1.7) * .1) || PX < -10 || PX > W + 10) continue; g.beginPath(); g.ellipse(PX, PY, PS * (.07 + .03 * Math.sin(tx * 5.3) ** 2), PS * .025, 0, 0, TAU); g.fill(); }
      // dust thrown up behind the gallop, bright against the low sun
      if (hu.run > 0) for (let i = 1; i < 12; i++) {
        const bx = hu.x + .5 + i * 1.3 + Math.sin(i * 2.1) * .3; if (bx > 86.4) break;
        const a = hu.run * (1 - i / 12); if (a < .02 || !pj(bx, .25 + i * .22, hu.z + .3)) continue;
        const r = PS * (.6 + i * .38); g.globalAlpha = a; g.drawImage(st.dust, PX - r, PY - r * .6, r * 2, r * 1.2); g.drawImage(st.dust, PX - r * .6, PY - r * .5, r * 1.2, r * .8); g.globalAlpha = 1;
        if (i < 5 && pj(bx - .3, .15 + Math.abs(Math.sin(hu.ph * 2 + i)) * .5, hu.z)) { g.fillStyle = `rgba(110,78,48,${(a * .7).toFixed(3)})`; g.fillRect(PX, PY, Math.max(1, PS * .05), Math.max(1, PS * .05)); }
      }
      pj(hu.x, 0, hu.z);
      const end = DISMOUNT && p > H1 + .01;
      const neck = hu.run > 0 ? .28 : p > G1 ? mix(.28, .46, seg(p, G1, H1 + .02)) : spur > 0 ? .3 - spur * .3 : hu.gait > 0 ? .22 : .32 + trem * .06 * Math.sin(t * 1.7);
      const o = { neck, gait: hu.gait, ph: hu.ph, spear: 1, shield: 1, rider: false, swish: Math.sin(t * .9) * .5 + hu.run * .6 };
      const bob = -Math.abs(Math.sin(hu.ph)) * .06 * hu.run, pitch = Math.sin(hu.ph) * .035 * hu.run + spur * .1;
      g.save(); g.translate(X - dir * .4 * h, Y); g.rotate(-dir * pitch); g.translate(-(X - dir * .4 * h), -Y + bob * h);
      const jaw = H.draw(g, X, Y, h, dir, o, T, t).jaw;
      if (end) { g.restore(); H.man(g, X + PS * 1.1, Y + PS * .2, PS * 1.75, dir, {}, T.man[1], T.rim); return; }
      // the rider (husam's geometry), shaking a little while he stands in doubt
      const ln = hu.gait * .04 + hu.run * .05, fl = hu.run, jx = trem * .014 * Math.sin(t * 43), jy = trem * .01 * Math.sin(t * 37 + 1);
      const P = [], Q = () => { const q2 = new Path2D(); P.push(q2); return q2; };
      H.limb(Q(), [[.02, -1.01], [.2, -.87], [.17, -.64], [.24, -.61]], [.075, .05, .035, .03]);
      H.blob(Q(), [[-.07, -1.0], [-.09 + ln, -1.25], [-.05 + ln, -1.43], [.1 + ln, -1.44], [.14 + ln, -1.27], [.13, -1.04]]);
      Q().arc(-.03, -1.2, .14, 0, TAU);
      H.blob(Q(), [[-.04 + ln, -1.42], [-.15 - fl * .06, -1.22], [-.26 - fl * .1, -.94], [-.17 - fl * .05, -.83], [-.02, -.88], [.06, -1.05]]);
      Q().arc(.03 + ln, -1.53, .085, 0, TAU);
      H.blob(Q(), [[-.04 + ln, -1.6], [-.11 - fl * .06, -1.48], [-.13 - fl * .1, -1.33], [-.06, -1.38], [.0 + ln, -1.48]]);
      H.limb(Q(), [[.07 + ln, -1.39], [.17 + ln, -1.25], [.27 + ln, -1.17]], [.045, .04, .032]);
      const spear = (col) => { g.strokeStyle = g.fillStyle = col; g.lineWidth = Math.max(.02, .9 / h); g.beginPath(); g.moveTo(.12 + ln, -.62); g.lineTo(.2 + ln, -2.45); g.stroke(); g.beginPath(); g.moveTo(.17 + ln, -2.44); g.lineTo(.205 + ln, -2.6); g.lineTo(.23 + ln, -2.44); g.closePath(); g.fill(); };
      g.save(); g.translate(X, Y); g.scale(h * dir, h); g.translate(jx, jy);
      if (T.rim) { g.save(); g.translate(T.rx * dir, T.ry); g.fillStyle = T.rim; P.forEach((q2) => g.fill(q2)); spear(T.rim); g.restore(); }
      const gr = g.createLinearGradient(0, -1.62, 0, 0); gr.addColorStop(0, T.man[0]); gr.addColorStop(1, T.man[1]); g.fillStyle = gr; P.forEach((q2) => g.fill(q2)); spear(T.man[1]);
      g.restore();
      g.strokeStyle = T.far[1]; g.lineWidth = Math.max(.6, h * .008); g.beginPath(); g.moveTo(X + (.27 + ln + jx) * h * dir, Y + (-1.17 + jy) * h); g.lineTo(jaw[0], jaw[1]); g.stroke();
      g.restore();
    });
    L2.sort((a, b) => b[0] - a[0]).forEach(([, f]) => f());
    // the haze of the morning over the far field
    q = g.createLinearGradient(0, CY - Hh * .08, 0, CY + Hh * .12);
    q.addColorStop(0, 'rgba(240,226,198,0)'); q.addColorStop(.45, 'rgba(240,226,198,.42)'); q.addColorStop(1, 'rgba(240,226,198,0)');
    g.fillStyle = q; g.fillRect(0, CY - Hh * .08, W, Hh * .2);
    // the two sides named, in the view from above
    const la = 1 - smooth(seg(p, .03, .065));
    if (la > 0) {
      g.globalAlpha = la; g.direction = enDir(); g.textAlign = 'center'; g.textBaseline = 'alphabetic';
      g.font = `600 ${Math.round(Math.max(13, Math.min(19, W * .014)))}px ${FONT.ui}`; g.fillStyle = 'rgba(58,34,20,.9)'; g.strokeStyle = 'rgba(58,34,20,.5)'; g.lineWidth = 1;
      for (const [x, y, z, s] of [[FRONT + 22, 13, 150, 'عسكر عمر بن سعد'], [-30, phone ? 44 : 22, 40, 'الحسين وأصحابه']]) { if (!pj(x, y, z)) continue; const lb = enTr(s), hw = g.measureText(lb).width / 2; g.fillText(lb, Math.max(hw + 8, Math.min(W - hw - 8, PX)), PY); g.beginPath(); g.moveTo(PX, PY + 6); g.lineTo(PX, PY + 6 + Hh * .025); g.stroke(); }
      g.globalAlpha = 1;
    }
    // a soft vignette
    q = g.createRadialGradient(W * .5, Hh * .45, Math.min(W, Hh) * .4, W * .5, Hh * .5, Math.hypot(W, Hh) * .6);
    q.addColorStop(0, 'rgba(70,44,24,0)'); q.addColorStop(1, 'rgba(70,44,24,.3)'); g.fillStyle = q; g.fillRect(0, 0, W, Hh);
  },
};
})();
