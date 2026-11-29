// M1 (0-4s) HOOK: "ONE DAY, OR DAY ONE?" - couch path vs staircase to a star.
const { GY, clamp, lerp, prog, eOut, eInOut, stage, ground, person, pill, pop, bigT, big, P, glow } = M;
window.DUR = 4.0;
window.render = function (t) {
  const z = 1.0 + 0.06 * eInOut(t / 4);
  stage(t, { x: 960 + 40 * eInOut(prog(t, 2.0, 4)), y: 540, z }, () => {
    ground(300, 1700);
    const seat = P.couch(560, GY, 1.1, prog(t, 0.15, 0.55) * (1 - 0.45 * prog(t, 2.2, 2.8)));
    const p1 = pop(t, 0.55); pill('ONE DAY', 560, GY - 160, { a: p1.a * (1 - 0.5 * prog(t, 2.2, 2.8)), sc: p1.sc, dark: true });
    P.stairs(1110, GY, 6, 70, 55, eInOut(prog(t, 1.45, 2.4)));
    const sp = prog(t, 2.3, 2.6);
    if (sp > 0) { P.star(1530, GY - 400, 26 * eOut(sp), 1, t * 0.6); }
    const p2 = pop(t, 2.45); pill('DAY ONE', 1530, GY - 455, { a: p2.a, sc: p2.sc });
    person(960, GY, { halo: 1, rot: 0.05 * eInOut(prog(t, 2.4, 3.0)) });
  }, () => {
    bigT(t, 0.12, 9, 'ONE DAY,', 960, 175, { size: 84, col: '#9A9A9A', glow: 8 });
    bigT(t, 1.75, 9, 'OR DAY ONE?', 960, 275, { size: 96 });
  }, 1 - prog(t, 0, 0.12));
};
