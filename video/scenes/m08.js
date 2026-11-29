// M8 (38.5-44s): CTA. ?v=tiktok -> COMMENT "DAY ONE"; ?v=insta -> GUIDE LINK IN BIO.
const { GY, q, clamp, lerp, prog, eOut, eInOut, stage, ground, person, pill, pop, bigT, big, small, line, P, glow, WHITE } = M;
window.DUR = 5.5;
const V = q.get('v') || 'tiktok';
window.render = function (t) {
  stage(t, { x: 960, y: 560, z: 1.06 - 0.06 * eInOut(t / 5.5) }, () => {
    ground(200, 1720, 0.8);
    P.car(560, GY, 1.0, 0.35 * prog(t, 0.3, 1.0), 0.6);
    P.villa(1390, GY, 1.0, 0.35 * prog(t, 0.3, 1.0));
    glow(960, GY - 140, 420, 0.10 + 0.04 * Math.sin(t * 2.5));
    person(960, GY, { halo: 1.6 });
  }, () => {
    bigT(t, 0.2, 2.35, 'DAY ONE IS TODAY.', 960, 210, { size: 96, glow: 40 });
    const p = pop(t, 2.45); pill('THE 30-DAY GUIDE', 960, 150, { a: p.a, sc: p.sc * 1.3, size: 16 });
    if (V === 'insta') {
      bigT(t, 2.6, 99, 'GUIDE LINK IN BIO', 960, 250, { size: 92, glow: 40 });
    } else {
      bigT(t, 2.6, 99, 'COMMENT “DAY ONE”', 960, 250, { size: 92, glow: 40 });
      const a = prog(t, 3.0, 3.3), bob = Math.sin((t - 3.0) * 6.5) * 12;
      line(() => { M.ctx.moveTo(925, 960 + bob); M.ctx.lineTo(960, 995 + bob); M.ctx.lineTo(995, 960 + bob); }, 8, WHITE, a, 20);
    }
  }, 1 - prog(t, 0, 0.3));
};
