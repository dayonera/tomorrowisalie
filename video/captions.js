// On-screen captions. Syntax: [[word]] = orange accent, {{word}} = gold accent.
// pos: 'top' (default) or 'bottom' (used when the figure is near the top of the frame).
const CAPTIONS = {
  '01': [
    { t0: 0.05, t1: 0.88, en: 'STILL [[SCROLLING?]]', fr: 'TOUJOURS EN TRAIN DE [[SCROLLER ?]]' },
    { t0: 0.98, t1: 2.0,  en: '[[STOP.]]', fr: '[[STOP.]]' },
  ],
  '02': [
    { t0: 0.3, t1: 1.85, en: 'ANOTHER [[PURCHASE.]]', fr: 'ENCORE UN [[ACHAT.]]' },
    { t0: 2.2, t1: 3.75, en: 'ANOTHER [[PACKAGE.]]', fr: 'ENCORE UN [[COLIS.]]' },
    { t0: 4.1, t1: 5.7,  en: 'ANOTHER [[AI TOOL.]]', fr: 'ENCORE UN [[OUTIL IA.]]' },
  ],
  '03': [
    { t0: 0.15, t1: 1.45, en: 'SAVE IT FOR [[LATER.]]', fr: 'ON GARDE ÇA POUR [[PLUS TARD.]]' },
    { t0: 1.65, t1: 2.95, en: 'THEN [[SLEEP.]]', fr: 'PUIS ON [[DORT.]]' },
  ],
  '04': [
    { t0: 0.3, t1: 2.0,  en: 'SAVED. [[NEVER OPENED.]]', fr: 'SAUVEGARDÉ. [[JAMAIS OUVERT.]]' },
    { t0: 2.2, t1: 3.95, en: 'A GRAVEYARD OF [[IDEAS.]]', fr: 'UN CIMETIÈRE D\'[[IDÉES.]]' },
  ],
  '05': [
    { t0: 0.6, t1: 2.9,  en: '{{THEY STARTED.}}', fr: '{{EUX, ILS ONT COMMENCÉ.}}' },
    { t0: 3.2, t1: 5.9,  en: 'YOU JUST [[WATCHED.]]', fr: 'TOI, TU AS [[REGARDÉ.]]' },
  ],
  '06': [
    { t0: 0.1, t1: 1.95, en: 'HIDING BEHIND [[EXCUSES.]]', fr: 'CACHÉ DERRIÈRE DES [[EXCUSES.]]' },
  ],
  '07': [
    { t0: 0.3, t1: 2.0,  en: 'I\'LL START [[TOMORROW.]]', fr: 'JE COMMENCE [[DEMAIN.]]' },
    { t0: 2.2, t1: 3.5,  en: '[[TOMORROW.]]', fr: '[[DEMAIN.]]' },
    { t0: 3.7, t1: 4.9,  en: '[[TOMORROW.]]', fr: '[[DEMAIN.]]' },
    { t0: 5.1, t1: 6.95, en: 'YEARS [[PASS.]]', fr: 'LES ANNÉES [[PASSENT.]]' },
  ],
  '08': [
    { t0: 0.15, t1: 0.95, en: 'SO GET UP.', fr: 'ALORS LÈVE-TOI.' },
    { t0: 1.1,  t1: 3.0,  en: 'TOMORROW IS A [[LIE.]]', fr: 'DEMAIN EST UN [[MENSONGE.]]', pos: 'bottom' },
  ],
  '09': [
    { t0: 0.3, t1: 2.0,  en: 'START [[SMALL.]]', fr: 'COMMENCE [[PETIT.]]' },
    { t0: 2.2, t1: 3.95, en: '[[10 MINUTES]] IS ENOUGH.', fr: '[[10 MINUTES]] SUFFISENT.' },
  ],
  '10': [
    { t0: 0.3, t1: 2.5,  en: 'WHILE THEY [[SCROLL…]]', fr: 'PENDANT QU\'ILS [[SCROLLENT…]]' },
    { t0: 2.7, t1: 4.4,  en: 'YOU [[MOVE.]]', fr: 'TOI, TU [[AVANCES.]]' },
    { t0: 4.6, t1: 6.95, en: 'TIME IS THE {{REAL PRICE.}}', fr: 'LE TEMPS EST LE {{VRAI PRIX.}}', pos: 'bottom' },
  ],
  '11': [
    { t0: 0.2, t1: 1.45, en: 'PUT THE PHONE [[DOWN.]]', fr: 'POSE LE [[TÉLÉPHONE.]]' },
    { t0: 2.15, t1: 3.95, en: 'ONE [[STEP]] IS ENOUGH.', fr: 'UN [[PAS]] SUFFIT.', pos: 'bottom' },
  ],
  '12': [
    { t0: 0.1, t1: 1.2,  en: 'DAY ONE IS [[TODAY.]]', fr: 'LE JOUR 1, C\'EST [[AUJOURD\'HUI.]]', pos: 'bottom' },
  ],
  't01': [
    { en: 'YOU\'RE NOT [[BUSY.]]', a0: 0.15, ad: 0.85, t0: 0.05, t1: 1.22 },
    { en: 'YOU\'RE JUST [[SCARED AS F*CK.]]', a0: 1.35, ad: 1.5, t0: 1.28, t1: 3.18, noExit: true },
  ],
  't02': [
    { en: 'NOBODY\'S COMING TO [[SAVE YOU.]]', a0: 0.2, ad: 1.7, t0: 0.1, t1: 2.2 },
    { en: 'GET YOUR LAZY [[A**]] UP.', a0: 2.5, ad: 1.5, t0: 2.4, t1: 4.78, noExit: true },
  ],
  't03': [
    { en: 'I\'LL START [[MONDAY.]]', a0: 0.3, ad: 1.2, t0: 0.2, t1: 2.2 },
    { en: 'MONDAY IS [[BULLSH*T.]]', a0: 2.4, ad: 1.5, t0: 2.3, t1: 4.98, noExit: true },
  ],
  't04': [
    { en: 'EVERY DAY YOU [[WAIT,]]', a0: 0.2, ad: 1.2, t0: 0.1, t1: 1.9 },
    { en: 'SOMEONE [[WORSE]] PASSES YOU.', a0: 2.0, ad: 1.9, t0: 1.95, t1: 4.98, noExit: true },
  ],
  't05': [
    { en: 'MOTIVATION IS [[TRASH.]]', a0: 0.2, ad: 1.3, t0: 0.1, t1: 2.0 },
    { en: 'DISCIPLINE IS A [[F*CKING]] DECISION.', a0: 2.15, ad: 2.3, t0: 2.1, t1: 4.98, noExit: true },
  ],
  't06': [
    { en: 'DO IT [[SCARED.]]', a0: 0.35, ad: 0.8, t0: 0.25, t1: 1.38 },
    { en: 'DO IT [[TIRED.]]', a0: 1.55, ad: 0.8, t0: 1.45, t1: 2.58 },
    { en: 'DO IT [[BAD.]]', a0: 2.75, ad: 0.7, t0: 2.65, t1: 3.78 },
    { en: 'JUST [[F*CKING START.]]', a0: 3.95, ad: 1.3, t0: 3.85, t1: 5.48, noExit: true },
  ],
  't07': [
    { en: 'DAY ONE IS [[TODAY.]]', a0: 0.3, ad: 1.2, t0: 0.2, t1: 1.9 },
    { en: 'WANT THE [[GUIDE?]]', a0: 2.2, ad: 0.9, t0: 2.1, t1: 3.2 },
    { en: 'COMMENT [[DAY ONE]]', a0: 3.3, ad: 1.1, t0: 3.2, t1: 5.68, noExit: true, size: 1.1 },
  ],
  '13': [
    { t0: 0, t1: 1, en: 'WANT THE [[GUIDE?]]', fr: 'TU VEUX LE [[GUIDE ?]]', y: 430 },
    { t0: 0, t1: 1, en: 'COMMENT [[DAY ONE]]', fr: 'COMMENTE [[DAY ONE]]', y: 430, size: 1.25, hold: true, noExit: true },
  ],
};

// Speech timing (voice-over by Sarah): [start, duration] in scene seconds, one per caption in order.
const SPEECH = {"01": [[0.02, 0.881], [0.92, 0.59]], "02": [[0.35, 1.43], [2.25, 1.41], [4.15, 1.389]], "03": [[0.2, 1.209], [1.7, 1.126]], "04": [[0.3, 1.846], [2.15, 1.694]], "05": [[0.6, 1.085], [3.2, 1.461]], "06": [[0.1, 1.764]], "07": [[0.3, 1.161], [2.2, 0.754], [3.7, 0.714], [5.1, 1.163]], "08": [[0.12, 0.989], [1.2, 1.595]], "09": [[0.3, 1.013], [2.2, 1.477]], "10": [[0.3, 1.138], [2.7, 0.84], [4.6, 2.149]], "11": [[0.2, 1.552], [2.15, 1.671]], "12": [[0.1, 1.785]], "13": [[0.3, 0.79], [1.35, 1.12]]};
const SCENE_DUR = {"01": 2.0, "02": 6.0, "03": 3.0, "04": 4.0, "05": 6.0, "06": 2.0, "07": 7.0, "08": 3.0, "09": 4.0, "10": 7.0, "11": 4.0, "12": 2.0, "13": 4.4};
for (const id in SPEECH) SPEECH[id].forEach(([a0, ad], i) => { const c = CAPTIONS[id][i]; c.a0 = a0; c.ad = ad; c.t0 = Math.max(0, a0 - 0.1); c.t1 = Math.min(SCENE_DUR[id] - 0.02, a0 + ad + 0.4); if (c.hold) c.t1 = SCENE_DUR[id] - 0.02; });
for (const id in SPEECH) CAPTIONS[id].forEach((c, i, arr) => { if (arr[i + 1] && !arr[i + 1].stack) c.t1 = Math.min(c.t1, arr[i + 1].t0 - 0.02); });

function drawCaptions(id, t, lang) {
  const list = CAPTIONS[id]; if (!list) return;
  const ctx = L.ctx, DW = L.DW, DH = L.DH;
  const ease = L.easeOutBack;
  ctx.save(); ctx.setTransform(L.K, 0, 0, L.K, 0, 0);
  for (const c of list) {
    if (t < c.t0 || t > c.t1) continue;
    const text = c[lang] || c.en, maxW = DW * 0.88;
    let size = Math.min(290, DW * 0.13) * (c.size || 1), words, space;
    const build = () => {
      ctx.font = `900 ${size}px "Inter Black", "Inter", "Helvetica Neue", Arial, sans-serif`;
      words = [];
      text.split(/(\[\[.*?\]\]|\{\{.*?\}\})/).forEach(seg => {
        if (!seg) return;
        const col = seg.startsWith('[[') ? L.ORANGE : seg.startsWith('{{') ? L.GOLD : L.CREAM;
        const raw = seg.replace(/^\[\[|\]\]$|^\{\{|\}\}$/g, '');
        raw.split(/(\s+)/).forEach(w => { if (w.trim()) words.push({ w, col, wd: ctx.measureText(w).width }); });
      });
      space = ctx.measureText(' ').width;
    };
    build();
    const one = words.reduce((a, o, i) => a + o.wd + (i ? space : 0), 0);
    if (one > maxW) { size *= Math.max(0.72, maxW / one); build(); }
    const lineH = size * 1.12;
    const lines = []; let cur = [], cw = 0;
    words.forEach(o => { const add = (cur.length ? space : 0) + o.wd; if (cw + add > maxW && cur.length) { lines.push(cur); cur = []; cw = 0; } cur.push(o); cw += (cur.length > 1 ? space : 0) + o.wd; });
    if (cur.length) lines.push(cur);
    const baseY = c.y !== undefined ? c.y : c.pos === 'bottom' ? DH - 230 - (lines.length - 1) * lineH : 400;
    const yy = c.y !== undefined ? c.y : null;
    const wts = words.map(o => Math.max(1, o.w.replace(/[^A-Za-z0-9À-ÿ]/g, '').length)), wtot = wts.reduce((a, b) => a + b, 0);
    let cumw = 0; words.forEach((o, i) => { o.ws = c.a0 !== undefined ? c.a0 + c.ad * (cumw / wtot) * 0.92 - 0.04 : c.t0 + i * 0.07; cumw += wts[i]; });
    const exit = c.noExit ? 0 : L.prog(t, c.t1 - 0.18, c.t1);
    let wi = 0;
    lines.forEach((ln, li) => {
      const total = ln.reduce((a, o, i) => a + o.wd + (i ? space : 0), 0);
      let x = DW / 2 - total / 2;
      ln.forEach(o => {
        const p = L.clamp((t - o.ws) / 0.2); wi++;
        const s = p <= 0 ? 0 : ease(p, 2.0), y = baseY + li * lineH - exit * 36 - (1 - p) * 40;
        ctx.save(); ctx.globalAlpha = (1 - exit) * Math.min(1, p * 3);
        ctx.translate(x + o.wd / 2, y); ctx.scale(s, s);
        ctx.lineJoin = 'round'; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'center';
        ctx.lineWidth = size * 0.13; ctx.strokeStyle = 'rgba(0,0,0,0.92)'; ctx.strokeText(o.w, 0, 0);
        ctx.shadowColor = o.col === L.CREAM ? 'rgba(246,241,235,0.5)' : o.col; ctx.shadowBlur = (o.col === L.CREAM ? 24 : 60) * L.K;
        ctx.fillStyle = o.col; ctx.fillText(o.w, 0, 0);
        ctx.restore();
        x += o.wd + space;
      });
    });
  }
  ctx.restore();
}
