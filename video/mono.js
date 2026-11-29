// "Mono" toolkit: monochrome motivational explainer style (white glow capsule people, thin line-art props,
// white pill labels, big glowing words, bokeh). Design space: 1920 x 1080 (16:9), scaled to the viewport height.
const M = (() => {
  const PX_W = innerWidth, PX_H = innerHeight;
  const cv = document.createElement('canvas'); cv.width = PX_W; cv.height = PX_H; document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  const K = PX_H / 1080, DW = PX_W / K, DH = 1080, GY = 820;
  const WHITE = '#F4F4F4', GREY = '#8C8C8C', LINE = '#D4D4D4', FAINT = '#3A3A3A';
  const q = new URLSearchParams(location.search);

  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const prog = (t, a, b) => clamp((t - a) / (b - a));
  const eOut = t => 1 - Math.pow(1 - t, 3);
  const eIn = t => t * t * t;
  const eInOut = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const eBack = (t, s = 1.7) => { const c = s + 1; return 1 + c * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2); };
  const R = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const FONT = '"Inter", "Inter Display", "Helvetica Neue", Arial, sans-serif';

  // ---------- stage ----------
  let T = 0;
  function stage(t, cam, world, over, fade = 0) {
    T = t;
    ctx.setTransform(K, 0, 0, K, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
    ctx.fillStyle = '#0A0A0A'; ctx.fillRect(0, 0, DW, DH);
    const g0 = ctx.createRadialGradient(DW / 2, DH * 0.42, 50, DW / 2, DH * 0.42, DW * 0.6);
    g0.addColorStop(0, 'rgba(255,255,255,0.05)'); g0.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g0; ctx.fillRect(0, 0, DW, DH);
    bokeh(t);
    ctx.save();
    const z = cam.z || 1;
    ctx.translate(DW / 2 + (cam.sx || 0), DH / 2 + (cam.sy || 0)); ctx.scale(z, z); ctx.translate(-cam.x, -cam.y);
    world();
    ctx.restore();
    if (over) over();
    ctx.save(); ctx.translate(DW / 2, DH / 2); ctx.scale(DW / DH, 1);
    const g = ctx.createRadialGradient(0, 0, 260, 0, 0, 760);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.7)');
    ctx.fillStyle = g; ctx.fillRect(-DH, -DH, 2 * DH, 2 * DH); ctx.restore();
    if (fade > 0) { ctx.fillStyle = '#000'; ctx.globalAlpha = clamp(fade); ctx.fillRect(0, 0, DW, DH); ctx.globalAlpha = 1; }
  }
  function bokeh(t) {
    for (let i = 0; i < 16; i++) {
      const x = (R(i) * DW + t * (8 + R(i + 9) * 14)) % (DW + 200) - 100, y = R(i + 3) * DH;
      const r = 20 + R(i + 5) * 60, a = 0.025 + R(i + 7) * 0.035;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(0.7, `rgba(255,255,255,${a * 0.6})`); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
  }
  const fadeIO = (t, dur, i = 0.3, o = 0.25) => Math.max(1 - prog(t, 0, i), prog(t, dur - o, dur));

  // ---------- primitives ----------
  function line(fn, w = 3, col = LINE, a = 1, glow = 8) {
    if (a <= 0) return;
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = col; ctx.lineWidth = w;
    ctx.globalAlpha *= a; ctx.shadowColor = col; ctx.shadowBlur = glow * K;
    ctx.beginPath(); fn(); ctx.stroke(); ctx.restore();
  }
  function fillp(fn, col, a = 1, glow = 0) {
    if (a <= 0) return;
    ctx.save(); ctx.fillStyle = col; ctx.globalAlpha *= a; ctx.shadowColor = col; ctx.shadowBlur = glow * K;
    ctx.beginPath(); fn(); ctx.fill(); ctx.restore();
  }
  const rr = (x, y, w, h, r) => ctx.roundRect(x, y, w, h, r);
  function ground(x0, x1, a = 1) { line(() => { ctx.moveTo(x0, GY); ctx.lineTo(x1, GY); }, 2, '#4A4A4A', a, 0); }
  function glow(x, y, r, a, col = '255,255,255') {
    if (a <= 0) return;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`);
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  }

  // ---------- the person (glowing capsule) ----------
  // pose: 'stand' | 'sit' | 'lie'; x,y = feet (stand), seat (sit), mattress top centre (lie)
  function person(x, y, o = {}) {
    const s = o.s || 1, a = o.a ?? 1, dim = o.dim;
    const bw = 62 * s, bh = (o.pose === 'sit' ? 84 : 118) * s, hr = 25 * s;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
    if (o.pose === 'lie') ctx.rotate(-Math.PI / 2);
    if (o.rot) ctx.rotate(o.rot);
    if (o.sy) ctx.scale(1 / Math.sqrt(o.sy), o.sy);
    const top = o.pose === 'lie' ? -bh / 2 - 20 * s : -bh;
    const g = ctx.createLinearGradient(0, top - hr * 2, 0, 0);
    if (dim) { g.addColorStop(0, '#9A9A9A'); g.addColorStop(1, '#5E5E5E'); } else { g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#CFCFCF'); }
    ctx.fillStyle = g; ctx.shadowColor = dim ? 'rgba(0,0,0,0)' : 'rgba(255,255,255,0.85)'; ctx.shadowBlur = (dim ? 0 : 34) * K;
    const by = o.pose === 'lie' ? top : -bh;
    ctx.beginPath(); ctx.roundRect(-bw / 2, by, bw, bh, [bw / 2, bw / 2, 10 * s, 10 * s]); ctx.fill();
    ctx.beginPath(); ctx.arc(0, by - 12 * s - hr, hr, 0, 7); ctx.fill();
    if (o.phone) { // small glowing phone held in front
      ctx.shadowColor = 'rgba(255,255,255,0.9)'; ctx.shadowBlur = 20 * K; ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.roundRect(bw * 0.18, by + 20 * s, 16 * s, 26 * s, 4 * s); ctx.fill();
    }
    ctx.restore();
    if (o.halo) glow(x, y - (bh + 40 * s) * (o.pose === 'lie' ? 0.2 : 0.55), 200 * s, 0.16 * a * o.halo);
  }
  const headY = (y, o = {}) => y - ((o.pose === 'sit' ? 84 : 118) * (o.s || 1)) - 12 * (o.s || 1) - 25 * (o.s || 1);

  // ---------- pill label ----------
  function pill(text, x, y, o = {}) {
    const a = o.a ?? 1; if (a <= 0) return;
    const size = o.size || 15, sc = o.sc ?? 1;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(sc, sc);
    ctx.font = `800 ${size}px ${FONT}`; ctx.letterSpacing = `${size * 0.08}px`;
    const w = ctx.measureText(text).width + size * 1.6, h = size * 1.75;
    ctx.fillStyle = o.dark ? '#2A2A2A' : '#F4F4F4'; ctx.shadowColor = 'rgba(255,255,255,0.5)'; ctx.shadowBlur = (o.dark ? 0 : 18) * K;
    ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill();
    if (o.tail !== false) { ctx.beginPath(); ctx.moveTo(-6, h / 2 - 1); ctx.lineTo(0, h / 2 + 7); ctx.lineTo(6, h / 2 - 1); ctx.fill(); }
    ctx.shadowBlur = 0; ctx.fillStyle = o.dark ? '#BDBDBD' : '#0A0A0A'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, 0, size * 0.04);
    ctx.restore();
  }
  // pop-in helper: returns {a, sc}
  const pop = (t, t0, t1 = 9e9) => ({ a: Math.min(prog(t, t0, t0 + 0.12), 1 - prog(t, t1, t1 + 0.2)), sc: t < t0 ? 0.6 : eBack(prog(t, t0, t0 + 0.28), 2.2) });

  // ---------- big glowing text ----------
  function big(text, x, y, o = {}) {
    const a = o.a ?? 1; if (a <= 0) return;
    const size = o.size || 90, blur = o.blur || 0;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); if (o.sc) ctx.scale(o.sc, o.sc);
    ctx.font = `${o.weight || 800} ${size}px ${FONT}`; ctx.letterSpacing = `${size * (o.ls ?? 0.07)}px`;
    ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle';
    if (blur > 0) ctx.filter = `blur(${blur * K}px)`;
    ctx.fillStyle = o.col || WHITE; ctx.shadowColor = o.glowCol || 'rgba(255,255,255,0.75)'; ctx.shadowBlur = (o.glow ?? 30) * K;
    ctx.fillText(text, 0, 0);
    if (o.glow !== 0) { ctx.shadowBlur = (o.glow ?? 30) * 0.4 * K; ctx.fillText(text, 0, 0); }
    ctx.restore();
  }
  // blur-in / fade-out text helper over [t0, t1]
  function bigT(t, t0, t1, text, x, y, o = {}) {
    const i = prog(t, t0, t0 + 0.35), out = prog(t, t1 - 0.25, t1);
    if (t < t0 || t > t1) return;
    big(text, x, y + (1 - eOut(i)) * 14, { ...o, a: eOut(i) * (1 - out), blur: (1 - i) * 14 + out * 8, sc: (o.sc || 1) * (0.96 + 0.04 * eOut(i)) });
  }
  function small(text, x, y, o = {}) {
    const a = o.a ?? 1; if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.font = `700 ${o.size || 14}px ${FONT}`; ctx.letterSpacing = `${(o.size || 14) * 0.18}px`;
    ctx.fillStyle = o.col || GREY; ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, x, y); ctx.restore();
  }

  // ---------- line-art props (x = centre, y = ground unless noted) ----------
  const P = {
    couch(x, y, s = 1, a = 1) {
      line(() => {
        rr(x - 95 * s, y - 92 * s, 190 * s, 50 * s, 16 * s);            // backrest
        rr(x - 112 * s, y - 60 * s, 30 * s, 48 * s, 12 * s); rr(x + 82 * s, y - 60 * s, 30 * s, 48 * s, 12 * s); // arms
        rr(x - 84 * s, y - 46 * s, 168 * s, 30 * s, 8 * s);             // seat
        ctx.moveTo(x - 98 * s, y - 12 * s); ctx.lineTo(x - 98 * s, y); ctx.moveTo(x + 98 * s, y - 12 * s); ctx.lineTo(x + 98 * s, y);
        ctx.moveTo(x - 112 * s, y - 12 * s); ctx.lineTo(x + 112 * s, y - 12 * s);
      }, 3, LINE, a);
      return y - 46 * s; // seat height
    },
    tv(x, y, s = 1, a = 1, on = 1) {
      fillp(() => rr(x - 70 * s, y - 150 * s, 140 * s, 86 * s, 6 * s), `rgba(210,210,210,${0.10 * on})`, a);
      line(() => { rr(x - 70 * s, y - 150 * s, 140 * s, 86 * s, 6 * s); ctx.moveTo(x, y - 64 * s); ctx.lineTo(x, y - 40 * s); rr(x - 55 * s, y - 40 * s, 110 * s, 40 * s, 4 * s); }, 3, LINE, a);
    },
    bed(x, y, s = 1, a = 1) {
      line(() => {
        rr(x - 150 * s, y - 70 * s, 300 * s, 34 * s, 8 * s);           // mattress
        ctx.moveTo(x - 150 * s, y - 120 * s); ctx.lineTo(x - 150 * s, y); ctx.moveTo(x + 150 * s, y - 70 * s); ctx.lineTo(x + 150 * s, y);
        ctx.moveTo(x - 150 * s, y - 36 * s); ctx.lineTo(x + 150 * s, y - 36 * s);
        rr(x - 138 * s, y - 92 * s, 60 * s, 22 * s, 10 * s);            // pillow
      }, 3, LINE, a);
      return y - 70 * s;
    },
    desk(x, y, s = 1, a = 1, screen = 1) {
      line(() => { ctx.moveTo(x - 90 * s, y - 80 * s); ctx.lineTo(x + 90 * s, y - 80 * s); ctx.moveTo(x - 80 * s, y - 80 * s); ctx.lineTo(x - 80 * s, y); ctx.moveTo(x + 80 * s, y - 80 * s); ctx.lineTo(x + 80 * s, y);
        rr(x - 38 * s, y - 132 * s, 64 * s, 46 * s, 4 * s); ctx.moveTo(x - 46 * s, y - 84 * s); ctx.lineTo(x + 34 * s, y - 84 * s); }, 3, LINE, a);
      fillp(() => rr(x - 33 * s, y - 127 * s, 54 * s, 36 * s, 2 * s), 'rgba(255,255,255,0.55)', a * screen, 18);
    },
    clock(x, y, r, t, speed = 1, a = 1) {
      line(() => ctx.arc(x, y, r, 0, 7), 3, LINE, a);
      for (let i = 0; i < 12; i++) { const an = i / 12 * Math.PI * 2; line(() => { ctx.moveTo(x + Math.sin(an) * r * 0.82, y - Math.cos(an) * r * 0.82); ctx.lineTo(x + Math.sin(an) * r * 0.92, y - Math.cos(an) * r * 0.92); }, 2, LINE, a * 0.7, 0); }
      const m = t * speed * Math.PI * 2, h = m / 12;
      line(() => { ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(m) * r * 0.75, y - Math.cos(m) * r * 0.75); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(h) * r * 0.5, y - Math.cos(h) * r * 0.5); }, 3, WHITE, a);
    },
    villa(x, y, s = 1, a = 1) {
      line(() => {
        rr(x - 150 * s, y - 120 * s, 190 * s, 120 * s, 0); rr(x - 60 * s, y - 210 * s, 220 * s, 90 * s, 0);
        ctx.moveTo(x - 80 * s, y - 214 * s); ctx.lineTo(x + 180 * s, y - 214 * s);
        for (let i = 1; i < 9; i++) { ctx.moveTo(x - 60 * s + i * 24 * s, y - 206 * s); ctx.lineTo(x - 60 * s + i * 24 * s, y - 124 * s); }
        for (let i = 1; i < 7; i++) { ctx.moveTo(x - 150 * s + i * 27 * s, y - 116 * s); ctx.lineTo(x - 150 * s + i * 27 * s, y - 4 * s); }
      }, 2.5, LINE, a);
    },
    car(x, y, s = 1, a = 1, beam = 0) {
      if (beam > 0) { ctx.save(); const g = ctx.createLinearGradient(x - 120 * s, 0, x - 420 * s, 0); g.addColorStop(0, `rgba(255,255,255,${0.18 * beam * a})`); g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 118 * s, y - 34 * s); ctx.lineTo(x - 420 * s, y - 80 * s); ctx.lineTo(x - 420 * s, y + 6 * s); ctx.closePath(); ctx.fill(); ctx.restore(); }
      line(() => {
        ctx.moveTo(x - 120 * s, y - 16 * s); ctx.lineTo(x - 118 * s, y - 36 * s); ctx.quadraticCurveTo(x - 60 * s, y - 46 * s, x - 30 * s, y - 64 * s);
        ctx.quadraticCurveTo(x + 30 * s, y - 70 * s, x + 70 * s, y - 50 * s); ctx.lineTo(x + 118 * s, y - 40 * s); ctx.lineTo(x + 122 * s, y - 16 * s); ctx.closePath();
        ctx.moveTo(x - 75 * s, y - 10 * s); ctx.arc(x - 75 * s, y - 10 * s, 16 * s, 0, 7); ctx.moveTo(x + 90 * s, y - 10 * s); ctx.arc(x + 75 * s, y - 10 * s, 16 * s, 0, 7);
      }, 2.5, LINE, a);
    },
    stairs(x0, y0, n, w, h, p = 1, a = 1) { // drawn progressively with p
      const pts = [[x0 - 60, y0]]; for (let i = 0; i < n; i++) { pts.push([x0 + i * w, y0 - i * h]); pts.push([x0 + i * w, y0 - (i + 1) * h]); pts.push([x0 + (i + 1) * w, y0 - (i + 1) * h]); }
      const total = pts.length - 1, upto = p * total;
      line(() => { ctx.moveTo(...pts[0]); for (let i = 1; i <= Math.ceil(upto) && i < pts.length; i++) { const f = Math.min(1, upto - (i - 1)); ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)); } }, 3, LINE, a);
    },
    star(x, y, r, a = 1, spin = 0) {
      fillp(() => { for (let i = 0; i < 10; i++) { const an = spin + i * Math.PI / 5 - Math.PI / 2, rad = i % 2 ? r * 0.45 : r; ctx.lineTo(x + Math.cos(an) * rad, y + Math.sin(an) * rad); } ctx.closePath(); }, WHITE, a, 30);
      glow(x, y, r * 4, 0.18 * a);
    },
    card(x, y, label, title, a = 1, sc = 1, crossP = 0) {
      ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.globalAlpha *= a;
      fillp(() => rr(-140, -88, 280, 176, 10), 'rgba(20,20,20,0.9)');
      line(() => rr(-140, -88, 280, 176, 10), 3, LINE, 1);
      small(label, 0, -60, { size: 13, col: GREY });
      big(title, 0, 10, { size: 28, glow: 10, ls: 0.08 });
      if (crossP > 0) {
        const c1 = clamp(crossP * 2), c2 = clamp(crossP * 2 - 1);
        line(() => { ctx.moveTo(-70, -55); ctx.lineTo(-70 + 140 * c1, -55 + 120 * c1); }, 6, WHITE, 1, 14);
        if (c2 > 0) line(() => { ctx.moveTo(70, -55); ctx.lineTo(70 - 140 * c2, -55 + 120 * c2); }, 6, WHITE, 1, 14);
      }
      ctx.restore();
    },
    chart(x, y, w, h, p, a = 1) { // rising line chart, origin bottom-left
      line(() => { ctx.moveTo(x, y - h); ctx.lineTo(x, y); ctx.lineTo(x + w, y); }, 2, GREY, a, 0);
      const pts = []; for (let i = 0; i <= 20; i++) { const u = i / 20; pts.push([x + u * w, y - (0.08 + 0.85 * Math.pow(u, 1.8) + 0.04 * Math.sin(u * 18)) * h]); }
      const n = Math.max(1, Math.floor(p * 20));
      line(() => { ctx.moveTo(...pts[0]); for (let i = 1; i <= n; i++) ctx.lineTo(...pts[i]); }, 3, WHITE, a, 14);
      fillp(() => ctx.arc(pts[n][0], pts[n][1], 6, 0, 7), WHITE, a, 20);
    },
    door(x, y, s = 1, a = 1) { line(() => { rr(x - 40 * s, y - 170 * s, 80 * s, 170 * s, 2); ctx.moveTo(x + 24 * s, y - 85 * s); ctx.arc(x + 24 * s, y - 85 * s, 3, 0, 7); }, 3, LINE, a); },
  };

  return { ctx, K, DW, DH, GY, WHITE, GREY, LINE, FAINT, q, clamp, lerp, prog, eOut, eIn, eInOut, eBack, R, stage, fadeIO, line, fillp, rr, ground, glow, person, headY, pill, pop, big, bigT, small, P };
})();
