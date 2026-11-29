// Shared toolkit for the "Tomorrow Is a Lie" animation scenes.
// Design space is 2560 units tall; the width follows the viewport aspect (16:9 -> ~4551).
const L = (() => {
  const PX_W = innerWidth, PX_H = innerHeight;
  const cv = document.createElement('canvas');
  cv.width = PX_W; cv.height = PX_H; document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  const K = PX_H / 2560, DW = PX_W / K, DH = 2560;

  const CREAM = '#F6F1EB', DIM = '#CFC8BF', ORANGE = '#FF6A1A', GOLD = '#FFC83D', GOLD_DIM = '#D9A92C';
  const OX = 620, GY = 1600, S = 1.6;

  // ---- math / easing ----
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOutExpo = t => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
  const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
  const easeInCubic = t => t * t * t;
  const easeInOut = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const easeOutBack = (t, s = 1.7) => { const c3 = s + 1; return 1 + c3 * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2); };
  const prog = (t, a, b) => clamp((t - a) / (b - a));
  const R = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  // ---- drawing primitives ----
  function stroke(color, w, blur, fn, alpha = 1) {
    ctx.save();
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = color; ctx.lineWidth = w; ctx.globalAlpha *= alpha;
    ctx.shadowColor = color; ctx.shadowBlur = blur * K;
    ctx.beginPath(); fn(); ctx.stroke();
    ctx.restore();
  }
  function fill(color, blur, fn, alpha = 1) {
    ctx.save();
    ctx.fillStyle = color; ctx.globalAlpha *= alpha;
    ctx.shadowColor = color; ctx.shadowBlur = blur * K;
    ctx.beginPath(); fn(); ctx.fill();
    ctx.restore();
  }
  const rr = (x, y, w, h, r) => ctx.roundRect(x, y, w, h, r);

  // ---- stage: background, camera, vignette ----
  const state = { cam: { x: DW / 2, y: DH / 2, z: 1 } };
  function stage(cam, world, over) {
    state.cam = cam;
    ctx.setTransform(K, 0, 0, K, 0, 0);
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#060606'; ctx.fillRect(0, 0, DW, DH);
    ctx.save();
    const z = cam.z || 1;
    ctx.translate(DW / 2 + (cam.sx || 0), DH / 2 + (cam.sy || 0)); ctx.scale(z, z); ctx.translate(-cam.x, -cam.y);
    world();
    ctx.restore();
    if (over) over();
    ctx.save();
    ctx.translate(DW / 2, DH / 2); ctx.scale(DW / DH, 1);
    const g = ctx.createRadialGradient(0, 0, 650, 0, 0, 1750);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.75)');
    ctx.fillStyle = g; ctx.fillRect(-DH, -DH, 2 * DH, 2 * DH);
    ctx.restore();
  }
  function view() {
    const c = state.cam, z = c.z || 1;
    return { x0: c.x - DW / 2 / z - 100, x1: c.x + DW / 2 / z + 100, y0: c.y - DH / 2 / z - 100, y1: c.y + DH / 2 / z + 100 };
  }
  // faint dot grid (parallax scrolls left with `scroll`)
  function dots(scroll = 0, a = 0.17) {
    const v = view(), sp = 120, off = scroll % sp;
    ctx.save(); ctx.fillStyle = CREAM; ctx.globalAlpha = a;
    for (let x = Math.floor((v.x0 + off) / sp) * sp - off; x < v.x1; x += sp)
      for (let y = Math.floor(v.y0 / sp) * sp; y < v.y1; y += sp) ctx.fillRect(x - 3, y - 3, 6, 6);
    ctx.restore();
  }
  // dashed ground line with tick marks, scrolling left
  function ground(scroll = 0, gy = GY, x0, x1) {
    const v = view(); x0 = x0 ?? v.x0; x1 = x1 ?? v.x1;
    ctx.save();
    ctx.lineCap = 'round'; ctx.strokeStyle = CREAM; ctx.shadowColor = CREAM; ctx.shadowBlur = 20 * K;
    ctx.lineWidth = 6; ctx.setLineDash([80, 34]); ctx.lineDashOffset = scroll;
    ctx.beginPath(); ctx.moveTo(x0, gy); ctx.lineTo(x1, gy); ctx.stroke();
    ctx.setLineDash([]); ctx.shadowBlur = 8 * K; ctx.lineWidth = 5; ctx.globalAlpha = 0.8;
    const off = scroll % 90; ctx.beginPath();
    for (let x = Math.floor((x0 + off) / 90) * 90 - off; x < x1; x += 90) {
      const i = Math.round((x + off) / 90), long = ((i % 5) + 5) % 5 === 0;
      ctx.moveTo(x, gy + 16); ctx.lineTo(x, gy + (long ? 60 : 38));
    }
    ctx.stroke();
    ctx.restore();
  }
  function flash(color, a) { // full-screen flash in screen space
    if (a <= 0) return;
    ctx.save(); ctx.setTransform(K, 0, 0, K, 0, 0); ctx.fillStyle = color; ctx.globalAlpha = a; ctx.fillRect(0, 0, DW, DH); ctx.restore();
  }

  // ---- poses (figure space: ground y = 0, up is negative) ----
  const P = {
    SIT:   { hip: [0, -22], kL: [230, -190], fL: [340, -15], kR: [190, -150], fR: [290, -15], neck: [60, -240], head: [125, -300], eA: [130, -165], hA: [242, -292], eB: [112, -178], hB: [232, -282] },
    STAND: { hip: [0, -290], kL: [-8, -150], fL: [-35, -15], kR: [14, -150], fR: [45, -15], neck: [0, -500], head: [4, -580], eA: [30, -400], hA: [88, -310], eB: [-25, -400], hB: [-45, -300] },
    SLUMP: { hip: [0, -290], kL: [-4, -150], fL: [-30, -15], kR: [18, -150], fR: [50, -15], neck: [22, -465], head: [62, -538], eA: [24, -360], hA: [18, -235], eB: [-6, -360], hB: [-14, -230] },
    OLD:   { hip: [-20, -250], kL: [-60, -135], fL: [-70, -15], kR: [-10, -135], fR: [10, -15], neck: [85, -405], head: [165, -425], eA: [120, -300], hA: [105, -190], eB: [95, -305], hB: [80, -200] },
    LIE:   { hip: [0, -18], kL: [140, -48], fL: [290, -18], kR: [120, -30], fR: [300, -18], neck: [-200, -18], head: [-285, -70], eA: [-110, -50], hA: [-20, -35], eB: [-120, -35], hB: [-30, -25] },
    STEP:  { hip: [10, -285], kL: [-14, -150], fL: [-40, -15], kR: [95, -240], fR: [150, -127], neck: [20, -495], head: [26, -575], eA: [60, -400], hA: [90, -320], eB: [-20, -400], hB: [-60, -310] },
    STRIDE:{ hip: [30, -288], kL: [-10, -150], fL: [-50, -15], kR: [65, -150], fR: [110, -15], neck: [40, -498], head: [48, -578], eA: [70, -400], hA: [100, -310], eB: [-5, -400], hB: [-50, -310] },
    CROUCH:{ hip: [0, -170], kL: [70, -100], fL: [20, -15], kR: [90, -110], fR: [60, -15], neck: [10, -360], head: [40, -435], eA: [60, -270], hA: [110, -200], eB: [40, -260], hB: [90, -190] },
    BUILD: { hip: [0, -290], kL: [-8, -150], fL: [-35, -15], kR: [14, -150], fR: [45, -15], neck: [0, -500], head: [4, -580], eA: [60, -440], hA: [130, -520], eB: [-25, -400], hB: [-45, -300] },
    THROW: { hip: [0, -290], kL: [-8, -150], fL: [-35, -15], kR: [14, -150], fR: [45, -15], neck: [0, -500], head: [4, -580], eA: [-40, -560], hA: [-90, -660], eB: [-25, -400], hB: [-45, -300] },
  };
  function mix(a, b, u) {
    const o = {};
    for (const k in a) o[k] = [lerp(a[k][0], b[k][0], u), lerp(a[k][1], b[k][1], u)];
    return o;
  }
  const copy = p => mix(p, p, 0);
  function runPose(p) {
    const hy = -295 + Math.abs(Math.sin(p)) * -14, hx = 0, lean = 0.28;
    const hip = [hx, hy];
    const neck = [hip[0] + Math.sin(lean) * 205, hip[1] - Math.cos(lean) * 205];
    const head = [neck[0] + Math.sin(lean) * 80, neck[1] - Math.cos(lean) * 80];
    const leg = ph => {
      const th = 0.95 * Math.sin(ph), bend = 0.2 + 0.9 * (0.5 + 0.5 * Math.sin(ph + 1.9));
      const knee = [hip[0] + 150 * Math.sin(th), hip[1] + 150 * Math.cos(th)];
      const sh = th - bend, foot = [knee[0] + 150 * Math.sin(sh), knee[1] + 150 * Math.cos(sh)];
      foot[1] = Math.min(foot[1], -15);
      return [knee, foot];
    };
    const [kL, fL] = leg(p), [kR, fR] = leg(p + Math.PI);
    const arm = ph => {
      const a = 0.95 * Math.sin(ph);
      const el = [neck[0] + 105 * Math.sin(a), neck[1] + 105 * Math.cos(a)];
      const fa = a + 1.25, ha = [el[0] + 100 * Math.sin(fa), el[1] + 100 * Math.cos(fa)];
      return [el, ha];
    };
    const [eA, hA] = arm(p + Math.PI), [eB, hB] = arm(p);
    return { hip, kL, fL, kR, fR, neck, head, eA, hA, eB, hB };
  }

  // ---- phone ----
  function phone(cx, cy, ang, st = {}) {
    const pw = 100, ph = 176, sc = st.sc ?? 1;
    if (sc <= 0.001) return;
    ctx.save();
    ctx.translate(cx, cy); ctx.rotate(ang); ctx.scale(sc, sc);
    ctx.shadowColor = 'rgba(246,241,235,0.9)'; ctx.shadowBlur = 40 * K;
    ctx.fillStyle = '#0d0d0d'; ctx.strokeStyle = CREAM; ctx.lineWidth = 8;
    ctx.beginPath(); rr(-pw / 2, -ph / 2, pw, ph, 18); ctx.fill(); ctx.stroke();
    ctx.shadowBlur = 0;
    const sx = -pw / 2 + 9, sy = -ph / 2 + 12, sw = pw - 18, sh = ph - 24;
    ctx.beginPath(); rr(sx, sy, sw, sh, 8); ctx.clip();
    ctx.globalAlpha = 0.95 * (st.flick ?? 1) * (st.dim ?? 1); ctx.fillStyle = CREAM; ctx.fillRect(sx, sy, sw, sh);
    if (st.tint) { ctx.globalAlpha = st.tint * 0.9; ctx.fillStyle = ORANGE; ctx.fillRect(sx, sy, sw, sh); }
    ctx.globalAlpha = 1;
    const sc2 = st.scroll || 0, widths = [0.8, 0.55, 0.9, 0.4, 0.7, 0.6, 0.85];
    ctx.fillStyle = 'rgba(30,26,22,0.85)';
    for (let k = Math.floor(sc2 / 46) - 1; k < Math.floor(sc2 / 46) + 6; k++) {
      const y = sy + k * 46 - sc2 + 10, w = widths[((k % 7) + 7) % 7] * (sw - 16);
      ctx.beginPath(); rr(sx + 8, y, w, 16, 8); ctx.fill();
      ctx.beginPath(); rr(sx + 8, y + 22, (sw - 16) * 0.35, 8, 4); ctx.fill();
    }
    ctx.restore();
  }

  // ---- the stick figure ----
  // o: x, y (world pos of figure-space origin), s, rot, flip, color, dim, alpha, phone {ang, ...state}, sx, sy (squash)
  function figure(J, o = {}) {
    const c = o.color || CREAM, d = o.dim || (c === GOLD ? GOLD_DIM : DIM), sc = (o.s || 1) * S;
    ctx.save();
    ctx.translate(o.x ?? OX, o.y ?? GY);
    if (o.rot) ctx.rotate(o.rot);
    ctx.scale((o.flip ? -sc : sc) * (o.sx || 1), sc * (o.sy || 1));
    ctx.globalAlpha *= o.alpha ?? 1;
    const lw = 30;
    stroke(d, lw, 28, () => {
      ctx.moveTo(...J.hip); ctx.lineTo(...J.kR); ctx.lineTo(...J.fR);
      ctx.moveTo(...J.neck); ctx.lineTo(...J.eB); ctx.lineTo(...J.hB);
    });
    stroke(c, lw, 40, () => {
      ctx.moveTo(...J.hip); ctx.lineTo(...J.kL); ctx.lineTo(...J.fL);
      ctx.moveTo(...J.hip); ctx.lineTo(...J.neck);
      ctx.moveTo(...J.neck); ctx.lineTo(...J.eA); ctx.lineTo(...J.hA);
    });
    if (o.phone) phone(J.hA[0] + 6, J.hA[1] + 4, o.phone.ang ?? 0.1, o.phone);
    fill(c, 55, () => ctx.arc(J.head[0], J.head[1], 70, 0, Math.PI * 2));
    ctx.restore();
  }
  // world position of a figure-space point
  const fw = (pt, o = {}) => [(o.x ?? OX) + pt[0] * (o.s || 1) * S * (o.flip ? -1 : 1), (o.y ?? GY) + pt[1] * (o.s || 1) * S];

  // ---- icons (unit ~ +-100) ----
  function ico(cx, cy, s, fn) { ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); fn(); ctx.restore(); }
  const I = {
    cart(cx, cy, s, c = ORANGE) { ico(cx, cy, s, () => {
      stroke(c, 12, 24, () => { ctx.moveTo(-120, -95); ctx.lineTo(-85, -95); ctx.lineTo(-45, 30); ctx.lineTo(80, 30);
        ctx.moveTo(-70, -60); ctx.lineTo(110, -60); ctx.lineTo(80, 30); ctx.moveTo(-60, -20); ctx.lineTo(95, -20); });
      fill(c, 20, () => { ctx.arc(-30, 75, 15, 0, 7); ctx.moveTo(75, 75); ctx.arc(60, 75, 15, 0, 7); }); }); },
    parcel(cx, cy, s, c = ORANGE) { ico(cx, cy, s, () => {
      stroke(c, 12, 24, () => { rr(-90, -70, 180, 140, 10); ctx.moveTo(-90, -20); ctx.lineTo(90, -20); ctx.moveTo(0, -70); ctx.lineTo(0, -20);
        ctx.moveTo(-60, 20); ctx.lineTo(-10, 20); ctx.moveTo(-60, 42); ctx.lineTo(-30, 42); }); }); },
    robot(cx, cy, s, c = ORANGE) { ico(cx, cy, s, () => {
      stroke(c, 12, 24, () => { rr(-80, -50, 160, 120, 28); ctx.moveTo(0, -50); ctx.lineTo(0, -92); ctx.moveTo(-80, 5); ctx.lineTo(-100, 5); ctx.moveTo(80, 5); ctx.lineTo(100, 5);
        ctx.moveTo(-38, 42); ctx.lineTo(38, 42); });
      fill(c, 20, () => { rr(-46, -14, 28, 28, 6); rr(18, -14, 28, 28, 6); ctx.moveTo(12, -105); ctx.arc(0, -105, 12, 0, 7); }); }); },
    bookmark(cx, cy, s, c = ORANGE, a = 1) { ico(cx, cy, s, () => {
      fill(c, 26, () => { ctx.moveTo(-50, -90); ctx.lineTo(50, -90); ctx.lineTo(50, 90); ctx.lineTo(0, 46); ctx.lineTo(-50, 90); ctx.closePath(); }, a); }); },
    folder(cx, cy, s, c = CREAM, open = 0) { ico(cx, cy, s, () => {
      stroke(c, 12, 26, () => { ctx.moveTo(-110, 90); ctx.lineTo(-110, -85); ctx.lineTo(-40, -85); ctx.lineTo(-18, -55); ctx.lineTo(110, -55); ctx.lineTo(110, 90); ctx.closePath(); });
      const k = open; ctx.save(); ctx.globalAlpha *= 1;
      ctx.fillStyle = '#080808';
      ctx.beginPath(); ctx.moveTo(-110, 90); ctx.lineTo(110, 90); ctx.lineTo(110 + k * 30, -15 - k * 52); ctx.lineTo(-110 + k * 30, -15 - k * 52); ctx.closePath(); ctx.fill(); ctx.restore();
      stroke(c, 12, 26, () => { ctx.moveTo(-110, 90); ctx.lineTo(110, 90); ctx.lineTo(110 + k * 30, -15 - k * 52); ctx.lineTo(-110 + k * 30, -15 - k * 52); ctx.closePath(); }); }); },
    stone(cx, cy, s, c = DIM, a = 1) { ico(cx, cy, s, () => {
      ctx.globalAlpha *= a;
      ctx.fillStyle = '#0a0a0a'; ctx.beginPath(); ctx.moveTo(-45, 90); ctx.lineTo(-45, -15); ctx.arc(0, -15, 45, Math.PI, 0); ctx.lineTo(45, 90); ctx.closePath(); ctx.fill();
      stroke(c, 10, 18, () => { ctx.moveTo(-45, 90); ctx.lineTo(-45, -15); ctx.arc(0, -15, 45, Math.PI, 0); ctx.lineTo(45, 90); ctx.closePath(); ctx.moveTo(-18, 5); ctx.lineTo(18, 5); ctx.moveTo(0, -12); ctx.lineTo(0, 30); }); }); },
    wifi(cx, cy, s, c = ORANGE, bars = [1, 1, 1]) { ico(cx, cy, s, () => {
      fill(c, 26, () => ctx.arc(0, 60, 22, 0, 7));
      [88, 160, 232].forEach((r, i) => stroke(c, 38, 30, () => ctx.arc(0, 60, r, -Math.PI * 0.78, -Math.PI * 0.22), bars[i])); }); },
    calendar(cx, cy, s, c = CREAM) { ico(cx, cy, s, () => {
      stroke(c, 12, 24, () => { rr(-150, -130, 300, 270, 22); ctx.moveTo(-150, -62); ctx.lineTo(150, -62); ctx.moveTo(-70, -150); ctx.lineTo(-70, -108); ctx.moveTo(70, -150); ctx.lineTo(70, -108);
        for (let r = 0; r < 3; r++) for (let q = 0; q < 4; q++) { ctx.moveTo(-110 + q * 66, -20 + r * 52); ctx.lineTo(-84 + q * 66, -20 + r * 52); } }); }); },
    couch(cx, cy, s, c = CREAM) { ico(cx, cy, s, () => {
      ctx.fillStyle = '#080808';
      stroke(c, 12, 26, () => { rr(-210, -100, 420, 120, 44); rr(-180, 8, 360, 62, 18); rr(-240, -30, 66, 110, 30); rr(174, -30, 66, 110, 30); ctx.moveTo(-170, 70); ctx.lineTo(-170, 92); ctx.moveTo(170, 70); ctx.lineTo(170, 92); }); }); },
    arrow(cx, cy, s, c = ORANGE) { ico(cx, cy, s, () => {
      fill(c, 40, () => { ctx.moveTo(-170, -36); ctx.lineTo(40, -36); ctx.lineTo(40, -92); ctx.lineTo(180, 0); ctx.lineTo(40, 92); ctx.lineTo(40, 36); ctx.lineTo(-170, 36); ctx.closePath(); }); }); },
    bulb(cx, cy, s, c = GOLD) { ico(cx, cy, s, () => {
      stroke(c, 11, 24, () => { ctx.arc(0, -20, 52, 0.75 * Math.PI * 1 + 0.0, Math.PI * 0.25 + 2 * Math.PI, false); ctx.moveTo(-26, 34); ctx.lineTo(26, 34); ctx.moveTo(-22, 54); ctx.lineTo(22, 54); ctx.moveTo(-10, 74); ctx.lineTo(10, 74);
        ctx.moveTo(-12, 34); ctx.lineTo(-12, 0); ctx.lineTo(0, -12); ctx.lineTo(12, 0); ctx.lineTo(12, 34); }); }); },
    page(cx, cy, s, c = CREAM) { ico(cx, cy, s, () => {
      stroke(c, 11, 22, () => { ctx.moveTo(-60, -90); ctx.lineTo(25, -90); ctx.lineTo(60, -55); ctx.lineTo(60, 90); ctx.lineTo(-60, 90); ctx.closePath(); ctx.moveTo(25, -90); ctx.lineTo(25, -55); ctx.lineTo(60, -55);
        ctx.moveTo(-32, -15); ctx.lineTo(32, -15); ctx.moveTo(-32, 20); ctx.lineTo(32, 20); ctx.moveTo(-32, 55); ctx.lineTo(10, 55); }); }); },
    timer(cx, cy, s, c = ORANGE) { ico(cx, cy, s, () => {
      stroke(c, 11, 24, () => { ctx.arc(0, 14, 66, 0, 7); ctx.moveTo(-18, -66); ctx.lineTo(18, -66); ctx.moveTo(0, -66); ctx.lineTo(0, -52); ctx.moveTo(48, -30); ctx.lineTo(62, -44); });
      fill(c, 20, () => { ctx.moveTo(0, 14); ctx.arc(0, 14, 50, -Math.PI / 2, -Math.PI / 2 + Math.PI / 3); ctx.closePath(); }, 0.8); }); },
    sun(cx, cy, s, c = GOLD) { ico(cx, cy, s, () => {
      fill(c, 30, () => ctx.arc(0, 0, 40, 0, 7));
      stroke(c, 11, 22, () => { for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; ctx.moveTo(Math.cos(a) * 62, Math.sin(a) * 62); ctx.lineTo(Math.cos(a) * 92, Math.sin(a) * 92); } }); }); },
    tag(cx, cy, s, c = GOLD, sand = 1) { ico(cx, cy, s, () => {
      ctx.fillStyle = '#0a0a0a'; ctx.beginPath(); ctx.moveTo(-85, -110); ctx.lineTo(85, -110); ctx.lineTo(85, 70); ctx.lineTo(0, 140); ctx.lineTo(-85, 70); ctx.closePath(); ctx.fill();
      stroke(c, 12, 28, () => { ctx.moveTo(-85, -110); ctx.lineTo(85, -110); ctx.lineTo(85, 70); ctx.lineTo(0, 140); ctx.lineTo(-85, 70); ctx.closePath(); });
      stroke(c, 8, 10, () => ctx.arc(0, -82, 12, 0, 7));
      I.hourglass(0, -5, 0.55, c, sand); }); },
    hourglass(cx, cy, s, c = GOLD, sand = 1) { ico(cx, cy, s, () => {
      stroke(c, 10, 18, () => { ctx.moveTo(-52, -86); ctx.lineTo(52, -86); ctx.moveTo(-52, 86); ctx.lineTo(52, 86);
        ctx.moveTo(-40, -86); ctx.lineTo(-40, -60); ctx.lineTo(0, 0); ctx.lineTo(-40, 60); ctx.lineTo(-40, 86);
        ctx.moveTo(40, -86); ctx.lineTo(40, -60); ctx.lineTo(0, 0); ctx.lineTo(40, 60); ctx.lineTo(40, 86); });
      const top = clamp(sand), bot = 1 - top;
      fill(c, 12, () => { const h = 56 * top; ctx.moveTo(-36 + (1 - top) * 30, -60 + (56 - h)); ctx.lineTo(36 - (1 - top) * 30, -60 + (56 - h)); ctx.lineTo(0, -4); ctx.closePath(); }, top > 0.02 ? 1 : 0);
      fill(c, 12, () => { const h = 56 * bot; ctx.moveTo(-34 * bot - 4, 84); ctx.lineTo(34 * bot + 4, 84); ctx.lineTo(0, 84 - h); ctx.closePath(); }, bot > 0.02 ? 1 : 0);
      stroke(c, 5, 8, () => { ctx.moveTo(0, -2); ctx.lineTo(0, 80); }, top > 0.02 && top < 0.98 ? 1 : 0); }); },
    coin(cx, cy, r, spin, c = GOLD) { const w = Math.max(0.06, Math.abs(Math.cos(spin)));
      ctx.save(); ctx.translate(cx, cy); ctx.scale(w, 1);
      fill(c, 34, () => ctx.arc(0, 0, r, 0, 7));
      stroke('#8a5d00', r * 0.1, 0, () => ctx.arc(0, 0, r * 0.68, 0, 7), 0.8);
      ctx.restore(); },
    briefcase(cx, cy, s, c = GOLD) { ico(cx, cy, s, () => {
      ctx.fillStyle = '#0a0a0a'; ctx.beginPath(); rr(-90, -45, 180, 112, 14); ctx.fill();
      stroke(c, 12, 24, () => { rr(-90, -45, 180, 112, 14); ctx.moveTo(-34, -45); ctx.lineTo(-34, -74); ctx.lineTo(34, -74); ctx.lineTo(34, -45); ctx.moveTo(-90, 8); ctx.lineTo(90, 8); ctx.moveTo(-10, 0); ctx.lineTo(10, 0); ctx.lineTo(10, 16); ctx.lineTo(-10, 16); ctx.closePath(); }); }); },
    moon(cx, cy, r) {
      const o = document.createElement('canvas'); o.width = o.height = 400; const c2 = o.getContext('2d');
      c2.fillStyle = CREAM; c2.beginPath(); c2.arc(200, 200, 150, 0, 7); c2.fill();
      c2.globalCompositeOperation = 'destination-out'; c2.beginPath(); c2.arc(270, 160, 128, 0, 7); c2.fill();
      ctx.save(); ctx.shadowColor = CREAM; ctx.shadowBlur = 60 * K; ctx.drawImage(o, cx - r * 1.33, cy - r * 1.33, r * 2.66, r * 2.66); ctx.restore(); },
  };

  // ---- shards / particles ----
  function shards(cx, cy, p, n, o = {}) {
    if (p <= 0 || p >= 1) return;
    const seed = o.seed || 0, col = o.color || ORANGE;
    ctx.save();
    for (let i = 0; i < n; i++) {
      const a = R(i * 3 + seed) * Math.PI * 2, sp = ((o.speed || 800) * (0.35 + R(i * 7 + seed))) * easeOutCubic(p);
      const x = cx + Math.cos(a) * sp, y = cy + Math.sin(a) * sp + (o.grav ?? 500) * p * p;
      const sz = ((o.size || 22) * (0.5 + R(i * 11 + seed))) * (1 - p * 0.8);
      ctx.save(); ctx.translate(x, y); ctx.rotate(R(i * 5 + seed) * 6 + p * 8 * (R(i) - 0.5));
      ctx.globalAlpha = 1 - p * p; ctx.fillStyle = Array.isArray(col) ? col[i % col.length] : col;
      ctx.shadowColor = Array.isArray(col) ? col[i % col.length] : col; ctx.shadowBlur = 16 * K;
      ctx.fillRect(-sz / 2, -sz / 2, sz, sz * (0.5 + R(i * 13 + seed)));
      ctx.restore();
    }
    ctx.restore();
  }
  function ring(cx, cy, p, maxR, color = ORANGE, w = 24) {
    if (p <= 0 || p >= 1) return;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 4 + w * (1 - p); ctx.globalAlpha = 0.9 * (1 - p);
    ctx.shadowColor = color; ctx.shadowBlur = 40 * K;
    ctx.beginPath(); ctx.arc(cx, cy, easeOutCubic(p) * maxR, 0, 7); ctx.stroke(); ctx.restore();
  }
  function glowSpot(cx, cy, r, color, a) {
    if (a <= 0) return;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, color.replace('A', a.toFixed(3))); g.addColorStop(1, color.replace('A', '0'));
    ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  }

  return { ctx, K, DW, DH, CREAM, DIM, ORANGE, GOLD, GOLD_DIM, OX, GY, S, clamp, lerp, easeOutExpo, easeOutCubic, easeInCubic, easeInOut, easeOutBack, prog, R,
    stroke, fill, rr, stage, view, dots, ground, flash, P, mix, copy, runPose, phone, figure, fw, I, shards, ring, glowSpot, state };
})();
