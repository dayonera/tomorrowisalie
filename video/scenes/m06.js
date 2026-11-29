// M6 (27.5-31.5s): title drop. TOMORROW (struck through) -> IS A LIE.
const { clamp, lerp, prog, eOut, eInOut, stage, fadeIO, line, big, bigT, pill, pop, glow, ctx, WHITE } = M;
window.DUR = 4.0;
window.render = function (t) {
  const hit = 1.15, d = 1 - prog(t, hit, hit + 0.35);
  const sx = t > hit ? Math.sin(t * 140) * 10 * d : 0;
  stage(t, { x: 960, y: 540, z: 1.0 + 0.05 * eInOut(t / 4) }, () => {}, () => {
    const p = pop(t, 0.25); pill('THE TRUTH', 960, 330, { a: p.a, sc: p.sc, dark: true });
    const ti = prog(t, 0.1, 0.45);
    if (ti > 0) big('TOMORROW', 960 + sx, 470, { size: 190, a: eOut(ti) * (1 - 0.6 * prog(t, hit, hit + 0.3)), blur: (1 - ti) * 16, glow: 40 });
    const lp = eOut(prog(t, hit - 0.15, hit + 0.1));
    if (lp > 0) line(() => { M.ctx.moveTo(530 + sx, 478); M.ctx.lineTo(530 + 860 * lp + sx, 466); }, 12, WHITE, 1, 30);
    glow(960, 660, 520, 0.12 * prog(t, 1.6, 2.2));
    bigT(t, 1.6, 9, 'IS A LIE.', 960, 660, { size: 140, glow: 50 });
  }, fadeIO(t, 4.0, 0.25, 0.25));
};
