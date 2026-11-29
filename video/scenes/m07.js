// M7 (31.5-38.5s): small steps, day counter 1 -> 30, star at the top.
const { GY, clamp, lerp, prog, eOut, eInOut, eBack, stage, fadeIO, ground, person, pill, pop, bigT, big, small, P, glow } = M;
window.DUR = 7.0;
const X0 = 480, W = 130, H = 62, N = 7, T0 = 1.0, DT = 0.6;
const labels = ['10 MINUTES', '1 PAGE', '1 WORKOUT', 'NO SCROLLING', '1 HARD CALL', '1 MORE DAY', 'DAY 30'];
function where(t) {
  let x = 400, y = GY, k = -1;
  for (let i = 0; i < N; i++) {
    const u = prog(t, T0 + i * DT, T0 + i * DT + 0.34), tx = X0 + i * W + W / 2, ty = GY - (i + 1) * H;
    if (u <= 0) break;
    const e = eInOut(u); const nx = lerp(x, tx, e), ny = lerp(y, ty, e) - Math.sin(u * Math.PI) * 55;
    if (u < 1) return { x: nx, y: ny, k: i - 1 + u, hop: u };
    x = tx; y = ty; k = i;
  }
  return { x, y, k, hop: 0 };
}
window.render = function (t) {
  const w = where(t), f = clamp((w.k + 1) / N);
  stage(t, { x: lerp(760, 1120, eInOut(f)), y: lerp(560, 430, eInOut(f)), z: 1.0 }, () => {
    ground(200, 2000);
    P.stairs(X0, GY, N, W, H, eInOut(prog(t, 0.1, 0.9)));
    const sp = prog(t, T0 + 6 * DT + 0.3, T0 + 6 * DT + 0.6);
    if (sp > 0) P.star(X0 + N * W + 70, GY - N * H - 70, 30 * eOut(sp), 1, t * 0.6);
    person(w.x, w.y, { halo: 0.6 + 0.8 * f, sy: w.hop > 0 ? 1 - 0.08 * Math.sin(w.hop * Math.PI) : 1 });
    const cur = Math.floor(w.k + 0.0001);
    if (cur >= 0) { const tl = T0 + cur * DT + 0.34, p = pop(t, tl, tl + DT - 0.2); pill(labels[cur], w.x, w.y - 245, { a: p.a, sc: p.sc, dark: cur < 6 ? false : false }); }
  }, () => {
    const day = Math.max(1, Math.round(lerp(1, 30, f)));
    small('DAY', 1640, 120, { a: prog(t, 0.8, 1.1), size: 16 });
    big(String(day), 1640, 175, { a: prog(t, 0.8, 1.1), size: 64, glow: 18, ls: 0 });
    bigT(t, 0.3, 3.3, "YOU DON'T NEED A NEW LIFE.", 900, 160, { size: 74 });
    bigT(t, 3.45, 7.0, 'YOU NEED DAY ONE.', 900, 160, { size: 84 });
  }, fadeIO(t, 7.0));
};
